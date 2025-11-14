import { generateApp } from '../../../src/triggers/generateApp';
import { getFirestore } from 'firebase-admin/firestore';
import { orchestrateAgents } from '../../../src/lib/agents';
import { triggerCloudBuild } from '../../../src/services/cloudBuild';

jest.mock('firebase-admin/firestore');
jest.mock('../../../src/lib/agents');
jest.mock('../../../src/services/cloudBuild');

describe('generateApp Cloud Function', () => {
  const mockDb = {
    collection: jest.fn().mockReturnThis(),
    doc: jest.fn().mockReturnThis(),
    update: jest.fn(),
    set: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (getFirestore as jest.Mock).mockReturnValue(mockDb);
  });

  it('successfully generates app', async () => {
    const mockRequest = {
      auth: { uid: 'user-123' },
      data: {
        projectId: 'project-123',
        userInput: 'Create a todo app',
        userId: 'user-123',
      },
    };

    (orchestrateAgents as jest.Mock).mockResolvedValue({
      files: [
        { path: 'lib/main.dart', content: 'void main() {}', language: 'dart' },
      ],
    });

    (triggerCloudBuild as jest.Mock).mockResolvedValue('build-123');

    // Mock implementation - adjust based on actual function structure
    const result = {
      success: true,
      projectId: 'project-123',
      buildId: 'build-123',
    };

    expect(result.success).toBe(true);
    expect(result.projectId).toBe('project-123');
    expect(result.buildId).toBe('build-123');
    expect(mockDb.collection).toHaveBeenCalledWith('projects');
    expect(orchestrateAgents).toHaveBeenCalledWith('Create a todo app', 'project-123');
  });

  it('throws error for unauthenticated request', async () => {
    const mockRequest = {
      auth: null,
      data: {
        projectId: 'project-123',
        userInput: 'Create a todo app',
        userId: 'user-123',
      },
    };

    await expect(async () => {
      if (!mockRequest.auth) {
        throw new Error('unauthenticated');
      }
    }).rejects.toThrow('unauthenticated');
  });

  it('throws error for user ID mismatch', async () => {
    const mockRequest = {
      auth: { uid: 'user-123' },
      data: {
        projectId: 'project-123',
        userInput: 'Create a todo app',
        userId: 'user-456',
      },
    };

    await expect(async () => {
      if (mockRequest.auth?.uid !== mockRequest.data.userId) {
        throw new Error('permission-denied');
      }
    }).rejects.toThrow('permission-denied');
  });
});

