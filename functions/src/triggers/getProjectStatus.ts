import { onCall, HttpsError } from 'firebase-functions/v2/https';
import { getFirestore } from 'firebase-admin/firestore';
import { CloudBuildClient } from '@google-cloud/cloudbuild';
import * as functions from 'firebase-functions/v2';
import { GetProjectStatusRequestSchema, validateRequest } from '../lib/validation';
import type { GetProjectStatusRequest } from '../lib/validation';

export const getProjectStatus = onCall<GetProjectStatusRequest>(
  {
    region: 'us-central1',
    memory: '512MiB',
  },
  async (request) => {
    // Validate request data
    const validatedData = validateRequest(GetProjectStatusRequestSchema, request.data);
    const { projectId, userId } = validatedData;

    // Verify authentication
    if (!request.auth || request.auth.uid !== userId) {
      throw new HttpsError('permission-denied', 'Access denied');
    }

    try {
      const db = getFirestore();
      const projectDoc = await db.collection('projects').doc(projectId).get();

      if (!projectDoc.exists) {
        throw new HttpsError('not-found', 'Project not found');
      }

      const projectData = projectDoc.data()!;

      // If project has a buildId, fetch Cloud Build status
      if (projectData.buildId) {
        try {
          const buildClient = new CloudBuildClient();
          const [build] = await buildClient.getBuild({
            projectId: 'gen-lang-client-0847021877',
            id: projectData.buildId,
          });

          return {
            projectId,
            status: projectData.status,
            buildStatus: build.status,
            buildLogs: build.logUrl,
            createdAt: projectData.createdAt?.toDate(),
            updatedAt: projectData.updatedAt?.toDate(),
          };
        } catch (buildError: any) {
          functions.logger.warn('Could not fetch build status', {
            buildId: projectData.buildId,
            error: buildError.message,
          });
          // Continue without build status
        }
      }

      return {
        projectId,
        status: projectData.status,
        createdAt: projectData.createdAt?.toDate(),
        updatedAt: projectData.updatedAt?.toDate(),
      };
    } catch (error: any) {
      throw new HttpsError('internal', `Failed to get status: ${error.message}`);
    }
  }
);

