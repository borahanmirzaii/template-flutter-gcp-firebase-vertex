# Database & Schema Agent Status

## Full Context

Implemented Firebase Data Connect schema per `agent-prompts/02-DATABASE-SCHEMA.md`:

**Completed:**
- ✅ Created `dataconnect/schema/schema.gql` with all types:
  - User (id: String for Firebase Auth compatibility)
  - Project (with status enum, blueprint, requirements)
  - GeneratedFile (with pgvector embedding for RAG)
- ✅ Created `dataconnect/queries.gql` with pagination:
  - ListProjects, GetProject, ListGeneratedFiles, SearchSimilarCode (RAG)
- ✅ Created `dataconnect/mutations.gql` with full CRUD:
  - CreateProject, UpdateProject, DeleteProject, CreateGeneratedFile, DeleteGeneratedFile
- ✅ Fixed User.id type (UUID → String to match Firebase Auth UIDs)
- ✅ Added cascade delete rules (Project deletion removes associated files)
- ✅ Configured pgvector for RAG embeddings (Vector(768) for text-embedding-004)
- ✅ Created `dataconnect/dataconnect.yaml` configuration
- ✅ Created deployment guide: `dataconnect/DEPLOYMENT.md`
- ✅ Created README with usage examples

**Not Done:**
- ❌ Schema not deployed to Firebase Data Connect
- ❌ Type-safe SDKs not generated (TypeScript for Next.js, Dart for Flutter)
- ❌ Database indexes not created
- ❌ RAG vector search not tested

**Files Modified:** 11 files (+2218 -409)

---

## Next Move

### Critical Priority: Deploy Schema & Generate SDKs (10 min)

```bash
# 1. Deploy schema to Firebase Data Connect
cd dataconnect
firebase dataconnect:sql:diff --project=gen-lang-client-0847021877
firebase dataconnect:sql:migrate --project=gen-lang-client-0847021877

# Verify deployment
firebase dataconnect:services:list --project=gen-lang-client-0847021877

# 2. Generate TypeScript SDK for Next.js
cd ../web
firebase dataconnect:sdk:generate --project=gen-lang-client-0847021877

# 3. Generate Dart SDK for Flutter
cd ../mobile
flutter pub run build_runner build --delete-conflicting-outputs

# 4. Verify SDK generation
# Check for generated files in:
# - web/lib/generated/
# - mobile/lib/generated/
```

**After SDKs are generated:**
- Update `web/lib/db/data-connect.ts` to use real generated SDK (currently has placeholder)
- Update `web/agents/rag/rag-agent.ts` to use real vector search query
- Test queries in Next.js app

**Status:** 🔴 BLOCKED - Requires Firebase Data Connect to be enabled in Firebase Console first (see DevOps agent)
