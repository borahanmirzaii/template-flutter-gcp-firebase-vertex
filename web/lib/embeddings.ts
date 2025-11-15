// Embedding Generation Utility for RAG
// Purpose: Generate vector embeddings for RAG (Retrieval-Augmented Generation)
// Effect: Enables semantic search of similar code using pgvector
// Decision: Use Vertex AI text-embedding-004 model (768 dimensions)

// Note: Requires @google-cloud/vertexai package
// Install with: npm install @google-cloud/vertexai

export async function getEmbedding(text: string): Promise<number[]> {
  try {
    // Dynamic import to avoid SSR issues
    const { VertexAI } = await import('@google-cloud/vertexai');
    
    const vertexAI = new VertexAI({
      project: process.env.GCP_PROJECT_ID || process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID!,
      location: process.env.GCP_REGION || 'us-central1',
    });

    const model = vertexAI.getGenerativeModel({
      model: 'text-embedding-004',
    }) as any;

    const result = await model.embedContent({
      content: { parts: [{ text }] },
      taskType: 'RETRIEVAL_DOCUMENT',
    });
    return result.embedding?.values || []; // 768-dimensional vector
  } catch (error) {
    console.error('Failed to generate embedding:', error);
    throw error;
  }
}

