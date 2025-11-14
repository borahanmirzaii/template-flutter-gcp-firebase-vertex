# Review: Database Schema Agent Prompt (02-DATABASE-SCHEMA.md)

**Review Date**: 2025-01-XX  
**Reviewer**: Technical Review  
**Status**: ✅ Generally Complete | ⚠️ Needs Minor Improvements

---

## Executive Summary

The `02-DATABASE-SCHEMA.md` prompt is **well-structured and comprehensive** for guiding a Database & Schema Engineer. It provides clear context, responsibilities, and deliverables. However, there are **several technical accuracy issues**, **missing operations**, and **documentation gaps** that should be addressed before implementation.

**Overall Assessment**: 85% Complete - Ready with minor fixes

---

## ✅ STRENGTHS

1. **Clear Role Definition**: Well-defined responsibilities and boundaries
2. **Complete Context**: Self-contained with all necessary project information
3. **Good Structure**: Logical progression from schema → queries → mutations → SDK
4. **Security Focus**: Proper emphasis on authentication and authorization
5. **Vector Search**: Correctly includes pgvector for RAG functionality
6. **Deliverables Checklist**: Clear success criteria

---

## ⚠️ TECHNICAL ISSUES

### 1. Schema Definition Issues

#### Issue 1.1: Index Definition Format
**Location**: Lines 110-120  
**Problem**: Indexes are shown in raw SQL format, but Firebase Data Connect requires indexes to be defined differently (either in migration files or via `@index` directives in schema).

**Current**:
```sql
CREATE INDEX idx_project_user_id ON project(user_id);
```

**Recommendation**: Clarify that indexes should be:
- Defined in migration files (`.sql` files in `dataconnect/migrations/`)
- OR use Firebase Data Connect's index syntax if supported
- Document the migration process

#### Issue 1.2: Missing Cascade Delete Behavior
**Location**: Lines 86, 106  
**Problem**: Relations don't specify cascade behavior. What happens when a User is deleted? What about Projects?

**Recommendation**: Add explicit cascade rules:
```graphql
# In schema.gql
type Project @table(key: "id") {
  # ... fields ...
  user: User! @relation(fields: [user_id], references: [id], onDelete: CASCADE)
  files: [GeneratedFile!] @relation(onDelete: CASCADE)
}
```

#### Issue 1.3: User Table Missing Firebase Auth Integration
**Location**: Lines 54-67  
**Problem**: User table uses UUID, but Firebase Auth uses string UIDs. Need to clarify how `request.auth.uid` maps to `User.id`.

**Recommendation**: Add clarification:
- Option A: Use Firebase Auth UID as primary key (String, not UUID)
- Option B: Create separate mapping table
- Document chosen approach

**Current Schema**:
```graphql
type User @table(key: "id") {
  id: UUID! @default(expr: "gen_random_uuid()")
  email: String! @unique
  # ...
}
```

**Suggested Fix**:
```graphql
type User @table(key: "id") {
  id: String! # Firebase Auth UID
  email: String! @unique
  # ...
}
```

### 2. Query Issues

#### Issue 2.1: Missing Pagination for ListProjects
**Location**: Lines 128-139  
**Problem**: `ListProjects` query has no pagination. Will fail with large datasets.

**Recommendation**: Add pagination:
```graphql
query ListProjects(
  $limit: Int! = 20
  $offset: Int! = 0
) @auth(level: USER) {
  project_many(
    where: { user_id: { eq_expr: "request.auth.uid" } }
    orderBy: { created_at: DESC }
    limit: $limit
    offset: $offset
  ) {
    # ... fields ...
  }
}
```

#### Issue 2.2: Vector Search Query Syntax Verification Needed
**Location**: Lines 164-187  
**Problem**: The `@distance` directive syntax needs verification. Firebase Data Connect's exact syntax for vector similarity may differ.

**Current**:
```graphql
similarity: embedding @distance(to: $embedding, metric: COSINE)
```

**Recommendation**: Verify exact syntax with Firebase Data Connect documentation. May need to use:
- Different directive name
- Different metric specification
- Different return field structure

#### Issue 2.3: Missing Query for User Profile
**Location**: Missing  
**Problem**: No query to get current user's profile information.

**Recommendation**: Add:
```graphql
query GetCurrentUser @auth(level: USER) {
  user(id: { expr: "request.auth.uid" }) {
    id
    email
    display_name
    photo_url
    plan
    created_at
  }
}
```

### 3. Mutation Issues

#### Issue 3.1: Missing UpdateProject Mutation
**Location**: Lines 190-250  
**Problem**: Only `UpdateProjectStatus` exists. No way to update name, description, requirements, or blueprint.

