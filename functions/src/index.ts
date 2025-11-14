import * as functions from 'firebase-functions/v2';
import { initializeApp } from 'firebase-admin/app';

// Initialize Firebase Admin
initializeApp();

// Export all callable functions
export { generateApp } from './triggers/generateApp';
export { getProjectStatus } from './triggers/getProjectStatus';
export { getBuildDownloadUrl } from './triggers/getBuildDownloadUrl';
export { generateEmbeddings } from './triggers/generateEmbeddings';

// Export HTTP functions
export { handleBuildComplete } from './triggers/handleBuildComplete';

// Export Firestore triggers
export { onProjectCreated } from './triggers/onProjectCreated';

