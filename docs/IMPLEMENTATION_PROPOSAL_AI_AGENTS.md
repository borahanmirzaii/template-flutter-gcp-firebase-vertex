# Implementation Proposal: AI Agents System

## Executive Summary

**Objective**: Implement the complete 13-agent AI system for Flutty that generates production-ready Flutter applications from natural language requirements.

**Timeline**: 10-12 hours (phased implementation)
**Status**: Awaiting authorization
**Created**: 2025-01-27

---

## Current State Analysis

### ✅ What Exists
- Comprehensive prompt documentation (`05-AI-AGENTS-SYSTEM.md`)
- Database schema design (Firebase Data Connect)
- Project configuration (GCP project: `gen-lang-client-0847021877`)
- Infrastructure scripts

### ❌ What's Missing
- Next.js web application (`web/` directory doesn't exist)
- Agent implementation code (`agents/` directory)
- API routes for agent orchestration
- Firebase Data Connect SDK integration
- Type definitions and shared utilities
- Error handling and retry logic
- Caching layer
- Monitoring and cost tracking

---

## Implementation Plan

### Phase 1: Foundation Setup (2-3 hours)

#### 1.1 Directory Structure Creation
```
web/
├── agents/
│   ├── orchestrator/
│   │   ├── orchestrator.ts
│   │   ├── types.ts
│   │   └── workflow.ts
│   ├── requirements/
│   │   ├── requirements-agent.ts
│   │   └── schema.ts
│   ├── architecture/
│   │   └── architecture-agent.ts
│   ├── uiux/
│   │   └── uiux-agent.ts
│   ├── frontend/
│   │   └── frontend-agent.ts
│   ├── backend/
│   │   └── backend-agent.ts
│   ├── rag/
│   │   ├── rag-agent.ts
│   │   └── embeddings.ts
│   ├── qa/
│   │   └── qa-agent.ts
│   ├── codegen/
│   │   └── codegen-agent.ts
│   ├── build/
│   │   └── build-agent.ts
│   ├── docs/
│   │   └── docs-agent.ts
│   ├── assets/
│   │   └── assets-agent.ts
│   ├── deployment/
│   │   └── deployment-agent.ts
│   └── lib/
│       ├── types.ts              # Shared TypeScript types
│       ├── cache.ts              # Response caching (Redis/in-memory)
│       ├── monitoring.ts         # Cost & performance tracking
│       ├── errors.ts             # Error handling utilities
│       └── model-selector.ts     # Model selection logic
```

#### 1.2 Core Dependencies
```json
{
  "dependencies": {
    "@ai-sdk/google": "^1.0.0",
    "ai": "^4.0.0",
    "zod": "^3.23.0",
    "firebase": "^11.0.0",
    "@google-cloud/vertexai": "^1.0.0",
    "jszip": "^3.10.0",
    "ioredis": "^5.3.0"
  },
  "devDependencies": {
    "@types/jszip": "^3.4.0",
    "@types/node": "^20.0.0"
  }
}
```

#### 1.3 Shared Types (`agents/lib/types.ts`)
```typescript
// Agent execution result
export interface AgentResult<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  tokensUsed?: number;
  cost?: number;
  duration?: number;
}

// Workflow state
export interface WorkflowState {
  projectId: string;
  status: WorkflowStatus;
  currentAgent: string | null;
  results: Record<string, AgentResult>;
  errors: string[];
  startedAt: Date;
  updatedAt: Date;
}

export type WorkflowStatus = 
  | 'initializing'
  | 'requirements'
  | 'architecture'
  | 'design'
  | 'coding'
  | 'qa'
  | 'building'
  | 'completed'
  | 'failed';

// Agent configuration
export interface AgentConfig {
  model: string;
  complexity: number;
  maxRetries?: number;
  timeout?: number;
}
```

#### 1.4 Model Configuration (`agents/lib/model-selector.ts`)
```typescript
// Verify actual Gemini model names
export const AGENT_MODELS = {
  // Note: Actual model names may differ - verify with Vertex AI
  ORCHESTRATOR: 'gemini-2.0-flash-exp', // or gemini-1.5-pro
  REQUIREMENTS: 'gemini-2.0-flash-exp',
  ARCHITECTURE: 'gemini-1.5-pro',
  UIUX: 'gemini-2.0-flash-exp',
  FRONTEND: 'gemini-1.5-pro',
  BACKEND: 'gemini-2.0-flash-exp',
  RAG: 'gemini-2.0-flash-exp',
  QA: 'gemini-1.5-pro',
  CODEGEN: 'gemini-1.5-pro',
  DOCS: 'gemini-2.0-flash-exp', // Use cheapest for simple tasks
  ASSETS: 'imagen-3',
  DEPLOYMENT: 'gemini-2.0-flash-exp',
} as const;

export function selectModel(complexity: number): string {
  if (complexity < 4) return AGENT_MODELS.DOCS;
  if (complexity < 8) return AGENT_MODELS.REQUIREMENTS;
  return AGENT_MODELS.ARCHITECTURE;
}
```

---

### Phase 2: Core Agents Implementation (3-4 hours)

#### 2.1 Orchestrator Agent (`agents/orchestrator/orchestrator.ts`)

**Key Features**:
- Workflow state management
- Agent execution coordination
- Parallel execution where possible
- Error recovery and retry logic
- Real-time progress updates to Firestore

**Implementation Details**:
```typescript
export class OrchestratorAgent {
  private state: WorkflowState;
  private firestore: Firestore;
  
  async execute(userInput: string): Promise<WorkflowState> {
    // 1. Initialize state
    // 2. Run agents in sequence/parallel as needed
    // 3. Update Firestore after each step
    // 4. Handle errors with retry logic
    // 5. Return final state
  }
  
  private async runAgent(
    agentName: string, 
    input: any
  ): Promise<AgentResult> {
    // Dynamic import of agent
    // Execute with error handling
    // Track tokens and cost
    // Update state
  }
}
```

**Error Handling**:
- Exponential backoff retry (3 attempts)
- Fallback to simpler model on failure
- Graceful degradation
- Error logging to monitoring system

#### 2.2 Requirements Agent (`agents/requirements/requirements-agent.ts`)

**Key Features**:
- Natural language parsing
- Structured JSON extraction using Zod schema
- Validation and error handling
- Clarifying questions generation

**Zod Schema**:
```typescript
export const RequirementsSchema = z.object({
  appName: z.string().min(1).max(100),
  description: z.string().min(10),
  features: z.array(z.object({
    name: z.string(),
    description: z.string(),
    priority: z.enum(['high', 'medium', 'low']),
  })),
  platforms: z.array(z.enum(['ios', 'android', 'web'])),
  authentication: z.boolean(),
  database: z.boolean(),
  theme: z.object({
    primaryColor: z.string().regex(/^#[0-9A-F]{6}$/i),
    style: z.enum(['material', 'cupertino', 'custom']),
  }),
});
```

**Implementation**:
- Use Vercel AI SDK `streamText` with function calling
- Parse and validate output
- Return structured data or error

#### 2.3 Architecture Agent (`agents/architecture/architecture-agent.ts`)

**Key Features**:
- Flutter architecture design
- Folder structure planning
- State management selection (Riverpod)
- Navigation structure
- Dependency planning

**Output Structure**:
```typescript
interface ArchitectureOutput {
  structure: {
    features: string[];
    shared: string[];
    router: string;
  };
  stateManagement: 'riverpod';
  navigation: 'go_router';
  dependencies: string[];
  patterns: string[];
}
```

#### 2.4 RAG Agent (`agents/rag/rag-agent.ts`)

**Key Features**:
- Embedding generation (text-embedding-004)
- Vector similarity search (pgvector via Data Connect)
- Context retrieval and ranking
- Similarity threshold filtering

**Implementation Steps**:
1. Generate embedding from requirements
2. Query Data Connect with vector search
3. Rank results by similarity
4. Return top N similar code files

**Data Connect Query**:
```graphql
query SearchSimilarCode($embedding: Vector!, $limit: Int!) {
  generatedFile_many(
    where: {
      embedding: { cosine_similarity: { vector: $embedding, threshold: 0.7 } }
    }
    limit: $limit
    orderBy: { similarity: DESC }
  ) {
    id
    path
    content
    language
    similarity
  }
}
```

---

### Phase 3: Code Generation Agents (2-3 hours)

#### 3.1 Frontend Agent (`agents/frontend/frontend-agent.ts`)

**Key Features**:
- Flutter widget generation
- Material 3 design implementation
- Riverpod state management code
- Navigation implementation
- Error handling and null safety

**Input Context**:
- Requirements
- Architecture design
- UI/UX design
- Similar code from RAG

**Output**:
- Complete Flutter widget files
- State management providers
- Navigation routes
- Models and services

#### 3.2 Backend Agent (`agents/backend/backend-agent.ts`)

**Key Features**:
- API client generation
- Data models (Dart classes)
- Service layer code
- Error handling
- Firebase integration code

#### 3.3 Codegen Agent (`agents/codegen/codegen-agent.ts`)

**Key Features**:
- Project structure assembly
- `pubspec.yaml` generation
- File organization
- ZIP packaging
- Firebase Storage upload

**Implementation**:
- Use JSZip for packaging
- Generate complete Flutter project structure
- Upload to Firebase Storage
- Return download URL

---

### Phase 4: Supporting Agents (2-3 hours)

#### 4.1 UI/UX Agent
- Component hierarchy design
- Theme configuration
- Navigation flow
- Responsive design guidelines

#### 4.2 QA Agent
- Code review logic
- Flutter best practices checking
- Bug detection
- Test case generation

#### 4.3 Docs Agent
- README generation
- API documentation
- Code comments
- User guides

#### 4.4 Assets Agent
- Imagen 3 integration
- Image generation
- Asset optimization
- Format conversion

#### 4.5 Deployment Agent
- Deployment package preparation
- Configuration generation
- Deployment scripts
- Status monitoring

#### 4.6 Build Agent (Non-AI)
- Cloud Build trigger
- Build status monitoring
- Artifact management

---

### Phase 5: Integration & API Routes (1-2 hours)

#### 5.1 Next.js API Route (`app/api/generate/route.ts`)
```typescript
export async function POST(req: Request) {
  const { projectId, userInput } = await req.json();
  
  // Validate input
  // Initialize orchestrator
  // Execute workflow
  // Return result
}
```

#### 5.2 Real-time Status Updates
- Firestore listener for status changes
- WebSocket or Server-Sent Events for streaming
- Progress percentage calculation

#### 5.3 Error Handling
- Try-catch blocks
- Error logging
- User-friendly error messages
- Retry mechanisms

---

## Technical Specifications

### Error Handling Strategy

**Retry Logic**:
```typescript
async function executeWithRetry<T>(
  fn: () => Promise<T>,
  maxRetries: number = 3,
  backoffMs: number = 1000
): Promise<T> {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (i === maxRetries - 1) throw error;
      await sleep(backoffMs * Math.pow(2, i));
    }
  }
  throw new Error('Max retries exceeded');
}
```

**Fallback Strategy**:
- On Pro model failure → try Flash model
- On Flash failure → try Flash Lite
- Log all fallbacks for monitoring

### Caching Strategy

**Cache Key Format**: `agent:${agentName}:${hash(input)}`

**Cache Duration**:
- Requirements: 24 hours
- Architecture: 12 hours
- RAG results: 6 hours
- Code generation: No cache (unique per project)

**Implementation**:
- Redis for production
- In-memory Map for development
- Cache invalidation on schema changes

### Cost Monitoring

**Tracking**:
- Token usage per agent
- Cost per request
- Cost per project
- Daily/monthly totals

**Alerts**:
- Daily cost threshold exceeded
- Unusual token usage patterns
- Failed requests spike

### Performance Optimization

**Parallel Execution**:
- RAG Agent runs in parallel with Architecture Agent
- Frontend and Backend Agents run in parallel
- Docs Agent runs after Codegen completes

**Streaming**:
- Use Vercel AI SDK streaming for long responses
- Stream progress updates to client
- Reduce perceived latency

---

## Verification & Testing

### Unit Tests
- Each agent has unit tests
- Mock AI SDK responses
- Test error handling
- Test retry logic

### Integration Tests
- End-to-end workflow test
- Agent communication test
- Database integration test
- API route test

### Manual Testing
```bash
# Test end-to-end generation
curl -X POST http://localhost:3000/api/generate \
  -H "Content-Type: application/json" \
  -d '{
    "projectId": "test-123",
    "userInput": "Create a todo app with Firebase authentication"
  }'

# Verify Firestore updates
# Check generated ZIP file
# Verify all 13 agents executed
# Check cost per generation
```

---

## Risk Assessment

### High Risk
1. **Model Name Mismatch**: Gemini model names may differ from documentation
   - **Mitigation**: Verify actual model names before implementation
   - **Impact**: High - agents won't work

2. **Data Connect Integration**: pgvector queries may need adjustment
   - **Mitigation**: Test queries with sample data first
   - **Impact**: Medium - RAG won't work

3. **Cost Overruns**: Token usage may exceed estimates
   - **Mitigation**: Implement strict limits and monitoring
   - **Impact**: High - budget exceeded

### Medium Risk
1. **Error Handling**: Complex error scenarios may not be covered
   - **Mitigation**: Comprehensive error handling and logging
   - **Impact**: Medium - user experience degradation

2. **Performance**: Sequential agent execution may be slow
   - **Mitigation**: Optimize parallel execution
   - **Impact**: Medium - slow generation times

---

## Success Criteria

- ✅ All 13 agents functional and tested
- ✅ Orchestration workflow working end-to-end
- ✅ Error handling robust (retry, fallback, logging)
- ✅ Cost monitoring implemented
- ✅ Real-time progress updates working
- ✅ Generated Flutter apps are valid and buildable
- ✅ Performance meets targets (< 5 minutes for simple apps)
- ✅ Cost within budget (~$0.00125 per project)

---

## Authorization Required

**Before proceeding with implementation, please confirm**:

1. ✅ **Model Names**: Should I verify actual Gemini model names first?
2. ✅ **Directory Structure**: Create `web/` directory if it doesn't exist?
3. ✅ **Dependencies**: Install all required npm packages?
4. ✅ **Firebase Setup**: Assume Firebase Data Connect is configured?
5. ✅ **Implementation Order**: Start with Phase 1 (Foundation)?

**Explicit Authorization**: Please confirm "PROCEED" to begin implementation, or provide specific modifications to this proposal.

---

## Next Steps After Authorization

1. Verify Gemini model names with Vertex AI
2. Create directory structure
3. Install dependencies
4. Implement Phase 1 (Foundation)
5. Implement Phase 2 (Core Agents)
6. Test and iterate
7. Continue with remaining phases

---

**Status**: ⏳ Awaiting Authorization
**Created**: 2025-01-27
**Author**: AI Assistant
