import type { NextConfig } from 'next';

const config: NextConfig = {
  // Turbopack is default in dev mode (5-10x faster)
  // No configuration needed for Turbopack
  
  // React Compiler for automatic memoization
  experimental: {
    reactCompiler: true,
  },
  
  // Image optimization
  images: {
    domains: ['firebasestorage.googleapis.com'],
    formats: ['image/avif', 'image/webp'],
  },
  
  // Environment variables validation
  env: {
    NEXT_PUBLIC_FIREBASE_PROJECT_ID: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  },
  
  // TypeScript strict mode
  typescript: {
    ignoreBuildErrors: false,
  },
  
  // ESLint
  eslint: {
    ignoreDuringBuilds: false,
  },
};

export default config;

