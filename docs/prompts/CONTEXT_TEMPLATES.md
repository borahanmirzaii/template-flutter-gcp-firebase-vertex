# Context Templates for Tool Consultation

## Overview

Standardized context templates to provide consistent, comprehensive information to all Pro tools when consulting them during Flutty development.

---

## Flutty Project Context Template

```markdown
# Flutty Platform Context

## Project Overview
- **Name**: Flutty
- **Mission**: Generate production-ready Flutter mobile apps through conversational AI
- **Timeline**: 12-hour sprint to full production deployment
- **Platforms**: Web (Next.js 16) + Mobile (Flutter app) simultaneously

## Technology Stack
- **Web Console**: Next.js 16.0, React 19.0, TypeScript 5.7+, Tailwind CSS 4.0, shadcn/ui
- **Mobile App**: Flutter 3.27.x, Dart 3.6.x, Material 3, Riverpod 2.6.x
- **Backend**: Cloud Functions Gen 2 (Node.js 20), Cloud Run (Python 3.12/3.13)
- **Database**: Firebase Data Connect (PostgreSQL + GraphQL), Firestore (real-time only)
- **AI Framework**: Vercel AI SDK (NOT Genkit - still beta)
- **AI Models**: Gemini 2.5 Flash, Gemini 2.5 Pro, text-embedding-004, Imagen 3
- **Infrastructure**: GCP (Cloud Run, Cloud Build, Vertex AI), Firebase (Auth, Storage, Hosting)

## Multi-Agent System
- **13 AI Agents**: Orchestrator, Requirements, Architecture, UI/UX, Frontend, Backend, RAG, QA, Codegen, Build, Docs, Assets, Deployment
- **Orchestration**: Vercel AI SDK with Gemini models
- **Communication**: Agent-to-agent messaging, shared state management

## Current Status
- **Phase**: [Current phase - Foundation/Development/Testing/Deployment]
- **Timeline**: Hour [X] of 12-hour sprint
- **Focus Area**: [What we're working on now]

## Documentation References
- Complete Guide: `docs/FLUTTY_COMPLETE_GUIDE.md`
- Stack Details: `docs/FLUTTY_STACK.md`
- Infrastructure: `docs/INFRASTRUCTURE_SETUP.md`
- Project Config: `docs/PROJECT_CONFIG.md`
```

---

## Architecture Context Template

```markdown
# Architecture Context

## Current Architecture
[Paste relevant architecture sections from documentation]

## Components
- **Frontend**: [Web console / Mobile app / Both]
- **Backend**: [Services, APIs, Functions]
- **Database**: [Schema, tables, relationships]
- **AI Agents**: [Which agents, their interactions]
- **Infrastructure**: [GCP/Firebase services]

## Constraints
- **Timeline**: 12-hour sprint
- **Budget**: ~$390/month for 10K users
- **Region**: europe-west1
- **Scalability**: Must handle 10K concurrent users

## Current Challenge
[What specific problem/question we're addressing]

## Success Criteria
[What defines success for this consultation]
```

---

## Code Context Template

```markdown
# Code Context

## Technology Stack
- **Framework**: [Next.js 16 / Flutter 3.27.x / etc.]
- **Language**: [TypeScript / Dart / Python]
- **Libraries**: [Specific versions and packages]

## Current Implementation
[Paste relevant code or describe current approach]

## Requirements
- **Functionality**: [What it needs to do]
- **Performance**: [Performance requirements]
- **Compatibility**: [Browser/device support]
- **Standards**: [Coding standards, best practices]

## Current Challenge
[What specific problem/question we're addressing]

## Expected Output
[What we need from this consultation]
```

---

## Design Context Template

```markdown
# Design Context

## Project
- **Platform**: [Web / Mobile / Both]
- **Framework**: [Next.js 16 + React 19 / Flutter 3.27.x]
- **UI Library**: [shadcn/ui / Material 3]
- **Styling**: [Tailwind CSS 4.0 / Flutter theming]

## Design Requirements
- **Theme**: Light/dark mode support
- **Responsive**: [Breakpoints needed]
- **Accessibility**: WCAG AA compliance
- **Design System**: [shadcn/ui / Material 3]

## Current State
[What exists already, if anything]

## Deliverables Needed
- [ ] Design system
- [ ] Component library
- [ ] Page designs
- [ ] Mobile designs
- [ ] Export specifications

## Constraints
- **Timeline**: [Hours available]
- **Export Format**: [CSS variables, JSON, Figma files]
```

---

## Prompt Engineering Context Template

```markdown
# Prompt Engineering Context

## Agent
- **Agent Name**: [Which agent]
- **Model**: [Gemini 2.5 Flash / Pro]
- **Purpose**: [What this agent does]

## Current Prompt
[Paste current prompt]

## Expected Output
- **Format**: [JSON, code, text, etc.]
- **Quality**: [Production-ready, validated, etc.]
- **Examples**: [Few-shot examples if applicable]

## Current Issues
- [What's not working well]
- [Edge cases failing]
- [Quality concerns]

## Optimization Goals
- [ ] Reduce token usage
- [ ] Improve accuracy
- [ ] Faster responses
- [ ] Better formatting
- [ ] Handle edge cases
```

---

## Infrastructure Context Template

```markdown
# Infrastructure Context

## GCP Project
- **Project ID**: flutty-prod
- **Region**: europe-west1
- **Current Setup**: [What's configured]

## Firebase Services
- **Auth**: [Configured providers]
- **Firestore**: [Collections, location]
- **Storage**: [Buckets, structure]
- **Data Connect**: [Instance, schema]
- **Hosting**: [Site configuration]

## Current Challenge
[What infrastructure question/problem]

## Requirements
- **Scalability**: [User count, load]
- **Cost**: [Budget constraints]
- **Security**: [Security requirements]
- **Compliance**: [Any compliance needs]

## Expected Outcome
[What we need from this consultation]
```

---

## Testing Context Template

```markdown
# Testing Context

## Component/Feature
- **Name**: [What we're testing]
- **Type**: [Unit / Integration / E2E]
- **Framework**: [Jest, Vitest, Flutter Test, etc.]

## Current Implementation
[Code or description of what exists]

## Test Requirements
- **Coverage**: [What needs to be tested]
- **Edge Cases**: [Known edge cases]
- **Performance**: [Performance benchmarks]
- **Security**: [Security test cases]

## Current Challenge
[What testing problem/question]

## Expected Output
[Test code, test strategy, etc.]
```

---

## Usage Instructions

1. **Copy the relevant template** for your consultation type
2. **Fill in the bracketed sections** with specific Flutty context
3. **Add current documentation** references where applicable
4. **Include specific questions** or challenges
5. **Paste into the tool** (Perplexity, Claude, ChatGPT, etc.)
6. **Iterate** based on tool feedback

---

## Best Practices

- **Be Specific**: Include exact versions, configurations, code snippets
- **Provide Context**: Reference existing documentation
- **State Goals**: Clearly state what you need from the consultation
- **Include Constraints**: Timeline, budget, technical limitations
- **Iterate**: Use tool feedback to refine and re-consult

---

**Status**: Ready for use in 12-hour sprint

