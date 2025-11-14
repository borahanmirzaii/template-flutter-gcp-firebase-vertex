/**
 * Error Handling Utilities
 * 
 * Provides enhanced error handling with retry logic, fallback strategies,
 * and error context for better debugging and monitoring.
 */

import { AgentError } from './types';

/**
 * Sleep utility for retry delays
 */
export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Creates an enhanced error with context
 */
export function createAgentError(
  message: string,
  agentName?: string,
  originalError?: Error,
  context?: Record<string, any>
): AgentError {
  const error = new Error(message) as AgentError;
  error.agentName = agentName;
  error.originalError = originalError;
  error.context = context;
  return error;
}

/**
 * Executes a function with retry logic and exponential backoff
 * 
 * @param fn - Function to execute
 * @param maxRetries - Maximum number of retries (default: 3)
 * @param initialBackoffMs - Initial backoff delay in milliseconds (default: 1000)
 * @param onRetry - Optional callback called on each retry
 * @returns Result of the function execution
 */
export async function executeWithRetry<T>(
  fn: () => Promise<T>,
  maxRetries: number = 3,
  initialBackoffMs: number = 1000,
  onRetry?: (attempt: number, error: Error) => void
): Promise<T> {
  let lastError: Error | undefined;

  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error as Error;
      
      if (attempt === maxRetries - 1) {
        // Last attempt failed
        throw createAgentError(
          `Max retries (${maxRetries}) exceeded`,
          undefined,
          lastError,
          { attempts: attempt + 1 }
        );
      }

      // Calculate exponential backoff
      const backoffMs = initialBackoffMs * Math.pow(2, attempt);
      
      if (onRetry) {
        onRetry(attempt + 1, lastError);
      }

      // Wait before retrying
      await sleep(backoffMs);
    }
  }

  throw lastError || new Error('Unknown error in retry logic');
}

/**
 * Executes a function with timeout
 * 
 * @param fn - Function to execute
 * @param timeoutMs - Timeout in milliseconds
 * @returns Result of the function execution
 */
export async function executeWithTimeout<T>(
  fn: () => Promise<T>,
  timeoutMs: number
): Promise<T> {
  return Promise.race([
    fn(),
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error(`Operation timed out after ${timeoutMs}ms`)), timeoutMs)
    ),
  ]);
}

/**
 * Fallback model selection strategy
 * Falls back to simpler/cheaper models on error
 */
export const FALLBACK_MODELS: Record<string, string[]> = {
  'gemini-1.5-pro': ['gemini-1.5-flash', 'gemini-1.5-flash'],
  'gemini-1.5-flash': ['gemini-1.5-flash'], // Already cheapest
};

/**
 * Gets fallback model for a given model
 * 
 * @param model - Current model name
 * @returns Fallback model name
 */
export function getFallbackModel(model: string): string {
  const fallbacks = FALLBACK_MODELS[model];
  if (fallbacks && fallbacks.length > 0) {
    return fallbacks[0];
  }
  // Default fallback to Flash
  return 'gemini-1.5-flash';
}

/**
 * Executes a function with fallback model strategy
 * Tries primary model first, falls back to cheaper model on error
 * 
 * @param fn - Function that takes model name and returns result
 * @param primaryModel - Primary model to use
 * @param maxRetries - Maximum retries per model
 * @returns Result of the function execution
 */
export async function executeWithFallback<T>(
  fn: (model: string) => Promise<T>,
  primaryModel: string,
  maxRetries: number = 2
): Promise<T> {
  const models = [primaryModel, getFallbackModel(primaryModel)];
  
  for (const model of models) {
    try {
      return await executeWithRetry(
        () => fn(model),
        maxRetries,
        1000,
        (attempt, error) => {
          console.warn(`Retry attempt ${attempt} with model ${model}:`, error.message);
        }
      );
    } catch (error) {
      console.warn(`Model ${model} failed, trying fallback...`, error);
      if (model === models[models.length - 1]) {
        // Last model failed
        throw createAgentError(
          `All models failed. Last error: ${(error as Error).message}`,
          undefined,
          error as Error,
          { models: models }
        );
      }
    }
  }

  throw new Error('Fallback execution failed');
}

/**
 * Error classification
 */
export enum ErrorType {
  NETWORK = 'NETWORK',
  TIMEOUT = 'TIMEOUT',
  RATE_LIMIT = 'RATE_LIMIT',
  INVALID_INPUT = 'INVALID_INPUT',
  MODEL_ERROR = 'MODEL_ERROR',
  UNKNOWN = 'UNKNOWN',
}

/**
 * Classifies an error type
 */
export function classifyError(error: Error): ErrorType {
  const message = error.message.toLowerCase();
  
  if (message.includes('timeout') || message.includes('timed out')) {
    return ErrorType.TIMEOUT;
  }
  if (message.includes('rate limit') || message.includes('quota')) {
    return ErrorType.RATE_LIMIT;
  }
  if (message.includes('network') || message.includes('fetch')) {
    return ErrorType.NETWORK;
  }
  if (message.includes('invalid') || message.includes('validation')) {
    return ErrorType.INVALID_INPUT;
  }
  if (message.includes('model') || message.includes('api')) {
    return ErrorType.MODEL_ERROR;
  }
  
  return ErrorType.UNKNOWN;
}

/**
 * Determines if an error is retryable
 */
export function isRetryableError(error: Error): boolean {
  const type = classifyError(error);
  return [
    ErrorType.NETWORK,
    ErrorType.TIMEOUT,
    ErrorType.RATE_LIMIT,
  ].includes(type);
}

