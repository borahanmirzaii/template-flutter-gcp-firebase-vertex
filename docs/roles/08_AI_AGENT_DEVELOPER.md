# AI Agent Developer - Flutty 12-Hour Sprint

## Role Overview

**Responsibility**: Build and integrate all 13 AI agents using Vercel AI SDK and Gemini 2.5 models - FULL PRODUCTION SYSTEM.

**Timeline**: Hours 5-10 (Agent development and integration)

**Critical Path**: YES - AI agents are core to Flutty functionality

---

## 12-Hour Sprint Responsibilities

### Hour 5-6: Core Agents (Orchestrator, Requirements, Architecture)

**Tasks**:
1. **Orchestrator Agent**
   - Workflow engine implementation
   - Agent registry and management
   - State management (Firebase Data Connect)
   - Error recovery system
   - Progress tracking

2. **Requirements Agent**
   - Natural language parsing
   - Structured extraction (JSON schema)
   - Validation logic
   - Clarifying questions

3. **Architecture Agent**
   - Architecture design logic
   - Flutter best practices knowledge
   - Folder structure generation
   - State management planning

**Deliverables**:
- ✅ Orchestrator Agent functional
- ✅ Requirements Agent extracting correctly
- ✅ Architecture Agent designing properly

### Hour 6-7: Code Generation Agents (Frontend, Backend, Codegen)

**Tasks**:
1. **Frontend Agent (Flutter)**
   - Flutter widget generation
   - Component creation
   - Navigation implementation
   - State management code (Riverpod)

2. **Backend Agent**
   - API client generation
   - Data models
   - Service layer code
   - Error handling

3. **Codegen Agent**
   - Project assembly
   - File structure creation
   - pubspec.yaml generation
   - Build configuration
   - ZIP packaging

**Deliverables**:
- ✅ Frontend Agent generating valid Flutter code
- ✅ Backend Agent generating API code
- ✅ Codegen Agent assembling projects

### Hour 7-8: Supporting Agents (RAG, UI/UX, QA)

**Tasks**:
1. **RAG Agent**
   - Embedding generation (text-embedding-004)
   - Vector similarity search (pgvector)
   - Context retrieval
   - Result ranking

2. **UI/UX Agent**
   - UI mockup generation
   - Component hierarchy design
   - Theme design
   - Navigation flow

3. **QA Agent**
   - Code review logic
   - Flutter best practices checking
   - Bug detection
   - Test case generation

**Deliverables**:
- ✅ RAG Agent retrieving relevant code
- ✅ UI/UX Agent designing interfaces
- ✅ QA Agent reviewing code quality

### Hour 8-9: Remaining Agents (Docs, Assets, Deployment)

**Tasks**:
1. **Docs Agent**
   - README generation
   - API documentation
   - Code comments
   - User guides

2. **Assets Agent**
   - Imagen 3 integration
   - Image generation
   - Asset optimization

3. **Deployment Agent**
   - Deployment package preparation
   - Configuration generation
   - Deployment scripts
   - Status monitoring

**Deliverables**:
- ✅ Docs Agent generating documentation
- ✅ Assets Agent generating images
- ✅ Deployment Agent handling deployment

### Hour 9-10: Integration & Testing

**Tasks**:
1. **Agent Integration**
   - End-to-end workflow testing
   - Agent communication validation
   - Error handling testing
   - Performance optimization

2. **Monitoring**
   - Agent performance tracking
   - Cost monitoring
   - Error tracking
   - Success rate metrics

**Deliverables**:
- ✅ All agents integrated
- ✅ End-to-end workflow working
- ✅ Monitoring configured
- ✅ Production-ready

---

## Critical Questions to Ask This Role

1. "Are all 13 agents functional and integrated?"
2. "Is the orchestration pattern scalable?"
3. "Are agents handling errors properly?"
4. "Is the RAG implementation efficient?"
5. "Are code generation agents producing valid code?"
6. "Is the agent communication robust?"
7. "Are costs optimized?"

---

## Tool Consultation Prompts

### Perplexity Pro

```
Context: [Use CONTEXT_TEMPLATES.md - Architecture Context]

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

### Claude Max

```
Context: [Use CONTEXT_TEMPLATES.md - Architecture Context]
[Paste agent architecture]

Question: Review this multi-agent orchestration system:
1. Is the Orchestrator Agent design scalable?
2. Are there race conditions in agent communication?
3. State management between agents - is it robust?
4. Error propagation and handling
5. Performance optimization opportunities
6. Cost optimization strategies

Provide detailed analysis with code examples.
```

### ChatGPT Max

```
Context: Flutty AI agents - Vercel AI SDK + Gemini 2.5

Task: Generate complete agent implementation for [AGENT NAME]:
- Agent class structure
- System prompt definition
- Vercel AI SDK integration
- Tool/function calling (if needed)
- Error handling and retries
- Response validation
- State management
- Logging

Requirements:
- Production-ready code
- Proper error handling
- TypeScript types
- Ready for integration

Generate complete implementation.
```

### Gemini Pro

```
Context: [Use CONTEXT_TEMPLATES.md - Prompt Engineering Context]

Task: Test and optimize this agent prompt:
- Current prompt: [Paste prompt]
- Test cases: [Provide test cases]
- Expected output: [Describe expected output]

Analyze:
1. Does it work correctly?
2. Can we optimize token usage?
3. Can we improve accuracy?
4. Can we handle edge cases better?

Provide optimized prompt with test results.
```

---

## Integration Points

**Works With**:
- **Prompt Engineer** - Prompt optimization
- **System Integration Engineer** - Agent integration
- **Flutter Engineer** - Code validation
- **Database Engineer** - RAG implementation
- **DevOps Engineer** - Deployment configuration

**Dependencies**:
- Infrastructure ready (Hour 0-2)
- Database schema ready (Hour 0-2)
- API endpoints ready (Hour 5-8)

---

## Success Criteria

- ✅ All 13 agents functional
- ✅ Orchestration working correctly
- ✅ Agent communication robust
- ✅ Error handling implemented
- ✅ Code generation producing valid code
- ✅ RAG retrieving relevant results
- ✅ Performance optimized
- ✅ Costs within budget
- ✅ Production-ready

---

## Agent Specifications

See `docs/FLUTTY_COMPLETE_GUIDE.md` for complete agent specifications:
- Orchestrator Agent (gemini-2.5-pro)
- Requirements Agent (gemini-2.5-flash)
- Architecture Agent (gemini-2.5-pro)
- UI/UX Agent (gemini-2.5-flash)
- Frontend Agent (gemini-2.5-pro)
- Backend Agent (gemini-2.5-flash)
- RAG Agent (gemini-2.5-flash)
- QA Agent (gemini-2.5-pro)
- Codegen Agent (gemini-2.5-pro)
- Build Agent (Cloud Build)
- Docs Agent (gemini-2.5-flash-lite)
- Assets Agent (imagen-3)
- Deployment Agent (gemini-2.5-flash)

---

## Cursor Agent Relationship

**Cursor Agents Can Help**:
- Generate agent implementations
- Create orchestration logic
- Implement error handling
- Generate test code
- Optimize prompts
- Create monitoring code

**How to Use**:
- Provide agent requirements
- Ask for orchestration implementation
- Request error handling code
- Get prompt optimization suggestions

---

**Status**: Ready for 12-hour sprint agent development

