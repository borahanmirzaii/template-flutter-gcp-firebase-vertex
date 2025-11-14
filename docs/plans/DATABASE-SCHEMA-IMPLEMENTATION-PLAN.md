# Implementation Plan: Database Schema (02-DATABASE-SCHEMA.md)

**Date**: 2025-01-XX  
**Status**: ⏳ Awaiting Approval  
**Estimated Time**: 2-3 hours

---

## Overview

Implement Firebase Data Connect schema for Flutty platform, including User, Project, and GeneratedFile tables with vector embeddings for RAG functionality.

---

## Critical Fixes to Apply

Based on review findings, we'll fix these issues:

### 1. User ID Type Fix (CRITICAL)
**Issue**: Schema uses `UUID` but Firebase Auth uses string UIDs  
**Fix**: Change `User.id` from `UUID!` to `String!`  
**Impact**: Enables proper authentication integration

### 2. Add Pagination
**Issue**: `ListProjects` has no pagination  
**Fix**: Add `$limit` and `$offset` parameters  
**Impact**: Prevents failures with large datasets

### 3. Add Missing Mutations
**Issue**: Missing UpdateProject, DeleteProject, DeleteGeneratedFile  
**Fix**: Add comprehensive CRUD mutations  
**Impact**: Complete functionality

### 4. Add Status Enum
**Issue**: Status is unvalidated String  
**Fix**: Create `ProjectStatus` enum  
**Impact**: Type safety and consistency

### 5. Add GetCurrentUser Query
**Issue**: No way to get current user profile  
**Fix**: Add `GetCurrentUser` query  
**Impact**: Essential for user profile pages

### 6. Add Cascade Rules
**Issue**: No cascade delete behavior  
**Fix**: Add `onDelete: CASCADE` to relations  
**Impact**: Proper data cleanup

---

## Implementation Tasks

### Task 1: Create Directory Structure (5 min)
**Files to create**:
```
dataconnect/
├── schema/
│   └── schema.gql
├── migrations/
│   └── 001_initial_indexes.sql
├── queries.gql
├── mutations.gql
├── dataconnect.yaml
└── README.md
```

**Acceptance**: All directories exist

---

### Task 2: Write Schema (schema.gql) (45 min)

**Key Changes**:
1. Change `User.id` to `String!` (Firebase Auth UID)
2. Add `ProjectStatus` enum
3. Add cascade delete rules
4. Keep vector embedding field
5. Add proper relations

**Schema Structure**:
```graphql
enum ProjectStatus {
  INITIALIZING
  GATHERING_REQUIREMENTS
  GENERATING
  BUILDING
  COMPLETED
  FAILED
  CANCELLED
}

type User @table(key: "id") {
  id: String!  # Firebase Auth UID
  email: String! @unique
  display_name: String
  photo_url: String
  plan: String! @default(value: "free")
  created_at: Timestamp! @default(expr: "request.time")
  
  projects: [Project!] @relation
}

type Project @table(key: "id") {
  id: UUID! @default(expr: "gen_random_uuid()")
  user_id: String!  # Changed to String to match User.id
  name: String!
  description: String
  status: ProjectStatus! @default(value: INITIALIZING)  # Use enum
  blueprint: JSON
  requirements: JSON
  created_at: Timestamp! @default(expr: "request.time")
  updated_at: Timestamp! @default(expr: "request.time")
  
  user: User! @relation(fields: [user_id], references: [id], onDelete: CASCADE)
  files: [GeneratedFile!] @relation(onDelete: CASCADE)
}

type GeneratedFile @table(key: "id") {
  id: UUID! @default(expr: "gen_random_uuid()")
  project_id: UUID!
  path: String!
  content: String!
  language: String!
  embedding: Vector(768)
  created_at: Timestamp! @default(expr: "request.time")
  
  project: Project! @relation(fields: [project_id], references: [id], onDelete: CASCADE)
}
```

**Acceptance**: 
- Schema validates
- All types defined
- Relations configured
- Enums added

---

### Task 3: Write Queries (queries.gql) (30 min)

**Queries to create**:
1. `ListProjects` - WITH pagination
2. `GetProject` - Get single project with files
3. `GetCurrentUser` - Get current user profile (NEW)
4. `SearchSimilarCode` - Vector similarity search

**Key Changes**:
- Add pagination to ListProjects
- Add GetCurrentUser query

**Acceptance**:
- All queries have @auth directives
- Pagination added
- Vector search query included

---

### Task 4: Write Mutations (mutations.gql) (45 min)

**Mutations to create**:
1. `CreateProject` - Create new project
2. `UpdateProject` - Update project fields (NEW - comprehensive)
3. `UpdateProjectStatus` - Update status only
4. `DeleteProject` - Delete project (NEW)
5. `SaveGeneratedFile` - Save file with embedding
6. `UpdateGeneratedFile` - Update file (NEW)
7. `DeleteGeneratedFile` - Delete file (NEW)

**Key Changes**:
- Add comprehensive UpdateProject mutation
- Add DeleteProject mutation
- Add UpdateGeneratedFile mutation
- Add DeleteGeneratedFile mutation

**Acceptance**:
- All mutations have @auth directives
- All CRUD operations covered
- Proper error handling structure

---

### Task 5: Create Configuration (dataconnect.yaml) (10 min)

**Configuration**:
```yaml
specVersion: 'v1alpha'
serviceId: 'flutty-core'
location: 'us-central1'
schema:
  source: './schema'
  datasource:
    postgresql:
      database: 'flutty-dc-sql'
connectorConfig:
  connectorId: 'flutty-connector'
  queries: './queries.gql'
  mutations: './mutations.gql'
```

