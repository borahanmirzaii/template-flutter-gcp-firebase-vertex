#!/bin/bash

# Script 1: Enable Required GCP APIs
# Purpose: Enable all GCP APIs needed for Flutty infrastructure
# Effect: Makes GCP services available for use in the project
# Decision: Enable all APIs upfront to avoid permission issues during setup

set -e  # Exit on error

PROJECT_ID="gen-lang-client-0847021877"

echo "🚀 Enabling GCP APIs for project: $PROJECT_ID"
echo "================================================"

# Verify gcloud is configured
echo "📋 Verifying gcloud configuration..."
CURRENT_PROJECT=$(gcloud config get-value project 2>/dev/null || echo "")
if [ "$CURRENT_PROJECT" != "$PROJECT_ID" ]; then
    echo "⚠️  Current project is: $CURRENT_PROJECT"
    echo "🔧 Setting project to: $PROJECT_ID"
    gcloud config set project "$PROJECT_ID"
fi

echo ""
echo "✅ Enabling Firebase APIs..."
gcloud services enable firebase.googleapis.com --project="$PROJECT_ID"
gcloud services enable firestore.googleapis.com --project="$PROJECT_ID"
gcloud services enable firebasestorage.googleapis.com --project="$PROJECT_ID"

echo ""
echo "✅ Enabling Database APIs..."
gcloud services enable sqladmin.googleapis.com --project="$PROJECT_ID"
gcloud services enable data.googleapis.com --project="$PROJECT_ID"

echo ""
echo "✅ Enabling Compute APIs..."
gcloud services enable run.googleapis.com --project="$PROJECT_ID"
gcloud services enable cloudbuild.googleapis.com --project="$PROJECT_ID"
gcloud services enable cloudfunctions.googleapis.com --project="$PROJECT_ID"

echo ""
echo "✅ Enabling AI/ML APIs..."
gcloud services enable aiplatform.googleapis.com --project="$PROJECT_ID"

echo ""
echo "✅ Enabling Storage APIs..."
gcloud services enable storage.googleapis.com --project="$PROJECT_ID"

echo ""
echo "✅ Enabling Security APIs..."
gcloud services enable secretmanager.googleapis.com --project="$PROJECT_ID"

echo ""
echo "✅ Enabling Monitoring APIs..."
gcloud services enable monitoring.googleapis.com --project="$PROJECT_ID"
gcloud services enable logging.googleapis.com --project="$PROJECT_ID"

echo ""
echo "================================================"
echo "✅ All APIs enabled successfully!"
echo ""
echo "📋 Verifying enabled APIs..."
gcloud services list --enabled --project="$PROJECT_ID" --filter="state:ENABLED" --format="table(name,title)"

echo ""
echo "✨ Phase 1 Complete: All required GCP APIs are now enabled"
echo "👉 Next step: Run 2-create-service-accounts.sh"

