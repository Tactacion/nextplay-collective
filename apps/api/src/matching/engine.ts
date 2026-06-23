import { AthleteProfile, BrandProfile } from '@prisma/client';

export interface Breakdown {
  audienceFit: number;
  sport: number;
  geography: number;
  values: number;
  budget: number;
  opportunity: number;
}

export interface ScoreResult {
  score: number;
  breakdown: Breakdown;
}

/**
 * Compute Jaccard similarity between two sets (0-100).
 * Case-insensitive, normalized to lowercase.
 */
function jaccard(a: string[], b: string[]): number {
  if (!a.length && !b.length) return 100;
  if (!a.length || !b.length) return 0;

  const setA = new Set(a.map(x => x.toLowerCase()));
  const setB = new Set(b.map(x => x.toLowerCase()));

  const intersection = new Set([...setA].filter(x => setB.has(x)));
  const union = new Set([...setA, ...setB]);

  if (union.size === 0) return 0;
  return Math.round((intersection.size / union.size) * 100);
}

/**
 * Check if athlete sports overlap with brand interests/values.
 * Returns 0-100 based on Jaccard similarity.
 */
function sportMatch(athleteSports: string[], brandInterests: string[], brandValues: string[]): number {
  const combined = [...(brandInterests || []), ...(brandValues || [])];
  if (!combined.length) return 50; // neutral
  return jaccard(athleteSports, combined);
}

/**
 * Geography matching with wildcard support.
 * Brand with "national" or "online" or empty geographicFocus = 70 (wildcard).
 * Otherwise, Jaccard overlap of geographicFocus tags.
 */
function geographyMatch(athleteGeo: string[], brandGeo: string[]): number {
  const brandGeoLower = (brandGeo || []).map(g => g.toLowerCase());

  // Wildcard check: brand has no geo (online/national)
  if (!brandGeo || brandGeo.length === 0) {
    return 70;
  }

  // Check for explicit wildcards
  if (brandGeoLower.includes('national') || brandGeoLower.includes('online')) {
    return 70;
  }

  return jaccard(athleteGeo, brandGeo);
}

/**
 * Budget range overlap logic.
 * Both ranges: overlap = 100, adjacent/partial = 60, none = 20.
 * One or both missing: 50 (neutral).
 */
function budgetMatch(
  athleteMin: number | null,
  athleteMax: number | null,
  brandMin: number | null,
  brandMax: number | null
): number {
  // If either side missing, neutral
  if (!athleteMin && !athleteMax) return 50;
  if (!brandMin && !brandMax) return 50;

  const aMin = athleteMin || 0;
  const aMax = athleteMax || Number.MAX_SAFE_INTEGER;
  const bMin = brandMin || 0;
  const bMax = brandMax || Number.MAX_SAFE_INTEGER;

  // Check for overlap
  const overlapStart = Math.max(aMin, bMin);
  const overlapEnd = Math.min(aMax, bMax);

  if (overlapStart <= overlapEnd) {
    // Full overlap
    return 100;
  }

  // Check for adjacency (gap <= 10% of either range)
  const aRange = aMax - aMin || 1;
  const bRange = bMax - bMin || 1;
  const gap = Math.min(Math.abs(aMin - bMax), Math.abs(bMin - aMax));
  const tolerance = Math.max(aRange * 0.1, bRange * 0.1);

  if (gap <= tolerance) {
    return 60; // adjacent / partial overlap
  }

  return 20; // no overlap, not adjacent
}

/**
 * Opportunity type overlap (Jaccard).
 * Includes contractTypes and opportunityTypes.
 */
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

/**
 * Audience fit: overlap of targetAudience arrays (Jaccard) × 100.
 * Also nudged by athlete's self-rated audienceFit (0-100).
 */
function audienceFitMatch(
  athleteTargetAudience: string[],
  athleteAudienceFit: number,
  brandTargetAudience: string[]
): number {
  const jacSim = jaccard(athleteTargetAudience, brandTargetAudience);

  // Nudge by athlete's audienceFit rating (0-100)
  // Nudge range: ±20 points max
  const nudge = ((athleteAudienceFit - 50) / 50) * 20;

  return Math.max(0, Math.min(100, jacSim + nudge));
}

/**
 * Compute match score between an athlete and a brand.
 * Returns { score: 0-100, breakdown: { audienceFit, sport, geography, values, budget, opportunity } }
 */
export function scoreMatch(athlete: AthleteProfile, brand: BrandProfile): ScoreResult {
  const breakdown: Breakdown = {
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
    ),
  };

  // Weighted sum
  const score =
    breakdown.audienceFit * 0.3 +
    breakdown.sport * 0.25 +
    breakdown.geography * 0.15 +
    breakdown.values * 0.15 +
    breakdown.budget * 0.1 +
    breakdown.opportunity * 0.05;

  return {
    score: Math.round(score),
    breakdown,
  };
}

/**
 * Generate a human-readable explanation of why the match scored as it did.
 * Names the top 1-2 criteria; tone is trust-building and friendly.
 */
export function explainMatch(athlete: AthleteProfile, brand: BrandProfile, breakdown: Breakdown): string {
  // Find top 2 criteria by score
  const criteria = [
    { name: 'audience fit', score: breakdown.audienceFit },
    { name: 'sports alignment', score: breakdown.sport },
    { name: 'geographic focus', score: breakdown.geography },
    { name: 'shared values', score: breakdown.values },
    { name: 'budget compatibility', score: breakdown.budget },
    { name: 'opportunity type fit', score: breakdown.opportunity },
  ].sort((a, b) => b.score - a.score);

  const top1 = criteria[0];
  const top2 = criteria[1];

  // Build explanation sentence
  let reason = '';

  if (top1.score >= 80) {
    reason = `Strong match on ${top1.name}`;
    if (top2.score >= 60) {
      reason += ` and ${top2.name}`;
    }
  } else if (top1.score >= 60) {
    reason = `Good fit on ${top1.name}`;
    if (top2.score >= 50) {
      reason += ` and ${top2.name}`;
    }
  } else {
    reason = `Potential opportunity aligned on ${top1.name}`;
  }

  // Add specific details based on top criterion
  let detail = '';
  if (top1.name === 'audience fit') {
    detail = `you both target ${brand.targetAudience[0] || 'similar audiences'}`;
  } else if (top1.name === 'sports alignment') {
    detail = `${brand.name} values ${athlete.sports[0] || 'your sport'}`;
  } else if (top1.name === 'geographic focus') {
    detail = `shared geographic focus in ${athlete.geographicFocus[0] || 'your region'}`;
  } else if (top1.name === 'shared values') {
    detail = `you share values around ${brand.values[0] || 'community'}`;
  } else if (top1.name === 'budget compatibility') {
    detail = `budget ranges are compatible`;
  } else if (top1.name === 'opportunity type fit') {
    detail = `aligned on ${athlete.contractTypes[0] || 'contract types'}`;
  }

  return detail
    ? `${reason} — ${detail}.`
    : `${reason} for a potential partnership.`;
}
