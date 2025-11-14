# Iterative Tool Consultation Workflow

## Overview

Complete workflow for using all Pro tools iteratively to guide Flutty development, fill documentation gaps, and ensure production readiness.

---

## Core Workflow Principles

1. **Document First** - Create initial documentation
2. **Consult Tools** - Use tools to validate and improve
3. **Iterate** - Refine based on tool feedback
4. **Validate** - Ensure production readiness
5. **Implement** - Use refined documentation for development

---

## Workflow Stages

### Stage 1: Initial Documentation

**Goal**: Create baseline documentation

**Steps**:
1. Create documentation based on current knowledge
2. Use CONTEXT_TEMPLATES.md for consistency
3. Document what you know, mark gaps clearly
4. Save in Flutty docs directory

**Output**: Initial documentation with identified gaps

---

### Stage 2: Tool Consultation

**Goal**: Validate and improve documentation

**Process**:

#### 2.1 Research Phase (Perplexity Pro)

```
Use Case: Validate technical details, find best practices

Workflow:
1. Copy relevant prompt from PERPLEXITY_PROMPTS.md
2. Add context from CONTEXT_TEMPLATES.md
3. Include current documentation section
4. Submit to Perplexity Pro
5. Review sources and validate information
6. Cross-reference with multiple queries if needed
7. Update documentation with validated findings
```

**Example**:
- Question: "What is the exact Firebase Data Connect setup process?"
- Context: Flutty project context + current infrastructure docs
- Result: Validated setup steps, update INFRASTRUCTURE_SETUP.md

#### 2.2 Architecture Review (Claude Max)

```
Use Case: Deep architecture analysis, identify issues

Workflow:
1. Copy relevant prompt from CLAUDE_PROMPTS.md
2. Paste complete architecture section
3. Add specific questions or concerns
4. Submit to Claude Max
5. Review detailed analysis
6. Address identified issues
7. Update architecture documentation
8. Re-consult if major changes made
```

**Example**:
- Review: Multi-agent system architecture
- Context: Complete agent system from FLUTTY_COMPLETE_GUIDE.md
- Result: Identified bottlenecks, update architecture

#### 2.3 Design Generation (Figma Pro)

```
Use Case: Generate complete designs

Workflow:
1. Copy relevant prompt from FIGMA_PROMPTS.md
2. Add design requirements
3. Reference design system if exists
4. Submit to Figma Pro
5. Review generated designs
6. Export specifications
7. Use designs for development
8. Iterate if changes needed
```

**Example**:
- Task: Create complete web console design system
- Context: Next.js 16 + React 19 + shadcn/ui requirements
- Result: Complete design system, export CSS variables

#### 2.4 Code Generation (ChatGPT Max)

```
Use Case: Generate implementation code

Workflow:
1. Copy relevant prompt from CHATGPT_PROMPTS.md
2. Add specific requirements
3. Reference designs/architecture
4. Submit to ChatGPT Max
5. Review generated code
6. Test and validate
7. Integrate into codebase
8. Refine with follow-up prompts if needed
```

**Example**:
- Task: Generate Next.js 16 project structure
- Context: Complete requirements from documentation
- Result: Complete project structure, ready for development

#### 2.5 Prompt Optimization (Gemini Pro)

```
Use Case: Optimize AI agent prompts

Workflow:
1. Copy relevant prompt from GEMINI_PROMPTS.md
2. Paste current agent prompt
3. Add test cases
4. Submit to Gemini Pro
5. Review test results
6. Implement optimizations
7. Re-test improved prompt
8. Deploy optimized prompt
```

**Example**:
- Task: Optimize Requirements Agent prompt
- Context: Current prompt + test cases
- Result: Optimized prompt with better accuracy

---

### Stage 3: Iterative Refinement

**Goal**: Continuously improve until production-ready

**Process**:

```
Loop until production-ready:

1. CONSULT TOOL:
   - Use appropriate tool with precise prompt
   - Include current documentation/code

2. REVIEW FEEDBACK:
   - Identify gaps, issues, improvements
   - Prioritize feedback

3. UPDATE DOCUMENTATION:
   - Fill gaps
   - Fix issues
   - Add improvements

4. RE-CONSULT:
   - Use same or different tool
   - Validate improvements
   - Check for new issues

5. VALIDATE:
   - Tool confirms completeness
   - No critical issues remain
   - Production-ready

6. IMPLEMENT:
   - Use refined documentation
   - Develop based on validated design/code
```

