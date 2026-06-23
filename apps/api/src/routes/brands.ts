import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { prisma } from '../db';
import { requireAuth, optionalAuth, requireRole } from '../auth/middleware';
import { validate } from '../lib/validate';
import { asyncHandler, ApiError } from '../lib/errors';
import { ContractType, OpportunityType } from '@prisma/client';

const router = Router();

// Zod schema for brand update
const brandUpdateSchema = z.object({
  name: z.string().optional(),
  logoUrl: z.string().url('Invalid URL format').optional(),
  description: z.string().optional(),
  industry: z.string().optional(),
  campaignGoal: z.string().optional(),
  targetAudience: z.array(z.string()).optional(),
  geographicFocus: z.array(z.string()).optional(),
  interestAreas: z.array(z.string()).optional(),
  interestFreeText: z.string().optional(),
  values: z.array(z.string()).optional(),
  contractTypes: z.array(z.string()).optional(),
  opportunityTypes: z.array(z.string()).optional(),
  budgetMin: z.number().optional(),
  budgetMax: z.number().optional(),
});

/**
 * GET /api/brands
 * List brands with optional filtering.
 * Query: geo, values, budgetMin, q, take, skip
 * Response: { items: BrandProfile[], total: number }
 */
router.get(
  '/',
  optionalAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const { geo, values, budgetMin, q, take = '20', skip = '0' } = req.query;

    const takeNum = Math.min(parseInt(take as string, 10) || 20, 100);
    const skipNum = parseInt(skip as string, 10) || 0;

    // Build where clause
    const where: Record<string, any> = {};

    if (geo) {
      where.geographicFocus = { hasSome: [geo as string] };
    }

    if (values) {
      const valuesArray = (values as string).split(',');
      where.values = { hasSome: valuesArray };
    }

    if (budgetMin) {
      where.budgetMin = { gte: parseInt(budgetMin as string, 10) };
    }

    if (q) {
      where.OR = [
        { name: { contains: q as string, mode: 'insensitive' } },
        { description: { contains: q as string, mode: 'insensitive' } },
        { industry: { contains: q as string, mode: 'insensitive' } },
      ];
    }

    // Fetch brands
    const [brands, total] = await Promise.all([
      prisma.brandProfile.findMany({
        where,
        take: takeNum,
        skip: skipNum,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.brandProfile.count({ where }),
    ]);

    res.json({ items: brands, total });
  })
);

/**
 * GET /api/brands/:id
 * Get a single brand by ID (public profile).
 * Response: BrandProfile
 */
router.get(
  '/:id',
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    const brand = await prisma.brandProfile.findUnique({
      where: { id },
    });

    if (!brand) {
      throw new ApiError(404, 'NOT_FOUND', 'Brand not found');
    }

    res.json(brand);
  })
);

/**
 * PUT /api/brands/:id
 * Update a brand profile (owner or ADMIN).
 * Requires authentication.
 * Response: updated BrandProfile
 */
router.put(
  '/:id',
  requireAuth,
  asyncHandler(async (req: Request, res: Response) => {
    if (!req.user) {
      throw new ApiError(401, 'UNAUTHORIZED', 'User not authenticated');
    }

    const { id } = req.params;
    const payload = validate<z.infer<typeof brandUpdateSchema>>(brandUpdateSchema, req.body);

    // Check permissions: owner or ADMIN
    const brand = await prisma.brandProfile.findUnique({
      where: { id },
      include: { user: true },
    });

    if (!brand) {
      throw new ApiError(404, 'NOT_FOUND', 'Brand not found');
    }

    if (brand.userId !== req.user.id && req.user.role !== 'ADMIN') {
      throw new ApiError(403, 'FORBIDDEN', 'You do not have permission to update this brand');
    }

    // Update brand - cast enum arrays
    const updateData = { ...payload } as any;
    if ((payload as any).contractTypes) {
      updateData.contractTypes = (payload as any).contractTypes as ContractType[];
    }
    if ((payload as any).opportunityTypes) {
      updateData.opportunityTypes = (payload as any).opportunityTypes as OpportunityType[];
    }
    const updated = await prisma.brandProfile.update({
      where: { id },
      data: updateData,
    });

    res.json(updated);
  })
);

export default router;
