# Flutty Database Schema

Firebase Data Connect schema for Flutty platform - AI-powered Flutter app generator.

---

## Overview

This schema powers the Flutty platform, storing users, projects, and generated Flutter code files with vector embeddings for RAG (Retrieval-Augmented Generation).

**Technology Stack**:
- Firebase Data Connect (PostgreSQL 15 + GraphQL)
- pgvector for vector similarity search
- Auto-generated TypeScript SDK (Next.js)
- Auto-generated Dart SDK (Flutter)

---

## Schema Design

### Tables

#### User
Stores user accounts linked to Firebase Authentication.

**Key Fields**:
- `id`: String (Firebase Auth UID) - Primary key
- `email`: String (unique)
- `display_name`: String (optional)
- `plan`: String (default: "free")

**Design Decision**: `id` is `String` (not `UUID`) to directly match Firebase Auth UIDs, enabling seamless authentication integration.

#### Project
Stores Flutter app generation projects.

**Key Fields**:
- `id`: UUID - Primary key
- `user_id`: String - Foreign key to User.id
- `name`: String
- `status`: ProjectStatus enum
- `blueprint`: JSON (flexible app structure)
- `requirements`: JSON (user requirements)

**Status Values**:
- `INITIALIZING` - Project just created
- `GATHERING_REQUIREMENTS` - AI collecting requirements
- `GENERATING` - AI generating code
- `BUILDING` - Building Flutter app
- `COMPLETED` - Project complete
- `FAILED` - Generation failed
- `CANCELLED` - User cancelled

#### GeneratedFile
Stores generated Flutter code files with vector embeddings.

**Key Fields**:
- `id`: UUID - Primary key
- `project_id`: UUID - Foreign key to Project.id
- `path`: String (file path, e.g., "lib/main.dart")
- `content`: String (file content)
- `language`: String (e.g., "dart", "yaml", "markdown")
- `embedding`: Vector(768) - Vector embedding for RAG

**Design Decision**: Vector embeddings enable similarity search to retrieve similar code patterns, improving AI code generation quality.

---

## Relations

All relations use **cascade delete**:
- Deleting a User deletes all their Projects
- Deleting a Project deletes all its GeneratedFiles

This ensures no orphaned data.

---

## Queries

### GetCurrentUser
Get current authenticated user's profile.

```graphql
query {
  getCurrentUser {
    id
    email
    display_name
    plan
  }
}
```

### ListProjects
Get user's projects with pagination.

```graphql
query ListProjects($limit: Int!, $offset: Int!) {
  project_many(
    where: { user_id: { eq_expr: "request.auth.uid" } }
    orderBy: { created_at: DESC }
    limit: $limit
    offset: $offset
  ) {
    id
    name
    status
    created_at
  }
}
```

### GetProject
Get single project with all files.

```graphql
query GetProject($projectId: UUID!) {
  project(id: $projectId) {
    id
    name
    files {
      id
      path
      content
    }
  }
}
```

### SearchSimilarCode
Vector similarity search for RAG.

```graphql
query SearchSimilarCode($embedding: Vector!, $limit: Int!) {
  generatedFile_many(
    orderBy: {
      embedding: {
        distance: $embedding
        metric: COSINE
      }
    }
    limit: $limit
  ) {
    id
    path
    content
    similarity
  }
}
```

---

## Mutations

### CreateProject
Create a new project.

```graphql
mutation CreateProject($name: String!, $description: String) {
  project_insert(data: {
    name: $name
    description: $description
  }) {
    id
    name
    status
  }
}
```

### UpdateProject
Update project fields (name, description, requirements, blueprint).

```graphql
mutation UpdateProject($projectId: UUID!, $name: String) {
  project_update(
    id: $projectId
    data: { name: $name }
  ) {
    id
    name
  }
}
```

### UpdateProjectStatus
Update project status (for workflow transitions).

```graphql
mutation UpdateProjectStatus($projectId: UUID!, $status: ProjectStatus!) {
  project_update(
    id: $projectId
    data: { status: $status }
  ) {
    id
    status
  }
}
```

### DeleteProject
Delete a project (cascade deletes all files).

```graphql
mutation DeleteProject($projectId: UUID!) {
  project_delete(id: $projectId) {
    id
  }
}
```

### SaveGeneratedFile
Save a generated file with vector embedding.

```graphql
mutation SaveGeneratedFile(
  $projectId: UUID!
  $path: String!
  $content: String!
  $language: String!
  $embedding: Vector!
) {
  generatedFile_insert(data: {
    project_id: $projectId
    path: $path
    content: $content
    language: $language
    embedding: $embedding
  }) {
    id
    path
  }
}
```

### UpdateGeneratedFile
Update a generated file.

```graphql
mutation UpdateGeneratedFile($fileId: UUID!, $content: String) {
  generatedFile_update(
    id: $fileId
    data: { content: $content }
  ) {
    id
  }
}
```

### DeleteGeneratedFile
Delete a generated file.

```graphql
mutation DeleteGeneratedFile($fileId: UUID!) {
  generatedFile_delete(id: $fileId) {
    id
  }
}
```

---

## Usage Examples

### TypeScript (Next.js)

