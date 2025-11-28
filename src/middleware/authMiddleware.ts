import { NextRequest, NextResponse } from 'next/server';
import { verifyAccessToken, extractToken } from '@/lib/jwt';

export interface AuthenticatedRequest extends NextRequest {
  user?: {
    userId: string;
    email: string;
    name?: string;
  };
}

/**
 * Middleware to verify JWT token and attach user to request
 */
export async function authMiddleware(request: NextRequest): Promise<{
  authorized: boolean;
  user?: any;
  response?: NextResponse;
}> {
  const authHeader = request.headers.get('Authorization');
  const token = extractToken(authHeader);

  if (!token) {
    return {
      authorized: false,
      response: NextResponse.json(
        { error: true, message: 'Authentication required', code: 'UNAUTHORIZED' },
        { status: 401 }
      ),
    };
  }

  const payload = verifyAccessToken(token);

  if (!payload) {
    return {
      authorized: false,
      response: NextResponse.json(
        { error: true, message: 'Invalid or expired token', code: 'INVALID_TOKEN' },
        { status: 401 }
      ),
    };
  }

  return {
    authorized: true,
    user: payload,
  };
}

/**
 * Helper function to get user from request
 */
export async function getUserFromRequest(request: NextRequest): Promise<{
  userId: string;
  email: string;
  name?: string;
} | null> {
  const authHeader = request.headers.get('Authorization');
  const token = extractToken(authHeader);

  if (!token) return null;

  const payload = verifyAccessToken(token);
  return payload;
}