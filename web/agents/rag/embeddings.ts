/**
 * Embedding Generation
 * 
 * Generates vector embeddings for RAG (Retrieval Augmented Generation)
 * using Vertex AI text-embedding-004 model.
 */

import { VertexAI } from '@google-cloud/vertexai';

/**
 * Generates embedding for text
 * 
 * @param text - Text to generate embedding for
 * @returns 768-dimensional embedding vector
 */
export async function generateEmbedding(text: string): Promise<number[]> {
  try {
    const projectId = process.env.GCP_PROJECT_ID || process.env.NEXT_PUBLIC_GCP_PROJECT_ID;
    const location = process.env.GCP_LOCATION || 'us-central1';

    if (!projectId) {
      throw new Error('GCP_PROJECT_ID environment variable is required');
    }

    const vertexAI = new VertexAI({
      project: projectId,
      location,
    });

    const model = vertexAI.preview.getGenerativeModel({
      model: 'text-embedding-004',
    });

    const result = await model.embedContent({
      content: { parts: [{ text }] },
      taskType: 'RETRIEVAL_DOCUMENT',
    });

    // Extract embedding values
    const embedding = result.embedding?.values;
    
    if (!embedding || embedding.length !== 768) {
      throw new Error(`Invalid embedding dimension: ${embedding?.length || 0}, expected 768`);
    }

    return embedding;
  } catch (error) {
    console.error('Embedding generation failed:', error);
    throw new Error(`Failed to generate embedding: ${(error as Error).message}`);
  }
}

