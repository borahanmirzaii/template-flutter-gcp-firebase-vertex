import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GET, POST } from '@/app/api/files/route';
import { NextRequest } from 'next/server';

// Mock Firebase Admin
vi.mock('firebase-admin/app', () => ({
  initializeApp: vi.fn(),
  getApps: vi.fn(() => []),
}));

const mockCollection = vi.fn();
const mockDoc = vi.fn();
const mockGet = vi.fn();
const mockWhere = vi.fn();
const mockOrderBy = vi.fn();

vi.mock('firebase-admin/firestore', () => ({
  getFirestore: vi.fn(() => ({
    collection: mockCollection,
  })),
}));

describe('Files API', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    
    // Setup default mocks
    mockCollection.mockReturnValue({
      doc: mockDoc,
      where: mockWhere,
      orderBy: mockOrderBy,
    });
    
    mockDoc.mockReturnValue({
      get: mockGet,
    });
    
    mockWhere.mockReturnValue({
      orderBy: mockOrderBy,
    });
    
    mockOrderBy.mockReturnValue({
      get: mockGet,
    });
  });

  describe('GET /api/files', () => {
    it('should return 401 for missing user ID', async () => {
      const request = new NextRequest('http://localhost:3000/api/files?projectId=test-project', {
        method: 'GET',
        headers: {},
      });

      const response = await GET(request);
      const data = await response.json();

      expect(response.status).toBe(401);
      expect(data.error).toBe('Unauthorized');
    });

    it('should return 400 for missing projectId', async () => {
      const request = new NextRequest('http://localhost:3000/api/files', {
        method: 'GET',
        headers: {
          'x-user-id': 'user-123',
        },
      });

      const response = await GET(request);
      const data = await response.json();

      expect(response.status).toBe(400);
      expect(data.error).toContain('projectId');
    });

    it('should return 404 for non-existent project', async () => {
      mockGet.mockResolvedValue({
        exists: false,
      });

      const request = new NextRequest('http://localhost:3000/api/files?projectId=nonexistent', {
        method: 'GET',
        headers: {
          'x-user-id': 'user-123',
        },
      });

      const response = await GET(request);
      const data = await response.json();

      expect(response.status).toBe(404);
      expect(data.error).toBe('Project not found');
    });

    it('should return 403 for project belonging to different user', async () => {
      mockGet.mockResolvedValueOnce({
        exists: true,
        data: () => ({ userId: 'other-user' }),
      });

      const request = new NextRequest('http://localhost:3000/api/files?projectId=test-project', {
        method: 'GET',
        headers: {
          'x-user-id': 'user-123',
        },
      });

      const response = await GET(request);
      const data = await response.json();

      expect(response.status).toBe(403);
      expect(data.error).toBe('Forbidden');
    });

    it('should return files list successfully', async () => {
      mockGet
        .mockResolvedValueOnce({
          exists: true,
          data: () => ({ userId: 'user-123' }),
        })
        .mockResolvedValueOnce({
          docs: [
            {
              id: 'file-1',
              data: () => ({
                path: 'lib/main.dart',
                language: 'dart',
                createdAt: { toDate: () => new Date() },
              }),
            },
          ],
        });

      const request = new NextRequest('http://localhost:3000/api/files?projectId=test-project', {
        method: 'GET',
        headers: {
          'x-user-id': 'user-123',
        },
      });

      const response = await GET(request);
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.files).toBeDefined();
      expect(Array.isArray(data.files)).toBe(true);
    });
  });

  describe('POST /api/files', () => {
    it('should return 401 for missing user ID', async () => {
      const request = new NextRequest('http://localhost:3000/api/files', {
        method: 'POST',
        headers: {},
        body: JSON.stringify({ fileId: 'file-123' }),
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(401);
      expect(data.error).toBe('Unauthorized');
    });

    it('should return 400 for missing fileId', async () => {
      const request = new NextRequest('http://localhost:3000/api/files', {
        method: 'POST',
        headers: {
          'x-user-id': 'user-123',
        },
        body: JSON.stringify({}),
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(400);
      expect(data.error).toContain('fileId');
    });

    it('should return 404 for non-existent file', async () => {
      mockGet.mockResolvedValue({
        exists: false,
      });

      const request = new NextRequest('http://localhost:3000/api/files', {
        method: 'POST',
        headers: {
          'x-user-id': 'user-123',
        },
        body: JSON.stringify({ fileId: 'nonexistent' }),
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(404);
      expect(data.error).toBe('File not found');
    });
  });
});
