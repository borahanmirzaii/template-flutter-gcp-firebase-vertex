/**
 * Server-side Authentication Helpers
 * 
 * Utilities for verifying authentication in API routes and server components
 */

import { NextRequest } from 'next/server';
import { verifyIdToken } from './firebase-admin';
import { cookies } from 'next/headers';

export interface AuthenticatedUser {
  uid: string;
  email?: string;
  emailVerified?: boolean;
}

/**
 * Get authenticated user from request
 * Verifies Firebase ID token from cookie or Authorization header
 */
export async function getAuthenticatedUser(
  request: NextRequest
): Promise<AuthenticatedUser | null> {
  try {
    // Try to get token from Authorization header
    const authHeader = request.headers.get('authorization');
    let token: string | null = null;

    if (authHeader?.startsWith('Bearer ')) {
      token = authHeader.substring(7);
    } else {
      // Try to get token from cookie
      token = request.cookies.get('auth-token')?.value || null;
    }

    if (!token) {
      return null;
    }

    // Verify token with Firebase Admin
    const decodedToken = await verifyIdToken(token);
    
    return {
      uid: decodedToken.uid,
      email: decodedToken.email,
      emailVerified: decodedToken.email_verified,
    };
  } catch (error) {
    console.error('Error verifying auth token:', error);
    return null;
  }
}

/**
 * Require authentication - throws error if user is not authenticated
 */
export async function requireAuth(request: NextRequest): Promise<AuthenticatedUser> {
  const user = await getAuthenticatedUser(request);
  
  if (!user) {
    throw new Error('Unauthorized');
  }
  
  return user;
}

/**
 * Get user ID from request (for backward compatibility)
 * @deprecated Use getAuthenticatedUser instead
 */
export async function getUserIdFromRequest(request: NextRequest): Promise<string | null> {
  const user = await getAuthenticatedUser(request);
  return user?.uid || null;
}

/**
 * Check if user owns a resource
 */
export async function verifyResourceOwnership(
  request: NextRequest,
  resourceUserId: string
): Promise<boolean> {
  const user = await getAuthenticatedUser(request);
  return user?.uid === resourceUserId;
}

