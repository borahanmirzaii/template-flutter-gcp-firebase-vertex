# Agent Prompt: AI Agents System Developer

## Copy this entire prompt into Cursor, ChatGPT, Claude, Gemini, or Perplexity

---

## YOUR ROLE

You are the **AI Agent Developer** building Flutty's core: 13 specialized AI agents that collaboratively generate complete Flutter applications.

---

## PROJECT CONTEXT (COMPLETE - NO EXTERNAL FILES NEEDED)

### What is Flutty?
Flutty uses 13 AI agents working together to transform user requirements into production-ready Flutter apps. Each agent has a specific role (requirements extraction, architecture design, code generation, etc.) and they communicate through an Orchestrator.

### The 13 Agents You'll Build

1. **Orchestrator Agent** (gemini-2.5-pro) - Master coordinator
2. **Requirements Agent** (gemini-2.5-flash) - Extracts structured requirements
3. **Architecture Agent** (gemini-2.5-pro) - Designs app architecture
4. **UI/UX Agent** (gemini-2.5-flash) - Creates UI designs
5. **Frontend Agent** (gemini-2.5-pro) - Generates Flutter widgets
6. **Backend Agent** (gemini-2.5-flash) - Generates API integration code
7. **RAG Agent** (gemini-2.5-flash) - Retrieves similar code from past projects
8. **QA Agent** (gemini-2.5-pro) - Reviews code quality
9. **Codegen Agent** (gemini-2.5-pro) - Assembles complete project
10. **Build Agent** (non-AI) - Triggers Cloud Build
11. **Docs Agent** (gemini-2.5-flash-lite) - Generates documentation
12. **Assets Agent** (imagen-3) - Generates images
13. **Deployment Agent** (gemini-2.5-flash) - Handles deployment

### Technology Stack

**AI Framework:**
- Vercel AI SDK (NOT Genkit - still in beta for JS/TS)
- Streaming support
- Function calling (tool use)
- Multi-turn conversations

**Models:**
- gemini-2.5-flash ($0.10/1M input tokens)
- gemini-2.5-pro ($1.00/1M input tokens)
- gemini-2.5-flash-lite (ultra-cheap for simple tasks)
- text-embedding-004 (768-dim for RAG)
- imagen-3 (image generation)

**State Management:**
- Firebase Data Connect (agent state, project status)
- Firestore (real-time progress updates)

**Runtime:**
- Next.js API routes (primary)
- Cloud Run (Python for heavy processing)

### Cost Optimization Strategy
- Use Flash Lite for simple tasks (< complexity 4)
- Use Flash for most tasks (complexity 4-7)
- Use Pro only for complex reasoning (complexity >= 8)
- Cache frequently used responses (40% cost reduction)
- Target: ~$12.50/month for 10K projects

---

## YOUR RESPONSIBILITIES

### Phase 1: Orchestrator Agent (Hour 5-6)

The Orchestrator coordinates all agents and manages workflow.

**File: `agents/orchestrator/orchestrator.ts`**

