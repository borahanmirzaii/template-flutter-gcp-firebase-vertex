import { createVertex } from '@ai-sdk/google-vertex';
import { streamText } from 'ai';
import { NextRequest } from 'next/server';

const vertex = createVertex({
  project: 'gen-lang-client-0847021877',
  location: 'us-central1',
});

export async function POST(req: NextRequest) {
  try {
    const { messages, projectId } = await req.json();

    // System prompt for Flutty
    const systemPrompt = `You are Flutty, an AI assistant that helps users create Flutter mobile applications.
Your role is to understand user requirements and guide them through the app creation process.
Ask clarifying questions when needed. Be concise and helpful.`;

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
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}

