import { Request, Response, NextFunction } from 'express';
import { verifyToken, TokenPayload } from './jwt';
import { ApiError } from '../lib/errors';

// Extend Express Request type to include user
declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        role: string;
        email: string;
      };
    }
  }
}

/**
 * Extract Bearer token from Authorization header.
 */
function extractToken(authHeader?: string): string | null {
  if (!authHeader) {
    return null;
  }

  const parts = authHeader.split(' ');
  if (parts.length !== 2 || parts[0].toLowerCase() !== 'bearer') {
    return null;
  }

  return parts[1];
}

/**
 * Middleware: Parse and verify Bearer JWT. Attaches user to req.user.
 * Throws 401 if token absent or invalid.
 */
export function requireAuth(req: Request, res: Response, next: NextFunction): void {
  const token = extractToken(req.headers.authorization);

  if (!token) {
    throw new ApiError(401, 'UNAUTHORIZED', 'Missing or invalid authorization header');
  }

  try {
    const payload = verifyToken(token);
    req.user = {
      id: payload.sub,
      role: payload.role,
      email: payload.email,
    };
    next();
  } catch (error) {
    throw new ApiError(401, 'UNAUTHORIZED', 'Invalid or expired token');
  }
}

/**
 * Middleware: Optionally parse Bearer JWT if present.
 * Does not throw if token is absent; only throws if token is invalid/expired.
 */
export function optionalAuth(req: Request, res: Response, next: NextFunction): void {
  const token = extractToken(req.headers.authorization);

  if (!token) {
    next();
    return;
  }

  try {
    const payload = verifyToken(token);
    req.user = {
      id: payload.sub,
      role: payload.role,
      email: payload.email,
    };
  } catch (error) {
    throw new ApiError(401, 'UNAUTHORIZED', 'Invalid or expired token');
  }

  next();
}

/**
 * Middleware: Check that authenticated user has one of the specified roles.
 * Throws 401 if not authenticated, 403 if role does not match.
 */
export function requireRole(...roles: string[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      throw new ApiError(401, 'UNAUTHORIZED', 'Authentication required');
    }

    if (!roles.includes(req.user.role)) {
      throw new ApiError(403, 'FORBIDDEN', `Required one of: ${roles.join(', ')}`);
    }

    next();
  };
}
