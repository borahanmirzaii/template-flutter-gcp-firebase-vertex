import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GET } from '@/app/api/status/route';
import { NextRequest } from 'next/server';
import { getFunctions } from 'firebase-admin/functions';

vi.mock('firebase-admin/functions');
vi.mock('firebase-admin/app', () => ({
  initializeApp: vi.fn(),
  getApps: vi.fn(() => []),
}));

describe('Status API', () => {
  const mockHttpsCallable = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    (getFunctions as any).mockReturnValue({
      httpsCallable: vi.fn().mockReturnValue(mockHttpsCallable),
    });
  });

  it('returns project status', async () => {
    mockHttpsCallable.mockResolvedValue({
      data: {
        projectId: 'project-123',
        status: 'building',
        buildStatus: 'WORKING',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    });

    const request = new NextRequest('http://localhost:3000/api/status?projectId=project-123', {
      headers: { 'x-user-id': 'user-123' },
    });

    const response = await GET(request);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.projectId).toBe('project-123');
    expect(data.status).toBe('building');
    expect(mockHttpsCallable).toHaveBeenCalledWith({
      projectId: 'project-123',
      userId: 'user-123',
    });
  });

  it('returns 401 for unauthenticated request', async () => {
    const request = new NextRequest('http://localhost:3000/api/status?projectId=project-123');

    const response = await GET(request);
    const data = await response.json();

    expect(response.status).toBe(401);
    expect(data.error).toBe('Unauthorized');
  });

  it('returns 400 for missing projectId', async () => {
    const request = new NextRequest('http://localhost:3000/api/status', {
      headers: { 'x-user-id': 'user-123' },
    });

    const response = await GET(request);
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.error).toBe('Missing projectId parameter');
  });

  it('handles Cloud Function errors', async () => {
    mockHttpsCallable.mockRejectedValue(new Error('Function error'));

    const request = new NextRequest('http://localhost:3000/api/status?projectId=project-123', {
      headers: { 'x-user-id': 'user-123' },
    });

    const response = await GET(request);
    const data = await response.json();

    expect(response.status).toBe(500);
    expect(data.error).toBe('Function error');
  });
});

