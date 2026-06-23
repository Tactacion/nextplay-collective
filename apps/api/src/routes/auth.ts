import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { prisma } from '../db';
import { hashPassword, comparePassword } from '../auth/password';
import { signToken } from '../auth/jwt';
import { requireAuth } from '../auth/middleware';
import { validate } from '../lib/validate';
import { asyncHandler, ApiError } from '../lib/errors';
import { Role } from '@prisma/client';

const router = Router();

// Zod schemas
const registerSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  role: z.enum(['ATHLETE', 'BRAND'], {
    errorMap: () => ({ message: 'Role must be ATHLETE or BRAND' }),
  }),
});

const loginSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(1, 'Password is required'),
});

/**
 * POST /api/auth/register
 * Create a new user account.
 * Body: { email, password, role: "ATHLETE"|"BRAND" }
 * Response: { token, user: { id, email, role } }
 */
router.post(
  '/register',
  asyncHandler(async (req: Request, res: Response) => {
    const payload = validate(registerSchema, req.body) as z.infer<typeof registerSchema>;

    // Check if user already exists
    const existing = await prisma.user.findUnique({
      where: { email: payload.email },
    });

    if (existing) {
      throw new ApiError(400, 'EMAIL_ALREADY_EXISTS', 'An account with this email already exists');
    }

    // Hash password
    const passwordHash = await hashPassword(payload.password);

    // Create user
    const user = await prisma.user.create({
      data: {
        email: payload.email,
        passwordHash,
        role: payload.role as Role,
      },
    });

    // Generate token
    const token = signToken({
      sub: user.id,
      role: user.role,
      email: user.email,
    });

    res.status(201).json({
      token,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
      },
    });
  })
);

/**
 * POST /api/auth/login
 * Authenticate user and return JWT token.
 * Body: { email, password }
 * Response: { token, user: { id, email, role } }
 */
router.post(
  '/login',
  asyncHandler(async (req: Request, res: Response) => {
    const payload = validate(loginSchema, req.body) as z.infer<typeof loginSchema>;

    // Find user
    const user = await prisma.user.findUnique({
      where: { email: payload.email },
    });

    if (!user) {
      throw new ApiError(401, 'INVALID_CREDENTIALS', 'Invalid email or password');
    }

    // Compare password
    const passwordValid = await comparePassword(payload.password, user.passwordHash);
    if (!passwordValid) {
      throw new ApiError(401, 'INVALID_CREDENTIALS', 'Invalid email or password');
    }

    // Generate token
    const token = signToken({
      sub: user.id,
      role: user.role,
      email: user.email,
    });

    res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
      },
    });
  })
);

/**
 * GET /api/auth/me
 * Get current authenticated user's profile.
 * Requires Bearer token.
 * Response: { user: { id, email, role }, profile?: { athlete|brand profile } }
 */
router.get(
  '/me',
  requireAuth,
  asyncHandler(async (req: Request, res: Response) => {
    if (!req.user) {
      throw new ApiError(401, 'UNAUTHORIZED', 'User not authenticated');
    }

    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      include: {
        athlete: true,
        brand: true,
      },
    });

    if (!user) {
      throw new ApiError(404, 'NOT_FOUND', 'User not found');
    }

    res.json({
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
      },
      profile: user.athlete || user.brand || null,
    });
  })
);

export default router;
