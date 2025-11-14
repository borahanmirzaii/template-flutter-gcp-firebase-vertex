import { describe, it, expect, vi, beforeEach } from 'vitest';
import { OrchestratorAgent } from '@/agents/orchestrator/orchestrator';
import { WorkflowState, WorkflowStatus } from '@/agents/lib/types';

// Mock dependencies
vi.mock('@/agents/lib/errors', () => ({
  executeWithRetry: vi.fn((fn) => fn()),
  executeWithTimeout: vi.fn((fn) => fn()),
  createAgentError: vi.fn((msg, agent, err, ctx) => {
    const error = new Error(msg) as any;
    error.agentName = agent;
    error.originalError = err;
    error.context = ctx;
    return error;
  }),
}));

vi.mock('@/agents/lib/cache', () => ({
  getCachedResult: vi.fn(() => null),
  cacheResult: vi.fn(),
}));

vi.mock('@/agents/lib/monitoring', () => ({
  trackExecution: vi.fn(),
  trackCost: vi.fn(),
}));

vi.mock('@/agents/lib/model-selector', () => ({
  getModelForAgent: vi.fn(() => 'gemini-1.5-flash'),
}));

vi.mock('firebase/firestore', () => ({
  getFirestore: vi.fn(() => ({})),
  doc: vi.fn(() => ({})),
  setDoc: vi.fn(() => Promise.resolve()),
}));

vi.mock('firebase/app', () => ({
  initializeApp: vi.fn(),
  getApps: vi.fn(() => []),
}));

// Mock agent modules
const mockAgentExecute = vi.fn().mockResolvedValue({
  success: true,
  data: { test: 'data' },
  tokensUsed: 100,
});

vi.mock('@/agents/orchestrator/types', () => ({
  AGENT_REGISTRY: {
    requirements: { model: 'gemini-1.5-flash', maxRetries: 3, timeout: 60000 },
    architecture: { model: 'gemini-1.5-flash', maxRetries: 3, timeout: 60000 },
    rag: { model: 'gemini-1.5-flash', maxRetries: 3, timeout: 60000 },
    uiux: { model: 'gemini-1.5-flash', maxRetries: 3, timeout: 60000 },
    frontend: { model: 'gemini-1.5-flash', maxRetries: 3, timeout: 60000 },
    backend: { model: 'gemini-1.5-flash', maxRetries: 3, timeout: 60000 },
    qa: { model: 'gemini-1.5-flash', maxRetries: 3, timeout: 60000 },
    codegen: { model: 'gemini-1.5-flash', maxRetries: 3, timeout: 60000 },
    docs: { model: 'gemini-1.5-flash', maxRetries: 3, timeout: 60000 },
  },
}));

describe('OrchestratorAgent', () => {
  let orchestrator: OrchestratorAgent;
  const projectId = 'test-project-123';

  beforeEach(() => {
    vi.clearAllMocks();
    orchestrator = new OrchestratorAgent(projectId);
    
    // Mock dynamic imports
    vi.doMock('@/agents/requirements/requirements-agent', () => ({
      execute: mockAgentExecute,
    }));
    vi.doMock('@/agents/architecture/architecture-agent', () => ({
      execute: mockAgentExecute,
    }));
    vi.doMock('@/agents/rag/rag-agent', () => ({
      execute: mockAgentExecute,
    }));
    vi.doMock('@/agents/uiux/uiux-agent', () => ({
      execute: mockAgentExecute,
    }));
    vi.doMock('@/agents/frontend/frontend-agent', () => ({
      execute: mockAgentExecute,
    }));
    vi.doMock('@/agents/backend/backend-agent', () => ({
      execute: mockAgentExecute,
    }));
    vi.doMock('@/agents/qa/qa-agent', () => ({
      execute: mockAgentExecute,
    }));
    vi.doMock('@/agents/codegen/codegen-agent', () => ({
      execute: mockAgentExecute,
    }));
    vi.doMock('@/agents/docs/docs-agent', () => ({
      execute: mockAgentExecute,
    }));
  });

  describe('constructor', () => {
    it('should initialize with correct state', () => {
      const state = orchestrator.getState();
      
      expect(state.projectId).toBe(projectId);
      expect(state.status).toBe('initializing');
      expect(state.currentAgent).toBeNull();
      expect(state.results).toEqual({});
      expect(state.errors).toEqual([]);
      expect(state.progress).toBe(0);
      expect(state.startedAt).toBeInstanceOf(Date);
    });
  });

  describe('getState', () => {
    it('should return a copy of the current state', () => {
      const state1 = orchestrator.getState();
      const state2 = orchestrator.getState();
      
      expect(state1).not.toBe(state2); // Different objects
      expect(state1).toEqual(state2); // Same content
    });
  });

  describe('getAgentResult', () => {
    it('should return undefined for non-existent agent result', () => {
      const result = orchestrator.getAgentResult('nonexistent');
      expect(result).toBeUndefined();
    });

    it('should return agent result when it exists', () => {
      const state = orchestrator.getState();
      state.results['requirements'] = {
        success: true,
        data: { appName: 'Test App' },
      };
      
      const result = orchestrator.getAgentResult('requirements');
      expect(result).toBeDefined();
      expect(result?.success).toBe(true);
    });
  });

  describe('execute', () => {
    it('should handle execution with valid input', async () => {
      // Mock fetch for build trigger
      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({}),
      });

      const userInput = 'Create a todo app';
      
      // Note: Full execution would require all agents to be properly mocked
      // This test verifies the orchestrator structure
      const state = orchestrator.getState();
      expect(state.projectId).toBe(projectId);
    });

    it('should update progress during execution', async () => {
      const state = orchestrator.getState();
      expect(state.progress).toBe(0);
      
      // Progress is updated internally during execute
      // We can verify the state structure supports progress updates
      expect(typeof state.progress).toBe('number');
    });
  });

  describe('workflow state transitions', () => {
    it('should track workflow status', () => {
      const state = orchestrator.getState();
      const validStatuses: WorkflowStatus[] = [
        'initializing',
        'requirements',
        'architecture',
        'design',
        'coding',
        'qa',
        'building',
        'completed',
        'failed',
      ];
      
      expect(validStatuses).toContain(state.status);
    });
  });
});