**Acceptance**: Configuration file valid

---

### Task 6: Create Migration Files (20 min)

**Migration file**: `dataconnect/migrations/001_initial_indexes.sql`

**Indexes to create**:
```sql
-- Foreign key indexes
CREATE INDEX IF NOT EXISTS idx_project_user_id ON project(user_id);
CREATE INDEX IF NOT EXISTS idx_project_status ON project(status);
CREATE INDEX IF NOT EXISTS idx_generated_file_project_id ON generated_file(project_id);

-- Vector index (create after data exists - commented out initially)
-- CREATE INDEX idx_generated_file_embedding ON generated_file
--   USING ivfflat (embedding vector_cosine_ops) WITH (lists = 100);
```

**Acceptance**: Migration file created with proper indexes

---

### Task 7: Write Documentation (README.md) (30 min)

**Sections to include**:
1. Schema Overview
2. Design Decisions (why User.id is String, etc.)
3. How to Use Queries
4. How to Use Mutations
5. Vector Search Guide
6. Migration Guide
7. Common Patterns
8. Troubleshooting

**Acceptance**: Comprehensive documentation

---

## File Structure

```
dataconnect/
├── schema/
│   └── schema.gql              # Main schema with all types
├── migrations/
│   └── 001_initial_indexes.sql # Index creation SQL
├── queries.gql                 # All GraphQL queries
├── mutations.gql               # All GraphQL mutations
├── dataconnect.yaml            # Firebase Data Connect config
└── README.md                   # Comprehensive documentation
```

---

## Acceptance Criteria

- [ ] All files created in correct structure
- [ ] Schema validates (no syntax errors)
- [ ] User.id is String (not UUID)
- [ ] ProjectStatus enum defined
- [ ] All relations have cascade delete
- [ ] Pagination added to ListProjects
- [ ] GetCurrentUser query exists
- [ ] All CRUD mutations exist
- [ ] Migration file with indexes created
- [ ] README.md is comprehensive
- [ ] All @auth directives present
- [ ] Vector search query included

---

## Technical Decisions

### Decision 1: User ID Type
**Decision**: Use `String!` for `User.id`  
**Reason**: Firebase Auth UIDs are strings, not UUIDs  
**Effect**: Direct mapping with `request.auth.uid`  
**Impact**: Simpler authentication integration

### Decision 2: Status Enum
**Decision**: Create `ProjectStatus` enum  
**Reason**: Type safety and validation  
**Effect**: Prevents invalid status values  
**Impact**: Better developer experience

### Decision 3: Cascade Deletes
**Decision**: Use `onDelete: CASCADE` on all relations  
**Reason**: Proper data cleanup  
**Effect**: Deleting user deletes projects and files  
**Impact**: No orphaned data

### Decision 4: Pagination
**Decision**: Add limit/offset to ListProjects  
**Reason**: Performance with large datasets  
**Effect**: Prevents query timeouts  
**Impact**: Scalability

---

## Verification Steps (After Implementation)

1. **Syntax Validation**:
   ```bash
   # Check GraphQL syntax
   firebase dataconnect:validate
   ```

2. **Deploy Schema**:
   ```bash
   firebase dataconnect:deploy --project=gen-lang-client-0847021877
   ```

3. **Test in Console**:
   - Navigate to Firebase Console > Data Connect > Query Editor
   - Test GetCurrentUser query
   - Test CreateProject mutation
   - Test ListProjects query

4. **Generate SDKs** (after deployment):
   ```bash
   firebase dataconnect:sdk:generate --connector=flutty-connector --language=typescript
   firebase dataconnect:sdk:generate --connector=flutty-connector --language=dart
   ```

---

## Risks & Mitigations

### Risk 1: Vector Query Syntax
**Risk**: Vector similarity query syntax may differ  
**Mitigation**: Use standard pgvector syntax, verify after deployment

### Risk 2: Cascade Delete Syntax
**Risk**: `onDelete: CASCADE` syntax may differ  
**Mitigation**: Check Firebase Data Connect docs, use standard GraphQL syntax

### Risk 3: Enum Support
**Risk**: Enums may not be supported  
**Mitigation**: If not supported, use String with validation comments

---

## Time Estimates

| Task | Time | Priority |
|------|------|----------|
| Directory Structure | 5 min | High |
| Schema (schema.gql) | 45 min | High |
| Queries (queries.gql) | 30 min | High |
| Mutations (mutations.gql) | 45 min | High |
| Configuration (dataconnect.yaml) | 10 min | High |
| Migrations | 20 min | Medium |
| Documentation (README.md) | 30 min | Medium |
| **Total** | **~3 hours** | |

---

## Next Steps After Approval

1. ✅ Create directory structure
2. ✅ Write schema.gql with all fixes
3. ✅ Write queries.gql with pagination
4. ✅ Write mutations.gql with all CRUD
5. ✅ Create dataconnect.yaml
6. ✅ Create migration files
7. ✅ Write README.md
8. ✅ Commit with detailed message

---

## Questions for User

1. **Vector Index**: Should we create the vector index immediately or wait until data exists? (Recommended: wait)
2. **Language Field**: Should we create a Language enum or keep as String? (Recommended: String for flexibility)
3. **Soft Deletes**: Do we need soft delete support? (Recommended: add later if needed)

---

**STATUS**: Ready for approval to proceed with implementation!

