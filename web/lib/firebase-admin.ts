/**
 * Firebase Admin SDK Setup
 * 
 * Centralized initialization of Firebase Admin SDK for server-side operations.
 * This ensures the SDK is initialized only once and reused across all API routes.
 */

import { initializeApp, getApps, cert, App } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';
import { getStorage } from 'firebase-admin/storage';

let adminApp: App | null = null;

/**
 * Initialize Firebase Admin SDK
 * Uses service account credentials from environment variables
 */
export function initializeFirebaseAdmin(): App {
  if (adminApp) {
    return adminApp;
  }

  const apps = getApps();
  if (apps.length > 0) {
    adminApp = apps[0];
    return adminApp;
  }

  // Check for required environment variables
  const projectId = process.env.FIREBASE_ADMIN_PROJECT_ID || process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, '\n');
  const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL;

  if (!projectId) {
    throw new Error('FIREBASE_ADMIN_PROJECT_ID or NEXT_PUBLIC_FIREBASE_PROJECT_ID is required');
  }

  // Initialize with service account if credentials are provided
  if (privateKey && clientEmail) {
    adminApp = initializeApp({
      credential: cert({
        projectId,
        privateKey,
        clientEmail,
      }),
      projectId,
      storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    });
  } else {
    // Fallback to default credentials (for local development with gcloud auth)
    adminApp = initializeApp({
      projectId,
      storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    });
  }

  return adminApp;
}

/**
 * Get Firestore instance
 */
export function getAdminFirestore() {
  initializeFirebaseAdmin();
  return getFirestore();
}

/**
 * Get Auth instance
 */
export function getAdminAuth() {
  initializeFirebaseAdmin();
  return getAuth();
}

/**
 * Get Storage instance
 */
export function getAdminStorage() {
  initializeFirebaseAdmin();
  return getStorage();
}

/**
 * Verify Firebase ID token from client
 */
export async function verifyIdToken(token: string) {
  const auth = getAdminAuth();
  return auth.verifyIdToken(token);
}
