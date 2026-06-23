import { Router, Request, Response } from 'express';
import { prisma } from '../db';
import { decryptField } from '../crypto';
import { getMatchesForAthlete, getMatchesForBrand } from '../matching/service';
import { requireAuth, requireRole } from '../auth/middleware';
import { asyncHandler, ApiError } from '../lib/errors';

const router = Router();

/**
 * GET /api/dashboard/athlete/:id
 * Get athlete dashboard with profile, matches, analytics, and submissions.
 * Requires auth (owner or ADMIN).
 * Response: { profile, matches, analytics, submissions }
 */
router.get(
  '/athlete/:id',
  requireAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    // Check permissions: owner or ADMIN
    if (id !== req.user?.id && req.user?.role !== 'ADMIN') {
      const athlete = await prisma.athleteProfile.findUnique({
        where: { id },
        include: { user: true },
      });

      if (athlete?.userId !== req.user?.id && req.user?.role !== 'ADMIN') {
        throw new ApiError(403, 'FORBIDDEN', 'You do not have permission to view this dashboard');
      }
    }

    // Fetch athlete profile
    const athlete = await prisma.athleteProfile.findUnique({
      where: { id },
      include: { user: true },
    });

    if (!athlete) {
      throw new ApiError(404, 'NOT_FOUND', 'Athlete not found');
    }

    // Decrypt demographics if consented
    let profile: any = { ...athlete };
    if (athlete.demographicsConsent) {
      profile.genderIdentity = decryptField(athlete.genderIdentityEnc);
      profile.race = decryptField(athlete.raceEnc);
      profile.ethnicity = decryptField(athlete.ethnicityEnc);
    }
    // Remove encrypted fields from response
    delete profile.genderIdentityEnc;
    delete profile.raceEnc;
    delete profile.ethnicityEnc;

    // Fetch matches
    const matches = await getMatchesForAthlete(id);

    // Build analytics
    const analytics = {
      followers: athlete.followers,
      engagementRate: athlete.engagementRate,
      audienceFit: athlete.audienceFit,
      matchCount: matches.length,
      topScore: matches.length > 0 ? matches[0].score : 0,
    };

    // Fetch interest submissions (all recent athlete submissions)
    const submissions = await prisma.interestSubmission.findMany({
      where: {
        type: 'ATHLETE',
      },
      orderBy: { createdAt: 'desc' },
      take: 10,
    });

    res.json({
      profile,
      matches,
      analytics,
      submissions,
    });
  })
);

/**
 * GET /api/dashboard/brand/:id
 * Get brand dashboard with profile, matches, and campaigns.
 * Requires auth (owner or ADMIN).
 * Response: { profile, matches, campaigns }
 */
router.get(
  '/brand/:id',
  requireAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    // Check permissions: owner or ADMIN
    const brand = await prisma.brandProfile.findUnique({
      where: { id },
      include: { user: true },
    });

    if (!brand) {
      throw new ApiError(404, 'NOT_FOUND', 'Brand not found');
    }

    if (brand.userId !== req.user?.id && req.user?.role !== 'ADMIN') {
      throw new ApiError(403, 'FORBIDDEN', 'You do not have permission to view this dashboard');
    }

    // Fetch matches
    const matches = await getMatchesForBrand(id);

    // Fetch campaigns
    const campaigns = await prisma.campaign.findMany({
      where: { brandId: id },
      include: {
        athlete: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({
      profile: brand,
      matches,
      campaigns,
    });
  })
);

export default router;
