// Root Layout
// Purpose: Root layout for Next.js app with providers
// Effect: Wraps entire app with AuthProvider and theme support
// Decision: Use App Router with client-side providers

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/contexts/auth-context';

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
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}

