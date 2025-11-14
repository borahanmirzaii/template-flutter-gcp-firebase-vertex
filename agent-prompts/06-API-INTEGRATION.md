# Agent 6: API & Integration Layer

**Role**: Backend API Developer
**Phase**: 2 (Core Development)
**Duration**: 3 hours
**Dependencies**: Agent 1 (DevOps), Agent 2 (Database)

---

## What is Flutty?

Flutty is an AI-powered platform that generates complete Flutter mobile applications from natural language descriptions. Users describe their app idea in a chat interface, and Flutty's 13 specialized AI agents collaboratively design, architect, code, test, and deploy a production-ready Flutter app with backend infrastructure.

**Key Features:**
- Natural language to Flutter app generation
- Multi-agent AI system (13 specialized agents)
- Real-time code generation with streaming
- RAG-powered code reuse from existing projects
- Automatic backend API generation
- One-click deployment to Firebase

---

## Technology Stack

### Backend Services
- **Cloud Functions Gen2**: Node.js 20, TypeScript 5.7+
- **Vercel AI SDK**: 4.1+ (streaming AI responses)
- **Vertex AI**: Gemini 2.5 Flash/Pro models
- **Firebase Admin**: 13.x (server-side operations)

### Frontend APIs
- **Next.js 16 API Routes**: App Router, TypeScript
- **Server Actions**: React 19 Server Components

### Infrastructure
- **GCP Project**: gen-lang-client-0847021877
- **Region**: us-central1
- **Firebase**: Auth, Firestore, Storage, Data Connect
- **Cloud Build**: Automated triggers for Flutter builds

---

## Your Responsibilities

Create the complete API layer that connects all Flutty services:

1. **Cloud Functions** (Gen2)
   - `generateApp`: Main function to trigger app generation workflow
   - `getProjectStatus`: Real-time project build status
   - `handleBuildComplete`: Webhook for Cloud Build completion
   - `generateEmbeddings`: RAG vector embedding generation

2. **Next.js API Routes**
   - `/api/chat`: Streaming AI chat with Vercel AI SDK
   - `/api/projects`: Project CRUD operations
   - `/api/generate`: Trigger app generation
   - `/api/files`: File upload/download
   - `/api/status`: Real-time build status

3. **Integrations**
   - Firebase Data Connect GraphQL queries
   - Vertex AI model invocations (Gemini 2.5)
   - Cloud Build trigger management
   - Vector search for RAG

4. **Webhooks**
   - Cloud Build status updates
   - Firebase Data Connect triggers
   - Error notifications

---

## Project Structure

```
flutty-gcp-firebase-vertex-love/
├── functions/                          # Cloud Functions Gen2
│   ├── src/
│   │   ├── index.ts                    # Function exports
│   │   ├── triggers/
│   │   │   ├── generateApp.ts          # Main generation function
│   │   │   ├── getProjectStatus.ts     # Status polling
│   │   │   ├── generateEmbeddings.ts   # RAG embeddings
│   │   │   └── handleBuildComplete.ts  # Build webhook
│   │   ├── services/
│   │   │   ├── vertexAI.ts             # Vertex AI client
│   │   │   ├── dataConnect.ts          # Data Connect client
│   │   │   ├── cloudBuild.ts           # Cloud Build client
│   │   │   └── storage.ts              # Cloud Storage client
│   │   └── lib/
│   │       ├── agents.ts               # Agent orchestration
│   │       └── utils.ts                # Shared utilities
│   ├── package.json
│   └── tsconfig.json
│
└── web/                                # Next.js web console
    └── app/
        └── api/
            ├── chat/
            │   └── route.ts            # Streaming chat endpoint
            ├── projects/
            │   └── route.ts            # Project management
            ├── generate/
            │   └── route.ts            # App generation trigger
            ├── files/
            │   └── route.ts            # File operations
            └── status/
                └── route.ts            # Build status polling
```

---

## Deliverables

### 1. Cloud Functions Setup

**File: `functions/package.json`**
```json
{
  "name": "flutty-functions",
  "version": "1.0.0",
  "engines": {
    "node": "20"
  },
  "main": "lib/index.js",
  "scripts": {
    "build": "tsc",
    "deploy": "npm run build && firebase deploy --only functions",
    "dev": "tsc --watch"
  },
  "dependencies": {
    "firebase-admin": "^13.0.0",
    "firebase-functions": "^6.0.0",
    "@google-cloud/aiplatform": "^3.30.0",
    "@google-cloud/storage": "^7.14.0",
    "@google-cloud/cloudbuild": "^4.11.0",
    "ai": "^4.1.0",
    "zod": "^3.23.8"
  },
  "devDependencies": {
    "@types/node": "^20.17.0",
    "typescript": "^5.7.2"
  }
}
```

