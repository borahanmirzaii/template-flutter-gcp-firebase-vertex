# Implementation Workflow: From Prompt to Production

## Overview

When you receive an agent prompt file (like `02-DATABASE-SCHEMA.md`), follow this structured workflow to ensure quality, accuracy, and proper execution.

---

## 📋 STEP-BY-STEP WORKFLOW

### Step 1: Review & Analysis (15-30 minutes)

**Goal**: Understand the prompt, identify issues, and plan approach

**Actions**:
1. ✅ **Read the entire prompt** - Understand scope, deliverables, constraints
2. ✅ **Check dependencies** - What needs to be done first? (e.g., infrastructure setup)
3. ✅ **Identify technical gaps** - Syntax, APIs, best practices that need verification
4. ✅ **Review related files** - Check other agent prompts for consistency
5. ✅ **Document findings** - Create review document (like we did)

**Output**: Review document with:
- Technical issues found
- Missing features/operations
- Inconsistencies
- Documentation gaps
- Prioritized recommendations

---

### Step 2: Research & Verification (30-60 minutes)

**Goal**: Verify technical details, syntax, and best practices

**Actions**:
1. 🔍 **Verify syntax** - Check official documentation for exact syntax
   - Firebase Data Connect GraphQL syntax
   - SDK import paths
   - Configuration file formats
   
2. 🔍 **Research best practices** - Use Perplexity/Claude to validate approach
   - "What are Firebase Data Connect best practices for schema design?"
   - "How to properly implement vector similarity search with pgvector?"
   
3. 🔍 **Check compatibility** - Ensure versions match project requirements
   - Firebase SDK versions
   - Node.js/Python versions
   - Package versions

4. 🔍 **Review examples** - Find working examples from official sources
   - Official Firebase Data Connect examples
   - Community implementations
   - GitHub repositories

**Output**: Verified technical specifications document

---

### Step 3: Create Implementation Plan (30-45 minutes)

**Goal**: Create detailed, step-by-step implementation plan

**Actions**:
1. 📝 **Break down tasks** - Divide prompt into concrete, actionable steps
   - Task 1: Create directory structure
   - Task 2: Write schema.gql
   - Task 3: Write queries.gql
   - Task 4: Write mutations.gql
   - Task 5: Create dataconnect.yaml
   - Task 6: Deploy and test
   - Task 7: Generate SDKs

2. 📝 **Address review findings** - Fix issues identified in Step 1
   - Fix User ID type (UUID → String)
   - Add missing mutations
   - Add pagination
   - Add error handling

3. 📝 **Define acceptance criteria** - How will we know it's done?
   - Schema deploys successfully
   - Queries work in Firebase Console
   - SDKs generate without errors
   - Tests pass

4. 📝 **Estimate time** - Realistic time estimates per task
   - Schema design: 1 hour
   - Queries/mutations: 1 hour
   - Testing: 30 minutes
   - Documentation: 30 minutes

**Output**: Detailed implementation plan with:
- Task breakdown
- Technical fixes to apply
- Acceptance criteria
- Time estimates
- Dependencies

---

### Step 4: Get Approval (5 minutes)

**Goal**: Get explicit authorization before execution

**Actions**:
1. 📤 **Present plan to user** - Show implementation plan
2. 📤 **Highlight changes** - What we're fixing/improving
3. 📤 **Get explicit approval** - Wait for user confirmation
4. 📤 **Clarify questions** - Answer any concerns

**Output**: Approved implementation plan

---

### Step 5: Implementation (Execute Plan)

**Goal**: Build according to approved plan

**Actions**:
1. 🛠️ **Create directory structure**
   ```bash
   mkdir -p dataconnect/schema
   mkdir -p dataconnect/migrations
   ```

2. 🛠️ **Write files** - Create each file according to plan
   - Start with schema.gql (foundation)
   - Then queries.gql
   - Then mutations.gql
   - Then configuration files

3. 🛠️ **Apply fixes** - Implement fixes from review
   - Fix User ID type
   - Add missing operations
   - Add pagination
   - Add error handling

4. 🛠️ **Test incrementally** - Test each file as you create it
   - Validate GraphQL syntax
   - Check for typos
   - Verify field names match

**Output**: Complete implementation files

---

### Step 6: Validation & Testing (30-60 minutes)

**Goal**: Ensure everything works correctly

**Actions**:
1. ✅ **Syntax validation** - Check GraphQL syntax is valid
   ```bash
   # Use Firebase CLI or GraphQL validator
   firebase dataconnect:validate
   ```

2. ✅ **Deploy to dev** - Deploy schema to development environment
   ```bash
   firebase dataconnect:deploy --project=gen-lang-client-0847021877
   ```

3. ✅ **Test queries** - Test in Firebase Console Query Editor
   - Test ListProjects query
   - Test CreateProject mutation
   - Test GetProject query
   - Test vector search (if applicable)

