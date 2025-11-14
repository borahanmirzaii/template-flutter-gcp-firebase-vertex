/**
 * QA Agent
 * 
 * Reviews generated code for quality, bugs, and best practices.
 */

import { streamText } from 'ai';
import { google } from '@ai-sdk/google';
import { AgentResult, AgentConfig, QAReviewResult } from '../lib/types';
import { executeWithFallback } from '../lib/errors';

const SYSTEM_PROMPT = `You are a senior Flutter code reviewer.
Review code for:
1. Bugs and logic errors
2. Flutter best practices violations
3. Performance issues
4. Security vulnerabilities
5. Missing error handling
6. Accessibility issues

Provide specific, actionable feedback.`;

export async function execute(
  input: {
    frontend: Record<string, string>;
    backend: Record<string, string>;
  },
  model: string = 'gemini-1.5-pro',
  config?: AgentConfig
): Promise<AgentResult<QAReviewResult>> {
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
              content: `Review this code:\n\nFRONTEND:\n${JSON.stringify(input.frontend, null, 2)}\n\nBACKEND:\n${JSON.stringify(input.backend, null, 2)}`,
            },
          ],
          temperature: config?.temperature ?? 0.5,
          maxTokens: config?.maxTokens ?? 4000,
        });

        const text = await result.text;
        
        // Parse review for issues (simplified)
        const issues: QAReviewResult['issues'] = [];
        const criticalMatches = text.match(/critical|error|bug/gi);
        if (criticalMatches) {
          issues.push({
            severity: 'critical',
            message: 'Critical issues found in review',
          });
        }

        const reviewResult: QAReviewResult = {
          review: text,
          issues,
          passed: issues.filter(i => i.severity === 'critical').length === 0,
          score: issues.length === 0 ? 100 : Math.max(0, 100 - issues.length * 10),
        };

        const inputTokens = Math.ceil((SYSTEM_PROMPT.length + JSON.stringify(input).length) / 4);
        const outputTokens = Math.ceil(text.length / 4);

        return {
          success: true,
          data: reviewResult,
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