**File: `functions/tsconfig.json`**
```json
{
  "compilerOptions": {
    "module": "commonjs",
    "target": "ES2022",
    "lib": ["ES2022"],
    "moduleResolution": "node",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "outDir": "lib",
    "rootDir": "src"
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules"]
}
```

---

### 2. Main Cloud Functions

**File: `functions/src/index.ts`**
```typescript
import * as functions from 'firebase-functions/v2';
import { initializeApp } from 'firebase-admin/app';

// Initialize Firebase Admin
initializeApp();

// Export all functions
export { generateApp } from './triggers/generateApp';
export { getProjectStatus } from './triggers/getProjectStatus';
export { generateEmbeddings } from './triggers/generateEmbeddings';
export { handleBuildComplete } from './triggers/handleBuildComplete';
```

---

**File: `functions/src/triggers/generateApp.ts`**
```typescript
import * as functions from 'firebase-functions/v2';
import { onCall, HttpsError } from 'firebase-functions/v2/https';
import { getFirestore } from 'firebase-admin/firestore';
import { triggerCloudBuild } from '../services/cloudBuild';
import { orchestrateAgents } from '../lib/agents';

interface GenerateAppRequest {
  projectId: string;
  userInput: string;
  userId: string;
}

export const generateApp = onCall<GenerateAppRequest>(
  {
    region: 'us-central1',
    memory: '2GiB',
    timeoutSeconds: 540,
    maxInstances: 10,
  },
  async (request) => {
    const { projectId, userInput, userId } = request.data;

    // Verify authentication
    if (!request.auth) {
      throw new HttpsError('unauthenticated', 'User must be authenticated');
    }

    if (request.auth.uid !== userId) {
      throw new HttpsError('permission-denied', 'User ID mismatch');
    }

    try {
      const db = getFirestore();

      // Update project status
      await db.collection('projects').doc(projectId).update({
        status: 'generating',
        startedAt: new Date(),
      });

      // Step 1: Orchestrate AI agents to generate code
      functions.logger.info('Starting agent orchestration', { projectId });
      const generatedCode = await orchestrateAgents(userInput, projectId);

      // Step 2: Store generated files in Firestore
      functions.logger.info('Storing generated files', { projectId });
      const batch = db.batch();

      for (const file of generatedCode.files) {
        const fileRef = db.collection('generated_files').doc();
        batch.set(fileRef, {
          projectId,
          path: file.path,
          content: file.content,
          language: file.language,
          createdAt: new Date(),
        });
      }

      await batch.commit();

      // Step 3: Trigger Cloud Build to build Flutter app
      functions.logger.info('Triggering Cloud Build', { projectId });
      const buildId = await triggerCloudBuild(projectId, generatedCode);

      // Update project with build ID
      await db.collection('projects').doc(projectId).update({
        status: 'building',
        buildId,
        updatedAt: new Date(),
      });

      return {
        success: true,
        projectId,
        buildId,
        message: 'App generation started successfully',
      };
    } catch (error: any) {
      functions.logger.error('Error generating app', { error, projectId });

      // Update project with error status
      await getFirestore().collection('projects').doc(projectId).update({
        status: 'failed',
        error: error.message,
        updatedAt: new Date(),
      });

      throw new HttpsError('internal', `Failed to generate app: ${error.message}`);
    }
  }
);
```

---

