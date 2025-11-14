// Client-Side Providers Wrapper
// Purpose: Combine all client-side providers in one component
// Effect: Simplifies root layout and ensures proper client-side rendering
// Decision: Create separate client component for providers to avoid SSR issues

'use client';

import { useEffect } from 'react';
import { AuthProvider } from '@/contexts/auth-context';
import { ThemeProvider } from '@/components/theme-provider';
import { ErrorBoundary } from '@/components/error-boundary';
import { initializeAppCheckClient } from '@/lib/firebase-app-check';

export function Providers({ children }: { children: React.ReactNode }) {
  // Initialize Firebase App Check on client side
  useEffect(() => {
    initializeAppCheckClient();
  }, []);

  return (
    <ErrorBoundary>
      <ThemeProvider>
        <AuthProvider>{children}</AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

