# Flutty Database Schema - Firebase Data Connect

Complete database schema implementation for Flutty platform using Firebase Data Connect (PostgreSQL + GraphQL).

## Overview

Firebase Data Connect provides:
- **Managed PostgreSQL** database
- **Auto-generated GraphQL APIs** from schema
- **Type-safe SDKs** for TypeScript (Next.js) and Dart (Flutter)
- **Built-in pgvector** for AI embeddings and RAG (Retrieval-Augmented Generation)

## Schema Design

### Tables

#### 1. User Table
Stores user account information and authentication data.

**Fields:**
- `id` (UUID): Primary key, auto-generated
- `email` (String): Unique email address
- `display_name` (String): User's display name
- `photo_url` (String): Profile photo URL
- `plan` (String): Subscription plan (default: "free")
- `created_at` (Timestamp): Account creation timestamp

**Relations:**
- `projects`: One-to-many relationship with Project table

#### 2. Project Table
Stores Flutter app projects created by users.

**Fields:**
- `id` (UUID): Primary key, auto-generated
- `user_id` (UUID): Foreign key to User table
- `name` (String): Project name
- `description` (String): Project description
- `status` (String): Project status (default: "initializing")
- `blueprint` (JSON): App architecture and structure
- `requirements` (JSON): User requirements and specifications
- `created_at` (Timestamp): Project creation timestamp
- `updated_at` (Timestamp): Last update timestamp

**Relations:**
- `user`: Many-to-one relationship with User table
- `files`: One-to-many relationship with GeneratedFile table

**Status Values:**
- `initializing`: Project is being created
- `generating`: Code generation in progress
- `completed`: Project is ready
- `failed`: Generation failed
- `archived`: Project archived

#### 3. GeneratedFile Table
Stores generated Flutter code files with vector embeddings for RAG.

**Fields:**
- `id` (UUID): Primary key, auto-generated
- `project_id` (UUID): Foreign key to Project table
- `path` (String): File path (e.g., "lib/main.dart")
- `content` (String): File content (code)
- `language` (String): Programming language (e.g., "dart", "yaml")
- `embedding` (Vector(768)): Vector embedding for RAG (from text-embedding-004)
- `created_at` (Timestamp): File creation timestamp

**Relations:**
- `project`: Many-to-one relationship with Project table

## Indexes

Performance indexes are automatically created:

1. **`idx_project_user_id`**: Index on `project.user_id` for fast user project queries
2. **`idx_project_status`**: Index on `project.status` for filtering by status
3. **`idx_generated_file_project_id`**: Index on `generated_file.project_id` for file lookups
4. **`idx_generated_file_embedding`**: pgvector IVFFlat index for fast similarity search (CRITICAL for RAG)

## Queries

### ListProjects
Get all projects for the authenticated user, ordered by creation date.

```graphql
query ListProjects {
  project_many(
    where: { user_id: { eq_expr: "request.auth.uid" } }
    orderBy: { created_at: DESC }
  ) {
    id
    name
    description
    status
    created_at
  }
}
```

### GetProject
Get a single project with all its generated files.

```graphql
query GetProject($projectId: UUID!) {
  project(id: $projectId) {
    id
    name
    description
    status
    blueprint
    requirements
    files {
      id
      path
      content
      language
    }
  }
}
```

