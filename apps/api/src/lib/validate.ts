import { ZodSchema, ZodError } from 'zod';
import { ApiError } from './errors';

/**
 * Validate data against a Zod schema.
 * Throws ApiError with validation error details if parsing fails.
 */
export function validate<T>(schema: ZodSchema, data: unknown): T {
  try {
    return schema.parse(data) as T;
  } catch (error) {
    if (error instanceof ZodError) {
      throw new ApiError(
        400,
        'VALIDATION_ERROR',
        'Validation failed',
        error.flatten()
      );
    }
    throw error;
  }
}
