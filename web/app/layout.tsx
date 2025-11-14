// Root Layout with Theme Provider
// Purpose: Root layout for Next.js app with all providers
// Effect: Wraps entire app with AuthProvider, ThemeProvider, and ErrorBoundary
// Decision: Use App Router with client-side providers

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Flutty - AI Flutter App Builder',
  description: 'Generate production-ready Flutter mobile apps through AI',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