### SearchSimilarCode (RAG)
Vector similarity search for finding similar code files.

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
    language
    similarity: embedding @distance(to: $embedding, metric: COSINE)
  }
}
```

## Mutations

### CreateProject
Create a new Flutter app project.

```graphql
mutation CreateProject($name: String!, $description: String) {
  project_insert(data: {
    user_id: { expr: "request.auth.uid" }
    name: $name
    description: $description
    status: "initializing"
  }) {
    id
    name
    status
  }
}
```

### UpdateProjectStatus
Update project status.

```graphql
mutation UpdateProjectStatus($projectId: UUID!, $status: String!) {
  project_update(
    id: $projectId
    data: { status: $status }
  ) {
    id
    status
  }
}
```

### SaveGeneratedFile
Save a generated code file with optional vector embedding.

```graphql
mutation SaveGeneratedFile(
  $projectId: UUID!
  $path: String!
  $content: String!
  $language: String!
  $embedding: Vector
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

## Authentication & Security

All queries and mutations use `@auth(level: USER)` for authentication.

**Security Rules:**
- Users can only access their own projects (`user_id: { eq_expr: "request.auth.uid" }`)
- All queries filter by authenticated user ID
- No public read/write access
- Vector search only returns files from user's own projects

## Vector Embeddings (RAG)

### Embedding Model
- **Model**: `text-embedding-004` (Google)
- **Dimensions**: 768
- **Metric**: COSINE similarity
- **Index**: IVFFlat with 100 lists

### Usage Flow
1. Generate embedding for user query using `text-embedding-004`
2. Query `SearchSimilarCode` with embedding vector
3. Retrieve similar code files ordered by similarity score
4. Use retrieved code as context for AI code generation

### Example: Generating Embedding

```typescript
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: 'text-embedding-004' });

const result = await model.embedContent('create login screen');
const embedding = result.embedding.values; // 768-dimensional vector
```

## SDK Generation

After deploying the schema, generate type-safe SDKs:

### TypeScript SDK (Next.js)

```bash
firebase dataconnect:sdk:generate \
  --connector=flutty-connector \
  --language=typescript \
  --output=web/lib/dataconnect
```

**Usage:**
```typescript
import { executeQuery } from 'firebase/data-connect';
import { getProject, createProject } from '@/lib/dataconnect';

// Type-safe query
const result = await executeQuery(getProject({ 
  projectId: 'xxx' 
}));
console.log(result.data.project.name); // TypeScript knows types!
```

### Dart SDK (Flutter)

```bash
firebase dataconnect:sdk:generate \
  --connector=flutty-connector \
  --language=dart \
  --output=mobile/lib/dataconnect
```

**Usage:**
```dart
import 'package:dataconnect/generated/dataconnect.dart';

final conn = FirebaseDataConnect.instance;

// Type-safe query
final result = await conn.getProject(projectId: projectId).execute();
print(result.data.project.name); // Dart knows types!
```

## Deployment

### Prerequisites
1. Firebase Data Connect instance created (`flutty-dc-sql`)
2. Firebase Data Connect backend created (`flutty-core`)
3. Firebase CLI installed and authenticated

### Deploy Schema

```bash
# Navigate to dataconnect directory
cd dataconnect

# Deploy schema
firebase dataconnect:deploy

# Verify deployment
firebase dataconnect:info
```

### Generate SDKs

```bash
# Generate TypeScript SDK
firebase dataconnect:sdk:generate \
  --connector=flutty-connector \
  --language=typescript \
  --output=../web/lib/dataconnect

# Generate Dart SDK
firebase dataconnect:sdk:generate \
  --connector=flutty-connector \
  --language=dart \
  --output=../mobile/lib/dataconnect
```

## Testing

### Test in Firebase Console

1. Navigate to Firebase Console > Data Connect > Query Editor
2. Run test queries:

```graphql
# Test user query
query {
  user_many {
    id
    email
    display_name
  }
}

# Test project query
query {
  project_many {
    id
    name
    status
  }
}
```

### Test with SDK

```typescript
// Test in Next.js
import { executeQuery } from 'firebase/data-connect';
import { listProjects } from '@/lib/dataconnect';

const result = await executeQuery(listProjects());
console.log(result.data.project_many);
```

## Performance Considerations

1. **Indexes**: All foreign keys and frequently filtered fields are indexed
2. **Vector Search**: IVFFlat index enables fast similarity search (milliseconds)
3. **JSON Fields**: Use JSON for flexible schema (blueprint, requirements)
4. **Pagination**: Use `limit` parameter for large result sets
5. **Caching**: Consider caching frequently accessed projects

## Migration Strategy

When schema changes:
1. Update `schema/schema.gql`
2. Deploy: `firebase dataconnect:deploy`
3. Regenerate SDKs
4. Update application code to match new schema

## Troubleshooting

### Schema Deployment Fails
- Check Firebase Data Connect instance is created
- Verify backend name matches `dataconnect.yaml`
- Check authentication: `firebase login`

### SDK Generation Fails
- Ensure schema is deployed first
- Check connector ID matches `dataconnect.yaml`
- Verify output directory exists

### Vector Search Slow
- Ensure IVFFlat index is created
- Check embedding dimensions match (768)
- Consider increasing `lists` parameter in index

## Next Steps

After schema deployment:
1. ✅ Generate TypeScript SDK for Next.js
2. ✅ Generate Dart SDK for Flutter
3. ✅ Integrate SDKs into applications
4. ✅ Implement RAG search functionality
5. ✅ Add more queries/mutations as needed

## References

- [Firebase Data Connect Documentation](https://firebase.google.com/docs/data-connect)
- [pgvector Documentation](https://github.com/pgvector/pgvector)
- [GraphQL Schema Reference](https://firebase.google.com/docs/data-connect/graphql-reference)