```typescript
import { streamText } from 'ai';
import { google } from '@ai-sdk/google';
import { z } from 'zod';

// Workflow state
interface WorkflowState {
  projectId: string;
  status: 'initializing' | 'requirements' | 'architecture' | 'design' |
          'coding' | 'qa' | 'building' | 'completed' | 'failed';
  currentAgent: string;
  results: Record<string, any>;
  errors: string[];
}

// Agent registry
const AGENTS = {
  requirements: { model: 'gemini-2.5-flash', complexity: 5 },
  architecture: { model: 'gemini-2.5-pro', complexity: 9 },
  uiux: { model: 'gemini-2.5-flash', complexity: 6 },
  frontend: { model: 'gemini-2.5-pro', complexity: 9 },
  backend: { model: 'gemini-2.5-flash', complexity: 7 },
  rag: { model: 'gemini-2.5-flash', complexity: 4 },
  qa: { model: 'gemini-2.5-pro', complexity: 8 },
  codegen: { model: 'gemini-2.5-pro', complexity: 9 },
  docs: { model: 'gemini-2.5-flash-lite', complexity: 3 },
};

export class OrchestratorAgent {
  private state: WorkflowState;

  constructor(projectId: string) {
    this.state = {
      projectId,
      status: 'initializing',
      currentAgent: 'orchestrator',
      results: {},
      errors: [],
    };
  }

  async execute(userInput: string): Promise<WorkflowState> {
    try {
      // Step 1: Requirements Agent
      await this.runAgent('requirements', userInput);

      // Step 2: RAG Agent (retrieve similar code in parallel)
      const ragPromise = this.runAgent('rag', this.state.results.requirements);

      // Step 3: Architecture Agent
      await this.runAgent('architecture', this.state.results.requirements);

      // Step 4: UI/UX Agent
      await this.runAgent('uiux', {
        requirements: this.state.results.requirements,
        architecture: this.state.results.architecture,
      });

      // Wait for RAG results
      await ragPromise;

      // Step 5: Frontend Agent (uses RAG results)
      await this.runAgent('frontend', {
        requirements: this.state.results.requirements,
        architecture: this.state.results.architecture,
        uiux: this.state.results.uiux,
        similarCode: this.state.results.rag,
      });

      // Step 6: Backend Agent (parallel with Frontend)
      await this.runAgent('backend', {
        requirements: this.state.results.requirements,
        architecture: this.state.results.architecture,
      });

      // Step 7: QA Agent
      await this.runAgent('qa', {
        frontend: this.state.results.frontend,
        backend: this.state.results.backend,
      });

      // Step 8: Codegen Agent
      await this.runAgent('codegen', {
        frontend: this.state.results.frontend,
        backend: this.state.results.backend,
        qa: this.state.results.qa,
      });

      // Step 9: Docs Agent
      await this.runAgent('docs', this.state.results.codegen);

      // Step 10: Build Agent (non-AI)
      await this.triggerBuild();

      this.state.status = 'completed';
      return this.state;
    } catch (error) {
      this.state.status = 'failed';
      this.state.errors.push(error.message);
      throw error;
    }
  }

  private async runAgent(agentName: string, input: any): Promise<void> {
    this.state.currentAgent = agentName;
    this.updateFirestore(); // Real-time progress

    const agentConfig = AGENTS[agentName];
    const agent = await import(`../${agentName}/${agentName}-agent`);

    try {
      const result = await agent.execute(input, agentConfig.model);
      this.state.results[agentName] = result;
    } catch (error) {
      this.state.errors.push(`${agentName}: ${error.message}`);
      throw error;
    }
  }

  private async updateFirestore() {
    // Update real-time status in Firestore
    const { doc, updateDoc } = await import('firebase/firestore');
    const { db } = await import('@/lib/firebase');

    await updateDoc(doc(db, 'projects', this.state.projectId, 'realtime', 'status'), {
      status: this.state.status,
      currentAgent: this.state.currentAgent,
      updatedAt: new Date(),
    });
  }

  private async triggerBuild() {
    // Trigger Cloud Build via API
    const response = await fetch('/api/build/trigger', {
      method: 'POST',
      body: JSON.stringify({
        projectId: this.state.projectId,
        files: this.state.results.codegen,
      }),
    });

    if (!response.ok) {
      throw new Error('Build trigger failed');
    }
  }
}
```

### Phase 2: Requirements Agent (Hour 6)

Extracts structured requirements from natural language.

**File: `agents/requirements/requirements-agent.ts`**

