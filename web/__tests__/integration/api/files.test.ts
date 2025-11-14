import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GET, POST } from '@/app/api/files/route';
import { NextRequest } from 'next/server';
import { getFirestore } from 'firebase-admin/firestore';

vi.mock('firebase-admin/firestore');
vi.mock('firebase-admin/app', () => ({
  initializeApp: vi.fn(),
  getApps: vi.fn(() => []),
}));

describe('Files API', () => {
  const mockDb = {
    collection: vi.fn().mockReturnThis(),
    doc: vi.fn().mockReturnThis(),
    where: vi.fn().mockReturnThis(),
    orderBy: vi.fn().mockReturnThis(),
    get: vi.fn(),
    data: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
    (getFirestore as any).mockReturnValue(mockDb);
  });

  describe('GET /api/files', () => {
    it('returns files for a project', async () => {
      const mockProjectDoc = {
        exists: true,
        data: () => ({ userId: 'user-123' }),
      };

      const mockFilesSnapshot = {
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
      };

      mockDb.doc.mockReturnValue({ get: vi.fn().mockResolvedValue(mockProjectDoc) });
      mockDb.get.mockResolvedValue(mockFilesSnapshot);

      const request = new NextRequest('http://localhost:3000/api/files?projectId=project-123', {
        headers: { 'x-user-id': 'user-123' },
      });

      const response = await GET(request);
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.files).toHaveLength(1);
      expect(data.files[0].path).toBe('lib/main.dart');
    });

    it('returns 401 for unauthenticated request', async () => {
      const request = new NextRequest('http://localhost:3000/api/files?projectId=project-123');

      const response = await GET(request);
      const data = await response.json();

      expect(response.status).toBe(401);
      expect(data.error).toBe('Unauthorized');
    });

    it('returns 400 for missing projectId', async () => {
      const request = new NextRequest('http://localhost:3000/api/files', {
        headers: { 'x-user-id': 'user-123' },
      });

      const response = await GET(request);
      const data = await response.json();

      expect(response.status).toBe(400);
      expect(data.error).toBe('Missing projectId parameter');
    });

    it('returns 403 for project not owned by user', async () => {
      const mockProjectDoc = {
        exists: true,
        data: () => ({ userId: 'user-456' }), // Different user
      };

      mockDb.doc.mockReturnValue({ get: vi.fn().mockResolvedValue(mockProjectDoc) });

      const request = new NextRequest('http://localhost:3000/api/files?projectId=project-123', {
        headers: { 'x-user-id': 'user-123' },
      });

      const response = await GET(request);
      const data = await response.json();

      expect(response.status).toBe(403);
      expect(data.error).toBe('Forbidden');
    });
  });

  describe('POST /api/files', () => {
    it('returns file content for valid fileId', async () => {
      const mockFileDoc = {
        exists: true,
        data: () => ({
          projectId: 'project-123',
          path: 'lib/main.dart',
          content: 'void main() {}',
          language: 'dart',
          createdAt: { toDate: () => new Date() },
        }),
      };

      const mockProjectDoc = {
        exists: true,
        data: () => ({ userId: 'user-123' }),
      };

      mockDb.doc.mockImplementation((id: string) => {
        if (id === 'file-1') {
          return { get: vi.fn().mockResolvedValue(mockFileDoc) };
        }
        if (id === 'project-123') {
          return { get: vi.fn().mockResolvedValue(mockProjectDoc) };
        }
        return { get: vi.fn().mockResolvedValue({ exists: false }) };
      });

      const request = new NextRequest('http://localhost:3000/api/files', {
        method: 'POST',
        headers: { 'x-user-id': 'user-123', 'Content-Type': 'application/json' },
        body: JSON.stringify({ fileId: 'file-1' }),
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.path).toBe('lib/main.dart');
      expect(data.content).toBe('void main() {}');
    });

    it('returns 404 for non-existent file', async () => {
      mockDb.doc.mockReturnValue({
        get: vi.fn().mockResolvedValue({ exists: false }),
      });

      const request = new NextRequest('http://localhost:3000/api/files', {
        method: 'POST',
        headers: { 'x-user-id': 'user-123', 'Content-Type': 'application/json' },
        body: JSON.stringify({ fileId: 'file-nonexistent' }),
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(404);
      expect(data.error).toBe('File not found');
    });
  });
});

