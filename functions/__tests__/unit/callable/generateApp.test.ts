import { describe, it, expect, jest, beforeEach } from '@jest/globals';
import { generateApp } from '../../../src/triggers/generateApp';
import { getFirestore } from 'firebase-admin/firestore';
import { triggerCloudBuild } from '../../../src/services/cloudBuild';
import { orchestrateAgents } from '../../../src/lib/agents';
import { storageService } from '../../../src/services/storage';
import { HttpsError } from 'firebase-functions/v2/https';

jest.mock('firebase-admin/firestore');
jest.mock('../../../src/services/cloudBuild');
jest.mock('../../../src/lib/agents');
jest.mock('../../../src/services/storage');

describe('generateApp Cloud Function', () => {
  const mockDb = {
    collection: jest.fn().mockReturnThis(),
    doc: jest.fn().mockReturnThis(),
    update: jest.fn().mockResolvedValue(undefined),
    batch: jest.fn(() => ({
      set: jest.fn().mockReturnThis(),
      commit: jest.fn().mockResolvedValue(undefined),
    })),
  };

  const mockRequest = {
    auth: { uid: 'user-123' },
    data: {
      projectId: 'project-123',
      userInput: 'Create a todo app',
      userId: 'user-123',
    },
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (getFirestore as jest.Mock).mockReturnValue(mockDb);
    (orchestrateAgents as jest.Mock).mockResolvedValue({
      files: [
        { path: 'lib/main.dart', content: 'void main() {}', language: 'dart' },
      ],
    });
    (triggerCloudBuild as jest.Mock).mockResolvedValue('build-123');
    (storageService.uploadGeneratedCode as jest.Mock).mockResolvedValue(undefined);
  });

  it('should successfully generate app', async () => {
    const result = await generateApp.run(mockRequest);

    expect(result.success).toBe(true);
    expect(result.projectId).toBe('project-123');
    expect(result.buildId).toBe('build-123');
    expect(orchestrateAgents).toHaveBeenCalledWith('Create a todo app', 'project-123');
    expect(storageService.uploadGeneratedCode).toHaveBeenCalled();
    expect(triggerCloudBuild).toHaveBeenCalled();
  });

  it('should throw error for unauthenticated request', async () => {
    const unauthenticatedRequest = {
      ...mockRequest,
      auth: null,
    };

    await expect(generateApp.run(unauthenticatedRequest)).rejects.toThrow(HttpsError);
  });

  it('should throw error for user ID mismatch', async () => {
    const mismatchedRequest = {
      ...mockRequest,
      auth: { uid: 'user-123' },
      data: {
        ...mockRequest.data,
        userId: 'user-456',
      },
    };

    await expect(generateApp.run(mismatchedRequest)).rejects.toThrow(HttpsError);
  });

  it('should update project status to generating', async () => {
    await generateApp.run(mockRequest);

    expect(mockDb.collection).toHaveBeenCalledWith('projects');
    expect(mockDb.doc).toHaveBeenCalledWith('project-123');
    expect(mockDb.update).toHaveBeenCalledWith(
      expect.objectContaining({
        status: 'generating',
      })
    );
  });

  it('should update project status to building after code generation', async () => {
    await generateApp.run(mockRequest);

    // Should update to building status
    const updateCalls = (mockDb.update as jest.Mock).mock.calls;
    const buildingUpdate = updateCalls.find((call: any[]) =>
      call[0].status === 'building'
    );
    expect(buildingUpdate).toBeDefined();
  });

  it('should handle orchestration errors', async () => {
    (orchestrateAgents as jest.Mock).mockRejectedValue(new Error('Orchestration failed'));

    await expect(generateApp.run(mockRequest)).rejects.toThrow(HttpsError);

    // Should update project status to failed
    const updateCalls = (mockDb.update as jest.Mock).mock.calls;
    const failedUpdate = updateCalls.find((call: any[]) => call[0].status === 'failed');
    expect(failedUpdate).toBeDefined();
  });

  it('should store generated files metadata in Firestore', async () => {
    await generateApp.run(mockRequest);

    expect(mockDb.batch).toHaveBeenCalled();
    const batch = mockDb.batch();
    expect(batch.set).toHaveBeenCalled();
    expect(batch.commit).toHaveBeenCalled();
  });
});

