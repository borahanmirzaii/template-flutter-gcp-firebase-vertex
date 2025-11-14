# Perplexity Pro Prompts for Flutty Development

## Overview

Precise research and fact-checking prompts for Perplexity Pro to validate architecture, find best practices, and resolve technical questions during the 12-hour sprint.

---

## Architecture & Infrastructure Research

### Firebase Data Connect Setup

```
Context: Building Flutty platform - full production app deploying in 12 hours
Technology: Firebase Data Connect (PostgreSQL + GraphQL) - GA April 2025
GCP Project: flutty-prod, Region: europe-west1

Question: What is the exact step-by-step process to set up Firebase Data Connect with PostgreSQL in production? Include:
1. Exact CLI commands or console steps
2. Required IAM roles and service account configuration
3. Schema migration process
4. Connection string configuration
5. Auth level mapping setup (USER level with request.auth.uid)
6. pgvector extension setup for Vector(768) columns
7. Index creation for vector similarity search
8. Common pitfalls and how to avoid them

Current Status: Starting from scratch, need production-ready setup ASAP.
```

### GCP Infrastructure Best Practices

```
Context: Flutty platform - 13 AI agents, Firebase Data Connect, Cloud Run, Vertex AI
Timeline: 12-hour sprint to production
Scale: 10K concurrent users
Budget: ~$390/month target

Question: What are the latest GCP and Firebase production best practices for November 2025? Specifically:
1. Cloud Run configuration for AI workloads (memory, CPU, concurrency)
2. Service account IAM roles - least privilege principle
3. Firebase Data Connect performance optimization
4. Vertex AI quota and rate limit management
5. Cost optimization strategies for Gemini 2.5 models
6. Monitoring and alerting setup for production
7. Security best practices (App Check, IAM, secrets)
8. Disaster recovery and backup strategies

Current Architecture: [Paste architecture from FLUTTY_COMPLETE_GUIDE.md]
```

### Multi-Agent System Scalability

```
Context: Flutty uses 13 AI agents orchestrated via Vercel AI SDK with Gemini 2.5 models
Architecture: Orchestrator → Requirements → Architecture → UI/UX → Frontend → Backend → RAG → QA → Codegen → Docs → Assets → Build → Deployment
Communication: Agent-to-agent messaging, shared state in Firebase Data Connect

Question: Is this multi-agent orchestration pattern production-ready for 10K concurrent users? Analyze:
1. Potential bottlenecks in agent communication
2. State management scalability (Firebase Data Connect)
3. Error recovery and retry strategies
4. Rate limiting and quota management
5. Cost implications of parallel agent execution
6. Monitoring and observability requirements
7. Failure scenarios and mitigation strategies

Current Implementation: Vercel AI SDK with streaming, Firebase Data Connect for state
```

---

## Technology Stack Validation

### Next.js 16 & React 19

```
Context: Building Flutty web console with Next.js 16.0 and React 19.0
Features Needed: Turbopack, cache components, React Compiler, streaming AI responses
UI: shadcn/ui components, Tailwind CSS 4.0

Question: What are the exact breaking changes and migration requirements from Next.js 15 to Next.js 16? Include:
1. API route changes
2. Server components changes
3. React 19 compatibility requirements
4. Turbopack production build configuration
5. Cache components ('use cache') implementation
6. React Compiler setup and configuration
7. shadcn/ui compatibility with React 19
8. Known issues and workarounds

Current Version: Planning to use Next.js 16.0 (released October 2025)
```

### Flutter 3.27.x Production

```
Context: Flutty generates Flutter 3.27.x apps and also has its own Flutter mobile app
State Management: Riverpod 2.6.x
Navigation: GoRouter 14.x
Design: Material 3

Question: What are the latest Flutter 3.27.x production best practices? Cover:
1. Riverpod 2.6.x state management patterns
2. GoRouter 14.x navigation best practices
3. Material 3 theming and customization
4. Firebase Data Connect SDK integration in Flutter
5. Code generation best practices (freezed, json_serializable)
6. Performance optimization techniques
7. Build optimization for Cloud Build pipeline
8. Testing strategies for Flutter apps

Current Setup: Flutter 3.27.x, Dart 3.6.x, targeting iOS + Android + Web
```

