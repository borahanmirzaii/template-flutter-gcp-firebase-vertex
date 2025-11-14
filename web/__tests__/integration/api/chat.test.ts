import { describe, it, expect, vi, beforeEach } from 'vitest';
import { POST } from '@/app/api/chat/route';
import { NextRequest } from 'next/server';

// Mock AI SDK
vi.mock('@ai-sdk/google-vertex', () => ({
  createVertex: vi.fn(() => ({
    project: 'test-project',
    location: 'us-central1',
  })),
}));

vi.mock('ai', () => ({
  streamText: vi.fn(() => ({
    toDataStreamResponse: vi.fn(() => 
      new Response('streaming data', {
        status: 200,
        headers: { 'content-type': 'text/plain' },
      })
    ),
  })),
}));

describe('Chat API', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns streaming response for valid request', async () => {
    const request = new NextRequest('http://localhost:3000/api/chat', {
      method: 'POST',
      body: JSON.stringify({
        messages: [{ role: 'user', content: 'Create a todo app' }],
        projectId: 'test-123',
      }),
    });

    const response = await POST(request);

    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toBeDefined();
  });

  it('handles missing messages', async () => {
    const request = new NextRequest('http://localhost:3000/api/chat', {
      method: 'POST',
      body: JSON.stringify({
        projectId: 'test-123',
      }),
    });

    // Should handle JSON parse error gracefully
    await expect(POST(request)).resolves.toBeDefined();
  });

  it('handles errors gracefully', async () => {
    const { streamText } = await import('ai');
    vi.mocked(streamText).mockImplementationOnce(() => {
      throw new Error('AI service error');
    });

    const request = new NextRequest('http://localhost:3000/api/chat', {
      method: 'POST',
      body: JSON.stringify({
        messages: [{ role: 'user', content: 'Test' }],
        projectId: 'test-123',
      }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(500);
    expect(data.error).toBeDefined();
  });
});

