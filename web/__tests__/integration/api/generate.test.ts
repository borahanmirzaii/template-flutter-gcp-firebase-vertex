import { describe, it, expect, vi, beforeEach } from 'vitest';
import { POST } from '@/app/api/generate/route';
import { NextRequest } from 'next/server';

// Mock OrchestratorAgent
vi.mock('@/agents/orchestrator/orchestrator', () => ({
  OrchestratorAgent: vi.fn().mockImplementation(() => ({
    execute: vi.fn().mockResolvedValue({
      projectId: 'test-project-123',
      status: 'completed',
      progress: 100,
      currentAgent: null,
      errors: [],
      results: {
        codegen: {
          success: true,
          data: {
            files: [{ path: 'lib/main.dart', content: 'void main() {}' }],
          },
        },
      },
    }),
  })),
}));

describe('Generate API', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should return 401 for missing user ID', async () => {
    const request = new NextRequest('http://localhost:3000/api/generate', {
      method: 'POST',
      headers: {},
      body: JSON.stringify({
        projectId: 'test-project',
        userInput: 'Create a todo app',
      }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(401);
    expect(data.error).toBe('Unauthorized');
  });

  it('should return 400 for missing projectId', async () => {
    const request = new NextRequest('http://localhost:3000/api/generate', {
      method: 'POST',
      headers: {
        'x-user-id': 'user-123',
      },
      body: JSON.stringify({
        userInput: 'Create a todo app',
      }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.error).toContain('projectId');
  });

  it('should return 400 for missing userInput', async () => {
    const request = new NextRequest('http://localhost:3000/api/generate', {
      method: 'POST',
      headers: {
        'x-user-id': 'user-123',
      },
      body: JSON.stringify({
        projectId: 'test-project',
      }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.error).toContain('userInput');
  });

  it('should return 400 for empty userInput', async () => {
    const request = new NextRequest('http://localhost:3000/api/generate', {
      method: 'POST',
      headers: {
        'x-user-id': 'user-123',
      },
      body: JSON.stringify({
        projectId: 'test-project',
        userInput: '   ',
      }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.error).toContain('non-empty string');
  });

  it('should return 400 for non-string userInput', async () => {
    const request = new NextRequest('http://localhost:3000/api/generate', {
      method: 'POST',
      headers: {
        'x-user-id': 'user-123',
      },
      body: JSON.stringify({
        projectId: 'test-project',
        userInput: 123,
      }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.error).toContain('non-empty string');
  });

  it('should successfully generate app with valid input', async () => {
    const request = new NextRequest('http://localhost:3000/api/generate', {
      method: 'POST',
      headers: {
        'x-user-id': 'user-123',
      },
      body: JSON.stringify({
        projectId: 'test-project-123',
        userInput: 'Create a todo app',
      }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.success).toBe(true);
    expect(data.projectId).toBe('test-project-123');
    expect(data.status).toBe('completed');
  });

  it('should handle errors gracefully', async () => {
    const { OrchestratorAgent } = await import('@/agents/orchestrator/orchestrator');
    vi.mocked(OrchestratorAgent).mockImplementationOnce(() => ({
      execute: vi.fn().mockRejectedValue(new Error('Generation failed')),
    } as any));

    const request = new NextRequest('http://localhost:3000/api/generate', {
      method: 'POST',
      headers: {
        'x-user-id': 'user-123',
      },
      body: JSON.stringify({
        projectId: 'test-project',
        userInput: 'Create a todo app',
      }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(500);
    expect(data.success).toBe(false);
    expect(data.error).toBeDefined();
  });
});
