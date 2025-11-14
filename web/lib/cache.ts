// Server-Side Caching (Next.js 16)
// Purpose: Cache expensive database queries on the server
// Effect: Reduces database load and improves response times
// Decision: Use Next.js 16 unstable_cache with tag-based invalidation

import { unstable_cache as cache } from 'next/cache';
import { revalidateTag } from 'next/cache';
import { getUserProjects } from './dataconnect';

// Cache projects for 60 seconds
export const getCachedProjects = cache(
  async (userId: string) => {
    return await getUserProjects();
  },
  ['projects'], // Cache key
  {
    revalidate: 60, // Revalidate every 60 seconds
    tags: ['projects'],
  }
);

// Invalidate cache helper
export async function invalidateProjectsCache() {
  revalidateTag('projects');
}

