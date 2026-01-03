/**
 * JWT authentication utilities
 * Handles signing and verifying JWTs for user authentication
 * Uses 'jose' library which is compatible with Edge Runtime
 */

import { SignJWT, jwtVerify } from 'jose';
import { User } from './types';

/**
 * Gets the JWT secret from environment variables
 * Handles both server and edge runtime environments
 */
function getJWTSecret(): Uint8Array {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    console.warn('[auth] JWT_SECRET not found in environment, using default (INSECURE - only for development)');
    const defaultSecret = 'your-secret-key-change-in-production';
    return new TextEncoder().encode(defaultSecret);
  }
  // Remove any quotes that might have been added accidentally
  const cleanSecret = secret.replace(/^["']|["']$/g, '');
  return new TextEncoder().encode(cleanSecret);
}

export interface JWTPayload {
  email: string;
}

/**
 * Signs a JWT token with user information
 * @param user - User object containing email
 * @returns Signed JWT token string
 */
export async function signToken(user: User): Promise<string> {
  const payload: JWTPayload = {
    email: user.email,
  };

  const secret = getJWTSecret();
  
  // 7 days in seconds
  const expirationTime = Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 7;
  
  const token = await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(expirationTime)
    .sign(secret);

  return token;
}

/**
 * Verifies and decodes a JWT token
 * @param token - JWT token string to verify
 * @returns Decoded payload if valid, null if invalid
 */
export async function verifyToken(token: string): Promise<JWTPayload | null> {
  try {
    const secret = getJWTSecret();
    const { payload } = await jwtVerify(token, secret);
    return payload as JWTPayload;
  } catch (error) {
    console.error('[verifyToken] Error verifying token:', error instanceof Error ? error.message : error);
    return null;
  }
}

/**
 * Fake user database (in-memory for demo purposes)
 * In production, this would be replaced with a real database
 */
export const FAKE_USER = {
  email: 'test@example.com',
  password: 'password123', // In production, this would be hashed
};

/**
 * Validates user credentials against the fake user database
 * @param email - User email
 * @param password - User password
 * @returns User object if valid, null if invalid
 */
export function validateCredentials(
  email: string,
  password: string
): User | null {
  if (email === FAKE_USER.email && password === FAKE_USER.password) {
    return { email: FAKE_USER.email };
  }
  return null;
}
