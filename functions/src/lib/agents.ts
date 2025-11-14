/**
 * Agent Orchestration
 * 
 * Uses the Orchestrator Adapter to execute the full agent workflow.
 * The adapter handles server-side orchestration with Firebase Admin SDK.
 */

import { executeOrchestration } from './orchestrator-adapter';

export interface GeneratedFile {
  path: string;
  content: string;
  language: string;
}

export interface GeneratedCode {
  files: GeneratedFile[];
  projectStructure: Record<string, any>;
}

/**
 * Orchestrates AI agents to generate Flutter app code
 * 
 * @param userInput - Natural language description of the app
 * @param projectId - Unique project identifier
 * @returns Generated code structure with files and metadata
 */
export async function orchestrateAgents(
  userInput: string,
  projectId: string
): Promise<GeneratedCode> {
  return await executeOrchestration(userInput, projectId);
}

