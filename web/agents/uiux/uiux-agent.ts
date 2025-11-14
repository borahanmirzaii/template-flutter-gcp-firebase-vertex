/**
 * UI/UX Agent
 * 
 * Creates UI/UX designs based on requirements and architecture.
 * Generates component hierarchy, navigation flow, and theme configuration.
 */

import { streamText } from 'ai';
import { google } from '@ai-sdk/google';
import { AgentResult, AgentConfig, UIUXOutput } from '../lib/types';
import { RequirementsOutput } from '../requirements/schema';
import { ArchitectureOutput } from '../lib/types';
import { executeWithFallback } from '../lib/errors';

const SYSTEM_PROMPT = `You are a UI/UX designer for Flutter apps.
Design the UI/UX based on requirements and architecture.

Output valid JSON:
{
  "componentHierarchy": [
    {
      "name": "ComponentName",
      "type": "Screen" | "Widget" | "Dialog",
      "children": ["child1", "child2"]
    }
  ],
  "navigationFlow": [
    {
      "from": "Screen1",
      "to": "Screen2",
      "action": "button tap" | "navigation" | "deep link"
    }
  ],
  "theme": {
    "colors": {
      "primary": "#HEX",
      "secondary": "#HEX",
      "background": "#HEX",
      "surface": "#HEX"
    },
    "typography": {
      "fontFamily": "Roboto",
      "headline": {...},
      "body": {...}
    },
    "spacing": {
      "xs": 4,
      "sm": 8,
      "md": 16,
      "lg": 24
    }
  }
}

Rules:
- Use Material 3 design principles
- Follow Flutter widget hierarchy
- Design responsive layouts
- Include accessibility considerations`;

export async function execute(
  input: {
    requirements: RequirementsOutput;
    architecture: ArchitectureOutput;
  },
  model: string = 'gemini-1.5-flash',
  config?: AgentConfig
): Promise<AgentResult<UIUXOutput>> {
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
              content: `Design UI/UX:\nRequirements: ${JSON.stringify(input.requirements, null, 2)}\nArchitecture: ${JSON.stringify(input.architecture, null, 2)}`,
            },
          ],
          temperature: config?.temperature ?? 0.7,
          maxTokens: config?.maxTokens ?? 4000,
        });

        const text = await result.text;
        let jsonText = text.trim();

        if (jsonText.startsWith('```')) {
          const jsonMatch = jsonText.match(/```(?:json)?\n?([\s\S]*?)\n?```/);
          if (jsonMatch) jsonText = jsonMatch[1];
        }

        const parsed = JSON.parse(jsonText);

        const validated: UIUXOutput = {
          componentHierarchy: parsed.componentHierarchy || [],
          navigationFlow: parsed.navigationFlow || [],
          theme: parsed.theme || {
            colors: {},
            typography: {},
            spacing: {},
          },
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