**Recommendation**: Add comprehensive update mutation:
```graphql
mutation UpdateProject(
  $projectId: UUID!
  $name: String
  $description: String
  $requirements: JSON
  $blueprint: JSON
) @auth(level: USER) {
  project_update(
    id: $projectId
    where: { user_id: { eq_expr: "request.auth.uid" } }
    data: {
      name: $name
      description: $description
      requirements: $requirements
      blueprint: $blueprint
      updated_at: { expr: "request.time" }
    }
  ) {
    id
    name
    description
    updated_at
  }
}
```

#### Issue 3.2: Missing Delete Operations
**Location**: Missing  
**Problem**: No mutations to delete projects or files.

**Recommendation**: Add:
```graphql
mutation DeleteProject($projectId: UUID!) @auth(level: USER) {
  project_delete(
    id: $projectId
    where: { user_id: { eq_expr: "request.auth.uid" } }
  ) {
    id
  }
}

mutation DeleteGeneratedFile($fileId: UUID!) @auth(level: USER) {
  generatedFile_delete(
    id: $fileId
    where: { project: { user_id: { eq_expr: "request.auth.uid" } } }
  ) {
    id
  }
}
```

#### Issue 3.3: Missing Batch Operations
**Location**: Missing  
**Problem**: No way to save multiple files at once (common use case).

**Recommendation**: Add batch mutation or document how to use multiple single mutations efficiently.

### 4. Configuration Issues

#### Issue 4.1: Schema Path Format
**Location**: Line 261  
**Problem**: Schema path `'./schema'` may need to be `'./schema/schema.gql'` or just `'./schema'` depending on Firebase Data Connect version.

**Recommendation**: Verify exact format required by `dataconnect.yaml`.

#### Issue 4.2: Missing Migration Configuration
**Location**: Missing  
**Problem**: No mention of how to handle schema migrations or versioning.

**Recommendation**: Add section on:
- Migration file structure
- How to apply migrations
- Rollback procedures

### 5. SDK Generation Issues

#### Issue 5.1: Import Path Verification
**Location**: Lines 286-303  
**Problem**: Import paths may be incorrect. Firebase Data Connect SDK structure may differ.

**Current**:
```typescript
import { executeQuery } from 'firebase/data-connect';
import { getProject, createProject } from '@/lib/dataconnect';
```

**Recommendation**: Verify exact import structure. May need:
```typescript
import { executeQuery } from '@firebase/data-connect';
// or
import { executeQuery } from 'firebase/data-connect';
```

#### Issue 5.2: Missing Error Handling Examples
**Location**: Lines 285-320  
**Problem**: SDK usage examples don't show error handling.

**Recommendation**: Add error handling:
```typescript
try {
  const result = await executeQuery(getProject({ projectId }));
  if (result.error) {
    console.error('Query error:', result.error);
    return;
  }
  console.log(result.data.project.name);
} catch (error) {
  console.error('Execution error:', error);
}
```

---

## 📋 MISSING FEATURES

### 1. Data Seeding
**Missing**: Instructions on how to seed initial data (admin users, default configurations).

**Recommendation**: Add section on:
- Seed scripts
- Test data generation
- Development vs production data

### 2. Backup & Restore
**Missing**: No mention of backup strategy.

**Recommendation**: Add section on:
- Automated backups
- Point-in-time recovery
- Export/import procedures

### 3. Performance Monitoring
**Missing**: No guidance on monitoring query performance.

**Recommendation**: Add section on:
- Query performance metrics
- Index usage monitoring
- Slow query identification

### 4. Data Validation
**Missing**: No validation rules or constraints beyond basic types.

**Recommendation**: Add:
- Email format validation
- Status enum values
- Content length limits
- Path format validation

### 5. Soft Deletes
**Missing**: No soft delete pattern (important for audit trails).

**Recommendation**: Consider adding `deleted_at` timestamp fields for soft deletes.

---

## 🔄 INCONSISTENCIES

### 1. User ID Type Mismatch
**Issue**: Schema uses `UUID` for User.id, but Firebase Auth uses string UIDs.  
**Impact**: `request.auth.uid` won't match `User.id`  
**Fix**: Change User.id to `String!` or document mapping strategy

### 2. Project Status Values
**Issue**: Status is `String!` but no enum or validation.  
**Impact**: Inconsistent status values across system  
**Fix**: Define status enum or document allowed values

