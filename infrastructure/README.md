# Flutty Infrastructure Setup Guide

Complete infrastructure setup scripts for Flutty platform on GCP and Firebase.

## Prerequisites

1. **GCP Project**: `gen-lang-client-0847021877`
2. **gcloud CLI**: Installed and authenticated
3. **Firebase CLI**: Installed (`npm install -g firebase-tools`)
4. **Permissions**: Owner or Editor role on GCP project

## Quick Start

Run scripts in order:

```bash
cd infrastructure/scripts
chmod +x *.sh

# Step 1: Enable all GCP APIs
./1-enable-apis.sh

# Step 2: Create service accounts
./2-create-service-accounts.sh

# Step 3: Setup Firebase (manual steps required)
./3-setup-firebase.sh

# Step 4: Deploy Cloud Run service
./4-deploy-cloud-run.sh

# Step 5: Setup monitoring
./5-setup-monitoring.sh
```

## Script Details

### 1. Enable APIs (`1-enable-apis.sh`)

**Purpose**: Enable all required GCP APIs

**APIs Enabled**:
- Firebase APIs (firebase, firestore, firebasestorage)
- Database APIs (sqladmin, data)
- Compute APIs (run, cloudbuild, cloudfunctions)
- AI/ML APIs (aiplatform)
- Storage APIs (storage)
- Security APIs (secretmanager)
- Monitoring APIs (monitoring, logging)

**Time**: ~2-3 minutes

### 2. Create Service Accounts (`2-create-service-accounts.sh`)

**Purpose**: Create 3 service accounts with proper IAM roles

**Service Accounts**:
1. **flutty-backend**: Backend services (Cloud Functions, Cloud Run)
   - Roles: dataconnect.user, datastore.user, storage.objectAdmin, aiplatform.user, run.invoker, secretmanager.secretAccessor, cloudbuild.builds.editor

2. **flutty-codegen**: Code generation service (Cloud Run)
   - Roles: storage.objectAdmin, source.writer, aiplatform.user, dataconnect.user

3. **flutty-cloudbuild**: Cloud Build pipeline
   - Roles: run.admin, storage.admin, iam.serviceAccountUser

**Time**: ~1-2 minutes

### 3. Setup Firebase (`3-setup-firebase.sh`)

**Purpose**: Configure Firebase services (requires manual steps)

**Services to Configure**:
1. **Firebase Authentication**: Enable Email/Password + Google
2. **Firestore**: Create database in Native mode (us-central1)
3. **Firebase Storage**: Enable default bucket
4. **Firebase Hosting**: Initialize hosting site
5. **Firebase Data Connect**: Create instance (flutty-dc-sql)
6. **Firebase App Check**: Enable providers (reCAPTCHA, DeviceCheck, Play Integrity)

**Time**: ~10-15 minutes (manual steps)

### 4. Deploy Cloud Run (`4-deploy-cloud-run.sh`)

**Purpose**: Deploy codegen service to Cloud Run

**Service Configuration**:
- Name: `flutty-codegen-svc`
- Region: `us-central1`
- CPU: 4
- Memory: 8Gi
- Min instances: 0
- Max instances: 5
- Timeout: 300s
- Authentication: Required (backend SA can invoke)

**Note**: Docker image must be built and pushed before deployment:
```bash
docker build -t gcr.io/gen-lang-client-0847021877/flutty-codegen:latest ./codegen-service
docker push gcr.io/gen-lang-client-0847021877/flutty-codegen:latest
```

**Time**: ~3-5 minutes

### 5. Setup Monitoring (`5-setup-monitoring.sh`)

**Purpose**: Configure monitoring and logging

**What it does**:
- Creates log storage bucket: `gen-lang-client-0847021877-logs`
- Creates logging sink: `flutty-logs`
- Configures log filtering for Cloud Run, Cloud Functions, Firebase
- Provides instructions for budget alerts

**Budget Alerts** (configure manually in GCP Console):
- $50/month - Warning
- $100/month - Warning
- $200/month - Warning
- $390/month - Critical (target cost for 10K users)

**Time**: ~1-2 minutes

## Cloud Build Configuration

The `cloudbuild.yaml` file configures automated Flutter app building:

**Usage**:
```bash
gcloud builds submit --config=cloudbuild.yaml \
  --substitutions=_PROJECT_ID=your-project-id,_PLATFORM=android
```

**Platforms**: `android`, `ios`, `web`

**Machine Type**: N1_HIGHCPU_8 (for faster builds)

**Timeout**: 20 minutes

## Verification

After running all scripts, verify setup:

```bash
# Check APIs
gcloud services list --enabled --project=gen-lang-client-0847021877

# Check service accounts
gcloud iam service-accounts list --project=gen-lang-client-0847021877 --filter="email:flutty-*"

# Check Cloud Run services
gcloud run services list --region=us-central1 --project=gen-lang-client-0847021877

# Check Firebase
firebase projects:list

# Check Cloud Build triggers
gcloud builds triggers list --project=gen-lang-client-0847021877

# Check secrets
gcloud secrets list --project=gen-lang-client-0847021877
```

## Environment Variables

See `.env.example` in project root for all required environment variables.

## Security Best Practices

- ✅ Least privilege IAM roles
- ✅ Service account authentication (no keys)
- ✅ Secret Manager for credentials
- ✅ Firebase App Check enabled
- ✅ Audit logging enabled
- ✅ Private Cloud Run services (no public access)

## Cost Optimization

- ✅ Cloud Run min instances = 0 (pay per use)
- ✅ Cloud Build only when needed
- ✅ Budget alerts configured
- ✅ Target: $390/month for 10K users

## Troubleshooting

### APIs not enabling
- Check billing is enabled on project
- Verify you have Owner/Editor role
- Wait a few minutes and retry

### Service account creation fails
- Ensure APIs are enabled first (run script 1)
- Check service account doesn't already exist

### Cloud Run deployment fails
- Verify Docker image exists: `gcloud container images list`
- Check service account has proper permissions
- Verify Cloud Run API is enabled

### Firebase setup issues
- Use Firebase Console for manual configuration
- Ensure Firebase project is linked to GCP project
- Check Firebase CLI is authenticated: `firebase login`

## Next Steps

After infrastructure setup:
1. ✅ Database Engineer can create Data Connect schema
2. ✅ Next.js Developer can start web console
3. ✅ Flutter Developer can start mobile app
4. ✅ AI Agent Developer can implement agents

## Support

For issues or questions:
- Check GCP Console: https://console.cloud.google.com
- Check Firebase Console: https://console.firebase.google.com
- Review logs: `gcloud logging read`

