/**
 * Frontend Agent
 * 
 * Generates Flutter widget code based on requirements, architecture, UI/UX design,
 * and similar code from RAG.
 */

import { streamText } from 'ai';
import { google } from '@ai-sdk/google';
import { AgentResult, AgentConfig, GeneratedFile } from '../lib/types';
import { RequirementsOutput } from '../requirements/schema';
import { ArchitectureOutput, UIUXOutput, RAGResult } from '../lib/types';
import { executeWithFallback } from '../lib/errors';

const SYSTEM_PROMPT = `You are an expert Flutter developer generating production-ready code.

Generate complete Flutter widgets following these rules:
1. Use Material 3 design
2. Use Riverpod for state management
3. Follow Flutter best practices
4. Make code production-ready (error handling, null safety)
5. Add helpful comments
6. Use const constructors where possible
7. Follow the provided architecture and UI/UX design

Generate all screens, widgets, and models needed.
Output should be a JSON object with file paths as keys and code as values:
{
  "lib/main.dart": "code here",
  "lib/app.dart": "code here",
  "lib/features/feature1/screen.dart": "code here"
}`;

export async function execute(
  input: {
    requirements: RequirementsOutput;
    architecture: ArchitectureOutput;
    uiux: UIUXOutput;
    similarCode?: RAGResult;
  },
  model: string = 'gemini-1.5-pro',
  config?: AgentConfig
): Promise<AgentResult<Record<string, string>>> {
  const startTime = Date.now();

  try {
    // Build RAG context from similar code
    const ragContext = input.similarCode?.files
      .map(file => `// ${file.path}\n${file.content}`)
      .join('\n\n') || '';

    const result = await executeWithFallback(
      async (modelName: string) => {
        const result = await streamText({
          model: google(modelName),
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            {
              role: 'user',
              content: `Generate Flutter code:

REQUIREMENTS:
${JSON.stringify(input.requirements, null, 2)}

ARCHITECTURE:
${JSON.stringify(input.architecture, null, 2)}

UI/UX DESIGN:
${JSON.stringify(input.uiux, null, 2)}

SIMILAR CODE EXAMPLES (for reference):
${ragContext || 'No similar code available'}

Generate all necessary Flutter files.`,
            },
          ],
          temperature: config?.temperature ?? 0.7,
          maxTokens: config?.maxTokens ?? 16000, // Large token limit for code generation
        });

        const text = await result.text;
        let jsonText = text.trim();

        if (jsonText.startsWith('```')) {
          const jsonMatch = jsonText.match(/```(?:json)?\n?([\s\S]*?)\n?```/);
          if (jsonMatch) jsonText = jsonMatch[1];
        }

        const parsed = JSON.parse(jsonText);

        // Validate it's an object with string values
        if (typeof parsed !== 'object' || parsed === null) {
          throw new Error('Invalid code structure: expected object with file paths');
        }

        const inputTokens = Math.ceil((SYSTEM_PROMPT.length + JSON.stringify(input).length + ragContext.length) / 4);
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

