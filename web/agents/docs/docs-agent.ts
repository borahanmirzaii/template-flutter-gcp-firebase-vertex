/**
 * Docs Agent
 * 
 * Generates documentation for the generated Flutter app.
 */

import { streamText } from 'ai';
import { google } from '@ai-sdk/google';
import { AgentResult, AgentConfig } from '../lib/types';
import { executeWithFallback } from '../lib/errors';

const SYSTEM_PROMPT = `You are a technical writer for Flutter apps.
Generate comprehensive documentation including:
- README.md with setup instructions
- API documentation
- Code comments
- User guides

Output JSON with file paths and documentation content.`;

export async function execute(
  input: { codegen: any },
  model: string = 'gemini-1.5-flash',
  config?: AgentConfig
): Promise<AgentResult<Record<string, string>>> {
  const startTime = Date.now();

  try {
    const result = await executeWithFallback(
      async (modelName: string) => {
        const result = await streamText({
          model: google(modelName),
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            {
              role: 'user',
              content: `Generate documentation for:\n${JSON.stringify(input.codegen, null, 2)}`,
            },
          ],
          temperature: config?.temperature ?? 0.3,
          maxTokens: config?.maxTokens ?? 4000,
        });

        const text = await result.text;
        let jsonText = text.trim();

        if (jsonText.startsWith('```')) {
          const jsonMatch = jsonText.match(/```(?:json)?\n?([\s\S]*?)\n?```/);
          if (jsonMatch) jsonText = jsonMatch[1];
        }

        const parsed = JSON.parse(jsonText);

        const inputTokens = Math.ceil((SYSTEM_PROMPT.length + JSON.stringify(input).length) / 4);
        const outputTokens = Math.ceil(text.length / 4);

        return {
          success: true,
          data: parsed,
          tokensUsed: inputTokens + outputTokens,
          duration: Date.now() - startTime,
          timestamp: new Date(),
        };
      },
      model,
      2
    );

    return result;
  } catch (error) {
    return {
      success: false,
      error: (error as Error).message,
      duration: Date.now() - startTime,
      timestamp: new Date(),
    };
  }
}

