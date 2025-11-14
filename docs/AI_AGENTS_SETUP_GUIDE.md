# AI Agents System - Setup Guide

**Quick Start Guide** for setting up and testing the AI Agents System.

---

## Prerequisites

- Node.js 20+ installed
- GCP Project configured (`gen-lang-client-0847021877`)
- Firebase project initialized
- Environment variables configured

---

## Installation

### 1. Install Dependencies

```bash
cd web
npm install
```

This installs all required packages including:
- `@ai-sdk/google` - Vercel AI SDK for Google models
- `ai` - Vercel AI SDK core
- `@google-cloud/vertexai` - Vertex AI client
- `jszip` - ZIP file generation
- `zod` - Schema validation
- `firebase` - Firebase SDK

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp web/.env.example web/.env
```

Required variables:
```env
NEXT_PUBLIC_FIREBASE_PROJECT_ID=gen-lang-client-0847021877
GCP_PROJECT_ID=gen-lang-client-0847021877
GCP_LOCATION=us-central1
```

Firebase configuration:
```env
NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id
```

### 3. Verify GCP Authentication

The system uses Application Default Credentials. Ensure you're authenticated:

```bash
gcloud auth application-default login
```

Or set service account credentials:
```bash
export GOOGLE_APPLICATION_CREDENTIALS=/path/to/service-account-key.json
```

---

## Testing

### Test Individual Agents

```bash
cd web
npm run test:agents
```

This runs:
- Requirements Agent test
- Architecture Agent test
- (Optional) Full Orchestrator workflow test

### Test API Endpoint

Start the development server:

```bash
cd web
npm run dev
```

Test the generate endpoint:

```bash
curl -X POST http://localhost:3000/api/generate \
  -H "Content-Type: application/json" \
  -H "x-user-id: test-user-123" \
  -d '{
    "projectId": "test-project-123",
    "userInput": "Create a todo app with Firebase authentication"
  }'
```

---

## Architecture Overview

### Agent Workflow

```
User Input
    ↓
Orchestrator Agent
    ↓
┌─────────────────────────────────┐
│ Requirements Agent               │
│   ↓                              │
│ Architecture Agent               │
│   ↓                              │
│ UI/UX Agent                      │
│   ↓                              │
│ RAG Agent (parallel)             │
│   ↓                              │
│ Frontend Agent + Backend Agent    │
│   ↓                              │
│ QA Agent                         │
│   ↓                              │
│ Codegen Agent                    │
│   ↓                              │
│ Docs Agent                       │
│   ↓                              │
│ Build Agent                      │
└─────────────────────────────────┘
    ↓
Generated Flutter App (ZIP)
```

### Key Components

**Foundation** (`web/agents/lib/`):
- `types.ts` - Shared TypeScript types
- `model-selector.ts` - Model selection and cost calculation
- `errors.ts` - Error handling with retry logic
- `cache.ts` - Response caching
- `monitoring.ts` - Cost tracking
- `env.ts` - Environment configuration

**Agents** (`web/agents/`):
- Each agent in its own directory
- Exports `execute()` function
- Uses shared utilities

**API** (`web/app/api/generate/`):
- Main endpoint for triggering generation
- Uses Orchestrator Agent
- Returns workflow state

---

## Troubleshooting

### Environment Variables Not Set

Error: `GCP_PROJECT_ID environment variable is required`

**Solution**: Check your `.env` file and ensure variables are loaded.

### Firebase Not Initialized

Error: `Firebase: No Firebase App '[DEFAULT]' has been created`

**Solution**: Ensure Firebase config is in `.env` and `lib/firebase.ts` is configured.

### Vertex AI Authentication Failed

Error: `Failed to generate embedding`

**Solution**: 
1. Verify GCP authentication: `gcloud auth application-default login`
2. Check project ID matches GCP project
3. Ensure Vertex AI API is enabled

### Model Not Found

Error: `Model gemini-1.5-pro not found`

**Solution**: Verify model names in `agents/lib/model-selector.ts`. Actual model names may differ.

---

## Next Steps

1. **Complete Firebase Data Connect Setup**
   - Generate Data Connect SDK from schema
   - Implement RAG vector search queries
   - Test similarity search

2. **Implement Imagen 3 Integration**
   - Set up Assets Agent
   - Configure image generation
   - Test asset creation

3. **Add Background Job Processing**
   - Move long-running workflows to background jobs
   - Implement job queue (e.g., BullMQ)
   - Add progress streaming

4. **Production Optimizations**
   - Set up Redis for caching
   - Configure monitoring and alerts
   - Optimize token usage

---

## Support

For issues or questions:
1. Check `docs/AI_AGENTS_IMPLEMENTATION_STATUS.md` for current status
2. Review `docs/IMPLEMENTATION_PROPOSAL_AI_AGENTS.md` for architecture
3. Test individual agents with `npm run test:agents`

---

**Status**: ✅ Ready for Testing

