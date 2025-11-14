import { describe, it, expect } from 'vitest';
import {
  selectModel,
  calculateCost,
  getModelForAgent,
  isModelSupported,
  AGENT_MODELS,
  MODEL_PRICING,
} from '@/agents/lib/model-selector';

describe('Model Selector', () => {
  describe('selectModel', () => {
    it('should select Flash for low complexity', () => {
      expect(selectModel(1)).toBe(AGENT_MODELS.DOCS);
      expect(selectModel(2)).toBe(AGENT_MODELS.DOCS);
      expect(selectModel(3)).toBe(AGENT_MODELS.DOCS);
    });

    it('should select Flash for medium complexity', () => {
      expect(selectModel(4)).toBe(AGENT_MODELS.REQUIREMENTS);
      expect(selectModel(5)).toBe(AGENT_MODELS.REQUIREMENTS);
      expect(selectModel(6)).toBe(AGENT_MODELS.REQUIREMENTS);
      expect(selectModel(7)).toBe(AGENT_MODELS.REQUIREMENTS);
    });

    it('should select Pro for high complexity', () => {
      expect(selectModel(8)).toBe(AGENT_MODELS.ARCHITECTURE);
      expect(selectModel(9)).toBe(AGENT_MODELS.ARCHITECTURE);
      expect(selectModel(10)).toBe(AGENT_MODELS.ARCHITECTURE);
    });
  });

  describe('calculateCost', () => {
    it('should calculate cost for gemini-1.5-pro', () => {
      const cost = calculateCost('gemini-1.5-pro', 1000000, 500000);
      // Input: 1M tokens * $1.25 = $1.25
      // Output: 0.5M tokens * $5.00 = $2.50
      // Total: $3.75
      expect(cost).toBeCloseTo(3.75, 2);
    });

    it('should calculate cost for gemini-1.5-flash', () => {
      const cost = calculateCost('gemini-1.5-flash', 1000000, 500000);
      // Input: 1M tokens * $0.075 = $0.075
      // Output: 0.5M tokens * $0.30 = $0.15
      // Total: $0.225
      expect(cost).toBeCloseTo(0.225, 2);
    });

    it('should calculate cost for imagen-3', () => {
      const cost = calculateCost('imagen-3', 10, 0); // 10 images
      // 10 images * $0.04 = $0.40
      expect(cost).toBeCloseTo(0.4, 2);
    });

    it('should return 0 for unknown model', () => {
      const cost = calculateCost('unknown-model', 1000, 500);
      expect(cost).toBe(0);
    });

    it('should handle zero tokens', () => {
      const cost = calculateCost('gemini-1.5-flash', 0, 0);
      expect(cost).toBe(0);
    });
  });

  describe('getModelForAgent', () => {
    it('should return correct model for known agents', () => {
      expect(getModelForAgent('requirements')).toBe(AGENT_MODELS.REQUIREMENTS);
      expect(getModelForAgent('architecture')).toBe(AGENT_MODELS.ARCHITECTURE);
      expect(getModelForAgent('frontend')).toBe(AGENT_MODELS.FRONTEND);
      expect(getModelForAgent('backend')).toBe(AGENT_MODELS.BACKEND);
    });

    it('should return default model for unknown agent', () => {
      expect(getModelForAgent('unknown-agent')).toBe(AGENT_MODELS.REQUIREMENTS);
    });

    it('should handle case-insensitive agent names', () => {
      expect(getModelForAgent('REQUIREMENTS')).toBe(AGENT_MODELS.REQUIREMENTS);
      expect(getModelForAgent('Requirements')).toBe(AGENT_MODELS.REQUIREMENTS);
    });
  });

  describe('isModelSupported', () => {
    it('should return true for supported models', () => {
      expect(isModelSupported('gemini-1.5-pro')).toBe(true);
      expect(isModelSupported('gemini-1.5-flash')).toBe(true);
      expect(isModelSupported('imagen-3')).toBe(true);
      expect(isModelSupported('gemini-2.0-flash-exp')).toBe(true);
    });

    it('should return false for unsupported models', () => {
      expect(isModelSupported('gpt-4')).toBe(false);
      expect(isModelSupported('claude-3')).toBe(false);
      expect(isModelSupported('unknown')).toBe(false);
    });
  });
});

