/**
 * Request Validation Schemas
 * 
 * Zod schemas for validating Cloud Function requests
 */

import { z } from 'zod';

import { HttpsError } from 'firebase-functions/v2/https';

/**
 * Validates request data against a Zod schema
 * Throws HttpsError if validation fails (for Cloud Functions)
 */
export function validateRequest<T>(schema: z.ZodSchema<T>, data: unknown): T {
  try {
    return schema.parse(data);
  } catch (error) {
    if (error instanceof z.ZodError) {
      const errorMessage = error.errors.map(e => `${e.path.join('.')}: ${e.message}`).join(', ');
      throw new HttpsError('invalid-argument', `Validation error: ${errorMessage}`);
    }
    throw error;
  }
}

// Generate App Request
export const GenerateAppRequestSchema = z.object({
  projectId: z.string().min(1, 'Project ID is required'),
  userInput: z.string().min(10, 'User input must be at least 10 characters'),
  userId: z.string().min(1, 'User ID is required'),
});

export type GenerateAppRequest = z.infer<typeof GenerateAppRequestSchema>;

// Get Project Status Request
export const GetProjectStatusRequestSchema = z.object({
  projectId: z.string().min(1, 'Project ID is required'),
  userId: z.string().min(1, 'User ID is required'),
});

export type GetProjectStatusRequest = z.infer<typeof GetProjectStatusRequestSchema>;

// Get Build Download URL Request
export const GetBuildDownloadUrlRequestSchema = z.object({
  projectId: z.string().min(1, 'Project ID is required'),
  buildId: z.string().min(1, 'Build ID is required'),
  userId: z.string().min(1, 'User ID is required'),
});

export type GetBuildDownloadUrlRequest = z.infer<typeof GetBuildDownloadUrlRequestSchema>;

// Generate Embeddings Request
export const GenerateEmbeddingsRequestSchema = z.object({
  projectId: z.string().min(1, 'Project ID is required'),
  fileIds: z.array(z.string().min(1)).min(1, 'At least one file ID is required'),
});

export type GenerateEmbeddingsRequest = z.infer<typeof GenerateEmbeddingsRequestSchema>;

