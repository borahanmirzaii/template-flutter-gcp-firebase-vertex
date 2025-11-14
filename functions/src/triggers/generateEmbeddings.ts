import { onCall, HttpsError } from 'firebase-functions/v2/https';
import { getFirestore } from 'firebase-admin/firestore';
import { vertexAI } from '../services/vertexAI';
import * as functions from 'firebase-functions/v2';
import { GenerateEmbeddingsRequestSchema, validateRequest } from '../lib/validation';
import type { GenerateEmbeddingsRequest } from '../lib/validation';

export const generateEmbeddings = onCall<GenerateEmbeddingsRequest>(
  {
    region: 'us-central1',
    memory: '1GiB',
  },
  async (request) => {
    if (!request.auth) {
      throw new HttpsError('unauthenticated', 'User must be authenticated');
    }

    // Validate request data
    const validatedData = validateRequest(GenerateEmbeddingsRequestSchema, request.data);
    const { projectId, fileIds } = validatedData;

    try {
      const db = getFirestore();
      const embeddings: any[] = [];

      // Generate embeddings for each file
      for (const fileId of fileIds) {
        const fileDoc = await db.collection('generated_files').doc(fileId).get();

        if (!fileDoc.exists) {
          functions.logger.warn('File not found for embedding', { fileId });
          continue;
        }

        const fileData = fileDoc.data()!;
        
        // Verify file belongs to the project
        if (fileData.projectId !== projectId) {
          functions.logger.warn('File does not belong to project', { fileId, projectId });
          continue;
        }

        const text = `${fileData.path}\n${fileData.content}`;

        // Generate embedding using Vertex AI
        const embedding = await vertexAI.generateEmbedding(text);

        embeddings.push({
          fileId,
          embedding,
        });

        // Store embedding in Firestore
        await db.collection('generated_files').doc(fileId).update({
          embedding,
          embeddingUpdatedAt: new Date(),
        });

        functions.logger.info('Generated embedding', { fileId, projectId });
      }

      return {
        success: true,
        projectId,
        embeddingsGenerated: embeddings.length,
      };
    } catch (error: any) {
      functions.logger.error('Error generating embeddings', { error, projectId });
      throw new HttpsError('internal', `Failed to generate embeddings: ${error.message}`);
    }
  }
);