**File: `functions/src/triggers/getProjectStatus.ts`**
```typescript
import { onCall, HttpsError } from 'firebase-functions/v2/https';
import { getFirestore } from 'firebase-admin/firestore';
import { CloudBuildClient } from '@google-cloud/cloudbuild';

interface GetStatusRequest {
  projectId: string;
  userId: string;
}

export const getProjectStatus = onCall<GetStatusRequest>(
  {
    region: 'us-central1',
    memory: '512MiB',
  },
  async (request) => {
    const { projectId, userId } = request.data;

    // Verify authentication
    if (!request.auth || request.auth.uid !== userId) {
      throw new HttpsError('permission-denied', 'Access denied');
    }

    try {
      const db = getFirestore();
      const projectDoc = await db.collection('projects').doc(projectId).get();

      if (!projectDoc.exists) {
        throw new HttpsError('not-found', 'Project not found');
      }

      const projectData = projectDoc.data()!;

      // If project has a buildId, fetch Cloud Build status
      if (projectData.buildId) {
        const buildClient = new CloudBuildClient();
        const [build] = await buildClient.getBuild({
          projectId: 'gen-lang-client-0847021877',
          id: projectData.buildId,
        });

        return {
          projectId,
          status: projectData.status,
          buildStatus: build.status,
          buildLogs: build.logUrl,
          createdAt: projectData.createdAt?.toDate(),
          updatedAt: projectData.updatedAt?.toDate(),
        };
      }

      return {
        projectId,
        status: projectData.status,
        createdAt: projectData.createdAt?.toDate(),
        updatedAt: projectData.updatedAt?.toDate(),
      };
    } catch (error: any) {
      throw new HttpsError('internal', `Failed to get status: ${error.message}`);
    }
  }
);
```

---

**File: `functions/src/triggers/generateEmbeddings.ts`**
```typescript
import { onCall, HttpsError } from 'firebase-functions/v2/https';
import { VertexAI } from '@google-cloud/aiplatform';
import { getFirestore } from 'firebase-admin/firestore';

interface GenerateEmbeddingsRequest {
  projectId: string;
  fileIds: string[];
}

export const generateEmbeddings = onCall<GenerateEmbeddingsRequest>(
  {
    region: 'us-central1',
    memory: '1GiB',
  },
  async (request) => {
    if (!request.auth) {
      throw new HttpsError('unauthenticated', 'User must be authenticated');
    }

    const { projectId, fileIds } = request.data;

    try {
      const db = getFirestore();
      const vertexAI = new VertexAI({
        project: 'gen-lang-client-0847021877',
        location: 'us-central1',
      });

      const embeddings: any[] = [];

      // Generate embeddings for each file
      for (const fileId of fileIds) {
        const fileDoc = await db.collection('generated_files').doc(fileId).get();

        if (!fileDoc.exists) continue;

        const fileData = fileDoc.data()!;
        const text = `${fileData.path}\n${fileData.content}`;

        // Call Vertex AI Text Embeddings API
        const request = {
          instances: [{ content: text }],
        };

        const endpoint = `projects/gen-lang-client-0847021877/locations/us-central1/publishers/google/models/text-embedding-004`;
        const [response] = await vertexAI.predict({ endpoint, instances: request.instances });

        const embedding = response.predictions[0].embeddings.values;

        embeddings.push({
          fileId,
          embedding,
        });

        // Store embedding in Firestore
        await db.collection('generated_files').doc(fileId).update({
          embedding,
          embeddingUpdatedAt: new Date(),
        });
      }

      return {
        success: true,
        projectId,
        embeddingsGenerated: embeddings.length,
      };
    } catch (error: any) {
      throw new HttpsError('internal', `Failed to generate embeddings: ${error.message}`);
    }
  }
);
```

---

**File: `functions/src/triggers/handleBuildComplete.ts`**
```typescript
import { onRequest } from 'firebase-functions/v2/https';
import { getFirestore } from 'firebase-admin/firestore';
import * as functions from 'firebase-functions/v2';

export const handleBuildComplete = onRequest(
  {
    region: 'us-central1',
    memory: '512MiB',
  },
  async (req, res) => {
    // Verify webhook is from Cloud Build
    const signature = req.headers['x-cloud-build-signature'];
    if (!signature) {
      res.status(401).send('Unauthorized');
      return;
    }

    try {
      const buildData = req.body;
      const buildId = buildData.id;
      const status = buildData.status;

      functions.logger.info('Build status update', { buildId, status });

      const db = getFirestore();

      // Find project by buildId
      const projectsQuery = await db
        .collection('projects')
        .where('buildId', '==', buildId)
        .limit(1)
        .get();

      if (projectsQuery.empty) {
        functions.logger.warn('No project found for buildId', { buildId });
        res.status(404).send('Project not found');
        return;
      }

      const projectDoc = projectsQuery.docs[0];
      const projectId = projectDoc.id;

      // Update project status based on build status
      const updates: any = {
        updatedAt: new Date(),
      };

      if (status === 'SUCCESS') {
        updates.status = 'completed';
        updates.completedAt = new Date();
        updates.downloadUrl = buildData.artifacts?.objects?.location;
      } else if (status === 'FAILURE' || status === 'TIMEOUT') {
        updates.status = 'failed';
        updates.error = `Build ${status.toLowerCase()}`;
      }

      await db.collection('projects').doc(projectId).update(updates);

      functions.logger.info('Project status updated', { projectId, status });

      res.status(200).send('OK');
    } catch (error: any) {
      functions.logger.error('Error handling build complete', { error });
      res.status(500).send('Internal error');
    }
  }
);
```

