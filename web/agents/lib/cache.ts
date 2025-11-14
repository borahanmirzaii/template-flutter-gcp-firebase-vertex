/**
 * Response Caching Layer
 * 
 * Implements caching for agent responses to reduce costs and improve performance.
 * Uses in-memory cache for development, Redis for production.
 */

import { AgentResult } from './types';

/**
 * Cache entry with expiration
 */
interface CacheEntry<T> {
  data: T;
  expiresAt: number;
  createdAt: number;
}

/**
 * In-memory cache implementation
 * Used for development and testing
 */
class InMemoryCache {
  private cache: Map<string, CacheEntry<any>> = new Map();
  private maxSize: number = 1000; // Maximum cache entries

  /**
   * Gets a value from cache
   */
  get<T>(key: string): T | null {
    const entry = this.cache.get(key);
    
    if (!entry) {
      return null;
    }

    // Check if expired
    if (Date.now() > entry.expiresAt) {
      this.cache.delete(key);
      return null;
    }

    return entry.data as T;
  }

  /**
   * Sets a value in cache
   */
  set<T>(key: string, value: T, ttlMs: number): void {
    // Evict oldest entries if cache is full
    if (this.cache.size >= this.maxSize) {
      const firstKey = this.cache.keys().next().value;
      if (firstKey) {
        this.cache.delete(firstKey);
      }
    }

    this.cache.set(key, {
      data: value,
      expiresAt: Date.now() + ttlMs,
      createdAt: Date.now(),
    });
  }

  /**
   * Deletes a value from cache
   */
  delete(key: string): void {
    this.cache.delete(key);
  }

  /**
   * Clears all cache entries
   */
  clear(): void {
    this.cache.clear();
  }

  /**
   * Gets cache statistics
   */
  getStats() {
    return {
      size: this.cache.size,
      maxSize: this.maxSize,
      entries: Array.from(this.cache.entries()).map(([key, entry]) => ({
        key,
        age: Date.now() - entry.createdAt,
        expiresIn: entry.expiresAt - Date.now(),
      })),
    };
  }
}

/**
 * Cache instance
 * Uses in-memory cache by default
 * Can be replaced with Redis in production
 */
let cacheInstance: InMemoryCache | null = null;

/**
 * Gets the cache instance
 */
function getCache(): InMemoryCache {
  if (!cacheInstance) {
    cacheInstance = new InMemoryCache();
  }
  return cacheInstance;
}

/**
 * Cache configuration per agent
 * Defines TTL (time-to-live) for different agent types
 */
const CACHE_CONFIG: Record<string, number> = {
  requirements: 24 * 60 * 60 * 1000, // 24 hours
  architecture: 12 * 60 * 60 * 1000, // 12 hours
  rag: 6 * 60 * 60 * 1000, // 6 hours
  uiux: 12 * 60 * 60 * 1000, // 12 hours
  // Code generation should not be cached (unique per project)
  frontend: 0, // No cache
  backend: 0, // No cache
  codegen: 0, // No cache
  qa: 0, // No cache
  docs: 24 * 60 * 60 * 1000, // 24 hours
};

/**
 * Generates a cache key from agent name and input
 * 
 * @param agentName - Name of the agent
 * @param input - Input data (will be hashed)
 * @returns Cache key string
 */
export function generateCacheKey(agentName: string, input: any): string {
  // Simple hash function for input
  const inputStr = JSON.stringify(input);
  let hash = 0;
  for (let i = 0; i < inputStr.length; i++) {
    const char = inputStr.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  
  return `agent:${agentName}:${Math.abs(hash)}`;
}

/**
 * Gets cached result if available
 * 
 * @param agentName - Name of the agent
 * @param input - Input data
 * @returns Cached result or null
 */
export function getCachedResult<T>(
  agentName: string,
  input: any
): AgentResult<T> | null {
  const cache = getCache();
  const key = generateCacheKey(agentName, input);
  const cached = cache.get<AgentResult<T>>(key);
  
  if (cached) {
    console.log(`Cache hit for agent: ${agentName}`);
    return cached;
  }
  
  return null;
}

/**
 * Caches an agent result
 * 
 * @param agentName - Name of the agent
 * @param input - Input data
 * @param result - Result to cache
 */
export function cacheResult<T>(
  agentName: string,
  input: any,
  result: AgentResult<T>
): void {
  const ttl = CACHE_CONFIG[agentName.toLowerCase()] || 0;
  
  // Don't cache if TTL is 0
  if (ttl === 0) {
    return;
  }

  const cache = getCache();
  const key = generateCacheKey(agentName, input);
  cache.set(key, result, ttl);
  
  console.log(`Cached result for agent: ${agentName} (TTL: ${ttl}ms)`);
}

/**
 * Invalidates cache for an agent
 * 
 * @param agentName - Name of the agent
 */
export function invalidateCache(agentName: string): void {
  const cache = getCache();
  // Note: In-memory cache doesn't support pattern deletion
  // In production with Redis, use pattern matching
  cache.clear(); // For now, clear all (can be optimized)
}

/**
 * Gets cache statistics
 */
export function getCacheStats() {
  return getCache().getStats();
}

/**
 * Clears all cache
 */
export function clearCache(): void {
  getCache().clear();
}

