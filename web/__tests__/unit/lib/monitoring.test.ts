import { describe, it, expect, beforeEach } from 'vitest';
import {
  trackCost,
  trackExecution,
  getCostTracking,
  getTotalCost,
  getMetrics,
  getAllMetrics,
  getDailyCostSummary,
  resetTracking,
  exportTrackingData,
} from '@/agents/lib/monitoring';
import { AgentResult } from '@/agents/lib/types';

describe('Monitoring', () => {
  beforeEach(() => {
    resetTracking();
  });

  describe('trackCost', () => {
    it('should track cost for an agent execution', () => {
      trackCost('requirements', 'gemini-1.5-flash', 1000, 500);

      const tracking = getCostTracking();
      expect(tracking).toHaveLength(1);
      expect(tracking[0].agentName).toBe('requirements');
      expect(tracking[0].tokensUsed).toBe(1500);
      expect(tracking[0].model).toBe('gemini-1.5-flash');
      expect(tracking[0].cost).toBeGreaterThan(0);
    });

    it('should track multiple executions', () => {
      trackCost('requirements', 'gemini-1.5-flash', 1000, 500);
      trackCost('architecture', 'gemini-1.5-pro', 2000, 1000);

      const tracking = getCostTracking();
      expect(tracking).toHaveLength(2);
    });
  });

  describe('trackExecution', () => {
    it('should track successful execution', () => {
      const result: AgentResult = {
        success: true,
        data: { test: 'data' },
        tokensUsed: 1000,
        cost: 0.001,
        duration: 500,
        timestamp: new Date(),
      };

      trackExecution('requirements', result, 500);

      const metrics = getMetrics('requirements');
      expect(metrics).toBeDefined();
      expect(metrics?.totalExecutions).toBe(1);
      expect(metrics?.totalTokens).toBe(1000);
      expect(metrics?.totalCost).toBe(0.001);
      expect(metrics?.errorCount).toBe(0);
      expect(metrics?.successRate).toBe(100);
    });

    it('should track failed execution', () => {
      const result: AgentResult = {
        success: false,
        error: 'Test error',
        duration: 200,
        timestamp: new Date(),
      };

      trackExecution('requirements', result, 200);

      const metrics = getMetrics('requirements');
      expect(metrics?.errorCount).toBe(1);
      expect(metrics?.successRate).toBe(0);
    });

    it('should calculate average duration', () => {
      const result1: AgentResult = {
        success: true,
        data: {},
        tokensUsed: 100,
        duration: 100,
        timestamp: new Date(),
      };
      const result2: AgentResult = {
        success: true,
        data: {},
        tokensUsed: 200,
        duration: 300,
        timestamp: new Date(),
      };

      trackExecution('requirements', result1, 100);
      trackExecution('requirements', result2, 300);

      const metrics = getMetrics('requirements');
      expect(metrics?.averageDuration).toBe(200); // (100 + 300) / 2
    });
  });

  describe('getCostTracking', () => {
    it('should return all tracking entries when no dates provided', () => {
      trackCost('requirements', 'gemini-1.5-flash', 1000, 500);
      trackCost('architecture', 'gemini-1.5-pro', 2000, 1000);

      const tracking = getCostTracking();
      expect(tracking.length).toBeGreaterThanOrEqual(2);
    });

    it('should filter by date range', () => {
      const startDate = new Date();
      startDate.setHours(startDate.getHours() - 1);

      trackCost('requirements', 'gemini-1.5-flash', 1000, 500);

      const tracking = getCostTracking(startDate);
      expect(tracking.length).toBeGreaterThanOrEqual(1);
    });
  });

  describe('getTotalCost', () => {
    it('should calculate total cost', () => {
      trackCost('requirements', 'gemini-1.5-flash', 1000, 500);
      trackCost('architecture', 'gemini-1.5-pro', 2000, 1000);

      const total = getTotalCost();
      expect(total).toBeGreaterThan(0);
    });

    it('should return 0 when no tracking exists', () => {
      resetTracking();
      const total = getTotalCost();
      expect(total).toBe(0);
    });
  });

  describe('getMetrics', () => {
    it('should return metrics for tracked agent', () => {
      const result: AgentResult = {
        success: true,
        data: {},
        tokensUsed: 1000,
        duration: 500,
        timestamp: new Date(),
      };

      trackExecution('requirements', result, 500);

      const metrics = getMetrics('requirements');
      expect(metrics).toBeDefined();
      expect(metrics?.agentName).toBe('requirements');
      expect(metrics?.totalExecutions).toBe(1);
    });

    it('should return null for untracked agent', () => {
      const metrics = getMetrics('unknown-agent');
      expect(metrics).toBeNull();
    });
  });

  describe('getAllMetrics', () => {
    it('should return all metrics', () => {
      const result1: AgentResult = {
        success: true,
        data: {},
        tokensUsed: 100,
        duration: 100,
        timestamp: new Date(),
      };
      const result2: AgentResult = {
        success: true,
        data: {},
        tokensUsed: 200,
        duration: 200,
        timestamp: new Date(),
      };

      trackExecution('requirements', result1, 100);
      trackExecution('architecture', result2, 200);

      const allMetrics = getAllMetrics();
      expect(allMetrics.length).toBeGreaterThanOrEqual(2);
    });
  });

  describe('getDailyCostSummary', () => {
    it('should return daily cost summary', () => {
      trackCost('requirements', 'gemini-1.5-flash', 1000, 500);
      trackCost('architecture', 'gemini-1.5-pro', 2000, 1000);

      const summary = getDailyCostSummary();
      expect(summary.length).toBeGreaterThan(0);
      expect(summary[0]).toHaveProperty('date');
      expect(summary[0]).toHaveProperty('totalCost');
      expect(summary[0]).toHaveProperty('totalTokens');
      expect(summary[0]).toHaveProperty('agentBreakdown');
    });
  });

  describe('resetTracking', () => {
    it('should reset all tracking data', () => {
      trackCost('requirements', 'gemini-1.5-flash', 1000, 500);
      trackExecution('requirements', {
        success: true,
        data: {},
        tokensUsed: 100,
        duration: 100,
        timestamp: new Date(),
      }, 100);

      resetTracking();

      expect(getCostTracking()).toHaveLength(0);
      expect(getAllMetrics()).toHaveLength(0);
    });
  });

  describe('exportTrackingData', () => {
    it('should export tracking data as JSON', () => {
      trackCost('requirements', 'gemini-1.5-flash', 1000, 500);

      const exported = exportTrackingData();
      const parsed = JSON.parse(exported);

      expect(parsed).toHaveProperty('costTracking');
      expect(parsed).toHaveProperty('metrics');
      expect(Array.isArray(parsed.costTracking)).toBe(true);
    });
  });
});

