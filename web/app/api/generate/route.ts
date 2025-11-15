import { NextRequest, NextResponse } from 'next/server';
import { getFunctions, httpsCallable } from 'firebase/functions';
import { OrchestratorAgent } from '@/agents/orchestrator/orchestrator';
import { z } from 'zod';
import { checkRateLimit, getRateLimitHeaders } from '@/lib/rate-limit';

const GenerateRequestSchema = z.object({
  projectId: z.string().min(1),
  userInput: z.string().min(10),
  useCloudFunction: z.boolean().optional().default(false),
});

/**
 * POST /api/generate
 * 
 * Triggers the AI agent workflow to generate a Flutter app.
 * 
 * Options:
 * - useCloudFunction=true: Uses Cloud Function (recommended for production)
 * - useCloudFunction=false: Uses Orchestrator Agent directly (for development)
 */
export async function POST(req: NextRequest) {
  try {
    const userId = req.headers.get('x-user-id');
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Rate limiting - stricter for generation endpoint
    const rateLimit = checkRateLimit(`generate:${userId}`, {
      windowMs: 60 * 1000, // 1 minute
      maxRequests: 5, // 5 generations per minute
    });

    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          error: 'Rate limit exceeded',
          message: 'Too many generation requests. Please wait before trying again.',
        },
        {
          status: 429,
          headers: getRateLimitHeaders(rateLimit.remaining, rateLimit.resetAt),
        }
      );
    }

    const body = await req.json();
    const validated = GenerateRequestSchema.parse(body);
    const { projectId, userInput, useCloudFunction } = validated;

    // Option 1: Use Cloud Function (recommended for production)
    if (useCloudFunction) {
      try {
        const functions = getFunctions();
        const generateApp = httpsCallable(functions, 'generateApp');

        const result = await generateApp({
          projectId,
          userInput,
          userId,
        });

        return NextResponse.json({
          success: true,
          ...(result.data || {}),
        });
      } catch (cfError: any) {
        console.error('Cloud Function error:', cfError);
        // Fallback to direct execution
        console.log('Falling back to direct Orchestrator execution');
      }
    }

    // Option 2: Use Orchestrator Agent directly (development/fallback)
    const orchestrator = new OrchestratorAgent(projectId);

    // Execute workflow (this may take several minutes)
    // Note: For production, consider using Cloud Functions or background jobs
    const workflowState = await orchestrator.execute(userInput);

    // Return workflow state
    return NextResponse.json(
      {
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
      },
      {
        headers: getRateLimitHeaders(rateLimit.remaining, rateLimit.resetAt),
      }
    );
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.errors },
        { status: 400 }
      );
    }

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

