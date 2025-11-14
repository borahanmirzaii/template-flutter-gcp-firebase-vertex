import * as functions from 'firebase-functions/v2';
import { onCall, HttpsError } from 'firebase-functions/v2/https';
import { getFirestore } from 'firebase-admin/firestore';
import { triggerCloudBuild } from '../services/cloudBuild';
import { orchestrateAgents } from '../lib/agents';
import { storageService } from '../services/storage';
import { GenerateAppRequestSchema, validateRequest } from '../lib/validation';
import type { GenerateAppRequest } from '../lib/validation';

export const generateApp = onCall<GenerateAppRequest>(
  {
    region: 'us-central1',
    memory: '2GiB',
    timeoutSeconds: 540,
    maxInstances: 10,
  },
  async (request) => {
    // Validate request data
    const validatedData = validateRequest(GenerateAppRequestSchema, request.data);
    const { projectId, userInput, userId } = validatedData;

    // Verify authentication
    if (!request.auth) {
      throw new HttpsError('unauthenticated', 'User must be authenticated');
    }

    if (request.auth.uid !== userId) {
      throw new HttpsError('permission-denied', 'User ID mismatch');
    }

    try {
      const db = getFirestore();

      // Update project status
      await db.collection('projects').doc(projectId).update({
        status: 'generating',
        startedAt: new Date(),
      });

      // Step 1: Orchestrate AI agents to generate code
      functions.logger.info('Starting agent orchestration', { projectId });
      const generatedCode = await orchestrateAgents(userInput, projectId);

      // Step 2: Upload generated files to Cloud Storage
      functions.logger.info('Uploading generated files to Cloud Storage', { projectId });
      await storageService.uploadGeneratedCode(projectId, generatedCode.files);

      // Step 3: Store generated files metadata in Firestore
      functions.logger.info('Storing generated files metadata', { projectId });
      const batch = db.batch();

      for (const file of generatedCode.files) {
        const fileRef = db.collection('generated_files').doc();
        batch.set(fileRef, {
          projectId,
          path: file.path,
          content: file.content,
          language: file.language,
          createdAt: new Date(),
        });
      }

      await batch.commit();

      // Step 4: Trigger Cloud Build to build Flutter app
      functions.logger.info('Triggering Cloud Build', { projectId });
      const buildId = await triggerCloudBuild(projectId, generatedCode);

      // Update project with build ID
      await db.collection('projects').doc(projectId).update({
        status: 'building',
        buildId,
        updatedAt: new Date(),
      });

      return {
        success: true,
        projectId,
        buildId,
        message: 'App generation started successfully',
      };
    } catch (error: any) {
      functions.logger.error('Error generating app', { error, projectId });

      // Update project with error status
      await getFirestore().collection('projects').doc(projectId).update({
        status: 'failed',
        error: error.message,
        updatedAt: new Date(),
      });

      throw new HttpsError('internal', `Failed to generate app: ${error.message}`);
    }
  }
);

