/**
 * Requirements Agent
 * 
 * Extracts structured requirements from natural language user input.
 * Uses Vercel AI SDK with Gemini models and Zod schema validation.
 */

import { streamText } from 'ai';
import { google } from '@ai-sdk/google';
import { RequirementsSchema, RequirementsOutput } from './schema';
import { AgentResult, AgentConfig } from '../lib/types';
import { executeWithFallback } from '../lib/errors';

/**
 * System prompt for requirements extraction
 */
const SYSTEM_PROMPT = `You are a requirements analyst for Flutter app development.
Your task is to extract structured requirements from user descriptions.

Extract the following information:
1. App name (clear, concise, 1-5 words)
2. Description (detailed explanation of what the app does)
3. Features (list of features with names, descriptions, and priorities)
4. Platforms (iOS, Android, Web - can be multiple)
5. Authentication (whether user login is needed)
6. Database (whether data storage is needed)
7. Theme (primary color in hex format, design style)

IMPORTANT RULES:
- Output ONLY valid JSON matching the exact schema
- Use hex colors for theme.primaryColor (e.g., #3B82F6)
- Be thorough - if information is missing, make reasonable assumptions
- Features should be specific and actionable
- Prioritize features as high/medium/low based on importance

Output format:
{
  "appName": "string",
  "description": "string",
  "features": [
    {
      "name": "string",
      "description": "string",
      "priority": "high" | "medium" | "low"
    }
  ],
  "platforms": ["ios" | "android" | "web"],
  "authentication": boolean,
  "database": boolean,
  "theme": {
    "primaryColor": "#HEXCOLOR",
    "style": "material" | "cupertino" | "custom"
  }
}`;

/**
 * Executes the requirements agent
 * 
 * @param userInput - Natural language description of the app
 * @param model - Model to use (default: gemini-1.5-flash)
 * @param config - Agent configuration
 * @returns Agent result with extracted requirements
 */
export async function execute(
  userInput: string,
  model: string = 'gemini-1.5-flash',
  config?: AgentConfig
): Promise<AgentResult<RequirementsOutput>> {
  const startTime = Date.now();

  try {
    // Use fallback model strategy
    const result = await executeWithFallback(
      async (modelName: string) => {
        const result = await streamText({
          model: google(modelName),
          messages: [
            {
              role: 'system',
              content: SYSTEM_PROMPT,
            },
            {
              role: 'user',
              content: userInput,
            },
          ],
          temperature: config?.temperature ?? 0.3,
          maxTokens: config?.maxTokens ?? 2000,
        });

        // Get full text response
        const text = await result.text;

        // Try to extract JSON from response
        let jsonText = text.trim();
        
        // Remove markdown code blocks if present
        if (jsonText.startsWith('```')) {
          const lines = jsonText.split('\n');
          const startIndex = lines.findIndex(line => line.includes('```'));
          const endIndex = lines.findIndex((line, idx) => 
            idx > startIndex && line.includes('```')
          );
          if (endIndex > startIndex) {
            jsonText = lines.slice(startIndex + 1, endIndex).join('\n');
          }
        }

        // Parse JSON
        let parsed: any;
        try {
          parsed = JSON.parse(jsonText);
        } catch (parseError) {
          // Try to find JSON object in text
          const jsonMatch = jsonText.match(/\{[\s\S]*\}/);
          if (jsonMatch) {
            parsed = JSON.parse(jsonMatch[0]);
          } else {
            throw new Error(`Failed to parse JSON: ${parseError}`);
          }
        }

        // Validate with Zod schema
        const validated = RequirementsSchema.parse(parsed);

        // Calculate token usage (approximate)
        const inputTokens = Math.ceil((SYSTEM_PROMPT.length + userInput.length) / 4);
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
      2 // maxRetries per model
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

