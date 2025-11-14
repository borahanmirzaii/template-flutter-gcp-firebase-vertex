import { describe, it, expect, jest, beforeEach } from '@jest/globals';
import { onProjectCreated } from '../../../src/triggers/onProjectCreated';
import { getFirestore } from 'firebase-admin/firestore';
import { triggerCloudBuild } from '../../../src/services/cloudBuild';
import { orchestrateAgents } from '../../../src/lib/agents';
import { storageService } from '../../../src/services/storage';

jest.mock('firebase-admin/firestore');
jest.mock('../../../src/services/cloudBuild');
jest.mock('../../../src/lib/agents');
jest.mock('../../../src/services/storage');

describe('onProjectCreated Firestore Trigger', () => {
  const mockDb = {
    collection: jest.fn().mockReturnThis(),
    doc: jest.fn().mockReturnThis(),
    update: jest.fn().mockResolvedValue(undefined),
    batch: jest.fn(() => ({
      set: jest.fn().mockReturnThis(),
      commit: jest.fn().mockResolvedValue(undefined),
    })),
  };

  const mockEvent = {
    params: { projectId: 'project-123' },
    data: {
      data: () => ({
        status: 'draft',
        userInput: 'Create a todo app',
        userId: 'user-123',
      }),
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

  it('should process project with draft status and userInput', async () => {
    await onProjectCreated.run(mockEvent);

    expect(orchestrateAgents).toHaveBeenCalledWith('Create a todo app', 'project-123');
    expect(storageService.uploadGeneratedCode).toHaveBeenCalled();
    expect(triggerCloudBuild).toHaveBeenCalled();
  });

  it('should skip projects without draft status', async () => {
    const nonDraftEvent = {
      ...mockEvent,
      data: {
        data: () => ({
          status: 'generating',
          userInput: 'Create a todo app',
          userId: 'user-123',
        }),
      },
    };

    await onProjectCreated.run(nonDraftEvent);

    expect(orchestrateAgents).not.toHaveBeenCalled();
  });

  it('should skip projects without userInput', async () => {
    const noInputEvent = {
      ...mockEvent,
      data: {
        data: () => ({
          status: 'draft',
          userId: 'user-123',
        }),
      },
    };

    await onProjectCreated.run(noInputEvent);

    expect(orchestrateAgents).not.toHaveBeenCalled();
  });

  it('should handle missing project data', async () => {
    const noDataEvent = {
      ...mockEvent,
      data: null,
    };

    await onProjectCreated.run(noDataEvent);

    expect(orchestrateAgents).not.toHaveBeenCalled();
  });

  it('should update project status to generating', async () => {
    await onProjectCreated.run(mockEvent);

    expect(mockDb.update).toHaveBeenCalledWith(
      expect.objectContaining({
        status: 'generating',
      })
    );
  });

  it('should update project status to building after code generation', async () => {
    await onProjectCreated.run(mockEvent);

    const updateCalls = (mockDb.update as jest.Mock).mock.calls;
    const buildingUpdate = updateCalls.find((call: any[]) =>
      call[0].status === 'building'
    );
    expect(buildingUpdate).toBeDefined();
  });

  it('should handle errors and update status to failed', async () => {
    (orchestrateAgents as jest.Mock).mockRejectedValue(new Error('Generation failed'));

    await onProjectCreated.run(mockEvent);

    const updateCalls = (mockDb.update as jest.Mock).mock.calls;
    const failedUpdate = updateCalls.find((call: any[]) => call[0].status === 'failed');
    expect(failedUpdate).toBeDefined();
  });

  it('should store generated files metadata', async () => {
    await onProjectCreated.run(mockEvent);

    expect(mockDb.batch).toHaveBeenCalled();
    const batch = mockDb.batch();
    expect(batch.set).toHaveBeenCalled();
    expect(batch.commit).toHaveBeenCalled();
  });
});

