#!/bin/bash

# Script 6: Setup Secret Manager
# Purpose: Create secrets in Secret Manager for API keys and credentials
# Effect: Enables secure storage of sensitive configuration
# Decision: Use Secret Manager instead of environment variables for security

set -e  # Exit on error

PROJECT_ID="gen-lang-client-0847021877"
BACKEND_SA="flutty-backend@${PROJECT_ID}.iam.gserviceaccount.com"

echo "🔐 Setting up Secret Manager for project: $PROJECT_ID"
echo "===================================================="

# Function to create secret if it doesn't exist
create_secret() {
    local secret_name=$1
    local placeholder_value=$2
    
    if gcloud secrets describe "$secret_name" --project="$PROJECT_ID" &>/dev/null; then
        echo "  ℹ️  Secret already exists: $secret_name"
    else
        echo "  📦 Creating secret: $secret_name"
        echo -n "$placeholder_value" | gcloud secrets create "$secret_name" \
            --data-file=- \
            --project="$PROJECT_ID" \
            --replication-policy="automatic" || {
            echo "  ⚠️  Failed to create secret: $secret_name"
            return 1
        }
        echo "  ✅ Created: $secret_name"
    fi
    
    # Grant access to backend service account
    echo "  🔑 Granting access to backend service account..."
    gcloud secrets add-iam-policy-binding "$secret_name" \
        --member="serviceAccount:$BACKEND_SA" \
        --role="roles/secretmanager.secretAccessor" \
        --project="$PROJECT_ID" 2>/dev/null || {
        echo "  ⚠️  Policy may already be granted"
    }
}

echo ""
echo "📋 Creating secrets..."

# Gemini API Key
create_secret "GEMINI_API_KEY" "PLACEHOLDER_REPLACE_WITH_ACTUAL_KEY"

# Google AI API Key (alternative to Vertex AI)
create_secret "GOOGLE_GENERATIVE_AI_API_KEY" "PLACEHOLDER_REPLACE_WITH_ACTUAL_KEY"

# reCAPTCHA Site Key (for App Check)
create_secret "RECAPTCHA_SITE_KEY" "PLACEHOLDER_REPLACE_WITH_ACTUAL_KEY"

# reCAPTCHA Secret Key
create_secret "RECAPTCHA_SECRET_KEY" "PLACEHOLDER_REPLACE_WITH_ACTUAL_KEY"

echo ""
echo "===================================================="
echo "✅ Secret Manager setup complete!"
echo ""
echo "⚠️  IMPORTANT: Update secrets with actual values:"
echo "   gcloud secrets versions add GEMINI_API_KEY --data-file=-"
echo ""
echo "📋 Listing secrets..."
gcloud secrets list --project="$PROJECT_ID" --filter="name:gemini OR name:google OR name:recaptcha"

echo ""
echo "✨ Secrets created with placeholder values"
echo "👉 Update secrets with actual API keys before deployment"

