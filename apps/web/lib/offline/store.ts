/**
 * NextPlay Collective — offline data store.
 * Mirrors every apps/web/lib/api.ts call but runs entirely client-side against
 * the embedded dataset (+ localStorage for user submissions). Lets the app work
 * with NO backend/database. Return shapes match lib/types.ts exactly.
 */
import {
  type AthleteForm,
  type AthleteProfile,
  type AuthResponse,
  type BrandForm,
  type BrandProfile,
  type Campaign,
  type DashboardAthlete,
  type DashboardBrand,
  type InterestSubmission,
  type ListResponse,
  type MatchView,
  Role,
  type SearchResponse,
  type User
} from "../types";
import { SEED_ATHLETES, SEED_BRANDS, SEED_CAMPAIGNS } from "./dataset";
import { explainMatch, scoreMatch } from "./engine";

const LS_ATHLETES = "npc-offline-athletes";
const LS_BRANDS = "npc-offline-brands";
const LS_CAMPAIGNS = "npc-offline-campaigns";

/* ── persistence helpers (SSR-safe) ─────────────────────────── */
function readExtra<T>(key: string): T[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(key) || "[]") as T[];
  } catch {
    return [];
  }
}
function writeExtra<T>(key: string, items: T[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(items));
  } catch {
    /* quota / disabled — ignore */
  }
}

let idCounter = 0;
function genId(prefix: string): string {
  idCounter += 1;
  // deterministic-ish; avoids Math.random for SSR/hydration stability
  return `${prefix}_${Date.now().toString(36)}${idCounter}`;
}

function dedupeById<T extends { id: string }>(items: T[]): T[] {
  const seen = new Set<string>();
  const out: T[] = [];
  for (const it of items) {
    if (seen.has(it.id)) continue;
    seen.add(it.id);
    out.push(it);
  }
  return out;
}
function allAthletes(): AthleteProfile[] {
  // extra (localStorage) overrides seed when ids collide
  return dedupeById([...readExtra<AthleteProfile>(LS_ATHLETES), ...SEED_ATHLETES]);
}
function allBrands(): BrandProfile[] {
  return dedupeById([...readExtra<BrandProfile>(LS_BRANDS), ...SEED_BRANDS]);
}
function allCampaigns(): Campaign[] {
  return [...readExtra<Campaign>(LS_CAMPAIGNS), ...SEED_CAMPAIGNS];
}

/* ── MatchView builders ─────────────────────────────────────── */
function athleteSummary(a: AthleteProfile) {
  return {
    id: a.id,
    name: a.name,
    photoUrl: a.photoUrl,
    sports: a.sports,
    followers: a.followers,
    engagementRate: a.engagementRate,
    geographicFocus: a.geographicFocus,
    values: a.values
  };
}
function brandSummary(b: BrandProfile) {
  return {
    id: b.id,
    name: b.name,
    logoUrl: b.logoUrl,
    industry: b.industry,
    geographicFocus: b.geographicFocus,
    values: b.values,
    budgetMin: b.budgetMin,
    budgetMax: b.budgetMax
  };
}

function matchesForAthlete(athlete: AthleteProfile): MatchView[] {
  return allBrands()
    .map((brand) => {
      const { score, breakdown } = scoreMatch(athlete, brand);
      return {
        id: `${athlete.id}__${brand.id}`,
        score,
        breakdown,
        explanation: explainMatch(athlete, brand, breakdown),
        brand: brandSummary(brand)
      } as MatchView;
    })
    .filter((m) => m.score >= 1)
    .sort((a, b) => b.score - a.score);
}

function matchesForBrand(brand: BrandProfile): MatchView[] {
  return allAthletes()
    .map((athlete) => {
      const { score, breakdown } = scoreMatch(athlete, brand);
      return {
        id: `${athlete.id}__${brand.id}`,
        score,
        breakdown,
        explanation: explainMatch(athlete, brand, breakdown),
        athlete: athleteSummary(athlete)
      } as MatchView;
    })
    .filter((m) => m.score >= 1)
    .sort((a, b) => b.score - a.score);
}

/* ── shared filtering ───────────────────────────────────────── */
const lc = (s: string) => s.toLowerCase();
function textMatch(q: string | undefined, fields: (string | undefined)[], tags: string[][]): boolean {
  if (!q) return true;
  const needle = lc(q.trim());
  const hay = [
    ...fields.filter(Boolean).map((s) => lc(s as string)),
    ...tags.flat().map(lc)
  ];
  return hay.some((h) => h.includes(needle));
}
function hasSome(arr: string[], values: string[]): boolean {
  if (!values.length) return true;
  const set = new Set(arr.map(lc));
  return values.some((v) => set.has(lc(v)));
}

/* ── public store API (mirrors lib/api.ts) ──────────────────── */

