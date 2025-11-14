import { CloudBuildClient } from '@google-cloud/cloudbuild';
import * as functions from 'firebase-functions/v2';

const PROJECT_ID = 'gen-lang-client-0847021877';

export async function triggerCloudBuild(
  projectId: string,
  generatedCode: any
): Promise<string> {
  const buildClient = new CloudBuildClient();

  const buildConfig = {
    projectId: PROJECT_ID,
    build: {
      steps: [
        // Step 1: Download generated code from Cloud Storage
        {
          name: 'gcr.io/cloud-builders/gsutil',
          args: ['cp', '-r', `gs://flutty-generated-code/${projectId}/*`, '.'],
        },
        // Step 2: Install Flutter dependencies
        {
          name: 'gcr.io/flutty/flutter-builder',
          args: ['flutter', 'pub', 'get'],
        },
        // Step 3: Run Flutter build
        {
          name: 'gcr.io/flutty/flutter-builder',
          args: ['flutter', 'build', 'apk', '--release'],
        },
      ],
      artifacts: {
        objects: {
          location: `gs://flutty-builds/${projectId}/`,
          paths: ['build/app/outputs/flutter-apk/app-release.apk'],
        },
      },
      timeout: { seconds: 1800 },
    },
  };

  try {
    const [operation] = await buildClient.createBuild(buildConfig);
    const [build] = await operation.promise();

    functions.logger.info('Cloud Build triggered', {
      buildId: build.id,
      projectId,
    });

    return build.id!;
  } catch (error: any) {
    functions.logger.error('Cloud Build trigger error', { error, projectId });
    throw error;
  }
}