### Vercel AI SDK Multi-Agent

```
Context: Using Vercel AI SDK (NOT Genkit) for 13-agent orchestration
Models: Gemini 2.5 Flash and Pro via @ai-sdk/google
Pattern: Streaming responses, function calling, RAG integration

Question: What is the exact implementation pattern for multi-agent workflows using Vercel AI SDK? Include:
1. Agent orchestration architecture
2. Agent-to-agent communication patterns
3. Shared state management between agents
4. Error handling and retry logic
5. Streaming responses for multiple agents
6. Function calling (tool use) with Gemini 2.5
7. RAG integration with Firebase Data Connect pgvector
8. Cost optimization strategies

Current Stack: Next.js 16, Vercel AI SDK, Gemini 2.5, Firebase Data Connect
```

---

## Cost & Performance Optimization

### Gemini 2.5 Model Selection

```
Context: Flutty uses Gemini 2.5 Flash, Pro, and Flash Lite across 13 agents
Current Strategy: Flash for fast tasks, Pro for complex reasoning, Flash Lite for simple tasks
Budget: ~$390/month for 10K users

Question: What is the exact pricing and optimal usage strategy for Gemini 2.5 models? Include:
1. Exact pricing per 1M tokens (input/output) for each model
2. Rate limits and quotas per model
3. When to use Flash vs Pro vs Flash Lite
4. Token optimization techniques
5. Caching strategies for repeated queries
6. Batch processing opportunities
7. Cost monitoring and alerting setup

Current Usage: ~25M input tokens/month Flash, ~2M Pro, need optimization
```

### Firebase Data Connect Costs

```
Context: Firebase Data Connect with PostgreSQL, ~50M operations/month
Current Estimate: $200/month (after first 250K free)

Question: What are the exact Firebase Data Connect pricing details and optimization strategies? Include:
1. Operation counting (what counts as an operation)
2. Free tier limits and when charges start
3. Instance sizing (db-f1-micro vs larger)
4. Query optimization to reduce operations
5. Caching strategies
6. Connection pooling best practices
7. Cost monitoring and alerting

Current Setup: db-f1-micro instance, need to optimize for cost
```

---

## Security & Compliance

### Firebase App Check Implementation

```
Context: Flutty web console (Next.js) and mobile app (Flutter)
Security: Need App Check for Firestore, Storage, Functions

Question: What is the complete Firebase App Check setup process for production? Include:
1. reCAPTCHA v3 setup for web (Next.js)
2. DeviceCheck (iOS) and Play Integrity (Android) setup
3. App Check enforcement configuration
4. Testing App Check in development
5. Handling App Check failures gracefully
6. Monitoring App Check metrics
7. Common issues and troubleshooting

Current Status: Need to implement App Check before production launch
```

### IAM & Service Account Security

```
Context: Flutty uses 3 service accounts: flutty-backend, flutty-codegen, flutty-cloudbuild
Principle: Least privilege access

Question: What are the exact IAM roles needed for each service account? Review:
1. flutty-backend: Data Connect, Firestore, Storage, Vertex AI, Cloud Run, Secrets, Cloud Build
2. flutty-codegen: Storage, Source Writer, Vertex AI, Data Connect
3. flutty-cloudbuild: Cloud Run admin, Storage admin, Service Account user

Are these roles following least privilege? What's the minimum required?
Current Setup: [Paste IAM configuration from INFRASTRUCTURE_SETUP.md]
```

---

## RAG & Vector Search

### pgvector Implementation

