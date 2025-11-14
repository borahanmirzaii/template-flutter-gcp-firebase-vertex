/**
 * Orchestrator-specific types
 */

import { AgentConfig } from '../lib/types';

/**
 * Agent registry configuration
 * Defines all agents and their configurations
 */
export const AGENT_REGISTRY: Record<string, AgentConfig> = {
  requirements: {
    model: 'gemini-1.5-flash',
    complexity: 5,
    maxRetries: 3,
    timeout: 30000,
    temperature: 0.3,
  },
  architecture: {
    model: 'gemini-1.5-pro',
    complexity: 9,
    maxRetries: 3,
    timeout: 60000,
    temperature: 0.5,
  },
  uiux: {
    model: 'gemini-1.5-flash',
    complexity: 6,
    maxRetries: 3,
    timeout: 30000,
    temperature: 0.7,
  },
  frontend: {
    model: 'gemini-1.5-pro',
    complexity: 9,
    maxRetries: 2,
    timeout: 120000,
    temperature: 0.7,
  },
  backend: {
    model: 'gemini-1.5-flash',
    complexity: 7,
    maxRetries: 2,
    timeout: 60000,
    temperature: 0.5,
  },
  rag: {
    model: 'gemini-1.5-flash',
    complexity: 4,
    maxRetries: 3,
    timeout: 30000,
  },
  qa: {
    model: 'gemini-1.5-pro',
    complexity: 8,
    maxRetries: 2,
    timeout: 90000,
    temperature: 0.5,
  },
  codegen: {
    model: 'gemini-1.5-pro',
    complexity: 9,
    maxRetries: 2,
    timeout: 120000,
    temperature: 0.4,
  },
  docs: {
    model: 'gemini-1.5-flash',
    complexity: 3,
    maxRetries: 2,
    timeout: 30000,
    temperature: 0.3,
  },
  assets: {
    model: 'imagen-3',
    complexity: 5,
    maxRetries: 2,
    timeout: 60000,
  },
  deployment: {
    model: 'gemini-1.5-flash',
    complexity: 6,
    maxRetries: 2,
    timeout: 60000,
    temperature: 0.5,
  },
};

/**
 * Agent execution order
 * Defines the sequence and dependencies
 */
export const AGENT_EXECUTION_ORDER = [
  'requirements',
  ['rag', 'architecture'], // Parallel
  'uiux',
  ['frontend', 'backend'], // Parallel
  'qa',
  'codegen',
  'docs',
  'build',
  'deployment',
] as const;

