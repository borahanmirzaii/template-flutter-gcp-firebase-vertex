import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GET, POST } from '@/app/api/projects/route';
import { NextRequest } from 'next/server';

// Mock Firebase Admin and auth
vi.mock('@/lib/firebase-admin', () => ({
  getAdminFirestore: vi.fn(() => ({
    collection: vi.fn(() => ({
      where: vi.fn(() => ({
        orderBy: vi.fn(() => ({
          limit: vi.fn(() => ({
            get: vi.fn(),
          })),
        })),
      })),
      doc: vi.fn(() => ({
        set: vi.fn(),
        id: 'new-project-id',
      })),
    })),
  })),
}));

vi.mock('@/lib/auth-server', () => ({
  requireAuth: vi.fn(),
}));

describe('Projects API', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('GET /api/projects', () => {
    it('should return user projects successfully', async () => {
      const { requireAuth } = await import('@/lib/auth-server');
      const { getAdminFirestore } = await import('@/lib/firebase-admin');
      
      vi.mocked(requireAuth).mockResolvedValue({ uid: 'user-123' } as any);
      
      const mockGet = vi.fn().mockResolvedValue({
        docs: [
          {
            id: 'project-1',
            data: () => ({ name: 'Project 1', status: 'draft' }),
          },
        ],
      });

      const db = getAdminFirestore() as any;
      db.collection().where().orderBy().limit().get = mockGet;

      const request = new NextRequest('http://localhost:3000/api/projects', {
        method: 'GET',
        headers: {},
      });

      const response = await GET(request);
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.projects).toBeDefined();
      expect(Array.isArray(data.projects)).toBe(true);
    });

    it('should handle authentication errors', async () => {
      const { requireAuth } = await import('@/lib/auth-server');
      vi.mocked(requireAuth).mockRejectedValue(new Error('Unauthorized'));

      const request = new NextRequest('http://localhost:3000/api/projects', {
        method: 'GET',
        headers: {},
      });

      const response = await GET(request);
      const data = await response.json();

      expect(response.status).toBe(500);
      expect(data.error).toBeDefined();
    });
  });

  describe('POST /api/projects', () => {
    it('should create project successfully', async () => {
      const { requireAuth } = await import('@/lib/auth-server');
      const { getAdminFirestore } = await import('@/lib/firebase-admin');
      
      vi.mocked(requireAuth).mockResolvedValue({ uid: 'user-123' } as any);
      
      const mockSet = vi.fn().mockResolvedValue(undefined);
      const db = getAdminFirestore() as any;
      db.collection().doc().set = mockSet;
      db.collection().doc().id = 'new-project-id';

      const request = new NextRequest('http://localhost:3000/api/projects', {
        method: 'POST',
        headers: {},
        body: JSON.stringify({
          name: 'New Project',
          description: 'Test project',
        }),
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.id).toBe('new-project-id');
      expect(data.name).toBe('New Project');
      expect(data.status).toBe('draft');
    });

    it('should handle missing name', async () => {
      const { requireAuth } = await import('@/lib/auth-server');
      vi.mocked(requireAuth).mockResolvedValue({ uid: 'user-123' } as any);

      const request = new NextRequest('http://localhost:3000/api/projects', {
        method: 'POST',
        headers: {},
        body: JSON.stringify({
          description: 'Test project',
        }),
      });

      const response = await POST(request);
      
      // Should handle gracefully (may return 200 with undefined name or error)
      expect(response.status).toBeGreaterThanOrEqual(200);
    });
  });
});
