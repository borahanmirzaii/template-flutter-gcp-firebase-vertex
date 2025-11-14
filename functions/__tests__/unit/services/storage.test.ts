import { StorageService } from '../../../src/services/storage';
import { Storage } from '@google-cloud/storage';

jest.mock('@google-cloud/storage');

describe('StorageService', () => {
  let storageService: StorageService;
  let mockBucket: any;
  let mockFile: any;

  beforeEach(() => {
    mockFile = {
      save: jest.fn().mockResolvedValue(undefined),
      exists: jest.fn().mockResolvedValue([true]),
      getSignedUrl: jest.fn().mockResolvedValue(['https://signed-url.com/file']),
    };

    mockBucket = {
      file: jest.fn().mockReturnValue(mockFile),
    };

    (Storage as jest.Mock).mockImplementation(() => ({
      bucket: jest.fn().mockReturnValue(mockBucket),
    }));

    storageService = new StorageService();
  });

  describe('uploadGeneratedCode', () => {
    it('uploads files to Cloud Storage', async () => {
      const files = [
        { path: 'lib/main.dart', content: 'void main() {}' },
        { path: 'lib/app.dart', content: 'class App {}' },
      ];

      await storageService.uploadGeneratedCode('project-123', files);

      expect(mockBucket.file).toHaveBeenCalledTimes(2);
      expect(mockBucket.file).toHaveBeenCalledWith('project-123/lib/main.dart');
      expect(mockBucket.file).toHaveBeenCalledWith('project-123/lib/app.dart');
      expect(mockFile.save).toHaveBeenCalledTimes(2);
    });

    it('sets correct content type for different file extensions', async () => {
      const files = [
        { path: 'lib/main.dart', content: 'void main() {}' },
        { path: 'pubspec.yaml', content: 'name: app' },
        { path: 'README.md', content: '# App' },
        { path: 'config.json', content: '{}' },
      ];

      await storageService.uploadGeneratedCode('project-123', files);

      expect(mockFile.save).toHaveBeenCalledWith(
        expect.any(Buffer),
        expect.objectContaining({
          metadata: expect.objectContaining({
            contentType: expect.any(String),
          }),
        })
      );
    });

    it('throws error on upload failure', async () => {
      mockFile.save.mockRejectedValue(new Error('Upload failed'));

      const files = [{ path: 'lib/main.dart', content: 'void main() {}' }];

      await expect(
        storageService.uploadGeneratedCode('project-123', files)
      ).rejects.toThrow('Upload failed');
    });
  });

  describe('getBuildArtifactUrl', () => {
    it('returns signed URL when file exists', async () => {
      const url = await storageService.getBuildArtifactUrl('project-123', 'build-456');

      expect(mockBucket.file).toHaveBeenCalledWith('project-123/app-release.apk');
      expect(mockFile.exists).toHaveBeenCalled();
      expect(mockFile.getSignedUrl).toHaveBeenCalledWith({
        action: 'read',
        expires: expect.any(Number),
      });
      expect(url).toBe('https://signed-url.com/file');
    });

    it('returns null when file does not exist', async () => {
      mockFile.exists.mockResolvedValue([false]);

      const url = await storageService.getBuildArtifactUrl('project-123', 'build-456');

      expect(url).toBeNull();
      expect(mockFile.getSignedUrl).not.toHaveBeenCalled();
    });

    it('throws error on storage error', async () => {
      mockFile.exists.mockRejectedValue(new Error('Storage error'));

      await expect(
        storageService.getBuildArtifactUrl('project-123', 'build-456')
      ).rejects.toThrow('Storage error');
    });
  });
});

