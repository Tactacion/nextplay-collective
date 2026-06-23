/**
 * NextPlay Collective — Typed API client (offline-capable).
 *
 * Modes (NEXT_PUBLIC_OFFLINE):
 *   "true"  → fully offline: every call is served by the embedded dataset +
 *             client-side matching engine (lib/offline/store). No network. This
 *             is the default for static deploys (Vercel/Netlify) with no backend.
 *   "false" → live API only (apps/api) at NEXT_PUBLIC_API_URL. No offline fallback.
 *   unset   → auto: try the live API; on a NETWORK error, fall back to offline.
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
  type ErrorResponse,
  type ListResponse,
  type MatchView,
  type SearchResponse,
  type User
} from "./types";
import * as offline from "./offline/store";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
const TOKEN_KEY = "npc-auth-token";

/* ─────────────────────────────────────────────────────────────
   Mode + offline routing
   ─────────────────────────────────────────────────────────────*/

type Mode = "offline" | "online" | "auto";
function mode(): Mode {
  const v = process.env.NEXT_PUBLIC_OFFLINE;
  if (v === "true") return "offline";
  if (v === "false") return "online";
  return "auto";
}

function isNetworkError(e: unknown): boolean {
  if (e instanceof TypeError) return true;
  const m = e instanceof Error ? e.message : String(e);
  return /failed to fetch|networkerror|fetch failed|load failed|econnrefused|network request failed/i.test(m);
}

/** Run offline-first per the active mode. */
async function route<T>(offlineFn: () => T, onlineFn: () => Promise<T>): Promise<T> {
  const m = mode();
  if (m === "offline") return offlineFn();
  try {
    return await onlineFn();
  } catch (e) {
    if (m === "auto" && isNetworkError(e)) return offlineFn();
    throw e;
  }
}

/* ─────────────────────────────────────────────────────────────
   Token management (localStorage)
   ─────────────────────────────────────────────────────────────*/

export function setToken(token: string): void {
  if (typeof window !== "undefined") localStorage.setItem(TOKEN_KEY, token);
}
export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}
export function clearToken(): void {
  if (typeof window !== "undefined") localStorage.removeItem(TOKEN_KEY);
}

/* ─────────────────────────────────────────────────────────────
   Core fetch helpers (online path)
   ─────────────────────────────────────────────────────────────*/

interface FetchOptions extends RequestInit {
  headers?: Record<string, string>;
}

async function apiFetch(endpoint: string, options: FetchOptions = {}): Promise<Response> {
  const url = `${API_URL}${endpoint}`;
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...options.headers
  };
  const token = getToken();
  if (token) headers["Authorization"] = `Bearer ${token}`;
  return fetch(url, { ...options, headers });
}

async function apiGet<T>(endpoint: string): Promise<T> {
  const response = await apiFetch(endpoint, { method: "GET" });
  if (!response.ok) {
    const error = (await response.json()) as ErrorResponse;
    throw new Error(error.error?.message || "API request failed");
  }
  return response.json();
}

async function apiPost<T>(endpoint: string, body: unknown): Promise<T> {
  const response = await apiFetch(endpoint, { method: "POST", body: JSON.stringify(body) });
  if (!response.ok) {
    const error = (await response.json()) as ErrorResponse;
    throw new Error(error.error?.message || "API request failed");
  }
  return response.json();
}

async function apiPut<T>(endpoint: string, body: unknown): Promise<T> {
  const response = await apiFetch(endpoint, { method: "PUT", body: JSON.stringify(body) });
  if (!response.ok) {
    const error = (await response.json()) as ErrorResponse;
    throw new Error(error.error?.message || "API request failed");
  }
  return response.json();
}

function qs(query: Record<string, unknown>): string {
  const params = new URLSearchParams();
  Object.entries(query).forEach(([k, v]) => {
    if (v !== undefined && v !== null) params.append(k, String(v));
  });
  return params.toString();
}

/* ─────────────────────────────────────────────────────────────
   Auth
   ─────────────────────────────────────────────────────────────*/

export async function login(email: string, password: string): Promise<AuthResponse> {
  const data = await route(
    () => offline.login(email, password),
    () => apiPost<AuthResponse>("/api/auth/login", { email, password })
  );
  setToken(data.token);
  return data;
}

export async function register(
  email: string,
  password: string,
  role: "ATHLETE" | "BRAND"
): Promise<AuthResponse> {
  const data = await route(
    () => offline.register(email, password, role),
    () => apiPost<AuthResponse>("/api/auth/register", { email, password, role })
  );
  setToken(data.token);
  return data;
}

export async function getMe(): Promise<{ user: User; profile: AthleteProfile | BrandProfile | null }> {
  return route(() => offline.getMe(getToken()), () => apiGet("/api/auth/me"));
}

export function logout(): void {
  clearToken();
}

/* ─────────────────────────────────────────────────────────────
   Interest forms
   ─────────────────────────────────────────────────────────────*/

export async function submitAthleteForm(
  form: AthleteForm
): Promise<{ athlete: AthleteProfile; matches: MatchView[] }> {
  return route(() => offline.submitAthleteForm(form), () => apiPost("/api/forms/athlete", form));
}

