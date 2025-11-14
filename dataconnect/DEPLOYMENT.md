# Database Schema Deployment Guide

## Prerequisites

Before deploying, ensure:
- [ ] Firebase CLI is installed: `npm install -g firebase-tools`
- [ ] You're logged in: `firebase login`
- [ ] Project is set: `firebase use gen-lang-client-0847021877`
- [ ] Firebase Data Connect is enabled in GCP Console
- [ ] PostgreSQL instance `flutty-dc-sql` exists

---

## Step 1: Validate Schema

Validate the GraphQL schema syntax:

```bash
cd dataconnect
firebase dataconnect:validate
```

**Expected**: No errors, schema is valid

---

## Step 2: Deploy Schema

Deploy the schema to Firebase Data Connect:

```bash
firebase dataconnect:deploy --project=gen-lang-client-0847021877
```

**Expected Output**:
```
✔  Schema deployed successfully
✔  Connector 'flutty-connector' is active
```

---

## Step 3: Verify Deployment

Check deployment status:

```bash
firebase dataconnect:info
```

**Expected**: Shows deployed schema, connector, and service details

---

## Step 4: Apply Migrations

Connect to PostgreSQL and apply indexes:

```bash
# Option 1: Using gcloud SQL proxy
gcloud sql connect flutty-dc-sql --user=postgres

# Option 2: Direct connection (if IP whitelisted)
psql -h <INSTANCE_IP> -U postgres -d flutty-dc-sql -f migrations/001_initial_indexes.sql
```

**Note**: Vector index should be created AFTER you have data (1000+ rows recommended)

---

## Step 5: Test Queries

Test in Firebase Console:

1. Navigate to: https://console.firebase.google.com/project/gen-lang-client-0847021877/data-connect
2. Click "Query Editor"
3. Test queries:

```graphql
# Test GetCurrentUser (requires auth)
query {
  getCurrentUser {
    id
    email
    plan
  }
}

# Test ListProjects (requires auth)
query {
  listProjects(limit: 10, offset: 0) {
    id
    name
    status
  }
}
```

---

## Step 6: Generate SDKs

### TypeScript SDK (Next.js)

```bash
firebase dataconnect:sdk:generate \
  --connector=flutty-connector \
  --language=typescript \
  --output=../web/lib/dataconnect
```

**Expected**: SDK files generated in `web/lib/dataconnect/`

### Dart SDK (Flutter)

```bash
firebase dataconnect:sdk:generate \
  --connector=flutty-connector \
  --language=dart \
  --output=../mobile/lib/dataconnect
```

**Expected**: SDK files generated in `mobile/lib/dataconnect/`

---

## Step 7: Verify SDKs

### TypeScript

```typescript
// web/lib/test-dataconnect.ts
import { executeQuery } from 'firebase/data-connect';
import { getCurrentUser } from './dataconnect';

async function test() {
  const result = await executeQuery(getCurrentUser());
  console.log('User:', result.data?.user);
}
```

### Dart

```dart
// mobile/lib/test_dataconnect.dart
import 'package:dataconnect/generated/dataconnect.dart';

void test() async {
  final conn = FirebaseDataConnect.instance;
  final result = await conn.getCurrentUser().execute();
  print('User: ${result.data?.user?.email}');
}
```

---

## Troubleshooting

### Error: "Schema validation failed"
**Solution**: Check GraphQL syntax, ensure all types are defined

### Error: "Connector not found"
**Solution**: Verify `dataconnect.yaml` has correct `connectorId`

### Error: "Database connection failed"
**Solution**: Check PostgreSQL instance is running and accessible

### Error: "SDK generation failed"
**Solution**: Ensure schema is deployed first, check connector ID matches

---

## Next Steps

After successful deployment:
1. ✅ Integrate SDKs into Next.js web console
2. ✅ Integrate SDKs into Flutter mobile app
3. ✅ Test all queries and mutations
4. ✅ Monitor performance in Firebase Console
5. ✅ Create vector index when data exists

---

**Status**: Ready for deployment