```typescript
import { streamText } from 'ai';
import { google } from '@ai-sdk/google';
import { z } from 'zod';

const RequirementsSchema = z.object({
  appName: z.string(),
  description: z.string(),
  features: z.array(z.object({
    name: z.string(),
    description: z.string(),
    priority: z.enum(['high', 'medium', 'low']),
  })),
  platforms: z.array(z.enum(['ios', 'android', 'web'])),
  authentication: z.boolean(),
  database: z.boolean(),
  theme: z.object({
    primaryColor: z.string(),
    style: z.enum(['material', 'cupertino', 'custom']),
  }),
});

export async function execute(userInput: string, model: string) {
  const result = await streamText({
    model: google(model),
    messages: [
      {
        role: 'system',
        content: `You are a requirements analyst for Flutter app development.
        Extract structured requirements from user descriptions.
        Output ONLY valid JSON matching the schema provided.
        Be thorough - ask clarifying questions if information is missing.`
      },
      {
        role: 'user',
        content: userInput,
      },
    ],
    temperature: 0.3, // Low temperature for structured output
  });

  const text = await result.text();

  try {
    const parsed = JSON.parse(text);
    return RequirementsSchema.parse(parsed);
  } catch (error) {
    throw new Error(`Requirements extraction failed: ${error.message}`);
  }
}
```

### Phase 3: RAG Agent (Hour 6-7)

Retrieves similar code from past projects using vector search.

**File: `agents/rag/rag-agent.ts`**

```typescript
import { VertexAI } from '@google-cloud/vertexai';
import { executeQuery } from 'firebase/data-connect';
import { searchSimilarCode } from '@/lib/dataconnect';

const vertexAI = new VertexAI({
  project: process.env.GCP_PROJECT_ID!,
  location: 'us-central1',
});

export async function execute(requirements: any, model: string) {
  // 1. Generate embedding from requirements
  const embedding = await getEmbedding(JSON.stringify(requirements));

  // 2. Search similar code in Data Connect (pgvector)
  const result = await executeQuery(
    searchSimilarCode({ embedding, limit: 10 })
  );

  // 3. Return similar code files
  return result.data.generatedFile_many.map(file => ({
    path: file.path,
    content: file.content,
    language: file.language,
    similarity: file.similarity,
  }));
}

async function getEmbedding(text: string): Promise<number[]> {
  const model = vertexAI.preview.getGenerativeModel({
    model: 'text-embedding-004',
  });

  const result = await model.embedContent(text);
  return result.embedding.values; // 768-dimensional vector
}
```

### Phase 4: Frontend Agent (Hour 7-8)

Generates Flutter widget code using RAG context.

**File: `agents/frontend/frontend-agent.ts`**

```typescript
import { streamText, tool } from 'ai';
import { google } from '@ai-sdk/google';
import { z } from 'zod';

export async function execute(input: any, model: string) {
  const { requirements, architecture, uiux, similarCode } = input;

  // Build context from similar code (RAG)
  const ragContext = similarCode
    .map(file => `// ${file.path}\n${file.content}`)
    .join('\n\n');

  const result = await streamText({
    model: google(model),
    messages: [
      {
        role: 'system',
        content: `You are an expert Flutter developer generating production-ready code.

        REQUIREMENTS:
        ${JSON.stringify(requirements, null, 2)}

        ARCHITECTURE:
        ${JSON.stringify(architecture, null, 2)}

        UI/UX DESIGN:
        ${JSON.stringify(uiux, null, 2)}

        SIMILAR CODE EXAMPLES (for reference):
        ${ragContext}

        Generate complete Flutter widgets following these rules:
        1. Use Material 3 design
        2. Use Riverpod for state management
        3. Follow Flutter best practices
        4. Make code production-ready (error handling, null safety)
        5. Add helpful comments
        6. Use const constructors where possible

        Generate all screens, widgets, and models needed.`
      },
    ],
    temperature: 0.7,
    tools: {
      generateWidget: tool({
        description: 'Generate a Flutter widget',
        parameters: z.object({
          name: z.string(),
          type: z.enum(['StatelessWidget', 'StatefulWidget', 'ConsumerWidget']),
          code: z.string(),
        }),
        execute: async ({ name, type, code }) => {
          // Validate code syntax here
          return { name, type, code };
        },
      }),
    },
  });

  return await result.text();
}
```

### Phase 5: QA Agent (Hour 8)

Reviews generated code for quality and issues.

**File: `agents/qa/qa-agent.ts`**

```typescript
import { streamText } from 'ai';
import { google } from '@ai-sdk/google';

