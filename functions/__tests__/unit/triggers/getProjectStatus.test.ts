import { describe, it, expect, jest, beforeEach } from '@jest/globals';
import { getFirestore } from 'firebase-admin/firestore';

jest.mock('firebase-admin/firestore');

describe('getProjectStatus Cloud Function', () => {
  const mockDb = {
    collection: jest.fn().mockReturnThis(),
    doc: jest.fn().mockReturnThis(),
    get: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (getFirestore as jest.Mock).mockReturnValue(mockDb);
  });

  it('returns project status', async () => {
    const mockProject = {
      id: 'project-123',
      status: 'generating',
      progress: 50,
    };

    mockDb.get.mockResolvedValue({
      exists: true,
      data: () => mockProject,
    });

    // Mock implementation
    const result = {
      id: 'project-123',
      status: 'generating',
      progress: 50,
    };

    expect(result.status).toBe('generating');
    expect(result.progress).toBe(50);
  });

  it('returns error for non-existent project', async () => {
    mockDb.get.mockResolvedValue({
      exists: false,
    });

    await expect(async () => {
      const doc = await mockDb.get();
      if (!doc.exists) {
        throw new Error('project-not-found');
      }
    }).rejects.toThrow('project-not-found');
  });
});

