import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { prisma } from '../db';
import { encryptField } from '../crypto';
import { hashPassword } from '../auth/password';
import { signToken } from '../auth/jwt';
import { computeMatchesForAthlete, computeMatchesForBrand } from '../matching/service';
import { validate } from '../lib/validate';
import { asyncHandler, ApiError } from '../lib/errors';
import { AthleteForm, BrandForm, Role } from '../types';
import { Prisma } from '@prisma/client';

const router = Router();

// Zod schemas
const athleteFormSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email format').optional(),
  password: z.string().min(8, 'Password must be at least 8 characters').optional(),
  photoUrl: z.string().url('Invalid URL format').optional(),
  bio: z.string().optional(),
  school: z.string().optional(),
  sports: z.array(z.string()).min(1, 'At least one sport is required'),
  degrees: z.array(z.string()).default([]),
  values: z.array(z.string()).default([]),
  geographicFocus: z.array(z.string()).default([]),
  targetAudience: z.array(z.string()).default([]),
  contractTypes: z.array(z.string()).default([]),
  opportunityTypes: z.array(z.string()).default([]),
  audienceFit: z.number().min(0).max(100).default(50),
  followers: z.number().min(0).default(0),
  engagementRate: z.number().min(0).max(100).default(0),
  incomeRange: z.string().optional(),
  budgetMin: z.number().optional(),
  budgetMax: z.number().optional(),
  demographicsConsent: z.boolean().default(false),
  genderIdentity: z.string().optional(),
  race: z.string().optional(),
  ethnicity: z.string().optional(),
});

const brandFormSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email format').optional(),
  password: z.string().min(8, 'Password must be at least 8 characters').optional(),
  logoUrl: z.string().url('Invalid URL format').optional(),
  description: z.string().optional(),
  industry: z.string().optional(),
  campaignGoal: z.string().optional(),
  targetAudience: z.array(z.string()).default([]),
  geographicFocus: z.array(z.string()).default([]),
  interestAreas: z.array(z.string()).default([]),
  interestFreeText: z.string().optional(),
  values: z.array(z.string()).default([]),
  contractTypes: z.array(z.string()).default([]),
  opportunityTypes: z.array(z.string()).default([]),
  budgetMin: z.number().optional(),
  budgetMax: z.number().optional(),
});

/**
 * POST /api/forms/athlete
 * Create an athlete profile from interest form.
 * Optionally creates a User account if password is provided.
 * Computes matches and returns { athlete, matches }.
 */
router.post(
  '/athlete',
  asyncHandler(async (req: Request, res: Response) => {
    const payload = validate(athleteFormSchema, req.body) as AthleteForm;

    // Check if email already exists (if provided)
    let userId: string | null = null;
    if (payload.email && payload.password) {
      const existing = await prisma.user.findUnique({
        where: { email: payload.email },
      });
      if (existing) {
        throw new ApiError(400, 'EMAIL_ALREADY_EXISTS', 'An account with this email already exists');
      }

      // Create user account
      const passwordHash = await hashPassword(payload.password);
      const user = await prisma.user.create({
        data: {
          email: payload.email,
          passwordHash,
          role: 'ATHLETE',
        },
      });
      userId = user.id;
    }

    // Encrypt demographics if consented
    const genderIdentityEnc = payload.demographicsConsent && payload.genderIdentity
      ? encryptField(payload.genderIdentity)
      : null;
    const raceEnc = payload.demographicsConsent && payload.race
      ? encryptField(payload.race)
      : null;
    const ethnicityEnc = payload.demographicsConsent && payload.ethnicity
      ? encryptField(payload.ethnicity)
      : null;

    // Create athlete profile
    const athlete = await prisma.athleteProfile.create({
      data: {
        userId,
        name: payload.name,
        photoUrl: payload.photoUrl,
        bio: payload.bio,
        school: payload.school,
        sports: payload.sports,
        degrees: payload.degrees,
        values: payload.values,
        geographicFocus: payload.geographicFocus,
        targetAudience: payload.targetAudience,
        contractTypes: payload.contractTypes,
        opportunityTypes: payload.opportunityTypes,
        audienceFit: payload.audienceFit,
        followers: payload.followers,
        engagementRate: payload.engagementRate,
        incomeRange: payload.incomeRange,
        budgetMin: payload.budgetMin,
        budgetMax: payload.budgetMax,
        demographicsConsent: payload.demographicsConsent,
        genderIdentityEnc,
        raceEnc,
        ethnicityEnc,
      },
    });

    // Record interest submission
    await prisma.interestSubmission.create({
      data: {
        type: 'ATHLETE',
        payload: payload as unknown as Prisma.InputJsonValue,
      },
    });

    // Compute matches
    const matches = await computeMatchesForAthlete(athlete.id);

    res.status(201).json({
      athlete,
      matches,
    });
  })
);

/**
 * POST /api/forms/brand
 * Create a brand profile from interest form.
 * Optionally creates a User account if password is provided.
 * Computes matches and returns { brand, matches }.
 */
router.post(
  '/brand',
  asyncHandler(async (req: Request, res: Response) => {
    const payload = validate(brandFormSchema, req.body) as BrandForm;

    // Check if email already exists (if provided)
    let userId: string | null = null;
    if (payload.email && payload.password) {
      const existing = await prisma.user.findUnique({
        where: { email: payload.email },
      });
      if (existing) {
        throw new ApiError(400, 'EMAIL_ALREADY_EXISTS', 'An account with this email already exists');
      }

      // Create user account
      const passwordHash = await hashPassword(payload.password);
      const user = await prisma.user.create({
        data: {
          email: payload.email,
          passwordHash,
          role: 'BRAND',
        },
      });
      userId = user.id;
    }

    // Create brand profile
    const brand = await prisma.brandProfile.create({
      data: {
        userId,
        name: payload.name,
        logoUrl: payload.logoUrl,
        description: payload.description,
        industry: payload.industry,
        campaignGoal: payload.campaignGoal,
        targetAudience: payload.targetAudience,
        geographicFocus: payload.geographicFocus,
        interestAreas: payload.interestAreas,
        interestFreeText: payload.interestFreeText,
        values: payload.values,
        contractTypes: payload.contractTypes,
        opportunityTypes: payload.opportunityTypes,
        budgetMin: payload.budgetMin,
        budgetMax: payload.budgetMax,
      },
    });

    // Record interest submission
    await prisma.interestSubmission.create({
      data: {
        type: 'BRAND',
        payload: payload as unknown as Prisma.InputJsonValue,
      },
    });

    // Compute matches
    const matches = await computeMatchesForBrand(brand.id);

    res.status(201).json({
      brand,
      matches,
    });
  })
);

export default router;
