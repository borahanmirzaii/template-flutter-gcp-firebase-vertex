# Flutty Agent Prompts - Complete Guide

## What You Have

**7 self-contained agent prompts** ready to use with:
- ✅ Cursor (manual composer/agent creation)
- ✅ ChatGPT Max
- ✅ Claude Max
- ✅ Gemini Pro
- ✅ Perplexity Pro

**Each prompt is 100% self-contained** - no external file dependencies.

---

## Quick Start

### Step 1: Open a Prompt File

```bash
cd /Users/nerd/projects/flutty-gcp-firebase-vertex-love/agent-prompts
```

Available prompts:
1. `01-DEVOPS-INFRASTRUCTURE.md` - GCP setup, Firebase, Cloud Run ✅
2. `02-DATABASE-SCHEMA.md` - Data Connect schema, GraphQL, SDKs ✅
3. `03-NEXTJS-WEB-CONSOLE.md` - Next.js 16 web console ✅
4. `04-FLUTTER-MOBILE-APP.md` - Flutter 3.27.x mobile app ✅
5. `05-AI-AGENTS-SYSTEM.md` - All 13 AI agents ✅
6. `06-API-INTEGRATION.md` - Cloud Functions & APIs ✅
7. `07-TESTING-QUALITY.md` - Tests & CI/CD ✅

### Step 2: Copy Entire Prompt

Open prompt file and copy everything (Cmd+A, Cmd+C)

### Step 3: Use with Your AI Tool

**For Cursor:**
1. Open Cursor
2. Find "Composer" or AI panel
3. Paste entire prompt
4. Let it work

**For ChatGPT/Claude/Gemini:**
1. Open tool website
2. Paste entire prompt
3. Say: "Implement this"
4. Copy generated code to your project

**For Perplexity:**
1. Open Perplexity Pro
2. Paste entire prompt
3. Ask: "What's the best approach?"
4. Use research to guide implementation

---

## Execution Order (CRITICAL)

### Phase 1: Foundation (Hours 0-2)
**START THESE FIRST - Must complete before Phase 2**

1. `01-DEVOPS-INFRASTRUCTURE.md`
   - Enables all GCP APIs
   - Sets up Firebase services
   - Creates service accounts
   - Deploys Cloud Run

2. `02-DATABASE-SCHEMA.md`
   - Creates GraphQL schema
   - Generates type-safe SDKs
   - Sets up vector search (RAG)

**⚠️ WAIT FOR PHASE 1 TO COMPLETE BEFORE STARTING PHASE 2**

---

### Phase 2: Core Development (Hours 2-5)
**START AFTER PHASE 1 COMPLETES - Can run in parallel**

3. `03-NEXTJS-WEB-CONSOLE.md`
   - Builds Next.js 16 web console
   - Implements authentication
   - Creates dashboard & chat UI

4. `04-FLUTTER-MOBILE-APP.md`
   - Builds Flutter 3.27.x mobile app
   - Integrates Firebase
   - Creates all screens

6. `06-API-INTEGRATION.md`
   - Creates Cloud Functions
   - Builds API routes
   - Connects services

---

### Phase 3: AI System (Hours 5-10)
**START AFTER PHASE 1 COMPLETES - Can run parallel with Phase 2**

5. `05-AI-AGENTS-SYSTEM.md`
   - Implements all 13 AI agents
   - Builds orchestrator
   - Enables code generation

---

### Phase 4: Quality (Hours 10-12)
**START AFTER ALL OTHERS COMPLETE**

7. `07-TESTING-QUALITY.md`
   - Writes unit/integration/E2E tests
   - Sets up linters
   - Configures CI/CD

---

## What's Special About These Prompts

### ✅ Self-Contained
- All context embedded in prompt
- No references to `/docs/` files
- No external dependencies
- Works anywhere (Cursor, ChatGPT, Claude, etc.)

### ✅ Complete Context
Each prompt includes:
- Full project background (What is Flutty?)
- Complete tech stack details
- All code examples needed
- Clear deliverables
- Verification steps

