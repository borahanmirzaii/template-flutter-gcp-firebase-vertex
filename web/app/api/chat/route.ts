// Chat API Route with RAG (Streaming)
// Purpose: AI chat endpoint with RAG for code similarity search
// Effect: Provides intelligent responses with context from similar past projects
// Decision: Use Vertex AI with embeddings for RAG, Vercel AI SDK for streaming

import { createVertex } from '@ai-sdk/google-vertex';
import { streamText } from 'ai';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getEmbedding } from '@/lib/embeddings';
import { searchSimilarCodeRAG } from '@/lib/dataconnect';
import { verifyIdToken } from '@/lib/firebase-admin';

const vertex = createVertex({
  project: process.env.GCP_PROJECT_ID || 'gen-lang-client-0847021877',
  location: process.env.GCP_REGION || 'us-central1',
});

const chatRequestSchema = z.object({
  messages: z.array(z.object({
    role: z.enum(['user', 'assistant', 'system']),
    content: z.string(),
  })),
  projectId: z.string().uuid().optional(),
  userId: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    // Verify authentication (optional but recommended)
    const authHeader = req.headers.get('authorization');
    let decodedToken = null;
    
    if (authHeader) {
      const token = authHeader.replace('Bearer ', '');
      decodedToken = await verifyIdToken(token);
    }

    // Validate request body
    const body = await req.json();
    const { messages, projectId } = chatRequestSchema.parse(body);

    // Get last user message for RAG
    const lastUserMessage = messages
      .filter(m => m.role === 'user')
      .pop()?.content || '';

    // Generate embedding and search similar code (RAG)
    let context = '';
    if (lastUserMessage && projectId) {
      try {
        const embedding = await getEmbedding(lastUserMessage);
        const similarFiles = await searchSimilarCodeRAG(embedding, 5);
        
        if (similarFiles.length > 0) {
          context = '\n\nRelevant code examples from past projects:\n' +
            similarFiles.map(file => 
              `// ${file.path}\n${file.content.substring(0, 500)}...`
            ).join('\n\n');
        }
      } catch (error) {
        console.error('RAG search failed:', error);
        // Continue without RAG context
      }
    }

    // System prompt for Flutty with RAG context
    const systemPrompt = `You are Flutty, an AI assistant that helps users create Flutter mobile applications.
Your role is to understand user requirements and guide them through the app creation process.
Ask clarifying questions when needed. Be concise and helpful.
${context ? `\n\nUse these code examples as reference when generating code:\n${context}` : ''}`;

    const result = streamText({
      model: vertex('gemini-2.5-flash-002'),
      system: systemPrompt,
      messages,
      temperature: 0.7,
      maxTokens: 2048,
    });

    return result.toDataStreamResponse();
  } catch (error: any) {
    console.error('Chat API error:', error);
    
    // Handle validation errors
    if (error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Invalid request', details: error.errors },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { error: error.message || 'Failed to process chat' },
      { status: 500 }
    );
  }
}

