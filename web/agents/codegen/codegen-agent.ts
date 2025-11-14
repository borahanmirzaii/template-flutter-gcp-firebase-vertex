/**
 * Codegen Agent
 * 
 * Assembles complete Flutter project with proper structure.
 * Creates pubspec.yaml, organizes files, and packages as ZIP.
 */

import { streamText } from 'ai';
import { google } from '@ai-sdk/google';
import JSZip from 'jszip';
import { AgentResult, AgentConfig, CodegenOutput, GeneratedFile } from '../lib/types';
import { executeWithFallback } from '../lib/errors';

const SYSTEM_PROMPT = `You are a Flutter project structure expert.
Generate complete Flutter project structure with all necessary files.

Create:
- pubspec.yaml with dependencies
- lib/main.dart (entry point)
- lib/app.dart (app configuration)
- lib/router/ (navigation)
- lib/features/ (feature modules)
- lib/shared/ (shared utilities)

Output JSON with file paths and content.`;

/**
 * Generates pubspec.yaml content
 */
function generatePubspec(projectName: string, dependencies: string[]): string {
  const deps = dependencies.length > 0 
    ? dependencies.map(dep => `  ${dep}`).join('\n')
    : `  flutter_riverpod: ^2.6.0
  go_router: ^14.0.0
  firebase_core: ^3.0.0
  firebase_auth: ^5.0.0`;

  return `name: ${projectName.toLowerCase().replace(/\s+/g, '_')}
description: Generated Flutter app
version: 1.0.0+1

environment:
  sdk: '>=3.6.0 <4.0.0'

dependencies:
  flutter:
    sdk: flutter
${deps}

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^4.0.0

flutter:
  uses-material-design: true`;
}

export async function execute(
  input: {
    frontend: Record<string, string>;
    backend: Record<string, string>;
    qa?: any;
  },
  model: string = 'gemini-1.5-pro',
  config?: AgentConfig
): Promise<AgentResult<CodegenOutput>> {
  const startTime = Date.now();

  try {
    // Combine frontend and backend files
    const allFiles: Record<string, string> = {
      ...input.frontend,
      ...input.backend,
    };

    // Generate project structure if needed
    const structureResult = await executeWithFallback(
      async (modelName: string) => {
        const result = await streamText({
          model: google(modelName),
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            {
              role: 'user',
              content: `Generate project structure for files:\n${JSON.stringify(Object.keys(allFiles), null, 2)}`,
            },
          ],
          temperature: config?.temperature ?? 0.4,
          maxTokens: config?.maxTokens ?? 4000,
        });

        const text = await result.text;
        let jsonText = text.trim();

        if (jsonText.startsWith('```')) {
          const jsonMatch = jsonText.match(/```(?:json)?\n?([\s\S]*?)\n?```/);
          if (jsonMatch) jsonText = jsonMatch[1];
        }

        return JSON.parse(jsonText);
      },
      model,
      2
    );

    // Merge generated structure with existing files
    const finalFiles: Record<string, string> = {
      ...structureResult.data,
      ...allFiles,
    };

    // Add pubspec.yaml
    const projectName = 'generated_app';
    finalFiles['pubspec.yaml'] = generatePubspec(projectName, []);

    // Create ZIP file
    const zip = new JSZip();
    Object.entries(finalFiles).forEach(([path, content]) => {
      zip.file(path, content);
    });

    const zipBuffer = await zip.generateAsync({
      type: 'nodebuffer',
      compression: 'DEFLATE',
      compressionOptions: { level: 6 },
    });

    // Upload to Firebase Storage
    let downloadUrl: string | undefined;
    try {
      const { ref, uploadBytes, getDownloadURL } = await import('firebase/storage');
      const { storage } = await import('@/lib/firebase');
      
      const timestamp = Date.now();
      const storageRef = ref(storage, `generated-apps/${projectName}-${timestamp}.zip`);
      await uploadBytes(storageRef, zipBuffer);
      downloadUrl = await getDownloadURL(storageRef);
    } catch (error) {
      console.warn('Failed to upload to Firebase Storage:', error);
      // Continue without download URL
    }

    const generatedFiles: GeneratedFile[] = Object.entries(finalFiles).map(([path, content]) => ({
      path,
      content,
      language: path.endsWith('.dart') ? 'dart' : path.endsWith('.yaml') ? 'yaml' : 'text',
      size: content.length,
    }));

    const output: CodegenOutput = {
      files: generatedFiles,
      projectStructure: {
        name: projectName,
        version: '1.0.0',
      },
      downloadUrl,
      fileCount: generatedFiles.length,
    };

    const inputTokens = Math.ceil((SYSTEM_PROMPT.length + JSON.stringify(input).length) / 4);
    const outputTokens = Math.ceil(JSON.stringify(output).length / 4);

    return {
      success: true,
      data: output,
      tokensUsed: inputTokens + outputTokens,
      duration: Date.now() - startTime,
      timestamp: new Date(),
    };
  } catch (error) {
    return {
      success: false,
      error: (error as Error).message,
      duration: Date.now() - startTime,
      timestamp: new Date(),
    };
  }
}

