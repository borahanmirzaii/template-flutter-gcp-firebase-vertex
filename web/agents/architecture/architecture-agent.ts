/**
 * Architecture Agent
 * 
 * Designs Flutter app architecture based on requirements.
 * Generates folder structure, state management plan, and navigation design.
 */

import { streamText } from 'ai';
import { google } from '@ai-sdk/google';
import { AgentResult, AgentConfig } from '../lib/types';
import { RequirementsOutput } from '../requirements/schema';
import { ArchitectureOutput } from '../lib/types';
import { executeWithFallback } from '../lib/errors';

const SYSTEM_PROMPT = `You are a Flutter architecture expert.
Design the architecture for a Flutter app based on requirements.

Your output must be valid JSON with this structure:
{
  "structure": {
    "features": ["feature1", "feature2", ...],
    "shared": ["widgets", "utils", "models", "services"],
    "router": "lib/router/app_router.dart"
  },
  "stateManagement": "riverpod",
  "navigation": "go_router",
  "dependencies": ["package1", "package2", ...],
  "patterns": ["pattern1", "pattern2", ...]
}

RULES:
- Use Riverpod for state management (always)
- Use go_router for navigation (always)
- Organize code by features (feature-first architecture)
- Include shared utilities, widgets, models, services
- List all required dependencies (firebase packages, etc.)
- Follow Flutter best practices and clean architecture
- Be specific about folder structure

Output ONLY valid JSON.`;

export async function execute(
  input: { requirements: RequirementsOutput },
  model: string = 'gemini-1.5-pro',
  config?: AgentConfig
): Promise<AgentResult<ArchitectureOutput>> {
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
              content: `Design architecture for this app:\n${JSON.stringify(input.requirements, null, 2)}`,
            },
          ],
          temperature: config?.temperature ?? 0.5,
          maxTokens: config?.maxTokens ?? 3000,
        });

        const text = await result.text;
        let jsonText = text.trim();

        // Extract JSON
        if (jsonText.startsWith('```')) {
          const jsonMatch = jsonText.match(/```(?:json)?\n?([\s\S]*?)\n?```/);
          if (jsonMatch) jsonText = jsonMatch[1];
        }

        const parsed = JSON.parse(jsonText);

        // Validate structure
        if (!parsed.structure || !parsed.stateManagement) {
          throw new Error('Invalid architecture structure');
        }

        const validated: ArchitectureOutput = {
          structure: {
            features: parsed.structure.features || [],
            shared: parsed.structure.shared || [],
            router: parsed.structure.router || 'lib/router/app_router.dart',
          },
          stateManagement: parsed.stateManagement || 'riverpod',
          navigation: parsed.navigation || 'go_router',
          dependencies: parsed.dependencies || [],
          patterns: parsed.patterns || [],
        };

        const inputTokens = Math.ceil((SYSTEM_PROMPT.length + JSON.stringify(input).length) / 4);
        const outputTokens = Math.ceil(text.length / 4);

        return {
          success: true,
          data: validated,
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

