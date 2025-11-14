import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GET } from '@/app/api/status/route';
import { NextRequest } from 'next/server';

// Mock Firebase Admin
vi.mock('firebase-admin/app', () => ({
  initializeApp: vi.fn(),
  getApps: vi.fn(() => []),
}));

vi.mock('firebase-admin/functions', () => ({
  getFunctions: vi.fn(() => ({
    httpsCallable: vi.fn((name: string) => {
      if (name === 'getProjectStatus') {
        return vi.fn().mockResolvedValue({
          data: {
            projectId: 'test-project',
            status: 'generating',
            progress: 50,
          },
        });
      }
      return vi.fn();
    }),
  })),
}));

describe('Status API', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should return 401 for missing user ID', async () => {
    const request = new NextRequest('http://localhost:3000/api/status?projectId=test-project', {
      method: 'GET',
      headers: {},
    });

    const response = await GET(request);
    const data = await response.json();

    expect(response.status).toBe(401);
    expect(data.error).toBe('Unauthorized');
  });

  it('should return 400 for missing projectId', async () => {
    const request = new NextRequest('http://localhost:3000/api/status', {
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

  it('should return project status successfully', async () => {
    const request = new NextRequest('http://localhost:3000/api/status?projectId=test-project', {
      method: 'GET',
      headers: {
        'x-user-id': 'user-123',
      },
    });

    const response = await GET(request);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.projectId).toBe('test-project');
    expect(data.status).toBe('generating');
    expect(data.progress).toBe(50);
  });

  it('should handle errors gracefully', async () => {
    const { getFunctions } = await import('firebase-admin/functions');
    const mockFunctions = getFunctions() as any;
    mockFunctions.httpsCallable = vi.fn(() => 
      vi.fn().mockRejectedValue(new Error('Function call failed'))
    );

    const request = new NextRequest('http://localhost:3000/api/status?projectId=test-project', {
      method: 'GET',
      headers: {
        'x-user-id': 'user-123',
      },
    });

    const response = await GET(request);
    const data = await response.json();

    expect(response.status).toBe(500);
    expect(data.error).toBeDefined();
  });
});
