# 🚀 FLUTTY - Complete Platform Guide

## Master Documentation (November 2025)

This is the comprehensive, combined guide for the Flutty AI Flutter App Builder Platform, incorporating all verified specifications, infrastructure setup, and multi-agent architecture.

---

## Table of Contents

1. [Project Identity & Configuration](#project-identity--configuration)
2. [Technology Stack](#technology-stack)
3. [Infrastructure Setup](#infrastructure-setup)
4. [Multi-Agent System Architecture](#multi-agent-system-architecture)
5. [Database Architecture](#database-architecture)
6. [AI Framework Implementation](#ai-framework-implementation)
7. [Pricing & Cost Analysis](#pricing--cost-analysis)
8. [Implementation Roadmap](#implementation-roadmap)

---

## Project Identity & Configuration

### Current Project

**GCP Project ID**: `gen-lang-client-0847021877`  
**Display Name**: `simple-studio`  
**Project Number**: `372881314429`  
**Created**: `2025-10-30T01:49:43.794236Z`  
**Status**: `ACTIVE`

**Firebase Project ID**: `gen-lang-client-0847021877`  
**Hosting Site**: `gen-lang-client-0847021877`  
**State**: `ACTIVE`

**Active Account**: `borahanmirzaii@gmail.com`

### Production Project (Target)

**GCP Project ID**: `flutty-prod`  
**Region**: `europe-west1`  
**Status**: To be created

---

## Technology Stack

### Frontend Platform

#### Web Application (Next.js Console)

```json
{
  "framework": "Next.js 16.0",
  "runtime": "React 19.0",
  "language": "TypeScript 5.7+",
  "features": [
    "Turbopack (stable) - 5-10x faster",
    "Cache Components with 'use cache'",
    "React Compiler support",
    "Improved prefetching"
  ],
  "ui": {
    "components": "shadcn/ui (React 19 compatible)",
    "styling": "Tailwind CSS 4.0",
    "primitives": "Radix UI"
  },
  "state": {
    "ui": "Zustand 5.0",
    "server": "TanStack Query 5.0"
  },
  "editor": "Monaco Editor",
  "firebase": "firebase 11.x (modular SDK)"
}
```

#### Mobile Application (Generated Flutter Apps)

```json
{
  "framework": "Flutter 3.27.x",
  "language": "Dart 3.6.x",
  "design": "Material 3",
  "state": "Riverpod 2.6.x (stable)",
  "navigation": "GoRouter 14.x",
  "codegen": [
    "freezed 2.5.x",
    "json_serializable 6.8.x",
    "riverpod_generator 2.6.x"
  ]
}
```

### Backend Infrastructure

```json
{
  "functions": "Cloud Functions Gen 2 (Node.js 20)",
  "compute": "Cloud Run (Python 3.12 or 3.13)",
  "database_primary": "Firebase Data Connect (PostgreSQL + GraphQL)",
  "database_realtime": "Firestore (for live features)",
  "storage": "Firebase Storage (Cloud Storage wrapper)",
  "auth": "Firebase Authentication",
  "build": "Cloud Build",
  "secrets": "Secret Manager",
  "monitoring": ["Cloud Logging", "Cloud Monitoring", "Error Reporting"]
}
```

### AI/ML Stack

**CRITICAL: Use Gemini 2.5 Models (GA June 2025)**

```json
{
  "production_models": {
    "fast": "gemini-2.5-flash",
    "smart": "gemini-2.5-pro", 
    "ultra_cheap": "gemini-2.5-flash-lite"
  },
  "embeddings": "text-embedding-004",
  "image_generation": "Imagen 3",
  "vector_search": "Data Connect pgvector OR Vertex AI Vector Search",
  "ai_framework": "Vercel AI SDK (NOT Genkit - still in beta)"
}
```

**Model Selection Strategy:**

```typescript
function selectModel(complexity: number, urgency: 'high' | 'low'): string {
  // Ultra-cheap option for simple tasks (must check first)
  if (complexity < 4 && urgency === 'low') {
    return 'gemini-2.5-flash-lite'
  }
  
  // Gemini 2.5 Pro: Advanced reasoning ($1.00/1M input)
  if (complexity >= 8) {
    return 'gemini-2.5-pro'
  }
  
  // Gemini 2.5 Flash: Fast, cost-effective ($0.10/1M input)
  if (urgency === 'high' || complexity < 7) {
    return 'gemini-2.5-flash'
  }
  
  return 'gemini-2.5-flash' // Default
}
```

---

## Infrastructure Setup

### Core Project & APIs

**Required GCP APIs:**
- `firebase.googleapis.com`
- `firestore.googleapis.com`
- `sqladmin.googleapis.com` (Cloud SQL, for Data Connect)
- `data.googleapis.com` (Data Connect backend)
- `run.googleapis.com` (Cloud Run)
- `cloudbuild.googleapis.com`
- `cloudfunctions.googleapis.com` (for Gen2 / Functions Framework)
- `aiplatform.googleapis.com` (Vertex AI)
- `storage.googleapis.com` / `firebasestorage.googleapis.com`
- `secretmanager.googleapis.com`
- `monitoring.googleapis.com`, `logging.googleapis.com`

### Firebase Services

1. **Firebase Auth**
   - Email/password
   - Google OAuth
   - (Optional) Apple, GitHub

2. **Firestore** (Real-time only)
   - Collections: `/projects/{projectId}/realtime/status`, `/projects/{projectId}/realtime/logs/{logId}`, `/tenants/{tenantId}/presence/{userId}`, `/notifications/{userId}/{notificationId}`

3. **Firebase Storage**
   - Buckets: `apps/{projectId}/source.zip`, `apps/{projectId}/builds/{platform}/{buildId}.*`, `assets/{projectId}/images/{assetId}.png`

4. **Firebase Hosting**
   - Site: `flutty-console` (Next.js web console)

5. **Firebase App Check**
   - reCAPTCHA v3 for Web
   - DeviceCheck / SafetyNet / Play Integrity for mobile

6. **Firebase Data Connect**
   - PostgreSQL instance: `flutty-dc-sql`
   - Backend: `flutty-core`
   - Schema: `schema/schema.gql`

### Service Accounts

1. **`flutty-backend@flutty-prod.iam.gserviceaccount.com`**
   - Roles: `dataconnect.user`, `datastore.user`, `storage.objectAdmin`, `aiplatform.user`, `run.invoker`, `secretmanager.secretAccessor`, `cloudbuild.builds.editor`

2. **`flutty-codegen@flutty-prod.iam.gserviceaccount.com`**
   - Roles: `storage.objectAdmin`, `source.writer`, `aiplatform.user`, `dataconnect.user`

3. **`flutty-cloudbuild@flutty-prod.iam.gserviceaccount.com`**
   - Roles: `run.admin`, `storage.admin`, `serviceaccount.user`

### Cloud Run Services

**`flutty-codegen-svc`**
- CPU: 2–4 vCPU
- RAM: 4–8 GB
- Region: `europe-west1`
- Min instances: 0
- Max instances: 3–5 initially
- Endpoints: `POST /generate-project`, `POST /lint`

### Cloud Functions (Gen2)

- `generateApp` (HTTP callable)
- `getProjectStatus`
- `getBuildDownloadUrl`
- `webhooks/cloudBuildStatus`
- `onProjectCreated` (Firestore trigger)

### Cloud Build

**Trigger: `flutty-app-build`**
- Steps: Install Flutter → Fetch source → Build artifacts → Upload → Emit status

### Vertex AI Models

- `gemini-2.5-flash`
- `gemini-2.5-pro`
- `text-embedding-004`
- `imagen-3.0`

---

## Database Architecture

### Firebase Data Connect Schema

```graphql
# dataconnect/schema/schema.gql

type User @table(key: "id") {
  id: UUID! @default(expr: "gen_random_uuid()")
  email: String! @unique
  display_name: String
  photo_url: String
  plan: String! @default(value: "free")
  created_at: Timestamp! @default(expr: "request.time")
  
  # Relations
  projects: [Project!] @relation
}

type Project @table(key: "id") {
  id: UUID! @default(expr: "gen_random_uuid()")
  user_id: UUID!
  name: String!
  description: String
  status: String! @default(value: "initializing")
  
  # JSON columns for flexible data
  blueprint: JSON
  requirements: JSON
  
  created_at: Timestamp! @default(expr: "request.time")
  updated_at: Timestamp! @default(expr: "request.time")
  
  # Relations
  user: User! @relation(fields: [user_id], references: [id])
  files: [GeneratedFile!] @relation
}

type GeneratedFile @table(key: "id") {
  id: UUID! @default(expr: "gen_random_uuid()")
  project_id: UUID!
  path: String!
  content: String!
  language: String!
  
  # Vector embedding for RAG (pgvector)
  embedding: Vector(768)
  
  created_at: Timestamp! @default(expr: "request.time")
  
  # Relations
  project: Project! @relation(fields: [project_id], references: [id])
}
```

### Indexes

- `project.user_id`
- `project.status`
- `generated_file.project_id`
- `generated_file.embedding` (pgvector index)

---

## AI Framework Implementation

### Vercel AI SDK (Production-Ready)

**Why Vercel AI SDK:**
- ✅ Production-ready (GA)
- ✅ Excellent Next.js integration
- ✅ Multi-provider support
- ✅ Streaming built-in
- ✅ Type-safe

**Installation:**

```bash
pnpm add ai @ai-sdk/google
```

**Streaming Chat Endpoint:**

```typescript
// app/api/chat/route.ts
import { streamText } from 'ai';
import { google } from '@ai-sdk/google';

export const runtime = 'edge';

export async function POST(req: Request) {
  const { messages } = await req.json();
  
  const result = await streamText({
    model: google('gemini-2.5-flash'),
    messages,
    temperature: 0.7,
  });
  
  return result.toDataStreamResponse();
}
```

**RAG with Embeddings:**

```typescript
// lib/embeddings.ts
import { VertexAI } from '@google-cloud/vertexai';

const vertexAI = new VertexAI({
  project: process.env.GCP_PROJECT_ID!,
  location: 'us-central1',
});

export async function getEmbedding(text: string): Promise<number[]> {
  const model = vertexAI.preview.getGenerativeModel({
    model: 'text-embedding-004',
  });
  
  const result = await model.embedContent(text);
  return result.embedding.values; // 768-dimensional vector
}
```

---

## Pricing & Cost Analysis

### Firebase Services: ~$247/month (10K users)

| Service | Usage | Cost |
|---------|-------|------|
| Firebase Auth | 10K users | FREE (under 50K) |
| Data Connect Operations | 50M operations | $200 (first 250K free) |
| Data Connect Instance | db-f1-micro | $9.37/month |
| Firestore (real-time only) | 5M reads | $9 |
| Firebase Storage | 1TB | $25 |
| Cloud Functions | 5M invocations | $4 |

### Google Cloud Services: ~$143/month

| Service | Usage | Cost |
|---------|-------|------|
| Gemini 2.5 Flash | 25M input tokens | $2.50 |
| Gemini 2.5 Flash | 25M output tokens | $10 |
| Gemini 2.5 Pro (10% usage) | 2M input + 2M output | $10 |
| Cloud Run | AI workloads | $40 |
| Cloud Build | 300 builds/month | $30 |
| Secret Manager | 50 secrets | $0.50 |
| Networking | 2TB egress | $50 (first 1TB free) |

### Total: ~$390/month for 10K active users

**Cost Optimization:**
- Aggressive caching (reduce AI calls by 40%)
- Use Flash Lite for simple tasks
- Optimize Cloud Run instances
- **Target: ~$250/month**

---

## Multi-Agent System Architecture

See [Multi-Agent System Requirements](#multi-agent-system-requirements) section below for detailed agent specifications.

---

## Environment Variables

```bash
# GCP
GCP_PROJECT_ID=gen-lang-client-0847021877
GCP_REGION=us-central1

# Firebase
NEXT_PUBLIC_FIREBASE_API_KEY=<from console>
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=gen-lang-client-0847021877.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=gen-lang-client-0847021877
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=gen-lang-client-0847021877.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=<from console>
NEXT_PUBLIC_FIREBASE_APP_ID=<from console>

# Google AI (for Vercel AI SDK)
GOOGLE_GENERATIVE_AI_API_KEY=<from Google AI Studio>

# Or use Vertex AI
VERTEX_AI_PROJECT_ID=gen-lang-client-0847021877
VERTEX_AI_LOCATION=us-central1

# Cloud Storage
STORAGE_BUCKET_APPS=gen-lang-client-0847021877-generated-apps
STORAGE_BUCKET_ASSETS=gen-lang-client-0847021877-assets
```

---

## Critical Reminders

### ✅ ALWAYS

- Use **Gemini 2.5 Flash** and **Gemini 2.5 Pro** (NOT 2.0)
- Use **Vercel AI SDK** (NOT Genkit beta)
- Use **Flutter 3.27.x** (verify with `flutter --version`)
- Use **Python 3.12 or 3.13** (NOT 3.14)
- Use **Data Connect** for structured data
- Use **Firestore** only for real-time features
- Validate all model names before deployment

### ❌ NEVER

- Use `gemini-2.0-flash-thinking` (experimental only)
- Use Genkit in production (still beta for JS/TS)
- Use non-existent version numbers
- Skip version verification commands

---

## Multi-Agent System Requirements

### Agent Architecture Overview

The Flutty platform requires a sophisticated multi-agent system to handle the complete app generation pipeline from user requirements to deployed Flutter applications.

### Required Agents: **13 Agents**

#### 1. **Orchestrator Agent** (Master Coordinator)
- **Model**: `gemini-2.5-pro`
- **Purpose**: Coordinates all agents, manages workflow, handles errors
- **Responsibilities**:
  - Parse user input and determine workflow
  - Route tasks to appropriate agents
  - Monitor agent progress
  - Handle failures and retries
  - Manage agent communication

#### 2. **Requirements Agent**
- **Model**: `gemini-2.5-flash`
- **Purpose**: Extract and structure user requirements
- **Responsibilities**:
  - Parse natural language requirements
  - Extract features, constraints, preferences
  - Structure requirements into JSON schema
  - Validate completeness
  - Ask clarifying questions if needed

#### 3. **Architecture Agent**
- **Model**: `gemini-2.5-pro`
- **Purpose**: Design system architecture
- **Responsibilities**:
  - Design app architecture (MVVM, Clean Architecture, etc.)
  - Define folder structure
  - Plan state management strategy
  - Design data flow
  - Create architecture diagrams

#### 4. **UI/UX Agent**
- **Model**: `gemini-2.5-flash`
- **Purpose**: Design user interfaces
- **Responsibilities**:
  - Create UI mockups/wireframes
  - Design component hierarchy
  - Define color schemes and themes
  - Design navigation flow
  - Generate UI specifications

#### 5. **Frontend Agent** (Flutter Code Generator)
- **Model**: `gemini-2.5-pro`
- **Purpose**: Generate Flutter widget code
- **Responsibilities**:
  - Generate Flutter widgets (StatelessWidget, StatefulWidget)
  - Create UI components
  - Implement navigation
  - Generate state management code (Riverpod)
  - Ensure Flutter best practices

#### 6. **Backend Agent**
- **Model**: `gemini-2.5-flash`
- **Purpose**: Generate backend/API integration code
- **Responsibilities**:
  - Generate API client code
  - Create data models
  - Implement authentication flows
  - Generate error handling
  - Create service layer code

#### 7. **RAG Agent** (Retrieval-Augmented Generation)
- **Model**: `gemini-2.5-flash`
- **Purpose**: Retrieve similar code from past projects
- **Responsibilities**:
  - Generate embeddings for queries
  - Search Data Connect pgvector database
  - Retrieve similar code snippets
  - Rank results by relevance
  - Provide context to other agents

#### 8. **QA Agent** (Quality Assurance)
- **Model**: `gemini-2.5-pro`
- **Purpose**: Review and test generated code
- **Responsibilities**:
  - Review code for bugs and issues
  - Check Flutter best practices
  - Validate code structure
  - Test logic correctness
  - Generate test cases

#### 9. **Codegen Agent** (Project Builder)
- **Model**: `gemini-2.5-pro`
- **Purpose**: Assemble complete Flutter project
- **Responsibilities**:
  - Combine all generated files
  - Create project structure
  - Generate `pubspec.yaml`
  - Create build configurations
  - Package project as ZIP

#### 10. **Build Agent**
- **Model**: N/A (Non-AI service)
- **Purpose**: Build Flutter apps for different platforms
- **Responsibilities**:
  - Trigger Cloud Build
  - Build Android APK/AAB
  - Build iOS IPA
  - Build Web assets
  - Handle build errors

#### 11. **Docs Agent**
- **Model**: `gemini-2.5-flash-lite`
- **Purpose**: Generate documentation
- **Responsibilities**:
  - Generate README.md
  - Create API documentation
  - Generate code comments
  - Create user guides
  - Document architecture decisions

#### 12. **Assets Agent**
- **Model**: `imagen-3`
- **Purpose**: Generate images and assets
- **Responsibilities**:
  - Generate app icons
  - Create splash screens
  - Generate placeholder images
  - Create UI assets
  - Optimize images

#### 13. **Deployment Agent**
- **Model**: `gemini-2.5-flash`
- **Purpose**: Handle deployment processes
- **Responsibilities**:
  - Prepare deployment packages
  - Configure deployment settings
  - Generate deployment scripts
  - Monitor deployment status
  - Handle rollbacks

### Agent Communication Flow

```
User Input
    ↓
Orchestrator Agent
    ↓
┌─────────────────────────────────────┐
│  Requirements Agent                 │
│  → Architecture Agent               │
│  → UI/UX Agent                      │
│  → RAG Agent (provides context)    │
│  → Frontend Agent                   │
│  → Backend Agent                    │
│  → QA Agent                        │
│  → Codegen Agent                    │
│  → Docs Agent                       │
│  → Assets Agent                     │
│  → Build Agent                      │
│  → Deployment Agent                 │
└─────────────────────────────────────┘
    ↓
Complete Flutter App
```

### Agent Model Assignment

```typescript
const AGENT_MODELS = {
  ORCHESTRATOR: 'gemini-2.5-pro',      // Deep reasoning, coordination
  REQUIREMENTS: 'gemini-2.5-flash',     // Fast extraction
  ARCHITECTURE: 'gemini-2.5-pro',       // Deep reasoning
  UI_UX: 'gemini-2.5-flash',            // Quick design
  FRONTEND: 'gemini-2.5-pro',           // Complex code generation
  BACKEND: 'gemini-2.5-flash',          // Code generation
  RAG: 'gemini-2.5-flash',              // Fast retrieval
  QA: 'gemini-2.5-pro',                 // Thorough review
  CODEGEN: 'gemini-2.5-pro',            // Complex assembly
  BUILD: null,                          // Non-AI service
  DOCS: 'gemini-2.5-flash-lite',       // Simple docs
  ASSETS: 'imagen-3',                   // Image generation
  DEPLOYMENT: 'gemini-2.5-flash',       // Deployment logic
};
```

### Agent Implementation Requirements

**Each Agent Needs:**
1. **Prompt Template**: System prompt defining role and responsibilities
2. **Tool Access**: Access to required tools (Data Connect, Storage, etc.)
3. **State Management**: Track progress and intermediate results
4. **Error Handling**: Retry logic and error recovery
5. **Communication**: Ability to send/receive messages from Orchestrator
6. **Validation**: Output validation before passing to next agent

**Orchestrator Needs:**
1. **Workflow Engine**: Define and execute agent workflows
2. **State Store**: Track overall project state
3. **Agent Registry**: Manage all agents and their capabilities
4. **Error Recovery**: Handle agent failures gracefully
5. **Progress Tracking**: Monitor and report progress to user

---

## Implementation Roadmap

### Phase 1: Foundation (Weeks 1-2)
- [ ] Set up GCP project and Firebase
- [ ] Configure Data Connect schema
- [ ] Set up basic Next.js console
- [ ] Implement authentication

### Phase 2: Core Agents (Weeks 3-4)
- [ ] Implement Orchestrator Agent
- [ ] Implement Requirements Agent
- [ ] Implement Architecture Agent
- [ ] Implement RAG Agent

### Phase 3: Code Generation (Weeks 5-6)
- [ ] Implement Frontend Agent (Flutter)
- [ ] Implement Backend Agent
- [ ] Implement Codegen Agent
- [ ] Implement QA Agent

### Phase 4: Supporting Agents (Weeks 7-8)
- [ ] Implement UI/UX Agent
- [ ] Implement Docs Agent
- [ ] Implement Assets Agent
- [ ] Implement Deployment Agent

### Phase 5: Build & Deploy (Weeks 9-10)
- [ ] Implement Build Agent (Cloud Build integration)
- [ ] Set up Cloud Run services
- [ ] Configure Cloud Functions
- [ ] End-to-end testing

### Phase 6: Optimization (Weeks 11-12)
- [ ] Performance optimization
- [ ] Cost optimization
- [ ] Error handling improvements
- [ ] Documentation completion

---

## Summary

**Total Agents Required: 13**

- **10 AI Agents** (using Gemini models)
- **1 Non-AI Service** (Build Agent - Cloud Build)
- **1 Image Generation Agent** (Imagen 3)
- **1 Orchestrator Agent** (coordinates all)

**Estimated Implementation Time: 12 weeks**

**Monthly Operating Cost: ~$390 for 10K users**

**Technology Stack:**
- Next.js 16 + React 19 (Web Console)
- Flutter 3.27.x (Generated Apps)
- Firebase Data Connect (Database)
- Vercel AI SDK (AI Framework)
- Gemini 2.5 Flash/Pro (AI Models)
- Cloud Run + Cloud Functions (Backend)
- Cloud Build (Build Pipeline)

---

**Status: Ready for implementation with verified, production-ready technology stack (November 2025).** 🚀

