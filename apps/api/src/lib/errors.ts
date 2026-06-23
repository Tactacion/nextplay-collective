import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';

/**
 * Standard API error class.
 */
export class ApiError extends Error {
  constructor(
    public status: number,
    public code: string,
    public message: string,
    public details?: unknown
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

/**
 * Wraps an async route handler to catch errors and pass to next().
 */
export function asyncHandler(fn: (req: Request, res: Response, next: NextFunction) => Promise<void>) {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

/**
 * Express error handler middleware.
 * Converts ApiError and other errors to JSON response with proper status.
 */
export function errorHandler(
  error: unknown,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  if (error instanceof ApiError) {
    const response: Record<string, unknown> = {
      error: {
        code: error.code,
        message: error.message,
      },
    };
    if (error.details && typeof error.details === 'object') {
      (response.error as Record<string, unknown>).details = error.details;
    }
    res.status(error.status).json(response);
    return;
  }

  // Fallback for unexpected errors
  console.error('Unhandled error:', error);
  res.status(500).json({
    error: {
      code: 'INTERNAL_SERVER_ERROR',
      message: 'An unexpected error occurred',
    },
  });
}

/**
 * 404 handler for unmatched routes.
 */
export function notFoundHandler(req: Request, res: Response): void {
  res.status(404).json({
    error: {
      code: 'NOT_FOUND',
      message: `Route ${req.method} ${req.path} not found`,
    },
  });
}