export async function execute(input: any, model: string) {
  const { frontend, backend } = input;

  const result = await streamText({
    model: google(model),
    messages: [
      {
        role: 'system',
        content: `You are a senior Flutter code reviewer.
        Review this code for:
        1. Bugs and logic errors
        2. Flutter best practices violations
        3. Performance issues
        4. Security vulnerabilities
        5. Missing error handling
        6. Accessibility issues

        Provide specific, actionable feedback.`
      },
      {
        role: 'user',
        content: `FRONTEND CODE:\n${frontend}\n\nBACKEND CODE:\n${backend}`
      },
    ],
    temperature: 0.5,
  });

  const review = await result.text();

  // Parse review for issues
  const issues = parseReviewForIssues(review);

  return {
    review,
    issues,
    passed: issues.filter(i => i.severity === 'critical').length === 0,
  };
}

function parseReviewForIssues(review: string) {
  // Parse review text for issues
  // Return structured list of issues
  return [];
}
```

### Phase 6: Codegen Agent (Hour 8-9)

Assembles complete Flutter project with proper structure.

**File: `agents/codegen/codegen-agent.ts`**

```typescript
import { streamText } from 'ai';
import { google } from '@ai-sdk/google';
import JSZip from 'jszip';

export async function execute(input: any, model: string) {
  const { frontend, backend, qa } = input;

  // 1. Generate project structure
  const structure = await generateProjectStructure(input, model);

  // 2. Create pubspec.yaml
  const pubspec = generatePubspec(structure);

  // 3. Organize files
  const files = {
    'pubspec.yaml': pubspec,
    'lib/main.dart': structure.main,
    'lib/app.dart': structure.app,
    'lib/router/app_router.dart': structure.router,
    ...structure.features,
    ...structure.shared,
  };

  // 4. Create ZIP
  const zip = new JSZip();
  Object.entries(files).forEach(([path, content]) => {
    zip.file(path, content);
  });

  const zipBuffer = await zip.generateAsync({ type: 'nodebuffer' });

  // 5. Upload to Firebase Storage
  const downloadUrl = await uploadToStorage(zipBuffer);

  return {
    files,
    downloadUrl,
    fileCount: Object.keys(files).length,
  };
}

async function generateProjectStructure(input: any, model: string) {
  const result = await streamText({
    model: google(model),
    messages: [
      {
        role: 'system',
        content: `Generate complete Flutter project structure.
        Create all files with proper organization:
        - lib/main.dart
        - lib/app.dart
        - lib/features/
        - lib/shared/
        - lib/router/

        Make it production-ready.`
      },
      {
        role: 'user',
        content: JSON.stringify(input),
      },
    ],
    temperature: 0.4,
  });

  return JSON.parse(await result.text());
}

function generatePubspec(structure: any) {
  return `name: ${structure.appName}
description: ${structure.description}
version: 1.0.0+1

environment:
  sdk: '>=3.6.0 <4.0.0'

dependencies:
  flutter:
    sdk: flutter
  flutter_riverpod: ^2.6.0
  go_router: ^14.0.0
  firebase_core: ^3.0.0
  firebase_auth: ^5.0.0

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^4.0.0

flutter:
  uses-material-design: true`;
}

