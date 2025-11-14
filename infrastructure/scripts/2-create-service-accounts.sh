#!/bin/bash

# Script 2: Create Service Accounts & IAM Roles
# Purpose: Create 3 service accounts with least-privilege IAM roles
# Effect: Enables secure service-to-service authentication
# Decision: Separate accounts for backend, codegen, and cloud build for security isolation

set -e  # Exit on error

PROJECT_ID="gen-lang-client-0847021877"
PROJECT_NUMBER="372881314429"

echo "🔐 Creating Service Accounts for project: $PROJECT_ID"
echo "===================================================="

# Function to grant IAM role
grant_role() {
    local member=$1
    local role=$2
    echo "  → Granting role: $role"
    gcloud projects add-iam-policy-binding "$PROJECT_ID" \
        --member="$member" \
        --role="$role" \
        --condition=None \
        --quiet || echo "  ⚠️  Role may already be granted: $role"
}

# 1. Backend Service Account
echo ""
echo "📦 Creating Backend Service Account..."
BACKEND_SA="flutty-backend@${PROJECT_ID}.iam.gserviceaccount.com"

if gcloud iam service-accounts describe "$BACKEND_SA" --project="$PROJECT_ID" &>/dev/null; then
    echo "  ℹ️  Service account already exists: $BACKEND_SA"
else
    gcloud iam service-accounts create flutty-backend \
        --display-name="Flutty Backend Service Account" \
        --description="Service account for Flutty backend services (Cloud Functions, Cloud Run)" \
        --project="$PROJECT_ID"
    echo "  ✅ Created: $BACKEND_SA"
fi

echo "  🔑 Granting IAM roles to backend service account..."
grant_role "serviceAccount:$BACKEND_SA" "roles/dataconnect.user"
grant_role "serviceAccount:$BACKEND_SA" "roles/datastore.user"
grant_role "serviceAccount:$BACKEND_SA" "roles/storage.objectAdmin"
grant_role "serviceAccount:$BACKEND_SA" "roles/aiplatform.user"
grant_role "serviceAccount:$BACKEND_SA" "roles/run.invoker"
grant_role "serviceAccount:$BACKEND_SA" "roles/secretmanager.secretAccessor"
grant_role "serviceAccount:$BACKEND_SA" "roles/cloudbuild.builds.editor"

# 2. Codegen Service Account
echo ""
echo "📦 Creating Codegen Service Account..."
CODEGEN_SA="flutty-codegen@${PROJECT_ID}.iam.gserviceaccount.com"

if gcloud iam service-accounts describe "$CODEGEN_SA" --project="$PROJECT_ID" &>/dev/null; then
    echo "  ℹ️  Service account already exists: $CODEGEN_SA"
else
    gcloud iam service-accounts create flutty-codegen \
        --display-name="Flutty Codegen Service Account" \
        --description="Service account for Flutter code generation service (Cloud Run)" \
        --project="$PROJECT_ID"
    echo "  ✅ Created: $CODEGEN_SA"
fi

echo "  🔑 Granting IAM roles to codegen service account..."
grant_role "serviceAccount:$CODEGEN_SA" "roles/storage.objectAdmin"
grant_role "serviceAccount:$CODEGEN_SA" "roles/source.writer"
grant_role "serviceAccount:$CODEGEN_SA" "roles/aiplatform.user"
grant_role "serviceAccount:$CODEGEN_SA" "roles/dataconnect.user"

# 3. Cloud Build Service Account
echo ""
echo "📦 Creating Cloud Build Service Account..."
CLOUDBUILD_SA="flutty-cloudbuild@${PROJECT_ID}.iam.gserviceaccount.com"

if gcloud iam service-accounts describe "$CLOUDBUILD_SA" --project="$PROJECT_ID" &>/dev/null; then
    echo "  ℹ️  Service account already exists: $CLOUDBUILD_SA"
else
    gcloud iam service-accounts create flutty-cloudbuild \
        --display-name="Flutty Cloud Build Service Account" \
        --description="Service account for Cloud Build pipeline (Flutter app building)" \
        --project="$PROJECT_ID"
    echo "  ✅ Created: $CLOUDBUILD_SA"
fi

echo "  🔑 Granting IAM roles to cloud build service account..."
grant_role "serviceAccount:$CLOUDBUILD_SA" "roles/run.admin"
grant_role "serviceAccount:$CLOUDBUILD_SA" "roles/storage.admin"
grant_role "serviceAccount:$CLOUDBUILD_SA" "roles/iam.serviceAccountUser"

echo ""
echo "===================================================="
echo "✅ All service accounts created successfully!"
echo ""
echo "📋 Listing service accounts..."
gcloud iam service-accounts list --project="$PROJECT_ID" --filter="email:flutty-*" --format="table(email,displayName)"

echo ""
echo "✨ Phase 2 Complete: Service accounts and IAM roles configured"
echo "👉 Next step: Run 3-setup-firebase.sh"