**Recommendation**: Add enum:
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
```

### 3. Language Field Format
**Issue**: `language: String!` in GeneratedFile - no standardization.  
**Impact**: Inconsistent language identifiers  
**Fix**: Use enum or document standard (e.g., "dart", "yaml", "markdown")

---

## 📚 DOCUMENTATION GAPS

### 1. Migration Strategy
**Missing**: How to handle schema changes over time.

**Recommendation**: Add section on:
- Creating migration files
- Applying migrations
- Rollback procedures
- Version control for schema

### 2. Testing Strategy
**Missing**: How to test queries and mutations.

**Recommendation**: Add section on:
- Unit testing queries
- Integration testing
- Test data setup
- Mocking Firebase Auth

### 3. Production Considerations
**Missing**: Production deployment checklist.

**Recommendation**: Add section on:
- Schema validation modes (strict vs compatible)
- Performance tuning
- Monitoring setup
- Backup configuration

### 4. Common Patterns
**Missing**: Examples of common query patterns.

**Recommendation**: Add examples for:
- Filtering by multiple conditions
- Sorting by multiple fields
- Nested queries
- Aggregations

---

## 🎯 RECOMMENDATIONS

### High Priority (Fix Before Implementation)

1. ✅ **Fix User ID Type**: Change from UUID to String to match Firebase Auth
2. ✅ **Add Pagination**: Add pagination to ListProjects query
3. ✅ **Add Missing Mutations**: Add UpdateProject, DeleteProject, DeleteGeneratedFile
4. ✅ **Verify Vector Syntax**: Confirm exact syntax for vector similarity queries
5. ✅ **Add Cascade Rules**: Specify cascade delete behavior

### Medium Priority (Fix Soon)

6. ⚠️ **Add Status Enum**: Define ProjectStatus enum
7. ⚠️ **Add Error Handling**: Include error handling examples in SDK usage
8. ⚠️ **Add Migration Section**: Document migration strategy
9. ⚠️ **Add Validation**: Add data validation rules
10. ⚠️ **Add User Query**: Add GetCurrentUser query

### Low Priority (Nice to Have)

11. 📝 **Add Soft Deletes**: Consider soft delete pattern
12. 📝 **Add Batch Operations**: Document batch file operations
13. 📝 **Add Performance Section**: Document performance monitoring
14. 📝 **Add Testing Section**: Document testing strategy
15. 📝 **Add Backup Section**: Document backup procedures

---

## ✅ VERIFICATION CHECKLIST

Before implementation, verify:

- [ ] Firebase Data Connect exact syntax for vector similarity queries
- [ ] Index definition format (migration files vs schema directives)
- [ ] SDK import paths and structure
- [ ] User ID mapping strategy (UUID vs String)
- [ ] Cascade delete behavior syntax
- [ ] Pagination syntax for `project_many` queries
- [ ] Error response structure from Firebase Data Connect
- [ ] Migration file format and application process

---

## 📝 SUGGESTED ADDITIONS

### Add Section: "Common Pitfalls"

```markdown
## COMMON PITFALLS

1. **User ID Mismatch**: Firebase Auth UIDs are strings, not UUIDs
2. **Missing Indexes**: Always create indexes before deploying to production
3. **Vector Index Size**: ivfflat index requires sufficient data before creation
4. **Auth Context**: Always verify `request.auth.uid` matches user_id
5. **JSON Field Queries**: JSON fields require special query syntax
```

### Add Section: "Migration Example"

```markdown
## MIGRATION EXAMPLE

Create `dataconnect/migrations/001_initial_schema.sql`:

```sql
-- Indexes
CREATE INDEX IF NOT EXISTS idx_project_user_id ON project(user_id);
CREATE INDEX IF NOT EXISTS idx_project_status ON project(status);
CREATE INDEX IF NOT EXISTS idx_generated_file_project_id ON generated_file(project_id);

-- Vector index (create after data exists)
-- CREATE INDEX idx_generated_file_embedding ON generated_file
--   USING ivfflat (embedding vector_cosine_ops) WITH (lists = 100);
```
```

### Add Section: "Testing Queries"

```markdown
## TESTING QUERIES

After deployment, test in Firebase Console:

1. Navigate to Data Connect > Query Editor
2. Test authentication: `query { user_many { id email } }`
3. Test project creation with mutation
4. Test vector search with sample embedding
```

---

## 🎓 CONCLUSION

The `02-DATABASE-SCHEMA.md` prompt is **solid and well-structured** but needs **technical accuracy fixes** and **additional operations** before implementation. The main issues are:

1. User ID type mismatch (critical)
2. Missing mutations (high priority)
3. Missing pagination (high priority)
4. Vector query syntax verification (high priority)
5. Documentation gaps (medium priority)

**Recommendation**: Address high-priority issues before implementation, then iterate on medium/low priority improvements.

---

**Next Steps**:
1. Fix high-priority technical issues
2. Add missing mutations and queries
3. Enhance documentation sections
4. Verify all syntax with Firebase Data Connect docs
5. Test schema deployment process

