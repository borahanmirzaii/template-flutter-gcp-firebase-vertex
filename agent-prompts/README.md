# Self-Contained Agent Prompts for Flutty

## Overview

These prompts are **completely self-contained** - no external file dependencies. Copy any prompt into:
- ✅ Cursor (manual agent creation)
- ✅ ChatGPT Max
- ✅ Claude Max
- ✅ Gemini Pro
- ✅ Perplexity Pro

Each prompt contains ALL context needed to complete the task.

---

## How to Use in Cursor

**Cursor does NOT have agent CLI.** You must create agents manually:

### Step 1: Open Cursor
Launch Cursor 2 on your project

### Step 2: Create Agent (Manual)
1. Look for "Composer" or "Agent" panel in Cursor
2. Click "New Composer" or similar
3. Copy ENTIRE contents of a prompt file
4. Paste into Cursor
5. Start the agent/composer

### Step 3: Repeat for Each Agent
Create one agent at a time, following the phase order below.

---

## The 7 Agents (Execution Order)

### Phase 1: Foundation (Start First - 2 hours)
**MUST COMPLETE BEFORE PHASE 2**

```
01-DEVOPS-INFRASTRUCTURE.md      → Sets up GCP, Firebase, Cloud Run
02-DATABASE-SCHEMA.md             → Creates Data Connect schema, generates SDKs
```

**Wait for both to finish before starting Phase 2**

---

### Phase 2: Core Development (Start After Phase 1 - 3 hours)
**RUN IN PARALLEL**

```
03-NEXTJS-WEB-CONSOLE.md          → Builds Next.js 16 web console
04-FLUTTER-MOBILE-APP.md          → Builds Flutter 3.27.x mobile app
06-API-INTEGRATION.md             → Builds Cloud Functions & API routes
```

---

### Phase 3: AI System (Start After Phase 1 - 5 hours)
**CAN RUN PARALLEL WITH PHASE 2**

```
05-AI-AGENTS-SYSTEM.md            → Implements all 13 AI agents
```

---

### Phase 4: Quality (Start After All Others - 2 hours)
**RUNS LAST**

```
07-TESTING-QUALITY.md             → Writes tests, sets up CI/CD
```

---

## Agent Files

```
agent-prompts/
├── README.md                          ← You are here
├── 01-DEVOPS-INFRASTRUCTURE.md        ✅ Phase 1 (Start first)
├── 02-DATABASE-SCHEMA.md              ✅ Phase 1 (Start first)
├── 03-NEXTJS-WEB-CONSOLE.md           ✅ Phase 2 (After Phase 1)
├── 04-FLUTTER-MOBILE-APP.md           ✅ Phase 2 (After Phase 1)
├── 05-AI-AGENTS-SYSTEM.md             ✅ Phase 3 (After Phase 1)
├── 06-API-INTEGRATION.md              ✅ Phase 2 (After Phase 1)
└── 07-TESTING-QUALITY.md              ✅ Phase 4 (After all others)
```

**All 7 prompts are complete and ready to use!**

---

## What Each Agent Builds

### Agent 1: DevOps & Infrastructure (2 hours)
**Creates:**
- All GCP APIs enabled
- 3 service accounts with proper IAM
- Firebase services configured (Auth, Firestore, Storage, Data Connect, Hosting)
- Cloud Run service deployed (`flutty-codegen-svc`)
- Cloud Build triggers
- Secret Manager configured
- Monitoring & logging

**Files:**
```
infrastructure/
├── scripts/
│   ├── 1-enable-apis.sh
│   ├── 2-create-service-accounts.sh
│   ├── 3-setup-firebase.sh
│   ├── 4-deploy-cloud-run.sh
│   └── 5-setup-monitoring.sh
└── README.md
```

---

### Agent 2: Database & Schema (2 hours)
**Creates:**
- Complete GraphQL schema (User, Project, GeneratedFile)
- Vector embeddings for RAG (pgvector)
- All queries and mutations
- Type-safe SDKs for TypeScript & Dart
- Indexes for performance

**Files:**
```
dataconnect/
├── schema/
│   └── schema.gql
├── queries.gql
├── mutations.gql
└── dataconnect.yaml

web/lib/dataconnect/        (generated)
mobile/lib/dataconnect/     (generated)
```

---

### Agent 3: Next.js Web Console (9 hours)
**Creates:**
- Complete Next.js 16 + React 19 web app
- Authentication (login/signup)
- Dashboard & project management
- AI chat interface with streaming
- Monaco code editor integration
- Responsive design + dark mode

**Files:**
```
web/
├── app/
│   ├── (auth)/
│   ├── dashboard/
│   ├── projects/
│   └── api/
├── components/
├── lib/
└── public/
```

---

### Agent 4: Flutter Mobile App (9 hours)
**Creates:**
- Complete Flutter 3.27.x mobile app
- Firebase Auth integration
- All screens (Dashboard, Projects, Chat, Settings)
- Material 3 theming
- Riverpod state management
- GoRouter navigation

**Files:**
```
mobile/
├── lib/
│   ├── features/
│   ├── providers/
│   ├── models/
│   └── main.dart
└── pubspec.yaml
```

---

