import { generateEmbeddings } from '../../../src/triggers/generateEmbeddings';
import { getFirestore } from 'firebase-admin/firestore';
import { vertexAI } from '../../../src/services/vertexAI';

jest.mock('firebase-admin/firestore');
jest.mock('../../../src/services/vertexAI');

describe('generateEmbeddings Cloud Function', () => {
  const mockDb = {
    collection: jest.fn().mockReturnThis(),
    doc: jest.fn().mockReturnThis(),
    get: jest.fn(),
    update: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (getFirestore as jest.Mock).mockReturnValue(mockDb);
  });

  it('successfully generates embeddings for files', async () => {
    const mockRequest = {
      auth: { uid: 'user-123' },
      data: {
        projectId: 'project-123',
        fileIds: ['file-1', 'file-2'],
      },
    };

    const mockFile1 = {
      exists: true,
      data: () => ({
        projectId: 'project-123',
        path: 'lib/main.dart',
        content: 'void main() {}',
      }),
    };

    const mockFile2 = {
      exists: true,
      data: () => ({
        projectId: 'project-123',
        path: 'lib/app.dart',
        content: 'class App {}',
      }),
    };

    mockDb.doc.mockImplementation((id: string) => {
      if (id === 'file-1') {
        return { get: jest.fn().mockResolvedValue(mockFile1) };
      }
      if (id === 'file-2') {
        return { get: jest.fn().mockResolvedValue(mockFile2) };
      }
      return { get: jest.fn().mockResolvedValue({ exists: false }) };
    });

    (vertexAI.generateEmbedding as jest.Mock)
      .mockResolvedValueOnce([0.1, 0.2, 0.3])
      .mockResolvedValueOnce([0.4, 0.5, 0.6]);

    const result = await generateEmbeddings.run(mockRequest);

    expect(result.success).toBe(true);
    expect(result.projectId).toBe('project-123');
    expect(result.embeddingsGenerated).toBe(2);
    expect(vertexAI.generateEmbedding).toHaveBeenCalledTimes(2);
  });

  it('skips files that do not exist', async () => {
    const mockRequest = {
      auth: { uid: 'user-123' },
      data: {
        projectId: 'project-123',
        fileIds: ['file-1', 'file-nonexistent'],
      },
    };

    const mockFile1 = {
      exists: true,
      data: () => ({
        projectId: 'project-123',
        path: 'lib/main.dart',
        content: 'void main() {}',
      }),
    };

    mockDb.doc.mockImplementation((id: string) => {
      if (id === 'file-1') {
        return { get: jest.fn().mockResolvedValue(mockFile1) };
      }
      return { get: jest.fn().mockResolvedValue({ exists: false }) };
    });

    (vertexAI.generateEmbedding as jest.Mock).mockResolvedValue([0.1, 0.2, 0.3]);

    const result = await generateEmbeddings.run(mockRequest);

    expect(result.success).toBe(true);
    expect(result.embeddingsGenerated).toBe(1);
  });

  it('skips files that do not belong to project', async () => {
    const mockRequest = {
      auth: { uid: 'user-123' },
      data: {
        projectId: 'project-123',
        fileIds: ['file-1', 'file-2'],
      },
    };

    const mockFile1 = {
      exists: true,
      data: () => ({
        projectId: 'project-123',
        path: 'lib/main.dart',
        content: 'void main() {}',
      }),
    };

    const mockFile2 = {
      exists: true,
      data: () => ({
        projectId: 'project-456', // Different project
        path: 'lib/app.dart',
        content: 'class App {}',
      }),
    };

    mockDb.doc.mockImplementation((id: string) => {
      if (id === 'file-1') {
        return { get: jest.fn().mockResolvedValue(mockFile1) };
      }
      if (id === 'file-2') {
        return { get: jest.fn().mockResolvedValue(mockFile2) };
      }
      return { get: jest.fn().mockResolvedValue({ exists: false }) };
    });

    (vertexAI.generateEmbedding as jest.Mock).mockResolvedValue([0.1, 0.2, 0.3]);

    const result = await generateEmbeddings.run(mockRequest);

    expect(result.success).toBe(true);
    expect(result.embeddingsGenerated).toBe(1); // Only file-1
  });

  it('throws error for unauthenticated request', async () => {
    const mockRequest = {
      auth: null,
      data: {
        projectId: 'project-123',
        fileIds: ['file-1'],
      },
    };

    await expect(generateEmbeddings.run(mockRequest)).rejects.toThrow('unauthenticated');
  });

  it('handles errors during embedding generation', async () => {
    const mockRequest = {
      auth: { uid: 'user-123' },
      data: {
        projectId: 'project-123',
        fileIds: ['file-1'],
      },
    };

    const mockFile1 = {
      exists: true,
      data: () => ({
        projectId: 'project-123',
        path: 'lib/main.dart',
        content: 'void main() {}',
      }),
    };

    mockDb.doc.mockReturnValue({
      get: jest.fn().mockResolvedValue(mockFile1),
    });

    (vertexAI.generateEmbedding as jest.Mock).mockRejectedValue(new Error('Vertex AI error'));

    await expect(generateEmbeddings.run(mockRequest)).rejects.toThrow('Failed to generate embeddings');
  });
});

