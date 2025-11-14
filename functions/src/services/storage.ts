import { Storage } from '@google-cloud/storage';
import * as functions from 'firebase-functions/v2';

const PROJECT_ID = 'gen-lang-client-0847021877';
const GENERATED_CODE_BUCKET = 'flutty-generated-code';
const BUILDS_BUCKET = 'flutty-builds';

export class StorageService {
  private storage: Storage;

  constructor() {
    this.storage = new Storage({
      projectId: PROJECT_ID,
    });
  }

  async uploadGeneratedCode(
    projectId: string,
    files: Array<{ path: string; content: string }>
  ): Promise<void> {
    const bucket = this.storage.bucket(GENERATED_CODE_BUCKET);

    try {
      for (const file of files) {
        const filePath = `${projectId}/${file.path}`;
        const fileBuffer = Buffer.from(file.content, 'utf-8');

        await bucket.file(filePath).save(fileBuffer, {
          metadata: {
            contentType: this.getContentType(file.path),
          },
        });

        functions.logger.info('Uploaded file', { projectId, path: filePath });
      }
    } catch (error: any) {
      functions.logger.error('Storage upload error', { error, projectId });
      throw error;
    }
  }

  async getBuildArtifactUrl(projectId: string, buildId: string): Promise<string | null> {
    const bucket = this.storage.bucket(BUILDS_BUCKET);
    const filePath = `${projectId}/app-release.apk`;

    try {
      const file = bucket.file(filePath);
      const [exists] = await file.exists();

      if (!exists) {
        return null;
      }

      const [url] = await file.getSignedUrl({
        action: 'read',
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000, // 7 days
      });

      return url;
    } catch (error: any) {
      functions.logger.error('Get build artifact URL error', { error, projectId, buildId });
      throw error;
    }
  }

  private getContentType(filePath: string): string {
    const ext = filePath.split('.').pop()?.toLowerCase();
    const contentTypes: Record<string, string> = {
      'dart': 'text/plain',
      'yaml': 'text/yaml',
      'yml': 'text/yaml',
      'json': 'application/json',
      'md': 'text/markdown',
      'txt': 'text/plain',
    };
    return contentTypes[ext || ''] || 'application/octet-stream';
  }
}

export const storageService = new StorageService();

