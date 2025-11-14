/**
 * Agent Orchestration
 * 
 * Uses the Orchestrator Adapter to execute the full agent workflow.
 * The adapter handles communication with the Next.js API that hosts the agents.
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

