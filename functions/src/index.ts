import * as functions from 'firebase-functions/v2';
import { initializeApp } from 'firebase-admin/app';

// Initialize Firebase Admin
initializeApp();

// Export all functions
export { generateApp } from './triggers/generateApp';
export { getProjectStatus } from './triggers/getProjectStatus';
export { generateEmbeddings } from './triggers/generateEmbeddings';
export { handleBuildComplete } from './triggers/handleBuildComplete';

