/**
 * NextPlay Collective — client-side matching engine (offline).
 * Faithful port of apps/api/src/matching/engine.ts so the app produces
 * identical rule-based matches with no backend. NO ML — weighted criteria only.
 */
import type { AthleteProfile, BrandProfile, MatchBreakdown } from "../types";

export interface ScoreResult {
  score: number;
  breakdown: MatchBreakdown;
}

function jaccard(a: string[], b: string[]): number {
  if (!a.length && !b.length) return 100;
  if (!a.length || !b.length) return 0;
  const setA = new Set(a.map((x) => x.toLowerCase()));
  const setB = new Set(b.map((x) => x.toLowerCase()));
  const intersection = new Set([...setA].filter((x) => setB.has(x)));
  const union = new Set([...setA, ...setB]);
  if (union.size === 0) return 0;
  return Math.round((intersection.size / union.size) * 100);
}

function sportMatch(athleteSports: string[], brandInterests: string[], brandValues: string[]): number {
  const combined = [...(brandInterests || []), ...(brandValues || [])];
  if (!combined.length) return 50;
  return jaccard(athleteSports, combined);
}

function geographyMatch(athleteGeo: string[], brandGeo: string[]): number {
  const brandGeoLower = (brandGeo || []).map((g) => g.toLowerCase());
  if (!brandGeo || brandGeo.length === 0) return 70;
  if (brandGeoLower.includes("national") || brandGeoLower.includes("online")) return 70;
  return jaccard(athleteGeo, brandGeo);
}

function budgetMatch(
  athleteMin: number | null | undefined,
  athleteMax: number | null | undefined,
  brandMin: number | null | undefined,
  brandMax: number | null | undefined
): number {
  const bounds = [athleteMin, athleteMax, brandMin, brandMax];
  if (bounds.some(value => value != null && (!Number.isFinite(value) || value < 0))) return 0;
  // An omitted endpoint is unbounded, but zero is an explicit dollar amount.
  const aMin = athleteMin ?? 0;
  const aMax = athleteMax ?? Infinity;
  const bMin = brandMin ?? 0;
  const bMax = brandMax ?? Infinity;
  if (aMin > aMax || bMin > bMax || Math.max(aMin, bMin) > Math.min(aMax, bMax)) return 0;
  // Incomplete ranges do not establish a confirmed agreement.
  return bounds.some(value => value == null) ? 50 : 100;
}

function opportunityMatch(
  athleteContracts: string[],
  athleteOpportunities: string[],
  brandContracts: string[],
  brandOpportunities: string[]
): number {
  const athleteAll = [...(athleteContracts || []), ...(athleteOpportunities || [])];
  const brandAll = [...(brandContracts || []), ...(brandOpportunities || [])];
  if (!athleteAll.length && !brandAll.length) return 100;
  if (!athleteAll.length || !brandAll.length) return 50;
  return jaccard(athleteAll, brandAll);
}

function audienceFitMatch(
  athleteTargetAudience: string[],
  athleteAudienceFit: number,
  brandTargetAudience: string[]
): number {
  const jacSim = jaccard(athleteTargetAudience, brandTargetAudience);
  const nudge = ((athleteAudienceFit - 50) / 50) * 20;
  return Math.max(0, Math.min(100, jacSim + nudge));
}

export function scoreMatch(athlete: AthleteProfile, brand: BrandProfile): ScoreResult {
  const breakdown: MatchBreakdown = {
    audienceFit: audienceFitMatch(athlete.targetAudience, athlete.audienceFit, brand.targetAudience),
    sport: sportMatch(athlete.sports, brand.interestAreas, brand.values),
    geography: geographyMatch(athlete.geographicFocus, brand.geographicFocus),
    values: jaccard(athlete.values, brand.values),
    budget: budgetMatch(athlete.budgetMin, athlete.budgetMax, brand.budgetMin, brand.budgetMax),
    opportunity: opportunityMatch(
      athlete.contractTypes,
      athlete.opportunityTypes,
      brand.contractTypes,
      brand.opportunityTypes
    )
  };
  const score =
    breakdown.audienceFit * 0.3 +
    breakdown.sport * 0.25 +
    breakdown.geography * 0.15 +
    breakdown.values * 0.15 +
    breakdown.budget * 0.1 +
    breakdown.opportunity * 0.05;
  return { score: breakdown.budget === 0 ? 0 : Math.round(score), breakdown };
}

export function explainMatch(
  athlete: AthleteProfile,
  brand: BrandProfile,
  breakdown: MatchBreakdown
): string {
  if (breakdown.budget === 0) return "Not eligible: budget ranges are invalid or do not overlap.";
  const criteria = [
    { name: "audience fit", score: breakdown.audienceFit },
    { name: "sports alignment", score: breakdown.sport },
    { name: "geographic focus", score: breakdown.geography },
    { name: "shared values", score: breakdown.values },
    { name: "budget compatibility", score: breakdown.budget },
    { name: "opportunity type fit", score: breakdown.opportunity }
  ].filter(c => c.name !== "budget compatibility" || breakdown.budget === 100)
    .sort((a, b) => b.score - a.score);

  const top1 = criteria[0];
  const top2 = criteria[1];
  let reason = "";
  if (top1.score >= 80) {
    reason = `Strong match on ${top1.name}`;
    if (top2.score >= 60) reason += ` and ${top2.name}`;
  } else if (top1.score >= 60) {
    reason = `Good fit on ${top1.name}`;
    if (top2.score >= 50) reason += ` and ${top2.name}`;
  } else {
    reason = `Potential opportunity aligned on ${top1.name}`;
  }

  let detail = "";
  if (top1.name === "audience fit") detail = `you both target ${brand.targetAudience[0] || "similar audiences"}`;
  else if (top1.name === "sports alignment") detail = `${brand.name} values ${athlete.sports[0] || "your sport"}`;
  else if (top1.name === "geographic focus") detail = `shared geographic focus in ${athlete.geographicFocus[0] || "your region"}`;
  else if (top1.name === "shared values") detail = `you share values around ${brand.values[0] || "community"}`;
  else if (top1.name === "budget compatibility") detail = `budget ranges are compatible`;
  else if (top1.name === "opportunity type fit") detail = `aligned on ${athlete.contractTypes[0] || "contract types"}`;

  const explanation = detail ? `${reason} — ${detail}.` : `${reason} for a potential partnership.`;
  return breakdown.budget === 50 ? `${explanation} Budget compatibility is unconfirmed.` : explanation;
}