4. ✅ **Generate SDKs** - Generate and verify SDKs
   ```bash
   firebase dataconnect:sdk:generate --connector=flutty-connector --language=typescript
   firebase dataconnect:sdk:generate --connector=flutty-connector --language=dart
   ```

5. ✅ **Verify imports** - Check SDK imports work in code
   - Test TypeScript imports
   - Test Dart imports

**Output**: Validated, working implementation

---

### Step 7: Documentation (30 minutes)

**Goal**: Document what was built and how to use it

**Actions**:
1. 📚 **Create README.md** - Document schema design decisions
   - Why certain fields were chosen
   - How relations work
   - How to use queries/mutations
   - Examples

2. 📚 **Update main docs** - Update project documentation
   - Add to architecture docs
   - Update API documentation
   - Add to developer guide

3. 📚 **Add comments** - Comment complex parts of code
   - Explain vector search setup
   - Document auth rules
   - Explain indexes

**Output**: Complete documentation

---

### Step 8: Commit & Review (10 minutes)

**Goal**: Commit changes with proper messages

**Actions**:
1. 💾 **Stage files** - Add all new/modified files
   ```bash
   git add dataconnect/
   git add docs/
   ```

2. 💾 **Commit with detailed message** - Follow user's commit format
   ```bash
   git commit -m "feat(database): implement Firebase Data Connect schema

   Decision: Use String for User.id to match Firebase Auth UIDs
   Effect: Enables proper authentication integration
   Purpose: Create foundation for Flutty database layer
   
   Changes:
   - Create schema.gql with User, Project, GeneratedFile tables
   - Add queries for listing/getting projects
   - Add mutations for creating/updating projects
   - Add vector similarity search query for RAG
   - Generate TypeScript and Dart SDKs
   - Add comprehensive documentation"
   ```

3. 💾 **Review commit** - Verify commit message is clear

**Output**: Committed changes with descriptive message

---

## 🎯 EXAMPLE: Database Schema Implementation

### Step 1: Review ✅ (Completed)
- Found User ID type mismatch
- Found missing mutations
- Found missing pagination
- Created review document

### Step 2: Research 🔍 (Next)
- Verify Firebase Data Connect exact syntax
- Research vector similarity query syntax
- Check SDK import paths

### Step 3: Plan 📝 (After Research)
- Create implementation plan with fixes
- Break down into tasks
- Define acceptance criteria

### Step 4: Approval 📤 (After Plan)
- Present plan to user
- Get explicit authorization

### Step 5: Implement 🛠️ (After Approval)
- Create files according to plan
- Apply all fixes
- Test incrementally

### Step 6: Validate ✅ (After Implementation)
- Deploy schema
- Test queries
- Generate SDKs

### Step 7: Document 📚 (After Validation)
- Write README
- Update project docs

### Step 8: Commit 💾 (Final)
- Commit with detailed message

---

## ⚠️ CRITICAL PRINCIPLES

### 1. Never Skip Review
**Why**: Catches issues before implementation saves time

### 2. Always Verify Syntax
**Why**: Prevents deployment failures

### 3. Get Explicit Approval
**Why**: Respects user's workflow preferences

### 4. Test Incrementally
**Why**: Easier to find and fix issues

### 5. Document As You Go
**Why**: Prevents forgetting important decisions

### 6. Commit Frequently
**Why**: Better git history, easier rollback

---

## 📊 TIME ESTIMATES

| Step | Time | Can Skip? |
|------|------|-----------|
| 1. Review & Analysis | 15-30 min | ❌ No |
| 2. Research & Verification | 30-60 min | ⚠️ Risky |
| 3. Implementation Plan | 30-45 min | ❌ No |
| 4. Get Approval | 5 min | ❌ No |
| 5. Implementation | 2-4 hours | ❌ No |
| 6. Validation & Testing | 30-60 min | ❌ No |
| 7. Documentation | 30 min | ⚠️ Not recommended |
| 8. Commit & Review | 10 min | ❌ No |

**Total**: ~4-7 hours for a complete implementation

---

## 🚀 QUICK REFERENCE

**When given a prompt file:**

1. ✅ **Review** → Find issues
2. 🔍 **Research** → Verify syntax
3. 📝 **Plan** → Create detailed plan
4. 📤 **Approve** → Get user OK
5. 🛠️ **Implement** → Build it
6. ✅ **Validate** → Test it
7. 📚 **Document** → Write docs
8. 💾 **Commit** → Save it

---

## 📝 TEMPLATE: Implementation Plan

```markdown
# Implementation Plan: [Feature Name]

## Overview
Brief description of what we're building

## Issues to Fix
- [ ] Issue 1: Description
- [ ] Issue 2: Description

## Tasks
1. [ ] Task 1: Description (30 min)
2. [ ] Task 2: Description (1 hour)
3. [ ] Task 3: Description (30 min)

## Acceptance Criteria
- [ ] Criterion 1
- [ ] Criterion 2

## Dependencies
- Requires: [dependency]
- Blocks: [what this blocks]

## Estimated Time
Total: X hours
```

---

**STATUS**: Ready to implement any prompt following this workflow!