### ✅ No Assumptions
- No CLI commands for Cursor (doesn't exist)
- Manual instructions only
- Works with current Cursor features
- Portable to any AI tool

### ✅ Production-Ready
- Real version numbers (Next.js 16, Flutter 3.27.x, Gemini 2.5)
- Security best practices
- Cost optimization
- Error handling
- Monitoring & logging

---

## Currently Available Prompts

### ✅ 01-DEVOPS-INFRASTRUCTURE.md
**Status**: Complete and ready to use

**What it does:**
- Enables 13+ GCP APIs
- Creates 3 service accounts with proper IAM
- Sets up Firebase (Auth, Firestore, Storage, Data Connect, Hosting, App Check)
- Deploys Cloud Run service
- Configures Secret Manager
- Sets up monitoring & logging

**Deliverables:**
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

### ✅ 02-DATABASE-SCHEMA.md
**Status**: Complete and ready to use

**What it does:**
- Creates GraphQL schema (User, Project, GeneratedFile)
- Adds vector embeddings for RAG (768-dim pgvector)
- Writes queries and mutations
- Generates type-safe SDKs for TypeScript & Dart
- Creates indexes for performance

**Deliverables:**
```
dataconnect/
├── schema/
│   └── schema.gql
├── queries.gql
├── mutations.gql
└── dataconnect.yaml

web/lib/dataconnect/        (generated SDK)
mobile/lib/dataconnect/     (generated SDK)
```

---

### ✅ All 7 Prompts Complete!

All agent prompts are now ready to use! Each prompt is:
- **Self-contained** with full context
- **Portable** across all AI tools (Cursor, ChatGPT, Claude, Gemini, Perplexity)
- **Production-ready** with complete code examples
- **Well-documented** with testing and verification steps

---

## How to Use Right Now

### 1. Start with DevOps (Agent 1)

```bash
# Open the prompt
open agent-prompts/01-DEVOPS-INFRASTRUCTURE.md

# Copy entire contents (Cmd+A, Cmd+C)
```

**Use in Cursor:**
1. Open Cursor on this project
2. Open Composer or AI panel
3. Paste the prompt
4. Let Cursor implement it

**Or use in ChatGPT/Claude:**
1. Go to ChatGPT Max or Claude Max
2. Paste the prompt
3. Say: "Implement all scripts and configurations"
4. Copy generated code to your project

### 2. Then Database (Agent 2)

```bash
# Open the prompt
open agent-prompts/02-DATABASE-SCHEMA.md

# Copy entire contents
```

Follow same process as Agent 1.

### 3. Wait for Completion

Don't start Phase 2 until Agents 1 & 2 complete.

---

## Example: Using with Perplexity Pro

```
[Paste entire 01-DEVOPS-INFRASTRUCTURE.md prompt]

Then ask: "What are the latest best practices for GCP service accounts
and IAM roles in November 2025? Verify the commands in this prompt are
correct and suggest improvements."
```

Perplexity will research and validate the approach.

---

## Example: Using with Claude Max

```
[Paste entire 02-DATABASE-SCHEMA.md prompt]

Then ask: "Review this schema design. Are there any security issues?
Performance bottlenecks? Better ways to structure the RAG vector search?"
```

Claude will provide deep architectural analysis.

---

## Example: Using with Cursor

```
1. Open Cursor
2. Find Composer (bottom panel or Cmd+I)
3. Paste entire 01-DEVOPS-INFRASTRUCTURE.md
4. Cursor will:
   - Read the prompt
   - Create directory structure
   - Write all scripts
   - Generate documentation
5. Review and test the output
```

---

## File Structure

```
/Users/nerd/projects/flutty-gcp-firebase-vertex-love/
├── agent-prompts/
│   ├── README.md                          ← Overview
│   ├── 01-DEVOPS-INFRASTRUCTURE.md        ✅ Ready
│   ├── 02-DATABASE-SCHEMA.md              ✅ Ready
│   ├── 03-NEXTJS-WEB-CONSOLE.md           ✅ Ready
│   ├── 04-FLUTTER-MOBILE-APP.md           ✅ Ready
│   ├── 05-AI-AGENTS-SYSTEM.md             ✅ Ready
│   ├── 06-API-INTEGRATION.md              ✅ Ready
│   └── 07-TESTING-QUALITY.md              ✅ Ready
└── AGENT_PROMPTS_GUIDE.md                 ← This file
```

---

## Success Criteria

After using all 7 prompts, you'll have:

- ✅ Complete GCP infrastructure
- ✅ Firebase services configured
- ✅ Database schema with type-safe SDKs
- ✅ Next.js web console
- ✅ Flutter mobile app
- ✅ 13 AI agents operational
- ✅ Cloud Functions & APIs
- ✅ 80%+ test coverage
- ✅ **Production-ready Flutty platform!**

---

## Next Steps

1. **Read** `agent-prompts/README.md` for detailed instructions
2. **Start** with `01-DEVOPS-INFRASTRUCTURE.md`
3. **Use** in Cursor or your preferred AI tool
4. **Review** generated code
5. **Test** everything works
6. **Continue** with `02-DATABASE-SCHEMA.md`
7. **Proceed** through all phases

---

**All 7 prompts are ready! You now have everything to build Flutty in 12 hours. Begin with Agent 1. 🚀**