---

### 3. Service Clients

**File: `functions/src/services/vertexAI.ts`**
```typescript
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
```

---

**File: `functions/src/services/cloudBuild.ts`**
```typescript
import { CloudBuildClient } from '@google-cloud/cloudbuild';
import * as functions from 'firebase-functions/v2';

const PROJECT_ID = 'gen-lang-client-0847021877';

export async function triggerCloudBuild(
  projectId: string,
  generatedCode: any
): Promise<string> {
  const buildClient = new CloudBuildClient();

  const buildConfig = {
    projectId: PROJECT_ID,
    build: {
      steps: [
        // Step 1: Download generated code from Cloud Storage
        {
          name: 'gcr.io/cloud-builders/gsutil',
          args: ['cp', '-r', `gs://flutty-generated-code/${projectId}/*`, '.'],
        },
        // Step 2: Install Flutter dependencies
        {
          name: 'gcr.io/flutty/flutter-builder',
          args: ['flutter', 'pub', 'get'],
        },
        // Step 3: Run Flutter build
        {
          name: 'gcr.io/flutty/flutter-builder',
          args: ['flutter', 'build', 'apk', '--release'],
        },
      ],
      artifacts: {
        objects: {
          location: `gs://flutty-builds/${projectId}/`,
          paths: ['build/app/outputs/flutter-apk/app-release.apk'],
        },
      },
      timeout: '1800s',
    },
  };

  try {
    const [operation] = await buildClient.createBuild(buildConfig);
    const [response] = await operation.promise();

    functions.logger.info('Cloud Build triggered', {
      buildId: response.id,
      projectId,
    });

    return response.id!;
  } catch (error: any) {
    functions.logger.error('Cloud Build trigger error', { error, projectId });
    throw error;
  }
}
```

---

### 4. Next.js API Routes

**File: `web/app/api/chat/route.ts`**
```typescript
import { createVertex } from '@ai-sdk/google-vertex';
import { streamText } from 'ai';
import { NextRequest } from 'next/server';

const vertex = createVertex({
  project: 'gen-lang-client-0847021877',
  location: 'us-central1',
});

