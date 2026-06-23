import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { prisma } from '../db';
import { requireAuth, optionalAuth, requireRole } from '../auth/middleware';
import { validate } from '../lib/validate';
import { asyncHandler, ApiError } from '../lib/errors';
import { ContractType, OpportunityType } from '@prisma/client';

const router = Router();

// Zod schema for athlete update
const athleteUpdateSchema = z.object({
  name: z.string().optional(),
  photoUrl: z.string().url('Invalid URL format').optional(),
  bio: z.string().optional(),
  school: z.string().optional(),
  sports: z.array(z.string()).optional(),
  degrees: z.array(z.string()).optional(),
  values: z.array(z.string()).optional(),
  geographicFocus: z.array(z.string()).optional(),
  targetAudience: z.array(z.string()).optional(),
  contractTypes: z.array(z.string()).optional(),
  opportunityTypes: z.array(z.string()).optional(),
  audienceFit: z.number().min(0).max(100).optional(),
  followers: z.number().min(0).optional(),
  engagementRate: z.number().min(0).max(100).optional(),
  incomeRange: z.string().optional(),
  budgetMin: z.number().optional(),
  budgetMax: z.number().optional(),
});

/**
 * GET /api/athletes
 * List athletes with optional filtering.
 * Query: sport, geo, audienceMin, budgetMin, values, q, take, skip
 * Response: { items: AthleteProfile[], total: number }
 */
router.get(
  '/',
  optionalAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const { sport, geo, audienceMin, budgetMin, values, q, take = '20', skip = '0' } = req.query;

    const takeNum = Math.min(parseInt(take as string, 10) || 20, 100);
    const skipNum = parseInt(skip as string, 10) || 0;

    // Build where clause
    const where: Record<string, any> = {};

    if (sport) {
      where.sports = { hasSome: [sport as string] };
    }

    if (geo) {
      where.geographicFocus = { hasSome: [geo as string] };
    }

    if (audienceMin) {
      where.audienceFit = { gte: parseInt(audienceMin as string, 10) };
    }

    if (budgetMin) {
      where.budgetMin = { gte: parseInt(budgetMin as string, 10) };
    }

    if (values) {
      const valuesArray = (values as string).split(',');
      where.values = { hasSome: valuesArray };
    }

    if (q) {
      where.OR = [
        { name: { contains: q as string, mode: 'insensitive' } },
        { bio: { contains: q as string, mode: 'insensitive' } },
        { school: { contains: q as string, mode: 'insensitive' } },
      ];
    }

    // Fetch athletes
    const [athletes, total] = await Promise.all([
      prisma.athleteProfile.findMany({
        where,
        take: takeNum,
        skip: skipNum,
        orderBy: { followers: 'desc' },
      }),
      prisma.athleteProfile.count({ where }),
    ]);

    // Strip sensitive demographics
    const items = athletes.map((a) => ({
      ...a,
      genderIdentityEnc: undefined,
      raceEnc: undefined,
      ethnicityEnc: undefined,
      demographicsConsent: undefined,
    }));

    res.json({ items, total });
  })
);

/**
 * GET /api/athletes/:id
 * Get a single athlete by ID (public profile, no sensitive demographics).
 * Response: AthleteProfile (without encrypted demographic fields)
 */
router.get(
  '/:id',
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    const athlete = await prisma.athleteProfile.findUnique({
      where: { id },
    });

    if (!athlete) {
      throw new ApiError(404, 'NOT_FOUND', 'Athlete not found');
    }

    // Strip sensitive demographics
    const { genderIdentityEnc, raceEnc, ethnicityEnc, demographicsConsent, ...safe } = athlete;

    res.json(safe);
  })
);

/**
 * PUT /api/athletes/:id
 * Update an athlete profile (owner or ADMIN).
 * Requires authentication.
 * Response: updated AthleteProfile
 */
router.put(
  '/:id',
  requireAuth,
  asyncHandler(async (req: Request, res: Response) => {
    if (!req.user) {
      throw new ApiError(401, 'UNAUTHORIZED', 'User not authenticated');
    }

    const { id } = req.params;
    const payload = validate<z.infer<typeof athleteUpdateSchema>>(athleteUpdateSchema, req.body);

    // Check permissions: owner or ADMIN
    const athlete = await prisma.athleteProfile.findUnique({
      where: { id },
      include: { user: true },
    });

    if (!athlete) {
      throw new ApiError(404, 'NOT_FOUND', 'Athlete not found');
    }

    if (athlete.userId !== req.user.id && req.user.role !== 'ADMIN') {
      throw new ApiError(403, 'FORBIDDEN', 'You do not have permission to update this athlete');
    }

    // Update athlete - cast enum arrays
    const updateData = { ...payload } as any;
    if ((payload as any).contractTypes) {
      updateData.contractTypes = (payload as any).contractTypes as ContractType[];
    }
    if ((payload as any).opportunityTypes) {
      updateData.opportunityTypes = (payload as any).opportunityTypes as OpportunityType[];
    }
    const updated = await prisma.athleteProfile.update({
      where: { id },
      data: updateData,
    });

    // Strip sensitive demographics
    const { genderIdentityEnc, raceEnc, ethnicityEnc, demographicsConsent, ...safe } = updated;

    res.json(safe);
  })
);

export default router;