export async function submitBrandForm(
  form: BrandForm
): Promise<{ brand: BrandProfile; matches: MatchView[] }> {
  return route(() => offline.submitBrandForm(form), () => apiPost("/api/forms/brand", form));
}

/* ─────────────────────────────────────────────────────────────
   Athletes
   ─────────────────────────────────────────────────────────────*/

interface AthletesQuery {
  sport?: string;
  geo?: string;
  audienceMin?: string;
  budgetMin?: number;
  values?: string;
  q?: string;
  take?: number;
  skip?: number;
}

export async function listAthletes(query: AthletesQuery = {}): Promise<ListResponse<AthleteProfile>> {
  return route(
    () => offline.listAthletes(query as Record<string, unknown>),
    () => apiGet(`/api/athletes?${qs(query as Record<string, unknown>)}`)
  );
}

export async function getAthlete(id: string): Promise<AthleteProfile> {
  return route(() => offline.getAthlete(id), () => apiGet(`/api/athletes/${id}`));
}

export async function updateAthlete(
  id: string,
  updates: Partial<AthleteProfile>
): Promise<AthleteProfile> {
  return route(() => offline.updateAthlete(id, updates), () => apiPut(`/api/athletes/${id}`, updates));
}

/* ─────────────────────────────────────────────────────────────
   Brands
   ─────────────────────────────────────────────────────────────*/

interface BrandsQuery {
  geo?: string;
  values?: string;
  budgetMin?: number;
  q?: string;
  take?: number;
  skip?: number;
}

export async function listBrands(query: BrandsQuery = {}): Promise<ListResponse<BrandProfile>> {
  return route(
    () => offline.listBrands(query as Record<string, unknown>),
    () => apiGet(`/api/brands?${qs(query as Record<string, unknown>)}`)
  );
}

export async function getBrand(id: string): Promise<BrandProfile> {
  return route(() => offline.getBrand(id), () => apiGet(`/api/brands/${id}`));
}

export async function updateBrand(id: string, updates: Partial<BrandProfile>): Promise<BrandProfile> {
  return route(() => offline.updateBrand(id, updates), () => apiPut(`/api/brands/${id}`, updates));
}

/* ─────────────────────────────────────────────────────────────
   Matches
   ─────────────────────────────────────────────────────────────*/

export async function getAthleteMatches(athleteId: string): Promise<{ items: MatchView[] }> {
  return route(() => offline.getAthleteMatches(athleteId), () => apiGet(`/api/matches/athlete/${athleteId}`));
}

export async function getBrandMatches(brandId: string): Promise<{ items: MatchView[] }> {
  return route(() => offline.getBrandMatches(brandId), () => apiGet(`/api/matches/brand/${brandId}`));
}

/* ─────────────────────────────────────────────────────────────
   Search
   ─────────────────────────────────────────────────────────────*/

interface SearchQuery {
  q?: string;
  type?: "athlete" | "brand" | "all";
  sport?: string;
  geo?: string;
  audienceMin?: string;
  budgetMin?: number;
  budgetMax?: number;
  values?: string;
}

export async function search(query: SearchQuery = {}): Promise<SearchResponse> {
  return route(
    () => offline.search(query as Record<string, unknown>),
    () => apiGet(`/api/search?${qs(query as Record<string, unknown>)}`)
  );
}

/* ─────────────────────────────────────────────────────────────
   Campaigns
   ─────────────────────────────────────────────────────────────*/

export async function getCampaigns(brandId: string): Promise<ListResponse<Campaign>> {
  return route(() => offline.getCampaigns(brandId), () => apiGet(`/api/campaigns?brandId=${brandId}`));
}

export async function createCampaign(
  campaign: Omit<Campaign, "id" | "createdAt" | "updatedAt">
): Promise<Campaign> {
  return route(() => offline.createCampaign(campaign), () => apiPost("/api/campaigns", campaign));
}

export async function updateCampaign(id: string, updates: Partial<Campaign>): Promise<Campaign> {
  return route(() => offline.updateCampaign(id, updates), () => apiPut(`/api/campaigns/${id}`, updates));
}

/* ─────────────────────────────────────────────────────────────
   Dashboards
   ─────────────────────────────────────────────────────────────*/

export async function getAthleteDashboard(id: string): Promise<DashboardAthlete> {
  return route(() => offline.getAthleteDashboard(id), () => apiGet(`/api/dashboard/athlete/${id}`));
}

export async function getBrandDashboard(id: string): Promise<DashboardBrand> {
  return route(() => offline.getBrandDashboard(id), () => apiGet(`/api/dashboard/brand/${id}`));
}

/* ─────────────────────────────────────────────────────────────
   Health
   ─────────────────────────────────────────────────────────────*/

export async function healthCheck(): Promise<{ ok: boolean }> {
  return route(() => ({ ok: true }), () => apiGet("/api/health"));
}

/** Whether the client is operating without a backend. */
export function isOffline(): boolean {
  return mode() === "offline";
}