export function listAthletes(query: Record<string, unknown> = {}): ListResponse<AthleteProfile> {
  const q = query.q as string | undefined;
  const sport = query.sport as string | undefined;
  const geo = query.geo as string | undefined;
  const audienceMin = query.audienceMin != null ? Number(query.audienceMin) : undefined;
  const budgetMin = query.budgetMin != null ? Number(query.budgetMin) : undefined;
  const values = query.values ? String(query.values).split(",") : [];

  let items = allAthletes().filter((a) => {
    if (sport && !hasSome(a.sports, [sport])) return false;
    if (geo && !hasSome(a.geographicFocus, [geo])) return false;
    if (audienceMin != null && a.audienceFit < audienceMin) return false;
    if (budgetMin != null && (a.budgetMax ?? a.budgetMin ?? 0) < budgetMin) return false;
    if (values.length && !hasSome(a.values, values)) return false;
    return textMatch(q, [a.name, a.bio, a.school], [a.sports, a.values, a.targetAudience, a.geographicFocus]);
  });
  const total = items.length;
  const skip = query.skip != null ? Number(query.skip) : 0;
  const take = query.take != null ? Number(query.take) : items.length;
  items = items.slice(skip, skip + take);
  return { items, total };
}

export function listBrands(query: Record<string, unknown> = {}): ListResponse<BrandProfile> {
  const q = query.q as string | undefined;
  const geo = query.geo as string | undefined;
  const budgetMin = query.budgetMin != null ? Number(query.budgetMin) : undefined;
  const values = query.values ? String(query.values).split(",") : [];

  let items = allBrands().filter((b) => {
    if (geo && !hasSome(b.geographicFocus, [geo])) return false;
    if (budgetMin != null && (b.budgetMax ?? b.budgetMin ?? 0) < budgetMin) return false;
    if (values.length && !hasSome(b.values, values)) return false;
    return textMatch(q, [b.name, b.description, b.industry, b.interestFreeText], [b.interestAreas, b.values, b.targetAudience, b.geographicFocus]);
  });
  const total = items.length;
  const skip = query.skip != null ? Number(query.skip) : 0;
  const take = query.take != null ? Number(query.take) : items.length;
  items = items.slice(skip, skip + take);
  return { items, total };
}

export function getAthlete(id: string): AthleteProfile {
  const a = allAthletes().find((x) => x.id === id);
  if (!a) throw new Error("Athlete not found");
  return a;
}
export function getBrand(id: string): BrandProfile {
  const b = allBrands().find((x) => x.id === id);
  if (!b) throw new Error("Brand not found");
  return b;
}

export function updateAthlete(id: string, updates: Partial<AthleteProfile>): AthleteProfile {
  const current = getAthlete(id);
  const merged = { ...current, ...updates, id, updatedAt: new Date().toISOString() };
  const extra = readExtra<AthleteProfile>(LS_ATHLETES).filter((a) => a.id !== id);
  writeExtra(LS_ATHLETES, [merged, ...extra]);
  return merged;
}
export function updateBrand(id: string, updates: Partial<BrandProfile>): BrandProfile {
  const current = getBrand(id);
  const merged = { ...current, ...updates, id, updatedAt: new Date().toISOString() };
  const extra = readExtra<BrandProfile>(LS_BRANDS).filter((b) => b.id !== id);
  writeExtra(LS_BRANDS, [merged, ...extra]);
  return merged;
}

export function search(query: Record<string, unknown> = {}): SearchResponse {
  const type = (query.type as string) || "all";
  const athletes = type === "brand" ? [] : listAthletes(query).items;
  const brands = type === "athlete" ? [] : listBrands(query).items;
  // audienceMin / sport only apply to athletes; budgetMax filter for both
  const budgetMax = query.budgetMax != null ? Number(query.budgetMax) : undefined;
  const filterBudgetMax = <T extends { budgetMin?: number }>(arr: T[]) =>
    budgetMax == null ? arr : arr.filter((x) => (x.budgetMin ?? 0) <= budgetMax);
  return { athletes: filterBudgetMax(athletes), brands: filterBudgetMax(brands) };
}

export function getAthleteMatches(athleteId: string): { items: MatchView[] } {
  return { items: matchesForAthlete(getAthlete(athleteId)) };
}
export function getBrandMatches(brandId: string): { items: MatchView[] } {
  return { items: matchesForBrand(getBrand(brandId)) };
}

export function getAthleteDashboard(id: string): DashboardAthlete {
  const profile = getAthlete(id);
  const matches = matchesForAthlete(profile);
  return {
    profile,
    matches,
    analytics: { totalMatches: matches.length, topMatches: matches.slice(0, 3) },
    submissions: []
  };
}
export function getBrandDashboard(id: string): DashboardBrand {
  const profile = getBrand(id);
  const matches = matchesForBrand(profile);
  const campaigns = allCampaigns().filter((c) => c.brandId === id);
  return { profile, matches, campaigns };
}

