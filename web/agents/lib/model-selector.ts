/**
 * Model Selection Logic
 * 
 * Selects the appropriate Gemini model based on task complexity
 * and cost optimization requirements.
 * 
 * Note: Actual model names may need verification with Vertex AI
 */

/**
 * Agent model configuration
 * Maps agent names to their model configurations
 * 
 * TODO: Verify actual model names with Vertex AI API
 * Current names are placeholders - may need to use:
 * - gemini-1.5-pro
 * - gemini-1.5-flash
 * - gemini-2.0-flash-exp (if available)
 */
export const AGENT_MODELS = {
  ORCHESTRATOR: 'gemini-1.5-pro',
  REQUIREMENTS: 'gemini-1.5-flash',
  ARCHITECTURE: 'gemini-1.5-pro',
  UIUX: 'gemini-1.5-flash',
  FRONTEND: 'gemini-1.5-pro',
  BACKEND: 'gemini-1.5-flash',
  RAG: 'gemini-1.5-flash',
  QA: 'gemini-1.5-pro',
  CODEGEN: 'gemini-1.5-pro',
  DOCS: 'gemini-1.5-flash', // Use cheapest for simple tasks
  ASSETS: 'imagen-3',
  DEPLOYMENT: 'gemini-1.5-flash',
} as const;

/**
 * Model pricing (per 1M tokens)
 * Approximate costs - verify with current pricing
 */
export const MODEL_PRICING = {
  'gemini-1.5-pro': {
    input: 1.25, // $1.25 per 1M input tokens
    output: 5.00, // $5.00 per 1M output tokens
  },
  'gemini-1.5-flash': {
    input: 0.075, // $0.075 per 1M input tokens
    output: 0.30, // $0.30 per 1M output tokens
  },
  'imagen-3': {
    perImage: 0.04, // $0.04 per image
  },
} as const;

/**
 * Selects model based on complexity score
 * 
 * @param complexity - Complexity score (1-10)
 * @returns Model name to use
 */
export function selectModel(complexity: number): string {
  if (complexity < 4) {
    // Simple tasks - use Flash (cheapest)
    return AGENT_MODELS.DOCS;
  }
  if (complexity < 8) {
    // Medium complexity - use Flash
    return AGENT_MODELS.REQUIREMENTS;
  }
  // High complexity - use Pro
  return AGENT_MODELS.ARCHITECTURE;
}

/**
 * Calculates cost based on token usage
 * 
 * @param model - Model name
 * @param inputTokens - Input tokens used
 * @param outputTokens - Output tokens used
 * @returns Cost in USD
 */
export function calculateCost(
  model: string,
  inputTokens: number,
  outputTokens: number = 0
): number {
  const pricing = MODEL_PRICING[model as keyof typeof MODEL_PRICING];
  
  if (!pricing) {
    console.warn(`Unknown model pricing for: ${model}`);
    return 0;
  }

  if (model === 'imagen-3') {
    // Imagen pricing is per image, not per token
    if ('perImage' in pricing) {
      return pricing.perImage * inputTokens; // inputTokens = image count
    }
    // Fallback (should not happen for imagen-3)
    return 0;
  }

  // For token-based models, ensure pricing has input/output properties
  if ('input' in pricing && 'output' in pricing) {
    const inputCost = (inputTokens / 1_000_000) * pricing.input;
    const outputCost = (outputTokens / 1_000_000) * pricing.output;
    return inputCost + outputCost;
  }

  // Fallback for unknown pricing structure
  return 0;
}

/**
 * Gets model configuration for an agent
 * 
 * @param agentName - Name of the agent
 * @returns Model name
 */
export function getModelForAgent(agentName: string): string {
  const upperName = agentName.toUpperCase() as keyof typeof AGENT_MODELS;
  return AGENT_MODELS[upperName] || AGENT_MODELS.REQUIREMENTS;
}

/**
 * Validates if a model name is supported
 * 
 * @param model - Model name to validate
 * @returns True if model is supported
 */
export function isModelSupported(model: string): boolean {
  return Object.values(AGENT_MODELS).includes(model as any) ||
         model === 'imagen-3' ||
         model.startsWith('gemini-');
}

