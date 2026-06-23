import { Router, Request, Response } from 'express';
import { prisma } from '../db';
import { computeMatchesForAthlete, computeMatchesForBrand, recomputeAll, getMatchesForAthlete, getMatchesForBrand } from '../matching/service';
import { requireAuth, requireRole } from '../auth/middleware';
import { asyncHandler, ApiError } from '../lib/errors';

const router = Router();

/**
 * GET /api/matches/athlete/:athleteId
 * Get matches for an athlete (fetches persisted matches, recomputes if none exist).
 * Response: { items: MatchView[] }
 */
router.get(
  '/athlete/:athleteId',
  asyncHandler(async (req: Request, res: Response) => {
    const { athleteId } = req.params;

    // Verify athlete exists
    const athlete = await prisma.athleteProfile.findUnique({
      where: { id: athleteId },
    });

    if (!athlete) {
      throw new ApiError(404, 'NOT_FOUND', 'Athlete not found');
    }

    // Get existing matches
    let matches = await getMatchesForAthlete(athleteId);

    // If none exist, recompute
    if (matches.length === 0) {
      matches = await computeMatchesForAthlete(athleteId);
    }

    res.json({ items: matches });
  })
);

/**
 * GET /api/matches/brand/:brandId
 * Get matches for a brand (fetches persisted matches, recomputes if none exist).
 * Response: { items: MatchView[] }
 */
router.get(
  '/brand/:brandId',
  asyncHandler(async (req: Request, res: Response) => {
    const { brandId } = req.params;

    // Verify brand exists
    const brand = await prisma.brandProfile.findUnique({
      where: { id: brandId },
    });

    if (!brand) {
      throw new ApiError(404, 'NOT_FOUND', 'Brand not found');
    }

    // Get existing matches
    let matches = await getMatchesForBrand(brandId);

    // If none exist, recompute
    if (matches.length === 0) {
      matches = await computeMatchesForBrand(brandId);
    }

    res.json({ items: matches });
  })
);

/**
 * POST /api/matches/recompute
 * Recompute all matches (admin only).
 * Response: { count: number }
 */
router.post(
  '/recompute',
  requireAuth,
  requireRole('ADMIN'),
  asyncHandler(async (req: Request, res: Response) => {
    const count = await recomputeAll();
    res.json({ count });
  })
);

export default router;