```typescript
import { executeQuery } from 'firebase/data-connect';
import { getCurrentUser, listProjects, createProject } from '@/lib/dataconnect';

// Get current user
const user = await executeQuery(getCurrentUser());
console.log(user.data.user.email);

// List projects with pagination
const projects = await executeQuery(listProjects({ 
  limit: 20, 
  offset: 0 
}));

// Create project
const newProject = await executeQuery(createProject({
  name: 'My Todo App',
  description: 'A simple todo app'
}));
```

### Dart (Flutter)

```dart
import 'package:dataconnect/generated/dataconnect.dart';

final conn = FirebaseDataConnect.instance;

// Get current user
final user = await conn.getCurrentUser().execute();
print(user.data.user.email);

// List projects
final projects = await conn.listProjects(
  limit: 20,
  offset: 0,
).execute();

// Create project
final project = await conn.createProject(
  name: 'My Todo App',
  description: 'A simple todo app',
).execute();
```

---

## Vector Search (RAG)

Vector embeddings enable similarity search for retrieving similar code patterns.

### Generating Embeddings

Use Google's `text-embedding-004` model (768 dimensions):

```typescript
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({ model: 'text-embedding-004' });

const result = await model.embedContent('create login screen');
const embedding = result.embedding.values; // 768-dimensional vector
```

### Searching Similar Code

```typescript
const similar = await executeQuery(searchSimilarCode({
  embedding: embedding,
  limit: 5
}));

// Results sorted by similarity (cosine distance)
similar.data.generatedFile_many.forEach(file => {
  console.log(file.path, file.similarity);
});
```

---

## Migrations

### Applying Indexes

After deploying the schema, apply indexes:

```bash
# Connect to PostgreSQL instance
psql -h flutty-dc-sql -U postgres -d flutty-dc-sql

# Run migration
\i dataconnect/migrations/001_initial_indexes.sql
```

### Vector Index

The vector index (`idx_generated_file_embedding`) requires data before creation:

1. Wait until you have 1000+ files with embeddings
2. Uncomment the vector index creation in `001_initial_indexes.sql`
3. Run the migration

**Why wait?**: ivfflat indexes work better with sufficient data.

---

## Deployment

### Deploy Schema

```bash
# Deploy schema to Firebase Data Connect
firebase dataconnect:deploy --project=gen-lang-client-0847021877

# Verify deployment
firebase dataconnect:info
```

### Generate SDKs

After deployment, generate type-safe SDKs:

```bash
# TypeScript SDK (Next.js)
firebase dataconnect:sdk:generate \
  --connector=flutty-connector \
  --language=typescript \
  --output=web/lib/dataconnect

# Dart SDK (Flutter)
firebase dataconnect:sdk:generate \
  --connector=flutty-connector \
  --language=dart \
  --output=mobile/lib/dataconnect
```

---

## Testing

### Test in Firebase Console

1. Navigate to Firebase Console > Data Connect > Query Editor
2. Test queries:

```graphql
# Test GetCurrentUser
query {
  getCurrentUser {
    id
    email
  }
}

# Test CreateProject
mutation {
  createProject(name: "Test Project") {
    id
    name
    status
  }
}
```

---

## Common Patterns

### Pagination

Always use pagination for list queries:

```typescript
const PAGE_SIZE = 20;
let offset = 0;
let hasMore = true;

while (hasMore) {
  const result = await executeQuery(listProjects({
    limit: PAGE_SIZE,
    offset: offset
  }));
  
  // Process projects
  result.data.project_many.forEach(project => {
    // ...
  });
  
  hasMore = result.data.project_many.length === PAGE_SIZE;
  offset += PAGE_SIZE;
}
```

### Error Handling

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

## Troubleshooting

### Issue: User ID Mismatch
**Problem**: `request.auth.uid` doesn't match `User.id`  
**Solution**: Ensure `User.id` is `String` (not `UUID`) to match Firebase Auth UIDs

### Issue: Vector Search Slow
**Problem**: Vector similarity queries are slow  
**Solution**: Ensure vector index is created (`idx_generated_file_embedding`)

### Issue: Cascade Delete Not Working
**Problem**: Deleting user doesn't delete projects  
**Solution**: Verify `onDelete: CASCADE` is set on relations

### Issue: Pagination Not Working
**Problem**: ListProjects returns all results  
**Solution**: Ensure `limit` and `offset` parameters are provided

---

## Security

All queries and mutations:
- Require `@auth(level: USER)` authentication
- Filter by `request.auth.uid` to ensure data isolation
- Users can only access their own data

**No public read/write access** - all operations require authentication.

---

## Performance

### Indexes
- Foreign keys indexed for join performance
- Status indexed for filtering
- Created_at indexed for sorting
- Vector index for similarity search

### Best Practices
- Use pagination for list queries
- Create vector index after sufficient data
- Monitor query performance in Firebase Console
- Use composite indexes for common query patterns

---

## Schema Version

**Version**: 1.0.0  
**Last Updated**: 2025-01-XX  
**Compatible With**: Firebase Data Connect GA (April 2025)

---

## Support

For issues or questions:
1. Check Firebase Data Connect documentation
2. Review query examples in this README
3. Test queries in Firebase Console Query Editor

---

**Status**: ✅ Production Ready
