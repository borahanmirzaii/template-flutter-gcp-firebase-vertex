import { describe, it, expect, vi, beforeEach } from 'vitest';
import { execute } from '@/agents/architecture/architecture-agent';
import { executeWithFallback } from '@/agents/lib/errors';
import { RequirementsOutput } from '@/agents/requirements/schema';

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

describe('Architecture Agent', () => {
  const mockRequirements: RequirementsOutput = {
    appName: 'Todo App',
    description: 'A simple todo application',
    features: [
      {
        name: 'Add Todo',
        description: 'Users can add new todos',
        priority: 'high',
      },
    ],
    platforms: ['ios', 'android'],
    authentication: false,
    database: true,
    theme: {
      primaryColor: '#3B82F6',
      style: 'material',
    },
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should generate architecture from requirements', async () => {
    const mockArchitecture = {
      structure: {
        features: ['todos'],
        shared: ['widgets', 'utils', 'models', 'services'],
        router: 'lib/router/app_router.dart',
      },
      stateManagement: 'riverpod',
      navigation: 'go_router',
      dependencies: ['flutter_riverpod', 'go_router'],
      patterns: ['feature-first', 'clean-architecture'],
    };

    (executeWithFallback as any).mockResolvedValue({
      success: true,
      data: mockArchitecture,
      tokensUsed: 800,
      duration: 1500,
      timestamp: new Date(),
    });

    const result = await execute({ requirements: mockRequirements });

    expect(result.success).toBe(true);
    expect(result.data).toEqual(mockArchitecture);
    expect(result.data.structure).toBeDefined();
    expect(result.data.stateManagement).toBe('riverpod');
    expect(executeWithFallback).toHaveBeenCalled();
  });

  it('should handle errors gracefully', async () => {
    (executeWithFallback as any).mockResolvedValue({
      success: false,
      error: 'Failed to generate architecture',
      duration: 500,
      timestamp: new Date(),
    });

    const result = await execute({ requirements: mockRequirements });

    expect(result.success).toBe(false);
    expect(result.error).toBeDefined();
  });

  it('should use default model if not specified', async () => {
    (executeWithFallback as any).mockResolvedValue({
      success: true,
      data: { structure: {}, stateManagement: 'riverpod' },
      tokensUsed: 100,
      duration: 500,
      timestamp: new Date(),
    });

    await execute({ requirements: mockRequirements });

    expect(executeWithFallback).toHaveBeenCalledWith(
      expect.any(Function),
      'gemini-1.5-pro',
      2
    );
  });

  it('should validate architecture structure', async () => {
    // Test that invalid structure is caught
    (executeWithFallback as any).mockImplementation(async () => {
      throw new Error('Invalid architecture structure');
    });

    const result = await execute({ requirements: mockRequirements });

    expect(result.success).toBe(false);
  });
});

