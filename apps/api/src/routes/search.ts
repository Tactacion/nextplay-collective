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

    // Build athlete search criteria
    if (type === 'athlete' || type === 'all') {
      const athleteWhere: Record<string, any> = {};

      if (q) {
        athleteWhere.OR = [
          { name: { contains: q as string, mode: 'insensitive' } },
          { bio: { contains: q as string, mode: 'insensitive' } },
          { school: { contains: q as string, mode: 'insensitive' } },
        ];
      }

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

      const foundAthletes = await prisma.athleteProfile.findMany({
        where: athleteWhere,
        take: 50,
      });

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

      if (q) {
        brandWhere.OR = [
          { name: { contains: q as string, mode: 'insensitive' } },
          { description: { contains: q as string, mode: 'insensitive' } },
          { industry: { contains: q as string, mode: 'insensitive' } },
        ];
      }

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

      const foundBrands = await prisma.brandProfile.findMany({
        where: brandWhere,
        take: 50,
      });

      brands.push(...foundBrands);
    }

    res.json({ athletes, brands });
  })
);

export default router;