export function submitAthleteForm(form: AthleteForm): { athlete: AthleteProfile; matches: MatchView[] } {
  const now = new Date().toISOString();
  const athlete: AthleteProfile = {
    id: genId("ath"),
    name: form.name,
    photoUrl: form.photoUrl,
    bio: form.bio,
    school: form.school,
    sports: form.sports || [],
    degrees: form.degrees || [],
    values: form.values || [],
    geographicFocus: form.geographicFocus || [],
    targetAudience: form.targetAudience || [],
    contractTypes: form.contractTypes || [],
    opportunityTypes: form.opportunityTypes || [],
    audienceFit: form.audienceFit || 0,
    followers: form.followers || 0,
    engagementRate: form.engagementRate || 0,
    incomeRange: form.incomeRange,
    budgetMin: form.budgetMin,
    budgetMax: form.budgetMax,
    createdAt: now,
    updatedAt: now
  };
  const extra = readExtra<AthleteProfile>(LS_ATHLETES);
  writeExtra(LS_ATHLETES, [athlete, ...extra]);
  return { athlete, matches: matchesForAthlete(athlete) };
}

export function submitBrandForm(form: BrandForm): { brand: BrandProfile; matches: MatchView[] } {
  const now = new Date().toISOString();
  const brand: BrandProfile = {
    id: genId("brd"),
    name: form.name,
    logoUrl: form.logoUrl,
    description: form.description,
    industry: form.industry,
    campaignGoal: form.campaignGoal,
    targetAudience: form.targetAudience || [],
    geographicFocus: form.geographicFocus || [],
    interestAreas: form.interestAreas || [],
    interestFreeText: form.interestFreeText,
    values: form.values || [],
    contractTypes: form.contractTypes || [],
    opportunityTypes: form.opportunityTypes || [],
    budgetMin: form.budgetMin,
    budgetMax: form.budgetMax,
    createdAt: now,
    updatedAt: now
  } as BrandProfile;
  const extra = readExtra<BrandProfile>(LS_BRANDS);
  writeExtra(LS_BRANDS, [brand, ...extra]);
  return { brand, matches: matchesForBrand(brand) };
}

export function getCampaigns(brandId: string): ListResponse<Campaign> {
  const items = allCampaigns().filter((c) => c.brandId === brandId);
  return { items, total: items.length };
}
export function createCampaign(campaign: Omit<Campaign, "id" | "createdAt" | "updatedAt">): Campaign {
  const now = new Date().toISOString();
  const full: Campaign = { ...campaign, id: genId("camp"), createdAt: now, updatedAt: now };
  writeExtra(LS_CAMPAIGNS, [full, ...readExtra<Campaign>(LS_CAMPAIGNS)]);
  return full;
}
export function updateCampaign(id: string, updates: Partial<Campaign>): Campaign {
  const extra = readExtra<Campaign>(LS_CAMPAIGNS);
  const idx = extra.findIndex((c) => c.id === id);
  if (idx >= 0) {
    extra[idx] = { ...extra[idx], ...updates, updatedAt: new Date().toISOString() };
    writeExtra(LS_CAMPAIGNS, extra);
    return extra[idx];
  }
  const seed = SEED_CAMPAIGNS.find((c) => c.id === id);
  if (!seed) throw new Error("Campaign not found");
  const merged = { ...seed, ...updates, updatedAt: new Date().toISOString() };
  writeExtra(LS_CAMPAIGNS, [merged, ...extra]);
  return merged;
}

/* ── mock auth (offline) ────────────────────────────────────── */
const DEMO: Record<string, { role: Role; profileId: string }> = {
  "athlete@demo.com": { role: Role.ATHLETE, profileId: SEED_ATHLETES[0]?.id || "" },
  "brand@demo.com": { role: Role.BRAND, profileId: SEED_BRANDS[0]?.id || "" },
  "admin@demo.com": { role: Role.ADMIN, profileId: "" }
};

function makeUser(email: string, role: Role): User {
  const now = new Date().toISOString();
  return { id: genId("user"), email, role, createdAt: now, updatedAt: now };
}

export function login(email: string, _password: string): AuthResponse {
  const demo = DEMO[email.toLowerCase()];
  const role: Role = demo?.role || Role.ATHLETE;
  const user = makeUser(email, role);
  return { token: `offline-${role}-${demo?.profileId || user.id}`, user };
}
export function register(email: string, _password: string, role: "ATHLETE" | "BRAND"): AuthResponse {
  const user = makeUser(email, role as Role);
  return { token: `offline-${role}-${user.id}`, user };
}

export function getMe(token: string | null): { user: User; profile: AthleteProfile | BrandProfile | null } {
  // token shape: offline-<ROLE>-<profileId>
  const parts = (token || "").split("-");
  const role = (parts[1] as Role) || Role.ATHLETE;
  const profileId = parts.slice(2).join("-");
  let profile: AthleteProfile | BrandProfile | null = null;
  if (profileId) {
    profile =
      allAthletes().find((a) => a.id === profileId) ||
      allBrands().find((b) => b.id === profileId) ||
      null;
  }
  const user = makeUser("offline@local", role);
  return { user, profile };
}

/** True when the app should bypass the network entirely. */
export function isOfflineForced(): boolean {
  return process.env.NEXT_PUBLIC_OFFLINE !== "false";
}
