import { describe, it, expect, vi, beforeEach } from 'vitest';
import { execute } from '@/agents/requirements/requirements-agent';
import { executeWithFallback } from '@/agents/lib/errors';

// Mock dependencies
vi.mock('ai', () => ({
  streamText: vi.fn(),
}));

vi.mock('@ai-sdk/google', () => ({
  google: vi.fn((model: string) => ({ model })),
}));

vi.mock('@/agents/lib/errors', () => ({
  executeWithFallback: vi.fn(),
}));

describe('Requirements Agent', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should extract requirements from user input', async () => {
    const mockRequirements = {
      appName: 'Todo App',
      description: 'A simple todo application',
      features: [
        {
          name: 'Add Todo',
          description: 'Users can add new todos',
          priority: 'high' as const,
        },
      ],
      platforms: ['ios', 'android'] as const,
      authentication: false,
      database: true,
      theme: {
        primaryColor: '#3B82F6',
        style: 'material' as const,
      },
    };

    (executeWithFallback as any).mockResolvedValue({
      success: true,
      data: mockRequirements,
      tokensUsed: 500,
      duration: 1000,
      timestamp: new Date(),
    });

    const result = await execute('Create a todo app');

    expect(result.success).toBe(true);
    expect(result.data).toEqual(mockRequirements);
    expect(executeWithFallback).toHaveBeenCalled();
  });

  it('should handle errors gracefully', async () => {
    (executeWithFallback as any).mockResolvedValue({
      success: false,
      error: 'Failed to parse requirements',
      duration: 500,
      timestamp: new Date(),
    });

    const result = await execute('Invalid input');

    expect(result.success).toBe(false);
    expect(result.error).toBeDefined();
  });

  it('should use default model if not specified', async () => {
    (executeWithFallback as any).mockResolvedValue({
      success: true,
      data: { appName: 'Test' },
      tokensUsed: 100,
      duration: 500,
      timestamp: new Date(),
    });

    await execute('Test app');

    expect(executeWithFallback).toHaveBeenCalledWith(
      expect.any(Function),
      'gemini-1.5-flash',
      2
    );
  });

  it('should use custom model when specified', async () => {
    (executeWithFallback as any).mockResolvedValue({
      success: true,
      data: { appName: 'Test' },
      tokensUsed: 100,
      duration: 500,
      timestamp: new Date(),
    });

    await execute('Test app', 'gemini-1.5-pro');

    expect(executeWithFallback).toHaveBeenCalledWith(
      expect.any(Function),
      'gemini-1.5-pro',
      2
    );
  });

  it('should respect config temperature', async () => {
    (executeWithFallback as any).mockImplementation(async (fn) => {
      const result = await fn('gemini-1.5-flash');
      return result;
    });

    // Mock streamText to capture temperature
    const { streamText } = await import('ai');
    (streamText as any).mockResolvedValue({
      text: Promise.resolve(JSON.stringify({ appName: 'Test' })),
    });

    await execute('Test app', 'gemini-1.5-flash', { temperature: 0.5 });

    expect(streamText).toHaveBeenCalledWith(
      expect.objectContaining({
        temperature: 0.5,
      })
    );
  });
});