---

## Specific Workflows

### Architecture Documentation Workflow

```
1. Create initial architecture doc
   ↓
2. Consult Perplexity: "Validate Firebase Data Connect setup"
   → Update with validated steps
   ↓
3. Consult Claude: "Review complete architecture"
   → Address identified issues
   ↓
4. Consult Perplexity: "Latest GCP best practices"
   → Update with latest practices
   ↓
5. Consult Claude: "Final architecture review"
   → Confirm production-ready
   ↓
6. Implement infrastructure
```

### Design Workflow

```
1. Define requirements
   ↓
2. Consult Figma: "Create complete design system"
   → Generate design system
   ↓
3. Consult Figma: "Create component library"
   → Generate components
   ↓
4. Consult Figma: "Create all pages"
   → Generate page designs
   ↓
5. Export CSS variables and specs
   ↓
6. Consult Claude: "Review design system"
   → Validate accessibility, consistency
   ↓
7. Implement in code
```

### Code Implementation Workflow

```
1. Define feature requirements
   ↓
2. Consult ChatGPT: "Generate [component/feature]"
   → Generate code
   ↓
3. Consult Claude: "Review this code"
   → Address issues
   ↓
4. Consult Perplexity: "Best practices for [technology]"
   → Apply best practices
   ↓
5. Test and refine
   ↓
6. Deploy
```

### Prompt Engineering Workflow

```
1. Create initial agent prompt
   ↓
2. Consult Gemini: "Test this prompt"
   → Identify issues
   ↓
3. Optimize prompt based on feedback
   ↓
4. Consult Gemini: "Test optimized prompt"
   → Validate improvements
   ↓
5. Deploy optimized prompt
   ↓
6. Monitor performance
   ↓
7. Iterate if needed
```

---

## Tool Selection Guide

### When to Use Which Tool

| Task | Primary Tool | Secondary Tool |
|------|-------------|----------------|
| Research/Validation | Perplexity Pro | Claude Max |
| Architecture Review | Claude Max | Perplexity Pro |
| Code Generation | ChatGPT Max | Claude Max |
| Code Review | Claude Max | ChatGPT Max |
| Design Generation | Figma Pro | Canva Pro |
| Prompt Optimization | Gemini Pro | Claude Max |
| Asset Creation | Canva Pro | Figma Pro |
| Documentation | Notion Pro | - |

---

## Quality Gates

### Documentation Quality Gate

Before implementing, ensure:
- ✅ Perplexity validated all technical details
- ✅ Claude reviewed architecture
- ✅ No ambiguities remain
- ✅ All gaps filled
- ✅ Production-ready confirmed

### Design Quality Gate

Before coding, ensure:
- ✅ Figma designs complete
- ✅ All components designed
- ✅ All pages designed
- ✅ CSS variables exported
- ✅ Claude validated accessibility

### Code Quality Gate

Before deploying, ensure:
- ✅ ChatGPT generated code
- ✅ Claude reviewed code
- ✅ Tests written
- ✅ Best practices followed
- ✅ Security reviewed

---

## Best Practices

1. **Always Provide Context** - Use CONTEXT_TEMPLATES.md
2. **Be Specific** - Include exact requirements
3. **Iterate** - Don't accept first answer, refine
4. **Cross-Validate** - Use multiple tools for critical decisions
5. **Document Findings** - Update Flutty docs with validated info
6. **Track Changes** - Log what tools suggested and what you implemented

---

## Example: Complete Feature Development

### Feature: Requirements Agent

```
1. DOCUMENT:
   Create initial Requirements Agent spec
   ↓
2. CONSULT PERPLEXITY:
   "What are best practices for requirements extraction?"
   → Update spec with best practices
   ↓
3. CONSULT CLAUDE:
   "Review Requirements Agent design"
   → Address architecture concerns
   ↓
4. CONSULT GEMINI:
   "Test Requirements Agent prompt"
   → Optimize prompt
   ↓
5. CONSULT CHATGPT:
   "Generate Requirements Agent implementation"
   → Generate code
   ↓
6. CONSULT CLAUDE:
   "Review Requirements Agent code"
   → Fix code issues
   ↓
7. TEST & DEPLOY:
   → Production-ready agent
```

---

**Status**: Ready for iterative tool consultation during 12-hour sprint

