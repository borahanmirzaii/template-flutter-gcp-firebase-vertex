import { onCall, HttpsError } from 'firebase-functions/v2/https';
import { getFirestore } from 'firebase-admin/firestore';
import { storageService } from '../services/storage';
import * as functions from 'firebase-functions/v2';
import { GetBuildDownloadUrlRequestSchema, validateRequest } from '../lib/validation';
import type { GetBuildDownloadUrlRequest } from '../lib/validation';

export const getBuildDownloadUrl = onCall<GetBuildDownloadUrlRequest>(
  {
    region: 'us-central1',
    memory: '512MiB',
  },
  async (request) => {
    // Validate request data
    const validatedData = validateRequest(GetBuildDownloadUrlRequestSchema, request.data);
    const { projectId, buildId, userId } = validatedData;

    // Verify authentication
    if (!request.auth || request.auth.uid !== userId) {
      throw new HttpsError('permission-denied', 'Access denied');
    }

    try {
      const db = getFirestore();

      // Verify project exists and belongs to user
      const projectDoc = await db.collection('projects').doc(projectId).get();

      if (!projectDoc.exists) {
        throw new HttpsError('not-found', 'Project not found');
      }

      const projectData = projectDoc.data()!;

      if (projectData.userId !== userId) {
        throw new HttpsError('permission-denied', 'Project does not belong to user');
      }

      // Verify buildId matches project
      if (projectData.buildId !== buildId) {
        throw new HttpsError('invalid-argument', 'Build ID does not match project');
      }

      // Get signed download URL from Storage
      const downloadUrl = await storageService.getBuildArtifactUrl(projectId, buildId);

      if (!downloadUrl) {
        throw new HttpsError('not-found', 'Build artifact not found. Build may still be in progress.');
      }

      functions.logger.info('Generated download URL', { projectId, buildId, userId });

      return {
        success: true,
        projectId,
        buildId,
        downloadUrl,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
      };
    } catch (error: any) {
      functions.logger.error('Error getting build download URL', { error, projectId, buildId });
      
      if (error instanceof HttpsError) {
        throw error;
      }
      
      throw new HttpsError('internal', `Failed to get download URL: ${error.message}`);
    }
  }
);

