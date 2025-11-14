/**
 * RAG Agent
 * 
 * Retrieves similar code from past projects using vector similarity search.
 * Uses pgvector via Firebase Data Connect for efficient similarity search.
 */

import { AgentResult, AgentConfig } from '../lib/types';
import { RequirementsOutput } from '../requirements/schema';
import { RAGResult } from '../lib/types';
import { generateEmbedding } from './embeddings';
import { executeWithRetry } from '../lib/errors';
import { searchSimilarCode } from './dataconnect';

/**
 * Executes RAG search
 * 
 * @param input - Input containing requirements
 * @param model - Model name (not used for RAG, kept for consistency)
 * @param config - Agent configuration
 * @returns Agent result with similar code files
 */
export async function execute(
  input: { requirements: RequirementsOutput },
  model: string = 'gemini-1.5-flash',
  config?: AgentConfig
): Promise<AgentResult<RAGResult>> {
  const startTime = Date.now();

  try {
    // Generate embedding from requirements
    const requirementsText = JSON.stringify(input.requirements);
    const embedding = await generateEmbedding(requirementsText);

    // Search similar code using Firebase Data Connect
    const similarFiles = await executeWithRetry(
      async () => {
        return await searchSimilarCode(embedding, 10, 0.7); // Top 10 results with 0.7 threshold
      },
      config?.maxRetries || 3,
      1000
    );

    const result: RAGResult = {
      files: similarFiles.map(file => ({
        path: file.path,
        content: file.content,
        language: file.language,
        similarity: file.similarity || 0,
        projectId: file.projectId,
      })),
      queryEmbedding: embedding,
    };

    return {
      success: true,
      data: result,
      tokensUsed: 0, // Embeddings don't use tokens
      duration: Date.now() - startTime,
      timestamp: new Date(),
    };
  } catch (error) {
    return {
      success: false,
      error: (error as Error).message,
      duration: Date.now() - startTime,
      timestamp: new Date(),
    };
  }
}


