import jwt from 'jsonwebtoken';
import { env } from '../env';

export interface TokenPayload {
  sub: string; // user id
  role: string;
  email: string;
  iat?: number;
  exp?: number;
}

/**
 * Sign a JWT token with the given payload.
 */
export function signToken(payload: Omit<TokenPayload, 'iat' | 'exp'>): string {
  const options: Record<string, any> = {
    expiresIn: env.JWT_EXPIRES_IN,
  };
  return jwt.sign(payload, env.JWT_SECRET, options);
}

/**
 * Verify a JWT token and return its payload.
 * Throws if token is invalid, expired, or verification fails.
 */
export function verifyToken(token: string): TokenPayload {
  return jwt.verify(token, env.JWT_SECRET) as TokenPayload;
}
