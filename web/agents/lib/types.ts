/**
 * Shared TypeScript types for AI Agents System
 * 
 * This file defines all shared types used across agents for type safety
 * and consistency throughout the system.
 */

/**
 * Agent execution result
 * Contains the result of an agent's execution with metadata
 */
export interface AgentResult<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  tokensUsed?: number;
  cost?: number;
  duration?: number;
  timestamp?: Date;
}

/**
 * Workflow state
 * Tracks the current state of the app generation workflow
 */
export interface WorkflowState {
  projectId: string;
  status: WorkflowStatus;
  currentAgent: string | null;
  results: Record<string, AgentResult>;
  errors: string[];
  startedAt: Date;
  updatedAt: Date;
  progress?: number; // 0-100 percentage
}

/**
 * Workflow status enumeration
 * Represents the current stage of the generation workflow
 */
export type WorkflowStatus =
  | 'initializing'
  | 'requirements'
  | 'architecture'
  | 'design'
  | 'coding'
  | 'qa'
  | 'building'
  | 'completed'
  | 'failed';

/**
 * Agent configuration
 * Defines how an agent should be executed
 */
export interface AgentConfig {
  model: string;
  complexity: number;
  maxRetries?: number;
  timeout?: number;
  temperature?: number;
  maxTokens?: number;
}

/**
 * Agent registry entry
 * Maps agent names to their configurations
 */
export interface AgentRegistryEntry {
  name: string;
  config: AgentConfig;
  dependencies?: string[]; // Other agents that must run first
}

/**
 * Requirements extraction output
 * Structured requirements extracted from user input
 */
export interface RequirementsOutput {
  appName: string;
  description: string;
  features: Array<{
    name: string;
    description: string;
    priority: 'high' | 'medium' | 'low';
  }>;
  platforms: Array<'ios' | 'android' | 'web'>;
  authentication: boolean;
  database: boolean;
  theme: {
    primaryColor: string;
    style: 'material' | 'cupertino' | 'custom';
  };
}

/**
 * Architecture design output
 * Defines the app's architecture structure
 */
export interface ArchitectureOutput {
  structure: {
    features: string[];
    shared: string[];
    router: string;
  };
  stateManagement: 'riverpod';
  navigation: 'go_router';
  dependencies: string[];
  patterns: string[];
}

/**
 * UI/UX design output
 * Defines the app's UI/UX design
 */
export interface UIUXOutput {
  componentHierarchy: Array<{
    name: string;
    type: string;
    children?: string[];
  }>;
  navigationFlow: Array<{
    from: string;
    to: string;
    action: string;
  }>;
  theme: {
    colors: Record<string, string>;
    typography: Record<string, any>;
    spacing: Record<string, number>;
  };
}

/**
 * Generated file
 * Represents a single generated code file
 */
export interface GeneratedFile {
  path: string;
  content: string;
  language: string;
  size?: number;
}

/**
 * Codegen output
 * Complete project structure with files
 */
export interface CodegenOutput {
  files: GeneratedFile[];
  projectStructure: {
    name: string;
    version: string;
    description?: string;
  };
  downloadUrl?: string;
  fileCount: number;
}

/**
 * RAG search result
 * Similar code retrieved from past projects
 */
export interface RAGResult {
  files: Array<{
    path: string;
    content: string;
    language: string;
    similarity: number;
    projectId?: string;
  }>;
  queryEmbedding?: number[];
}

/**
 * QA review result
 * Code quality review output
 */
export interface QAReviewResult {
  review: string;
  issues: Array<{
    severity: 'critical' | 'high' | 'medium' | 'low';
    file?: string;
    line?: number;
    message: string;
  }>;
  passed: boolean;
  score?: number; // 0-100 quality score
}

/**
 * Cost tracking
 * Tracks token usage and costs per agent
 */
export interface CostTracking {
  agentName: string;
  tokensUsed: number;
  cost: number;
  model: string;
  timestamp: Date;
}

/**
 * Error with context
 * Enhanced error type with additional context
 */
export interface AgentError extends Error {
  agentName?: string;
  retryCount?: number;
  originalError?: Error;
  context?: Record<string, any>;
}

