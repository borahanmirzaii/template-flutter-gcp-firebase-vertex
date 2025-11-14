import { VertexAI } from '@google-cloud/aiplatform';
import * as functions from 'firebase-functions/v2';

const PROJECT_ID = 'gen-lang-client-0847021877';
const LOCATION = 'us-central1';

export class VertexAIService {
  private client: VertexAI;

  constructor() {
    this.client = new VertexAI({
      project: PROJECT_ID,
      location: LOCATION,
    });
  }

  async generateText(prompt: string, model: 'flash' | 'pro' = 'flash'): Promise<string> {
    const modelName = model === 'flash'
      ? 'gemini-2.5-flash-002'
      : 'gemini-2.5-pro-002';

    try {
      const endpoint = `projects/${PROJECT_ID}/locations/${LOCATION}/publishers/google/models/${modelName}`;

      const request = {
        instances: [{ content: prompt }],
        parameters: {
          temperature: 0.7,
          maxOutputTokens: 8192,
          topP: 0.95,
        },
      };

      const [response] = await this.client.predict({
        endpoint,
        instances: request.instances,
        parameters: request.parameters,
      });

      return response.predictions[0].content;
    } catch (error: any) {
      functions.logger.error('Vertex AI generation error', { error, model });
      throw error;
    }
  }

  async generateEmbedding(text: string): Promise<number[]> {
    try {
      const endpoint = `projects/${PROJECT_ID}/locations/${LOCATION}/publishers/google/models/text-embedding-004`;

      const [response] = await this.client.predict({
        endpoint,
        instances: [{ content: text }],
      });

      return response.predictions[0].embeddings.values;
    } catch (error: any) {
      functions.logger.error('Embedding generation error', { error });
      throw error;
    }
  }
}

export const vertexAI = new VertexAIService();

