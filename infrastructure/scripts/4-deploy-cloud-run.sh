#!/bin/bash

# Script 4: Deploy Cloud Run Services
# Purpose: Deploy the codegen service to Cloud Run
# Effect: Makes codegen service available for Flutter app generation
# Decision: Use Cloud Run for serverless codegen service with auto-scaling

set -e  # Exit on error

PROJECT_ID="gen-lang-client-0847021877"
REGION="us-central1"
SERVICE_NAME="flutty-codegen-svc"
IMAGE_NAME="gcr.io/${PROJECT_ID}/flutty-codegen:latest"
SERVICE_ACCOUNT="flutty-codegen@${PROJECT_ID}.iam.gserviceaccount.com"
BACKEND_SA="flutty-backend@${PROJECT_ID}.iam.gserviceaccount.com"

echo "🚀 Deploying Cloud Run Service: $SERVICE_NAME"
echo "=============================================="

# Check if service account exists
echo "📋 Verifying service account..."
if ! gcloud iam service-accounts describe "$SERVICE_ACCOUNT" --project="$PROJECT_ID" &>/dev/null; then
    echo "❌ Error: Service account $SERVICE_ACCOUNT not found"
    echo "👉 Please run 2-create-service-accounts.sh first"
    exit 1
fi

echo "✅ Service account verified: $SERVICE_ACCOUNT"

# Note: Image must be built first
echo ""
echo "⚠️  NOTE: Docker image must be built and pushed before deployment"
echo "   Image: $IMAGE_NAME"
echo ""
echo "   To build and push:"
echo "   docker build -t $IMAGE_NAME ./codegen-service"
echo "   docker push $IMAGE_NAME"
echo ""

read -p "Continue with deployment? (y/N) " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo "⏭️  Skipping deployment. Build image first, then re-run this script."
    exit 0
fi

echo ""
echo "🚀 Deploying Cloud Run service..."

gcloud run deploy "$SERVICE_NAME" \
    --image="$IMAGE_NAME" \
    --platform=managed \
    --region="$REGION" \
    --service-account="$SERVICE_ACCOUNT" \
    --cpu=4 \
    --memory=8Gi \
    --min-instances=0 \
    --max-instances=5 \
    --timeout=300s \
    --allow-unauthenticated=false \
    --project="$PROJECT_ID" || {
    echo "❌ Deployment failed. Make sure image exists: $IMAGE_NAME"
    exit 1
}

echo ""
echo "🔐 Granting backend service account permission to invoke..."

gcloud run services add-iam-policy-binding "$SERVICE_NAME" \
    --region="$REGION" \
    --member="serviceAccount:$BACKEND_SA" \
    --role="roles/run.invoker" \
    --project="$PROJECT_ID"

echo ""
echo "=============================================="
echo "✅ Cloud Run service deployed successfully!"
echo ""
echo "📋 Service details:"
gcloud run services describe "$SERVICE_NAME" \
    --region="$REGION" \
    --project="$PROJECT_ID" \
    --format="table(metadata.name,status.url,spec.template.spec.serviceAccountName,spec.template.spec.containers[0].resources.limits)"

echo ""
echo "✨ Phase 4 Complete: Cloud Run service deployed"
echo "👉 Next step: Run 5-setup-monitoring.sh"

