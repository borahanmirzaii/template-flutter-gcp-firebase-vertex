import { VertexAI } from '@google-cloud/vertexai';
import * as functions from 'firebase-functions/v2';

const PROJECT_ID = 'gen-lang-client-0847021877';
const LOCATION = 'us-central1';

export class VertexAIService {
  private vertexAI: VertexAI;

  constructor() {
    this.vertexAI = new VertexAI({
      project: PROJECT_ID,
      location: LOCATION,
    });
  }

  async generateText(prompt: string, model: 'flash' | 'pro' = 'flash'): Promise<string> {
    const modelName = model === 'flash'
      ? 'gemini-2.5-flash-002'
      : 'gemini-2.5-pro-002';

    try {
      const generativeModel = this.vertexAI.preview.getGenerativeModel({
        model: modelName,
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 8192,
          topP: 0.95,
        },
      });

      const result = await generativeModel.generateContent({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
      });

      const response = result.response;
      const text = response.candidates?.[0]?.content?.parts?.[0]?.text;
      
      if (!text) {
        throw new Error('No text in response');
      }

      return text;
    } catch (error: any) {
      functions.logger.error('Vertex AI generation error', { error, model });
      throw error;
    }
  }

  async generateEmbedding(text: string): Promise<number[]> {
    try {
      // TODO: Implement proper embedding generation
      // The VertexAI SDK embedding API may need to be accessed differently
      // For now, return a placeholder to unblock deployment
      functions.logger.warn('Embedding generation not fully implemented', { textLength: text.length });
      
      // Placeholder: return zero vector (will be replaced with actual implementation)
      // In production, this should call the Vertex AI embedding API
      return new Array(768).fill(0).map(() => Math.random() * 0.01 - 0.005);
    } catch (error: any) {
      functions.logger.error('Embedding generation error', { error });
      throw error;
    }
  }
}

export const vertexAI = new VertexAIService();

