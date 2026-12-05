import { prisma } from '../db';
import { scoreMatch, explainMatch } from './engine';
import { MatchView } from '../types';

/** Exclude only provably incompatible bounds; missing endpoints remain candidates. */
function budgetCandidates(profile: { budgetMin: number | null; budgetMax: number | null }) {
  return {
    AND: [
      ...(profile.budgetMin == null ? [] : [{ OR: [{ budgetMax: null }, { budgetMax: { gte: profile.budgetMin } }] }]),
      ...(profile.budgetMax == null ? [] : [{ OR: [{ budgetMin: null }, { budgetMin: { lte: profile.budgetMax } }] }]),
    ],
  };
}

/**
 * Compute all matches for a given athlete against all brands in the database.
 * Optionally upserts eligible Match rows; read paths do not write.
 * Returns sorted MatchView array (desc by score).
 */
export async function computeMatchesForAthlete(athleteId: string, persist = true, db = prisma): Promise<MatchView[]> {
  const athlete = await db.athleteProfile.findUnique({
    where: { id: athleteId },
  });

  if (!athlete) {
    throw new Error(`Athlete ${athleteId} not found`);
  }

  const brands = await db.brandProfile.findMany({ where: budgetCandidates(athlete) });
  const matches: MatchView[] = [];

  for (const brand of brands) {
    const { score, breakdown } = scoreMatch(athlete, brand);

    // Only persist score >= 1
    if (score >= 1) {
      const explanation = explainMatch(athlete, brand, breakdown);

      if (persist) await db.match.upsert({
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
          budgetMin: brand.budgetMin ?? undefined,
          budgetMax: brand.budgetMax ?? undefined,
        },
      });
    }
  }

  // Deterministic ordering for equal scores.
  matches.sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
  return matches;
}

/**
 * Compute all matches for a given brand against all athletes in the database.
 * Optionally upserts eligible Match rows; read paths do not write.
 * Returns sorted MatchView array (desc by score).
 */
export async function computeMatchesForBrand(brandId: string, persist = true, db = prisma): Promise<MatchView[]> {
  const brand = await db.brandProfile.findUnique({
    where: { id: brandId },
  });

  if (!brand) {
    throw new Error(`Brand ${brandId} not found`);
  }

  const athletes = await db.athleteProfile.findMany({ where: budgetCandidates(brand) });
  const matches: MatchView[] = [];

  for (const athlete of athletes) {
    const { score, breakdown } = scoreMatch(athlete, brand);

    // Only persist score >= 1
    if (score >= 1) {
      const explanation = explainMatch(athlete, brand, breakdown);

      if (persist) await db.match.upsert({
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

  // Deterministic ordering for equal scores.
  matches.sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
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

/** Recompute from current profiles instead of trusting stale persisted scores. */
export async function getMatchesForAthlete(athleteId: string, db = prisma): Promise<MatchView[]> {
  return computeMatchesForAthlete(athleteId, false, db);
}

/** Read-only matching against current profiles. */
export async function getMatchesForBrand(brandId: string, db = prisma): Promise<MatchView[]> {
  return computeMatchesForBrand(brandId, false, db);
}