export async function POST(req: NextRequest) {
  try {
    const { messages, projectId } = await req.json();

    // System prompt for Flutty
    const systemPrompt = `You are Flutty, an AI assistant that helps users create Flutter mobile applications.
Your role is to understand user requirements and guide them through the app creation process.
Ask clarifying questions when needed. Be concise and helpful.`;

    const result = streamText({
      model: vertex('gemini-2.5-flash-002'),
      system: systemPrompt,
      messages,
      temperature: 0.7,
      maxTokens: 2048,
    });

    return result.toDataStreamResponse();
  } catch (error: any) {
    console.error('Chat API error:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
```

---

**File: `web/app/api/projects/route.ts`**
```typescript
import { NextRequest, NextResponse } from 'next/server';
import { getFirestore } from 'firebase-admin/firestore';
import { initializeApp, getApps } from 'firebase-admin/app';

if (!getApps().length) {
  initializeApp();
}

const db = getFirestore();

// GET /api/projects - List user's projects
export async function GET(req: NextRequest) {
  try {
    // Get user ID from auth (you'll implement this based on your auth setup)
    const userId = req.headers.get('x-user-id');
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const projectsSnapshot = await db
      .collection('projects')
      .where('userId', '==', userId)
      .orderBy('createdAt', 'desc')
      .limit(50)
      .get();

    const projects = projectsSnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    return NextResponse.json({ projects });
  } catch (error: any) {
    console.error('Get projects error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST /api/projects - Create new project
export async function POST(req: NextRequest) {
  try {
    const userId = req.headers.get('x-user-id');
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { name, description } = await req.json();

    const projectRef = db.collection('projects').doc();
    await projectRef.set({
      userId,
      name,
      description,
      status: 'draft',
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    return NextResponse.json({
      id: projectRef.id,
      name,
      description,
      status: 'draft',
    });
  } catch (error: any) {
    console.error('Create project error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
```

---

**File: `web/app/api/generate/route.ts`**
```typescript
import { NextRequest, NextResponse } from 'next/server';
import { getFunctions } from 'firebase-admin/functions';
import { initializeApp, getApps } from 'firebase-admin/app';

if (!getApps().length) {
  initializeApp();
}

export async function POST(req: NextRequest) {
  try {
    const userId = req.headers.get('x-user-id');
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { projectId, userInput } = await req.json();

    // Call Cloud Function to start generation
    const functions = getFunctions();
    const generateApp = functions.httpsCallable('generateApp');

    const result = await generateApp({
      projectId,
      userInput,
      userId,
    });

    return NextResponse.json(result.data);
  } catch (error: any) {
    console.error('Generate API error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
```

---

## Testing & Verification

### 1. Deploy Cloud Functions

```bash
cd functions
npm install
npm run build
firebase deploy --only functions
```

### 2. Test Cloud Functions

```bash
# Test generateApp function
curl -X POST https://us-central1-gen-lang-client-0847021877.cloudfunctions.net/generateApp \
  -H "Content-Type: application/json" \
  -d '{
    "data": {
      "projectId": "test-project-123",
      "userInput": "Create a todo app",
      "userId": "user-123"
    }
  }'

# Test getProjectStatus function
curl -X POST https://us-central1-gen-lang-client-0847021877.cloudfunctions.net/getProjectStatus \
  -H "Content-Type: application/json" \
  -d '{
    "data": {
      "projectId": "test-project-123",
      "userId": "user-123"
    }
  }'
```

### 3. Test Next.js API Routes

```bash
cd web

# Start dev server
npm run dev

# Test chat endpoint
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "messages": [{"role": "user", "content": "I want to build a todo app"}],
    "projectId": "test-123"
  }'

# Test projects endpoint
curl http://localhost:3000/api/projects \
  -H "x-user-id: user-123"

# Test generate endpoint
curl -X POST http://localhost:3000/api/generate \
  -H "Content-Type: application/json" \
  -H "x-user-id: user-123" \
  -d '{
    "projectId": "test-123",
    "userInput": "Create a todo app"
  }'
```

### 4. Monitor Logs

```bash
# View Cloud Function logs
gcloud functions logs read generateApp --region=us-central1 --limit=50

# View Cloud Build logs
gcloud builds list --limit=10
gcloud builds log <BUILD_ID>
```

---

## Security Best Practices

1. **Authentication**
   - All Cloud Functions use `onCall` with auth verification
   - API routes check `x-user-id` header
   - Never trust client-provided user IDs without verification

2. **IAM Permissions**
   - Cloud Functions service account has minimal permissions
   - Firestore security rules enforce user ownership
   - Cloud Storage buckets are private by default

3. **Rate Limiting**
   - Use Firebase App Check for API protection
   - Implement per-user rate limits in Cloud Functions
   - Monitor usage in Cloud Monitoring

4. **Input Validation**
   - Validate all request payloads
   - Sanitize user inputs before AI generation
   - Use Zod schemas for type safety

---

## Cost Optimization

1. **Cloud Functions**
   - Use Gen2 for better cold start times
   - Set `maxInstances` to prevent runaway costs
   - Use `memory: '512MiB'` for simple functions

2. **Vertex AI**
   - Use Gemini 2.5 Flash for most operations ($0.075/1M tokens)
   - Only use Pro for complex architecture ($0.30/1M tokens)
   - Cache frequently used prompts

3. **Cloud Build**
   - Use build triggers instead of manual builds
   - Cache Flutter dependencies in Cloud Storage
   - Set reasonable timeouts (30 minutes max)

---

## Success Criteria

After completing this agent's work, verify:

- [ ] All 4 Cloud Functions deployed successfully
- [ ] All 4 Next.js API routes responding
- [ ] Chat endpoint streams AI responses
- [ ] Project creation/listing works
- [ ] App generation triggers successfully
- [ ] Cloud Build status updates received
- [ ] Embeddings generated for RAG
- [ ] Error handling works correctly
- [ ] Logs show in Cloud Console
- [ ] Cost within budget ($390/month target)

---

## Next Steps

After Agent 6 completes:

1. **Agent 7 (Testing)**: Write comprehensive tests for all APIs
2. **Integration Testing**: Test full end-to-end workflows
3. **Load Testing**: Verify system handles 10K users
4. **Production Deployment**: Deploy to production environment

---

**You have 3 hours to complete this. Good luck! 🚀**
