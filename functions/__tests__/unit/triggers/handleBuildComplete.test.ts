import { handleBuildComplete } from '../../../src/triggers/handleBuildComplete';
import { getFirestore } from 'firebase-admin/firestore';
import { storageService } from '../../../src/services/storage';

jest.mock('firebase-admin/firestore');
jest.mock('../../../src/services/storage');

describe('handleBuildComplete Cloud Function', () => {
  const mockDb = {
    collection: jest.fn().mockReturnThis(),
    where: jest.fn().mockReturnThis(),
    limit: jest.fn().mockReturnThis(),
    get: jest.fn(),
    doc: jest.fn().mockReturnThis(),
    update: jest.fn(),
  };

  const mockReq = {
    headers: {},
    body: {},
  };

  const mockRes = {
    status: jest.fn().mockReturnThis(),
    send: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (getFirestore as jest.Mock).mockReturnValue(mockDb);
    process.env.NODE_ENV = 'development';
  });

  it('updates project status to completed on SUCCESS', async () => {
    mockReq.body = {
      id: 'build-123',
      status: 'SUCCESS',
    };

    const mockProjectDoc = {
      id: 'project-123',
      data: () => ({
        buildId: 'build-123',
        status: 'building',
      }),
    };

    mockDb.get.mockResolvedValue({
      empty: false,
      docs: [mockProjectDoc],
    });

    (storageService.getBuildArtifactUrl as jest.Mock).mockResolvedValue('https://storage.url/app.apk');

    await handleBuildComplete.run(mockReq, mockRes);

    expect(mockDb.collection).toHaveBeenCalledWith('projects');
    expect(mockDb.where).toHaveBeenCalledWith('buildId', '==', 'build-123');
    expect(mockDb.update).toHaveBeenCalledWith(
      expect.objectContaining({
        status: 'completed',
        completedAt: expect.any(Date),
        downloadUrl: 'https://storage.url/app.apk',
      })
    );
    expect(mockRes.status).toHaveBeenCalledWith(200);
    expect(mockRes.send).toHaveBeenCalledWith('OK');
  });

  it('updates project status to failed on FAILURE', async () => {
    mockReq.body = {
      id: 'build-123',
      status: 'FAILURE',
      failureInfo: {
        detail: 'Build failed due to compilation error',
      },
    };

    const mockProjectDoc = {
      id: 'project-123',
      data: () => ({
        buildId: 'build-123',
        status: 'building',
      }),
    };

    mockDb.get.mockResolvedValue({
      empty: false,
      docs: [mockProjectDoc],
    });

    await handleBuildComplete.run(mockReq, mockRes);

    expect(mockDb.update).toHaveBeenCalledWith(
      expect.objectContaining({
        status: 'failed',
        error: 'build failure',
        errorDetail: 'Build failed due to compilation error',
      })
    );
  });

  it('updates project status to building on WORKING', async () => {
    mockReq.body = {
      id: 'build-123',
      status: 'WORKING',
    };

    const mockProjectDoc = {
      id: 'project-123',
      data: () => ({
        buildId: 'build-123',
        status: 'generating',
      }),
    };

    mockDb.get.mockResolvedValue({
      empty: false,
      docs: [mockProjectDoc],
    });

    await handleBuildComplete.run(mockReq, mockRes);

    expect(mockDb.update).toHaveBeenCalledWith(
      expect.objectContaining({
        status: 'building',
      })
    );
  });

  it('returns 404 when project not found', async () => {
    mockReq.body = {
      id: 'build-123',
      status: 'SUCCESS',
    };

    mockDb.get.mockResolvedValue({
      empty: true,
      docs: [],
    });

    await handleBuildComplete.run(mockReq, mockRes);

    expect(mockRes.status).toHaveBeenCalledWith(404);
    expect(mockRes.send).toHaveBeenCalledWith('Project not found');
  });

  it('returns 400 for invalid payload', async () => {
    mockReq.body = {};

    await handleBuildComplete.run(mockReq, mockRes);

    expect(mockRes.status).toHaveBeenCalledWith(400);
    expect(mockRes.send).toHaveBeenCalledWith('Invalid payload');
  });

  it('returns 401 in production without signature', async () => {
    process.env.NODE_ENV = 'production';
    mockReq.headers = {};
    mockReq.body = {
      id: 'build-123',
      status: 'SUCCESS',
    };

    await handleBuildComplete.run(mockReq, mockRes);

    expect(mockRes.status).toHaveBeenCalledWith(401);
    expect(mockRes.send).toHaveBeenCalledWith('Unauthorized');
  });

  it('handles storage errors gracefully', async () => {
    mockReq.body = {
      id: 'build-123',
      status: 'SUCCESS',
    };

    const mockProjectDoc = {
      id: 'project-123',
      data: () => ({
        buildId: 'build-123',
        status: 'building',
      }),
    };

    mockDb.get.mockResolvedValue({
      empty: false,
      docs: [mockProjectDoc],
    });

    (storageService.getBuildArtifactUrl as jest.Mock).mockRejectedValue(new Error('Storage error'));

    await handleBuildComplete.run(mockReq, mockRes);

    // Should still succeed even if storage fails
    expect(mockDb.update).toHaveBeenCalled();
    expect(mockRes.status).toHaveBeenCalledWith(200);
  });
});

