import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { prisma } from '../db';
import { requireAuth, requireRole } from '../auth/middleware';
import { validate } from '../lib/validate';
import { asyncHandler, ApiError } from '../lib/errors';
import { CampaignStatus } from '@prisma/client';

const router = Router();

// Zod schema for campaign creation
const campaignCreateSchema = z.object({
  brandId: z.string().min(1, 'Brand ID is required'),
  athleteId: z.string().optional(),
  name: z.string().min(1, 'Campaign name is required'),
  status: z.enum(['DRAFT', 'ACTIVE', 'PAUSED', 'COMPLETED', 'CANCELLED']).default('DRAFT'),
  budget: z.number().optional(),
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional(),
  notes: z.string().optional(),
});

// Zod schema for campaign update
const campaignUpdateSchema = z.object({
  athleteId: z.string().optional(),
  name: z.string().optional(),
  status: z.enum(['DRAFT', 'ACTIVE', 'PAUSED', 'COMPLETED', 'CANCELLED']).optional(),
  budget: z.number().optional(),
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional(),
  notes: z.string().optional(),
});

/**
 * GET /api/campaigns?brandId=
 * Get campaigns for a brand (requires auth).
 * Query: brandId
 * Response: { items: Campaign[] }
 */
router.get(
  '/',
  requireAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const { brandId } = req.query;

    if (!brandId) {
      throw new ApiError(400, 'VALIDATION_ERROR', 'brandId query parameter is required');
    }

    // Verify brand exists and user has permission
    const brand = await prisma.brandProfile.findUnique({
      where: { id: brandId as string },
      include: { user: true },
    });

    if (!brand) {
      throw new ApiError(404, 'NOT_FOUND', 'Brand not found');
    }

    // User must be brand owner or ADMIN
    if (brand.userId !== req.user?.id && req.user?.role !== 'ADMIN') {
      throw new ApiError(403, 'FORBIDDEN', 'You do not have permission to view these campaigns');
    }

    const campaigns = await prisma.campaign.findMany({
      where: { brandId: brandId as string },
      orderBy: { createdAt: 'desc' },
    });

    res.json({ items: campaigns });
  })
);

/**
 * POST /api/campaigns
 * Create a new campaign (brand role required).
 * Body: { brandId, athleteId?, name, status?, budget?, startDate?, endDate?, notes? }
 * Response: { campaign }
 */
router.post(
  '/',
  requireAuth,
  requireRole('BRAND'),
  asyncHandler(async (req: Request, res: Response) => {
    const payload = validate<z.infer<typeof campaignCreateSchema>>(campaignCreateSchema, req.body);

    // Verify brand exists and user owns it
    const brand = await prisma.brandProfile.findUnique({
      where: { id: payload.brandId },
      include: { user: true },
    });

    if (!brand) {
      throw new ApiError(404, 'NOT_FOUND', 'Brand not found');
    }

    if (brand.userId !== req.user?.id) {
      throw new ApiError(403, 'FORBIDDEN', 'You do not have permission to create campaigns for this brand');
    }

    // Create campaign
    const campaign = await prisma.campaign.create({
      data: {
        brandId: payload.brandId,
        athleteId: payload.athleteId,
        name: payload.name,
        status: (payload.status as CampaignStatus) || 'DRAFT',
        budget: payload.budget,
        startDate: payload.startDate ? new Date(payload.startDate) : null,
        endDate: payload.endDate ? new Date(payload.endDate) : null,
        notes: payload.notes,
      },
    });

    res.status(201).json({ campaign });
  })
);

/**
 * PUT /api/campaigns/:id
 * Update a campaign (brand owner required).
 * Response: { campaign }
 */
router.put(
  '/:id',
  requireAuth,
  requireRole('BRAND'),
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const payload = validate<z.infer<typeof campaignUpdateSchema>>(campaignUpdateSchema, req.body);

    // Verify campaign exists and user owns the brand
    const campaign = await prisma.campaign.findUnique({
      where: { id },
      include: { brand: true },
    });

    if (!campaign) {
      throw new ApiError(404, 'NOT_FOUND', 'Campaign not found');
    }

    if (campaign.brand.userId !== req.user?.id) {
      throw new ApiError(403, 'FORBIDDEN', 'You do not have permission to update this campaign');
    }

    // Update campaign
    const updated = await prisma.campaign.update({
      where: { id },
      data: {
        athleteId: payload.athleteId,
        name: payload.name,
        status: payload.status as CampaignStatus,
        budget: payload.budget,
        startDate: payload.startDate ? new Date(payload.startDate) : undefined,
        endDate: payload.endDate ? new Date(payload.endDate) : undefined,
        notes: payload.notes,
      },
    });

    res.json({ campaign: updated });
  })
);

export default router;
