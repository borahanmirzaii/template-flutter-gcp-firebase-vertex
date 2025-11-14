import { onRequest } from 'firebase-functions/v2/https';
import { getFirestore } from 'firebase-admin/firestore';
import * as functions from 'firebase-functions/v2';
import { storageService } from '../services/storage';

export const handleBuildComplete = onRequest(
  {
    region: 'us-central1',
    memory: '512MiB',
  },
  async (req, res) => {
    // Verify webhook is from Cloud Build
    // Note: In production, verify signature properly
    const signature = req.headers['x-cloud-build-signature'];
    if (!signature && process.env.NODE_ENV === 'production') {
      functions.logger.warn('Missing Cloud Build signature', {
        headers: Object.keys(req.headers),
      });
      res.status(401).send('Unauthorized');
      return;
    }

    try {
      const buildData = req.body;
      const buildId = buildData.id || buildData.build?.id;
      const status = buildData.status || buildData.build?.status;

      if (!buildId || !status) {
        functions.logger.error('Invalid build webhook payload', { body: buildData });
        res.status(400).send('Invalid payload');
        return;
      }

      functions.logger.info('Build status update', { buildId, status });

      const db = getFirestore();

      // Find project by buildId
      const projectsQuery = await db
        .collection('projects')
        .where('buildId', '==', buildId)
        .limit(1)
        .get();

      if (projectsQuery.empty) {
        functions.logger.warn('No project found for buildId', { buildId });
        res.status(404).send('Project not found');
        return;
      }

      const projectDoc = projectsQuery.docs[0];
      const projectId = projectDoc.id;

      // Update project status based on build status
      const updates: any = {
        updatedAt: new Date(),
      };

      if (status === 'SUCCESS') {
        updates.status = 'completed';
        updates.completedAt = new Date();
        
        // Get download URL for build artifact
        try {
          const downloadUrl = await storageService.getBuildArtifactUrl(projectId, buildId);
          if (downloadUrl) {
            updates.downloadUrl = downloadUrl;
          }
        } catch (storageError: any) {
          functions.logger.warn('Could not get build artifact URL', {
            projectId,
            buildId,
            error: storageError.message,
          });
        }
      } else if (status === 'FAILURE' || status === 'TIMEOUT' || status === 'CANCELLED') {
        updates.status = 'failed';
        updates.error = `Build ${status.toLowerCase()}`;
        if (buildData.failureInfo?.detail) {
          updates.errorDetail = buildData.failureInfo.detail;
        }
      } else if (status === 'WORKING' || status === 'QUEUED') {
        updates.status = 'building';
      }

      await db.collection('projects').doc(projectId).update(updates);

      functions.logger.info('Project status updated', { projectId, status });

      res.status(200).send('OK');
    } catch (error: any) {
      functions.logger.error('Error handling build complete', { error });
      res.status(500).send('Internal error');
    }
  }
);

