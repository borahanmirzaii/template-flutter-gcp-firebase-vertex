/**
 * Backend Agent
 * 
 * Generates API integration code, data models, and service layer code
 * for Flutter app backend integration.
 */

import { streamText } from 'ai';
import { google } from '@ai-sdk/google';
import { AgentResult, AgentConfig } from '../lib/types';
import { RequirementsOutput } from '../requirements/schema';
import { ArchitectureOutput } from '../lib/types';
import { executeWithFallback } from '../lib/errors';

const SYSTEM_PROMPT = `You are a Flutter backend integration expert.
Generate API client code, data models, and service layer code.

Generate Dart code for:
1. API client classes
2. Data models (Dart classes)
3. Service layer code
4. Error handling
5. Firebase integration (if needed)

Output JSON with file paths and code:
{
  "lib/models/user_model.dart": "code here",
  "lib/services/api_client.dart": "code here",
  "lib/services/auth_service.dart": "code here"
}`;

export async function execute(
  input: {
    requirements: RequirementsOutput;
    architecture: ArchitectureOutput;
  },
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
              content: `Generate backend integration code:

REQUIREMENTS:
${JSON.stringify(input.requirements, null, 2)}

ARCHITECTURE:
${JSON.stringify(input.architecture, null, 2)}

Generate all necessary backend integration files.`,
            },
          ],
          temperature: config?.temperature ?? 0.5,
          maxTokens: config?.maxTokens ?? 8000,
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