### Agent 5: AI Agents System (5 hours)
**Creates:**
- All 13 AI agents:
  1. Orchestrator - Coordinates workflow
  2. Requirements - Extracts user needs
  3. Architecture - Designs app structure
  4. UI/UX - Creates designs
  5. Frontend - Generates Flutter code
  6. Backend - Generates API code
  7. RAG - Retrieves similar code
  8. QA - Reviews code quality
  9. Codegen - Assembles project
  10. Build - Triggers builds
  11. Docs - Generates documentation
  12. Assets - Creates images
  13. Deployment - Handles deployment

**Files:**
```
agents/
├── orchestrator/
├── requirements/
├── architecture/
├── ui-ux/
├── frontend/
├── backend/
├── rag/
├── qa/
├── codegen/
├── build/
├── docs/
├── assets/
├── deployment/
└── lib/
```

---

### Agent 6: API & Integration (8 hours)
**Creates:**
- Cloud Functions Gen2 (generateApp, getProjectStatus, etc.)
- Next.js API routes (/api/chat, /api/projects, etc.)
- Firebase integrations
- Vertex AI integration
- Cloud Build triggers
- Webhooks

**Files:**
```
functions/
├── src/
│   ├── index.ts
│   ├── triggers/
│   └── webhooks/
└── package.json

web/app/api/
├── chat/
├── projects/
└── generate/
```

---

### Agent 7: Testing & Quality (2 hours)
**Creates:**
- Unit tests (Jest, Vitest, Flutter Test)
- Integration tests
- E2E tests (Cypress/Playwright)
- Linters (ESLint, Prettier)
- CI/CD pipeline
- 80%+ test coverage

**Files:**
```
web/__tests__/
mobile/test/
e2e/
.eslintrc.js
.prettierrc
.github/workflows/
```

---

## Expected Timeline

```
Hour 0-2:   Foundation        (Agents 1, 2)              ██████░░░░░░░░░░
Hour 2-5:   Core Development  (Agents 3, 4, 6)          ░░░░░░███████░░░
Hour 5-10:  AI System         (Agent 5)                 ░░░░░░░░░████████
Hour 10-12: Testing           (Agent 7)                 ░░░░░░░░░░░░░░░██
```

**Total: 12 hours to production-ready platform**

---

## Success Checklist

After all agents complete:

**Infrastructure ✅**
- [ ] All GCP APIs enabled
- [ ] Service accounts created
- [ ] Firebase services running
- [ ] Cloud Run deployed

**Database ✅**
- [ ] Schema deployed
- [ ] SDKs generated
- [ ] Vector search working

**Web Console ✅**
- [ ] Next.js app running
- [ ] Can login/signup
- [ ] Chat streams AI responses
- [ ] Code editor works

**Mobile App ✅**
- [ ] Flutter app builds
- [ ] Firebase connected
- [ ] All screens working
- [ ] iOS/Android builds

**AI Agents ✅**
- [ ] All 13 agents implemented
- [ ] Can generate Flutter app
- [ ] RAG retrieves code
- [ ] Error handling works

**APIs ✅**
- [ ] Cloud Functions deployed
- [ ] API routes responding
- [ ] Integrations working

**Tests ✅**
- [ ] 80%+ coverage
- [ ] All tests passing
- [ ] CI/CD pipeline working

---

## Key Differences from Original Files

### ✅ What's Fixed:
1. **No file references** - All context embedded
2. **No CLI assumptions** - Manual Cursor instructions
3. **Portable** - Works with any AI tool
4. **Self-contained** - Each prompt has full context
5. **Clear phases** - Explicit execution order
6. **Realistic** - No assumptions about Cursor features

### ❌ What's Removed:
1. CLI commands for agent creation
2. References to `/docs/` files
3. Assumptions about Cursor agent features
4. External file dependencies

---

## How to Use with External AI Tools

### ChatGPT Max
1. Copy entire prompt file
2. Paste into ChatGPT
3. Say: "Implement this for me"
4. Review generated code
5. Copy to your project

### Claude Max
1. Copy entire prompt file
2. Paste into Claude
3. Say: "Help me build this"
4. Review architecture suggestions
5. Implement in your project

### Gemini Pro
1. Copy entire prompt file
2. Paste into Gemini
3. Say: "Generate the implementation"
4. Test generated code
5. Integrate into project

### Perplexity Pro
1. Copy entire prompt file
2. Paste into Perplexity
3. Ask: "What's the best approach for this?"
4. Get research-backed recommendations
5. Use insights to build

---

## Pro Tips

1. **Start with DevOps** - Everything else depends on infrastructure
2. **Don't skip phases** - Phase 1 must complete before Phase 2
3. **One agent at a time** - Don't overwhelm yourself
4. **Review outputs** - AI agents are smart but not perfect
5. **Test incrementally** - Don't wait until end to test
6. **Use Git** - Commit after each agent completes
7. **Monitor costs** - Check GCP billing daily

---

## Troubleshooting

### "I can't find agent creation in Cursor"
- Cursor 2 might call it "Composer" or "Multi-file edit"
- Look for AI panel that accepts long prompts
- Can also use regular chat with full prompt

### "The prompt is too long for ChatGPT"
- Use ChatGPT Plus (longer context)
- Or break into multiple messages
- Or use Claude (200K context)

### "Agent produced wrong output"
- Re-read the prompt to agent
- Clarify what you need
- Provide examples
- Iterate on output

---

**Ready to build Flutty! Start with Agent 1 (DevOps). 🚀**
