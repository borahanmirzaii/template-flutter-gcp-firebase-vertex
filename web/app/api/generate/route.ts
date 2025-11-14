import { NextRequest, NextResponse } from 'next/server';
import { OrchestratorAgent } from '@/agents/orchestrator/orchestrator';

/**
 * POST /api/generate
 * 
 * Triggers the AI agent workflow to generate a Flutter app.
 * Uses the Orchestrator Agent to coordinate all 13 agents.
 */
export async function POST(req: NextRequest) {
  try {
    const userId = req.headers.get('x-user-id');
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { projectId, userInput } = await req.json();

    if (!projectId || !userInput) {
      return NextResponse.json(
        { error: 'Missing required fields: projectId, userInput' },
        { status: 400 }
      );
    }

    // Validate user input
    if (typeof userInput !== 'string' || userInput.trim().length === 0) {
      return NextResponse.json(
        { error: 'userInput must be a non-empty string' },
        { status: 400 }
      );
    }

    // Initialize Orchestrator Agent
    const orchestrator = new OrchestratorAgent(projectId);

    // Execute workflow (this may take several minutes)
    // Consider running this in a background job for production
    const workflowState = await orchestrator.execute(userInput);

    // Return workflow state
    return NextResponse.json({
      success: true,
      projectId: workflowState.projectId,
      status: workflowState.status,
      progress: workflowState.progress,
      currentAgent: workflowState.currentAgent,
      errors: workflowState.errors,
      results: {
        codegen: workflowState.results.codegen?.data,
        downloadUrl: workflowState.results.codegen?.data?.downloadUrl,
      },
    });
  } catch (error: any) {
    console.error('Generate API error:', error);
    return NextResponse.json(
      { 
        success: false,
        error: error.message || 'Internal server error',
        details: process.env.NODE_ENV === 'development' ? error.stack : undefined,
      },
      { status: 500 }
    );
  }
}

