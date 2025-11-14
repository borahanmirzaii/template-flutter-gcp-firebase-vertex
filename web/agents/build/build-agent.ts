/**
 * Build Agent
 * 
 * Non-AI agent that triggers Cloud Build for Flutter projects.
 * This is handled by the Orchestrator's triggerBuild method.
 */

import { AgentResult } from '../lib/types';

/**
 * Executes build agent
 * Note: Actual build triggering is handled by Orchestrator
 */
export async function execute(
  input: any,
  model: string = '',
  config?: any
): Promise<AgentResult<any>> {
  // Build agent is non-AI and handled by Orchestrator
  return {
    success: true,
    data: { message: 'Build triggered by Orchestrator' },
    tokensUsed: 0,
    timestamp: new Date(),
  };
}

