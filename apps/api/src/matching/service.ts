import { prisma } from '../db';
import { scoreMatch, explainMatch, Breakdown } from './engine';
import { MatchView } from '../types';
import { decryptField } from '../crypto';

/**
 * Compute all matches for a given athlete against all brands in the database.
 * Upserts Match rows (only if score >= 1).
 * Returns sorted MatchView array (desc by score).
 */
export async function computeMatchesForAthlete(athleteId: string): Promise<MatchView[]> {
  const athlete = await prisma.athleteProfile.findUnique({
    where: { id: athleteId },
  });

  if (!athlete) {
    throw new Error(`Athlete ${athleteId} not found`);
  }

  const brands = await prisma.brandProfile.findMany();
  const matches: MatchView[] = [];

  for (const brand of brands) {
    const { score, breakdown } = scoreMatch(athlete, brand);

    // Only persist score >= 1
    if (score >= 1) {
      const explanation = explainMatch(athlete, brand, breakdown);

      await prisma.match.upsert({
        where: {
          athleteId_brandId: {
            athleteId: athlete.id,
            brandId: brand.id,
          },
        },
        create: {
          athleteId: athlete.id,
          brandId: brand.id,
          score,
          breakdown: breakdown as unknown as object,
          explanation,
        },
        update: {
          score,
          breakdown: breakdown as unknown as object,
          explanation,
        },
      });

      matches.push({
        id: `${athlete.id}-${brand.id}`,
        score,
        explanation,
        breakdown,
        brand: {
          id: brand.id,
          name: brand.name,
          logoUrl: brand.logoUrl || undefined,
          industry: brand.industry || undefined,
          geographicFocus: brand.geographicFocus,
          values: brand.values,
          budgetMin: brand.budgetMin || undefined,
          budgetMax: brand.budgetMax || undefined,
        },
      });
    }
  }

  // Sort by score descending
  matches.sort((a, b) => b.score - a.score);
  return matches;
}

/**
 * Compute all matches for a given brand against all athletes in the database.
 * Upserts Match rows (only if score >= 1).
 * Returns sorted MatchView array (desc by score).
 */
export async function computeMatchesForBrand(brandId: string): Promise<MatchView[]> {
  const brand = await prisma.brandProfile.findUnique({
    where: { id: brandId },
  });

  if (!brand) {
    throw new Error(`Brand ${brandId} not found`);
  }

  const athletes = await prisma.athleteProfile.findMany();
  const matches: MatchView[] = [];

  for (const athlete of athletes) {
    const { score, breakdown } = scoreMatch(athlete, brand);

    // Only persist score >= 1
    if (score >= 1) {
      const explanation = explainMatch(athlete, brand, breakdown);

      await prisma.match.upsert({
        where: {
          athleteId_brandId: {
            athleteId: athlete.id,
            brandId: brand.id,
          },
        },
        create: {
          athleteId: athlete.id,
          brandId: brand.id,
          score,
          breakdown: breakdown as unknown as object,
          explanation,
        },
        update: {
          score,
          breakdown: breakdown as unknown as object,
          explanation,
        },
      });

      matches.push({
        id: `${athlete.id}-${brand.id}`,
        score,
        explanation,
        breakdown,
        athlete: {
          id: athlete.id,
          name: athlete.name,
          photoUrl: athlete.photoUrl || undefined,
          sports: athlete.sports,
          followers: athlete.followers,
          engagementRate: athlete.engagementRate,
          geographicFocus: athlete.geographicFocus,
          values: athlete.values,
        },
      });
    }
  }

  // Sort by score descending
  matches.sort((a, b) => b.score - a.score);
  return matches;
}

/**
 * Recompute all matches in the database.
 * Clears existing matches, then recomputes for all athletes/brands.
 * Returns count of matches created.
 */
export async function recomputeAll(): Promise<number> {
  // Clear all matches
  await prisma.match.deleteMany({});

  const athletes = await prisma.athleteProfile.findMany();
  let totalMatches = 0;

  for (const athlete of athletes) {
    const matches = await computeMatchesForAthlete(athlete.id);
    totalMatches += matches.length;
  }

  return totalMatches;
}

/**
 * Fetch persisted matches for an athlete from the database.
 * Returns MatchView array sorted by score (desc).
 */
export async function getMatchesForAthlete(athleteId: string): Promise<MatchView[]> {
  const matches = await prisma.match.findMany({
    where: { athleteId },
    include: {
      brand: true,
    },
    orderBy: { score: 'desc' },
  });

  return matches.map((m) => ({
    id: m.id,
    score: m.score,
    explanation: m.explanation,
    breakdown: m.breakdown as unknown as Breakdown,
    brand: {
      id: m.brand.id,
      name: m.brand.name,
      logoUrl: m.brand.logoUrl || undefined,
      industry: m.brand.industry || undefined,
      geographicFocus: m.brand.geographicFocus,
      values: m.brand.values,
      budgetMin: m.brand.budgetMin || undefined,
      budgetMax: m.brand.budgetMax || undefined,
    },
  }));
}

/**
 * Fetch persisted matches for a brand from the database.
 * Returns MatchView array sorted by score (desc).
 */
export async function getMatchesForBrand(brandId: string): Promise<MatchView[]> {
  const matches = await prisma.match.findMany({
    where: { brandId },
    include: {
      athlete: true,
    },
    orderBy: { score: 'desc' },
  });

  return matches.map((m) => ({
    id: m.id,
    score: m.score,
    explanation: m.explanation,
    breakdown: m.breakdown as unknown as Breakdown,
    athlete: {
      id: m.athlete.id,
      name: m.athlete.name,
      photoUrl: m.athlete.photoUrl || undefined,
      sports: m.athlete.sports,
      followers: m.athlete.followers,
      engagementRate: m.athlete.engagementRate,
      geographicFocus: m.athlete.geographicFocus,
      values: m.athlete.values,
    },
  }));
}
