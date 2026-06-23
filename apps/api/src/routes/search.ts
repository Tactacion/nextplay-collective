import { Router, Request, Response } from 'express';
import { prisma } from '../db';
import { asyncHandler } from '../lib/errors';

const router = Router();

/**
 * GET /api/search
 * Global search across athletes and brands.
 * Query: q, type ("athlete"|"brand"|"all"), sport, geo, audienceMin, budgetMin, budgetMax, values
 * Response: { athletes: [], brands: [] }
 */
router.get(
  '/',
  asyncHandler(async (req: Request, res: Response) => {
    const {
      q,
      type = 'all',
      sport,
      geo,
      audienceMin,
      budgetMin,
      budgetMax,
      values,
    } = req.query;

    const athletes = [];
    const brands = [];

    const query = typeof q === 'string' ? q.trim().toLowerCase() : '';
    // Case-insensitive substring match across a profile's text + tag fields.
    const matchesQuery = (fields: (string | null | undefined)[], tags: string[][]): boolean => {
      if (!query) return true;
      const haystack = [
        ...fields.filter(Boolean).map((s) => (s as string).toLowerCase()),
        ...tags.flat().map((s) => s.toLowerCase()),
      ];
      return haystack.some((h) => h.includes(query));
    };

    // Build athlete search criteria
    if (type === 'athlete' || type === 'all') {
      const athleteWhere: Record<string, any> = {};

      if (sport) {
        athleteWhere.sports = { hasSome: [sport as string] };
      }

      if (geo) {
        athleteWhere.geographicFocus = { hasSome: [geo as string] };
      }

      if (audienceMin) {
        athleteWhere.audienceFit = { gte: parseInt(audienceMin as string, 10) };
      }

      if (budgetMin) {
        athleteWhere.budgetMin = { gte: parseInt(budgetMin as string, 10) };
      }

      if (budgetMax) {
        athleteWhere.budgetMax = { lte: parseInt(budgetMax as string, 10) };
      }

      if (values) {
        const valuesArray = (values as string).split(',');
        athleteWhere.values = { hasSome: valuesArray };
      }

      const foundAthletes = (
        await prisma.athleteProfile.findMany({
          where: athleteWhere,
          take: 100,
        })
      ).filter((a) =>
        matchesQuery(
          [a.name, a.bio, a.school],
          [a.sports, a.values, a.targetAudience, a.geographicFocus]
        )
      );

      // Strip sensitive demographics
      athletes.push(
        ...foundAthletes.map((a) => ({
          ...a,
          genderIdentityEnc: undefined,
          raceEnc: undefined,
          ethnicityEnc: undefined,
          demographicsConsent: undefined,
        }))
      );
    }

    // Build brand search criteria
    if (type === 'brand' || type === 'all') {
      const brandWhere: Record<string, any> = {};

      if (geo) {
        brandWhere.geographicFocus = { hasSome: [geo as string] };
      }

      if (budgetMin) {
        brandWhere.budgetMin = { gte: parseInt(budgetMin as string, 10) };
      }

      if (budgetMax) {
        brandWhere.budgetMax = { lte: parseInt(budgetMax as string, 10) };
      }

      if (values) {
        const valuesArray = (values as string).split(',');
        brandWhere.values = { hasSome: valuesArray };
      }

      const foundBrands = (
        await prisma.brandProfile.findMany({
          where: brandWhere,
          take: 100,
        })
      ).filter((b) =>
        matchesQuery(
          [b.name, b.description, b.industry, b.interestFreeText],
          [b.interestAreas, b.values, b.targetAudience, b.geographicFocus]
        )
      );

      brands.push(...foundBrands);
    }

    res.json({ athletes, brands });
  })
);

export default router;
