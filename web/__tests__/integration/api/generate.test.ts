import { describe, it, expect, vi, beforeEach } from 'vitest';
import { POST } from '@/app/api/generate/route';
import { NextRequest } from 'next/server';
import { getFunctions } from 'firebase-admin/functions';

vi.mock('firebase-admin/functions');
vi.mock('firebase-admin/app', () => ({
  initializeApp: vi.fn(),
  getApps: vi.fn(() => []),
}));

describe('Generate API', () => {
  const mockHttpsCallable = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    (getFunctions as any).mockReturnValue({
      httpsCallable: vi.fn().mockReturnValue(mockHttpsCallable),
    });
  });

  it('triggers app generation successfully', async () => {
    mockHttpsCallable.mockResolvedValue({
      data: {
        success: true,
        projectId: 'project-123',
        buildId: 'build-456',
        message: 'App generation started successfully',
      },
    });

    const request = new NextRequest('http://localhost:3000/api/generate', {
      method: 'POST',
      headers: {
        'x-user-id': 'user-123',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        projectId: 'project-123',
        userInput: 'Create a todo app',
      }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.success).toBe(true);
    expect(data.projectId).toBe('project-123');
    expect(data.buildId).toBe('build-456');
    expect(mockHttpsCallable).toHaveBeenCalledWith({
      projectId: 'project-123',
      userInput: 'Create a todo app',
      userId: 'user-123',
    });
  });

  it('returns 401 for unauthenticated request', async () => {
    const request = new NextRequest('http://localhost:3000/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        projectId: 'project-123',
        userInput: 'Create a todo app',
      }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(401);
    expect(data.error).toBe('Unauthorized');
  });

  it('returns 400 for missing required fields', async () => {
    const request = new NextRequest('http://localhost:3000/api/generate', {
      method: 'POST',
      headers: {
        'x-user-id': 'user-123',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        projectId: 'project-123',
        // Missing userInput
      }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.error).toContain('Missing required fields');
  });

  it('handles Cloud Function errors', async () => {
    mockHttpsCallable.mockRejectedValue(new Error('Generation failed'));

    const request = new NextRequest('http://localhost:3000/api/generate', {
      method: 'POST',
      headers: {
        'x-user-id': 'user-123',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        projectId: 'project-123',
        userInput: 'Create a todo app',
      }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(500);
    expect(data.error).toBe('Generation failed');
  });
});