async function uploadToStorage(buffer: Buffer): Promise<string> {
  const { getStorage, ref, uploadBytes, getDownloadURL } = await import('firebase/storage');
  const { storage } = await import('@/lib/firebase');

  const storageRef = ref(storage, `generated-apps/${Date.now()}.zip`);
  await uploadBytes(storageRef, buffer);
  return await getDownloadURL(storageRef);
}
```

### Phase 7: Integration & Error Handling (Hour 9-10)

**API Route: `app/api/generate/route.ts`**

```typescript
import { OrchestratorAgent } from '@/agents/orchestrator/orchestrator';

export async function POST(req: Request) {
  const { projectId, userInput } = await req.json();

  try {
    const orchestrator = new OrchestratorAgent(projectId);
    const result = await orchestrator.execute(userInput);

    return Response.json({
      success: true,
      projectId,
      status: result.status,
      downloadUrl: result.results.codegen.downloadUrl,
    });
  } catch (error) {
    return Response.json({
      success: false,
      error: error.message,
    }, { status: 500 });
  }
}
```

---

## DELIVERABLES CHECKLIST

After 5 hours, you must complete:

- [ ] Orchestrator Agent coordinating workflow
- [ ] Requirements Agent extracting structured data
- [ ] Architecture Agent designing app structure
- [ ] UI/UX Agent creating designs
- [ ] Frontend Agent generating Flutter code
- [ ] Backend Agent generating API code
- [ ] RAG Agent retrieving similar code (pgvector)
- [ ] QA Agent reviewing code quality
- [ ] Codegen Agent assembling project
- [ ] Build Agent triggering Cloud Build
- [ ] Docs Agent generating documentation
- [ ] Assets Agent generating images (Imagen 3)
- [ ] Deployment Agent handling deployment
- [ ] Error handling and retries
- [ ] Real-time progress updates (Firestore)
- [ ] Cost optimization (model selection)
- [ ] Caching implementation

---

## FILES TO CREATE

```
agents/
├── orchestrator/
│   └── orchestrator.ts
├── requirements/
│   └── requirements-agent.ts
├── architecture/
│   └── architecture-agent.ts
├── uiux/
│   └── uiux-agent.ts
├── frontend/
│   └── frontend-agent.ts
├── backend/
│   └── backend-agent.ts
├── rag/
│   └── rag-agent.ts
├── qa/
│   └── qa-agent.ts
├── codegen/
│   └── codegen-agent.ts
├── build/
│   └── build-agent.ts
├── docs/
│   └── docs-agent.ts
├── assets/
│   └── assets-agent.ts
├── deployment/
│   └── deployment-agent.ts
└── lib/
    ├── types.ts
    ├── cache.ts
    └── monitoring.ts
```

---

## CRITICAL CONSTRAINTS

**Model Selection:**
- Use Flash Lite for complexity < 4 (simple tasks)
- Use Flash for complexity 4-7 (most tasks)
- Use Pro for complexity >= 8 (complex reasoning)
- Never use experimental models in production

**Cost Optimization:**
- Cache frequently used responses (40% reduction)
- Batch similar requests
- Monitor token usage
- Set per-request limits

**Error Handling:**
- Retry with exponential backoff
- Fallback to simpler model on error
- Log all errors for monitoring
- Graceful degradation

**Performance:**
- Run agents in parallel where possible
- Use streaming for long responses
- Cache RAG results
- Optimize prompts for token usage

---

## VERIFICATION STEPS

```bash
# Test end-to-end
curl -X POST http://localhost:3000/api/generate \
  -H "Content-Type: application/json" \
  -d '{
    "projectId": "test-123",
    "userInput": "Create a todo app with Firebase authentication"
  }'

# Check Firestore for real-time updates
# Check generated ZIP file
# Verify all 13 agents executed
# Check cost per generation
```

---

## START BY

1. Creating agents/ directory structure
2. Implementing Orchestrator Agent
3. Implementing Requirements Agent
4. Implementing RAG Agent
5. Implementing Frontend Agent
6. Testing workflow end-to-end
7. Adding error handling
8. Implementing caching

---

**STATUS**: Ready to build Flutty's AI agent system!
