import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const envSchema = z.object({
  DATABASE_URL: z.string().url('DATABASE_URL must be a valid database URL'),
  JWT_SECRET: z.string().min(32, 'JWT_SECRET must be at least 32 characters'),
  JWT_EXPIRES_IN: z.string().default('7d'),
  FIELD_ENCRYPTION_KEY: z.string().regex(/^[a-f0-9]{64}$/, 'FIELD_ENCRYPTION_KEY must be 64 hex characters'),
  PORT: z.coerce.number().default(4000),
  CORS_ORIGIN: z.string().default('http://localhost:3000'),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
});

type EnvType = z.infer<typeof envSchema>;

function validateEnv(): EnvType {
  const parsed = envSchema.safeParse(process.env);

  if (!parsed.success) {
    // In development, warn about FIELD_ENCRYPTION_KEY but don't fail
    if (process.env.NODE_ENV !== 'production') {
      const errors = parsed.error.flatten().fieldErrors;
      if (errors.FIELD_ENCRYPTION_KEY && !process.env.FIELD_ENCRYPTION_KEY) {
        console.warn(
          '⚠️  FIELD_ENCRYPTION_KEY missing in development. Using fallback 64-hex zero key. ' +
          'Set FIELD_ENCRYPTION_KEY in .env for production.'
        );
        return {
          DATABASE_URL: process.env.DATABASE_URL || '',
          JWT_SECRET: process.env.JWT_SECRET || '',
          JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '7d',
          FIELD_ENCRYPTION_KEY: '0000000000000000000000000000000000000000000000000000000000000000',
          PORT: parseInt(process.env.PORT || '4000', 10),
          CORS_ORIGIN: process.env.CORS_ORIGIN || 'http://localhost:3000',
          NODE_ENV: (process.env.NODE_ENV || 'development') as 'development' | 'production' | 'test',
        };
      }
    }

    console.error('❌ Environment validation failed:');
    console.error(parsed.error.flatten());
    process.exit(1);
  }

  return parsed.data;
}

export const env = validateEnv();
