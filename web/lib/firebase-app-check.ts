// Firebase App Check (Security)
// Purpose: Protect Firebase resources from abuse
// Effect: Adds reCAPTCHA v3 verification for all Firebase requests
// Decision: Use reCAPTCHA v3 for web, enable auto-refresh

'use client';

import { initializeAppCheck, ReCaptchaV3Provider } from 'firebase/app-check';
import app from './firebase';

export function initializeAppCheckClient() {
  if (typeof window !== 'undefined') {
    const recaptchaSiteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
    
    if (!recaptchaSiteKey) {
      console.warn('App Check not initialized: NEXT_PUBLIC_RECAPTCHA_SITE_KEY not set');
      return;
    }

    try {
      const appCheck = initializeAppCheck(app, {
        provider: new ReCaptchaV3Provider(recaptchaSiteKey),
        isTokenAutoRefreshEnabled: true,
      });
      return appCheck;
    } catch (error) {
      console.error('Failed to initialize App Check:', error);
    }
  }
}