```
Context: Firebase Data Connect PostgreSQL with pgvector extension
Use Case: RAG agent searches similar code using Vector(768) embeddings
Model: text-embedding-004 (768 dimensions)

Question: What is the exact implementation for pgvector similarity search in Firebase Data Connect? Include:
1. pgvector extension installation/enabling
2. Vector(768) column creation syntax
3. Index creation for cosine similarity (IVFFlat vs HNSW)
4. GraphQL query syntax for similarity search
5. Performance optimization (index tuning, query optimization)
6. Best practices for 768-dimensional vectors
7. Handling large vector datasets

Current Schema: GeneratedFile table with embedding: Vector(768) column
```

### Embedding Generation

```
Context: Using text-embedding-004 model via Vertex AI for code embeddings
Input: Flutter/Dart code snippets
Output: 768-dimensional vectors for RAG

Question: What is the exact implementation for generating embeddings with text-embedding-004? Include:
1. Vertex AI API setup and authentication
2. Exact API call format
3. Batch processing for multiple code snippets
4. Error handling and retries
5. Cost optimization (caching, batching)
6. Best practices for code embedding (preprocessing, chunking)

Current Implementation: Need to implement embedding generation for RAG agent
```

---

## Deployment & DevOps

### Cloud Build Flutter Pipeline

```
Context: Building Flutter apps for Android, iOS, and Web via Cloud Build
Source: ZIP file from Storage
Output: APK/AAB, IPA, Web assets back to Storage

Question: What is the exact Cloud Build YAML configuration for Flutter multi-platform builds? Include:
1. Flutter SDK installation
2. Dependency installation (pub get)
3. Android build (APK and AAB)
4. iOS build (IPA) - handling certificates
5. Web build
6. Artifact upload to Storage
7. Build status notifications
8. Error handling and retries
9. Build optimization (caching, parallel builds)

Current Setup: Need complete Cloud Build pipeline configuration
```

### Cloud Run Deployment

```
Context: Deploying Flutty codegen service to Cloud Run
Container: Flutter SDK + Dart analyzer
Resources: 2-4 vCPU, 4-8 GB RAM
Region: europe-west1

Question: What is the optimal Cloud Run configuration for Flutter code generation service? Include:
1. Container image optimization (multi-stage builds)
2. Resource allocation (CPU, memory)
3. Autoscaling configuration (min/max instances)
4. Cold start optimization
5. Health check configuration
6. Environment variables and secrets
7. Logging and monitoring setup
8. Cost optimization strategies

Current Service: flutty-codegen-svc, need production-ready configuration
```

---

## Iterative Refinement Prompts

### Architecture Review

```
Context: [Paste current architecture section from documentation]

Question: Review this architecture and identify:
1. Missing components or services
2. Potential bottlenecks or failure points
3. Security gaps
4. Cost optimization opportunities
5. Scalability concerns
6. Best practices violations
7. Improvements based on latest GCP/Firebase updates (November 2025)

Provide specific, actionable recommendations.
```

### Documentation Gap Analysis

```
Context: [Paste documentation section that seems incomplete]

Question: This documentation appears incomplete or ambiguous. Identify:
1. Missing information or details
2. Unclear sections
3. Contradictions or inconsistencies
4. Outdated information
5. Missing best practices

Provide specific questions to clarify and information to add.
```

---

## Usage Instructions

1. **Copy the relevant prompt** for your research need
2. **Fill in context** from Flutty documentation using CONTEXT_TEMPLATES.md
3. **Add specific details** about your current situation
4. **Paste into Perplexity Pro**
5. **Review and validate** the research results
6. **Update documentation** based on findings
7. **Re-consult** if clarification needed

---

## Best Practices

- **Be Specific**: Include exact versions, configurations, current status
- **Provide Context**: Reference Flutty documentation
- **Ask Follow-ups**: Use Perplexity's follow-up questions feature
- **Validate Sources**: Check that sources are recent (November 2025)
- **Cross-Reference**: Verify findings with multiple queries
- **Document Findings**: Update Flutty docs with validated information

---

**Status**: Ready for 12-hour sprint research needs

