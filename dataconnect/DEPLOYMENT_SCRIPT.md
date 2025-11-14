# Database Schema Deployment - Execution Plan

## Current Status

**Firebase CLI Version**: 14.25.0  
**Data Connect Commands**: Not available in current CLI version  
**Action Required**: Update Firebase CLI or use alternative deployment method

---

## Prerequisites Check

### 1. Update Firebase CLI (Required)

Firebase Data Connect requires Firebase CLI version 13.0.0 or higher with Data Connect extension:

```bash
# Update Firebase CLI
npm install -g firebase-tools@latest

# Verify version (should be 13.0.0+)
firebase --version

# Install Data Connect extension (if needed)
firebase ext:install firebase/firebase-data-connect
```

### 2. Enable Firebase Data Connect in Console

1. Go to [Firebase Console](https://console.firebase.google.com/project/gen-lang-client-0847021877)
2. Navigate to **Build** → **Data Connect**
3. Click **Get Started** or **Enable Data Connect**
4. Select region: **us-central1**
5. Create PostgreSQL instance: **flutty-dc-sql**

### 3. Initialize Data Connect in Project

```bash
cd /Users/nerd/projects/flutty-gcp-firebase-vertex-love

# Initialize Data Connect (if not already done)
firebase init dataconnect

# Select:
# - Project: gen-lang-client-0847021877
# - Location: us-central1
# - Service ID: flutty-core
# - Connector ID: flutty-connector
```

---

## Deployment Steps

### Step 1: Validate Schema

Once Data Connect commands are available:

```bash
cd dataconnect

# Validate schema syntax
firebase dataconnect:schema:validate --project=gen-lang-client-0847021877

# Or use GraphQL validator
npm install -g graphql-cli
graphql validate schema/schema.gql
```

### Step 2: Deploy Schema

```bash
# Deploy schema to Firebase Data Connect
firebase dataconnect:deploy --project=gen-lang-client-0847021877

# Expected output:
# ✔  Schema deployed successfully
# ✔  Service 'flutty-core' is active
# ✔  Connector 'flutty-connector' is ready
```

### Step 3: Verify Deployment

```bash
# List Data Connect services
firebase dataconnect:services:list --project=gen-lang-client-0847021877

# Get service info
firebase dataconnect:info --project=gen-lang-client-0847021877

# Expected: Should see 'flutty-core' service
```

### Step 4: Apply Migrations (Indexes)

```bash
# Connect to PostgreSQL instance
# Option 1: Using Cloud SQL Proxy
gcloud sql connect flutty-dc-sql --user=postgres

# Option 2: Direct connection (if IP whitelisted)
psql -h <INSTANCE_IP> -U postgres -d flutty-dc-sql

# Run migration
\i migrations/001_initial_indexes.sql

# Or using gcloud:
gcloud sql import sql flutty-dc-sql gs://<BUCKET>/migrations/001_initial_indexes.sql \
  --database=flutty-dc-sql
```

### Step 5: Generate TypeScript SDK

```bash
cd ../web

# Generate TypeScript SDK
firebase dataconnect:sdk:generate \
  --connector=flutty-connector \
  --language=typescript \
  --output=lib/dataconnect \
  --project=gen-lang-client-0847021877

# Expected: Files generated in web/lib/dataconnect/
# - index.ts
# - types.ts
# - queries.ts
# - mutations.ts
```

### Step 6: Generate Dart SDK

```bash
cd ../mobile

# Generate Dart SDK
firebase dataconnect:sdk:generate \
  --connector=flutty-connector \
  --language=dart \
  --output=lib/dataconnect \
  --project=gen-lang-client-0847021877

# Expected: Files generated in mobile/lib/dataconnect/
# - dataconnect.dart
# - types.dart
# - queries.dart
# - mutations.dart
```

---

## Alternative: Manual Deployment via Console

If CLI commands are not available, use Firebase Console:

### 1. Upload Schema via Console

1. Go to [Firebase Console](https://console.firebase.google.com/project/gen-lang-client-0847021877/data-connect)
2. Click **Create Service** or **Add Schema**
3. Service ID: `flutty-core`
4. Location: `us-central1`
5. Upload or paste schema from `dataconnect/schema/schema.gql`
6. Upload queries from `dataconnect/queries.gql`
7. Upload mutations from `dataconnect/mutations.gql`
8. Click **Deploy**

### 2. Download SDKs via Console

1. Navigate to **Data Connect** → **Connectors** → **flutty-connector**
2. Click **Download SDK**
3. Select language: **TypeScript** or **Dart**
4. Download and extract to appropriate directories

---

## Verification

### Test Queries in Console

1. Go to [Firebase Console](https://console.firebase.google.com/project/gen-lang-client-0847021877/data-connect)
2. Click **Query Editor**
3. Test query:

```graphql
query {
  getCurrentUser {
    id
    email
    plan
  }
}
```

### Test SDKs in Code

**TypeScript (Next.js)**:
```typescript
// web/lib/test-dataconnect.ts
import { executeQuery } from 'firebase/data-connect';
import { getCurrentUser } from './dataconnect';

async function test() {
  try {
    const result = await executeQuery(getCurrentUser());
    console.log('User:', result.data?.user);
  } catch (error) {
    console.error('Error:', error);
  }
}
```

**Dart (Flutter)**:
```dart
// mobile/lib/test_dataconnect.dart
import 'package:dataconnect/dataconnect.dart';

void test() async {
  try {
    final conn = FirebaseDataConnect.instance;
    final result = await conn.getCurrentUser().execute();
    print('User: ${result.data?.user?.email}');
  } catch (e) {
    print('Error: $e');
  }
}
```

---

## Troubleshooting

### Error: "Data Connect not enabled"
**Solution**: Enable Data Connect in Firebase Console first

### Error: "CLI commands not found"
**Solution**: Update Firebase CLI to latest version

### Error: "Schema validation failed"
**Solution**: Check GraphQL syntax, ensure all types are defined

### Error: "SDK generation failed"
**Solution**: Ensure schema is deployed first, verify connector ID

### Error: "Database connection failed"
**Solution**: Check PostgreSQL instance is running, verify connection settings

---

## Next Steps After Deployment

1. ✅ Update `web/lib/db/data-connect.ts` to use generated SDK
2. ✅ Update `web/agents/rag/rag-agent.ts` to use vector search query
3. ✅ Test all queries and mutations in Next.js app
4. ✅ Test all queries and mutations in Flutter app
5. ✅ Monitor performance in Firebase Console

---

## Status

**Current**: ⏳ Waiting for Firebase CLI update or Console deployment  
**Blocked By**: Firebase Data Connect CLI commands not available  
**Next Action**: Update Firebase CLI or deploy via Console

---

**Last Updated**: 2025-01-XX

