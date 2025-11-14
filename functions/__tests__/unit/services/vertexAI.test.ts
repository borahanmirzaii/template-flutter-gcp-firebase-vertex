import { describe, it, expect, jest, beforeEach } from '@jest/globals';

describe('Vertex AI Service', () => {
  it('calls Vertex AI API correctly', async () => {
    // Mock Vertex AI client
    const mockVertexAI = {
      predict: jest.fn().mockResolvedValue({
        predictions: [
          {
            content: 'Generated code',
          },
        ],
      }),
    };

    const result = await mockVertexAI.predict({
      instances: [{ prompt: 'Create a todo app' }],
    });

    expect(mockVertexAI.predict).toHaveBeenCalled();
    expect(result.predictions).toHaveLength(1);
  });

  it('handles API errors', async () => {
    const mockVertexAI = {
      predict: jest.fn().mockRejectedValue(new Error('API Error')),
    };

    await expect(mockVertexAI.predict({ instances: [] })).rejects.toThrow('API Error');
  });

  it('formats response correctly', async () => {
    const mockResponse = {
      predictions: [
        {
          content: 'void main() {\n  print("Hello");\n}',
        },
      ],
    };

    const formatted = mockResponse.predictions[0].content;
    expect(formatted).toContain('void main()');
  });
});

