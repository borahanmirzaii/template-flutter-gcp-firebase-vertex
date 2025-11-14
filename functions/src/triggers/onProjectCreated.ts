import { onDocumentCreated } from 'firebase-functions/v2/firestore';
import { getFirestore } from 'firebase-admin/firestore';
import * as functions from 'firebase-functions/v2';
import { orchestrateAgents } from '../lib/agents';
import { storageService } from '../services/storage';
import { triggerCloudBuild } from '../services/cloudBuild';

/**
 * Firestore trigger that runs when a new project is created
 * Automatically starts the app generation workflow
 */
export const onProjectCreated = onDocumentCreated(
  {
    document: 'projects/{projectId}',
    region: 'us-central1',
    memory: '2GiB',
    timeoutSeconds: 540,
    maxInstances: 10,
  },
  async (event) => {
    const projectId = event.params.projectId;
    const projectData = event.data?.data();

    if (!projectData) {
      functions.logger.error('Project data is missing', { projectId });
      return;
    }

    // Only process projects with status 'draft' and userInput
    if (projectData.status !== 'draft' || !projectData.userInput) {
      functions.logger.info('Project not ready for generation', {
        projectId,
        status: projectData.status,
        hasUserInput: !!projectData.userInput,
      });
      return;
    }

    const db = getFirestore();
    const userId = projectData.userId;
    const userInput = projectData.userInput;

    try {
      functions.logger.info('Starting automatic app generation', { projectId, userId });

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

      functions.logger.info('App generation workflow completed', {
        projectId,
        buildId,
        filesGenerated: generatedCode.files.length,
      });
    } catch (error: any) {
      functions.logger.error('Error in automatic app generation', { error, projectId });

      // Update project with error status
      await db.collection('projects').doc(projectId).update({
        status: 'failed',
        error: error.message,
        updatedAt: new Date(),
      });
    }
  }
);

