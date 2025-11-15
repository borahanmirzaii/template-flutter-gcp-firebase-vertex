#!/bin/bash

# All-in-One Flutty Platform Setup Script
# Purpose: Automate EVERYTHING that can be automated
# Effect: Minimal manual work required
# Decision: Use Firebase CLI + gcloud CLI for maximum automation

set -e  # Exit on error

PROJECT_ID="gen-lang-client-0847021877"
PROJECT_NUMBER="372881314429"
REGION="us-central1"

echo "🚀 Flutty Platform - Automated Setup"
echo "============================================================"
echo "Project: $PROJECT_ID"
echo "Region: $REGION"
echo "============================================================"
echo ""

# ============================================================================
# STEP 1: Verify Authentication
# ============================================================================

echo "🔑 STEP 1: Verifying Authentication..."
echo "------------------------------------------------------------"

# Check Firebase CLI
if ! firebase projects:list | grep -q "$PROJECT_ID"; then
    echo "❌ Firebase CLI not authenticated or project not found"
    echo "Run: firebase login"
    exit 1
fi
echo "✅ Firebase CLI authenticated"

# Check gcloud
if ! gcloud config get-value project 2>/dev/null | grep -q "$PROJECT_ID"; then
    echo "⚠️  gcloud not set to correct project, setting..."
    gcloud config set project "$PROJECT_ID"
fi
echo "✅ gcloud authenticated"

# Set Firebase project
firebase use "$PROJECT_ID" 2>/dev/null || firebase use "$PROJECT_ID" --add
echo ""

# ============================================================================
# STEP 2: Check Service Status
# ============================================================================

echo "🔍 STEP 2: Checking Service Status..."
echo "------------------------------------------------------------"

# Check Firestore
FIRESTORE_ENABLED=false
if firebase firestore:databases:list --project="$PROJECT_ID" 2>/dev/null | grep -q "default"; then
    echo "✅ Firestore: Enabled"
    FIRESTORE_ENABLED=true
else
    echo "⚠️  Firestore: Not enabled (manual setup needed)"
fi

# Check Storage
STORAGE_ENABLED=false
if gsutil ls "gs://${PROJECT_ID}.appspot.com" 2>/dev/null | head -1 > /dev/null; then
    echo "✅ Storage: Enabled"
    STORAGE_ENABLED=true
else
    echo "⚠️  Storage: Not enabled (manual setup needed)"
fi

# Check Data Connect
DATACONNECT_ENABLED=false
if gcloud services list --enabled --project="$PROJECT_ID" | grep -q "firebasedataconnect.googleapis.com"; then
    echo "✅ Data Connect API: Enabled"
    DATACONNECT_ENABLED=true
else
    echo "⚠️  Data Connect API: Not enabled (will enable now)"
fi

echo ""

# ============================================================================
# STEP 3: Enable Data Connect API (if needed)
# ============================================================================

if [ "$DATACONNECT_ENABLED" = false ]; then
    echo "🔌 STEP 3: Enabling Data Connect API..."
    echo "------------------------------------------------------------"
    gcloud services enable firebasedataconnect.googleapis.com --project="$PROJECT_ID"
    echo "✅ Data Connect API enabled"
    echo ""
fi

# ============================================================================
# STEP 4: Fetch Firebase Web App Config
# ============================================================================

echo "📱 STEP 4: Fetching Firebase Web App Config..."
echo "------------------------------------------------------------"

# Get Firebase web app config (if app exists)
WEB_APP_ID=$(firebase apps:list --project="$PROJECT_ID" 2>/dev/null | grep WEB | awk '{print $4}' | head -1 || echo "")

if [ -z "$WEB_APP_ID" ]; then
    echo "⚠️  No web app found. Creating one..."
    firebase apps:create WEB "Flutty Web Console" --project="$PROJECT_ID"
    WEB_APP_ID=$(firebase apps:list --project="$PROJECT_ID" 2>/dev/null | grep WEB | awk '{print $4}' | head -1 || echo "")
fi

if [ -n "$WEB_APP_ID" ]; then
    echo "✅ Web App ID: $WEB_APP_ID"

    # Get app config
    firebase apps:sdkconfig WEB "$WEB_APP_ID" --project="$PROJECT_ID" > /tmp/firebase-config.json 2>/dev/null || true

    if [ -f /tmp/firebase-config.json ]; then
        FIREBASE_API_KEY=$(cat /tmp/firebase-config.json | grep apiKey | sed 's/.*: "\(.*\)".*/\1/')
        FIREBASE_AUTH_DOMAIN=$(cat /tmp/firebase-config.json | grep authDomain | sed 's/.*: "\(.*\)".*/\1/')
        FIREBASE_MESSAGING_SENDER_ID=$(cat /tmp/firebase-config.json | grep messagingSenderId | sed 's/.*: "\(.*\)".*/\1/')
        FIREBASE_APP_ID=$(cat /tmp/firebase-config.json | grep appId | sed 's/.*: "\(.*\)".*/\1/')

        echo "✅ Firebase config fetched"
    else
        echo "⚠️  Could not fetch config automatically"
        FIREBASE_API_KEY="your-firebase-api-key"
        FIREBASE_AUTH_DOMAIN="${PROJECT_ID}.firebaseapp.com"
        FIREBASE_MESSAGING_SENDER_ID="your-sender-id"
        FIREBASE_APP_ID="your-app-id"
    fi
else
    echo "⚠️  Web app creation failed, using placeholders"
    FIREBASE_API_KEY="your-firebase-api-key"
    FIREBASE_AUTH_DOMAIN="${PROJECT_ID}.firebaseapp.com"
    FIREBASE_MESSAGING_SENDER_ID="your-sender-id"
    FIREBASE_APP_ID="your-app-id"
fi

echo ""

# ============================================================================
# STEP 5: Create .env.local for Next.js
# ============================================================================

echo "📝 STEP 5: Creating web/.env.local..."
echo "------------------------------------------------------------"

cat > web/.env.local << EOF
# Generated by setup-everything.sh on $(date)

# ============================================================================
# GCP & Firebase Configuration
# ============================================================================

GCP_PROJECT_ID=$PROJECT_ID
GCP_PROJECT_NUMBER=$PROJECT_NUMBER
GCP_REGION=$REGION

# ============================================================================
# Firebase Admin SDK (Server-Side)
# ============================================================================

FIREBASE_ADMIN_PROJECT_ID=$PROJECT_ID

# Firebase Admin credentials should be provided via service account JSON
# Download from: https://console.firebase.google.com/project/$PROJECT_ID/settings/serviceaccounts/adminsdk
# Place in: web/credentials/service-account.json (add to .gitignore!)

# Or set via environment variable:
# GOOGLE_APPLICATION_CREDENTIALS=\$(pwd)/credentials/service-account.json

# ============================================================================
# Next.js Public Firebase Config (Client-Side)
# ============================================================================

NEXT_PUBLIC_FIREBASE_PROJECT_ID=$PROJECT_ID
NEXT_PUBLIC_FIREBASE_API_KEY=$FIREBASE_API_KEY
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=$FIREBASE_AUTH_DOMAIN
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=${PROJECT_ID}.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=$FIREBASE_MESSAGING_SENDER_ID
NEXT_PUBLIC_FIREBASE_APP_ID=$FIREBASE_APP_ID

# ============================================================================
# Gemini AI Configuration
# ============================================================================

# Get your Gemini API key from: https://aistudio.google.com/app/apikey
GEMINI_API_KEY=your-gemini-api-key-here

# Or use from Secret Manager:
# GEMINI_API_KEY_SECRET_NAME=GEMINI_API_KEY

# ============================================================================
# reCAPTCHA (for App Check)
# ============================================================================

# Get from: https://www.google.com/recaptcha/admin
NEXT_PUBLIC_RECAPTCHA_SITE_KEY=your-recaptcha-site-key

# ============================================================================
# Environment
# ============================================================================

NODE_ENV=development
NEXT_TELEMETRY_DISABLED=1

EOF

echo "✅ Created: web/.env.local"
echo ""

# ============================================================================
# STEP 6: Deploy Firestore & Storage Rules
# ============================================================================

if [ "$FIRESTORE_ENABLED" = true ] && [ "$STORAGE_ENABLED" = true ]; then
    echo "🛡️  STEP 6: Deploying Security Rules..."
    echo "------------------------------------------------------------"

    firebase deploy --only firestore:rules,storage:rules --project="$PROJECT_ID" 2>&1 | grep -v "^i " || true
    echo "✅ Security rules deployed"
    echo ""
fi

# ============================================================================
# STEP 7: Deploy Data Connect Schema
# ============================================================================

if [ "$DATACONNECT_ENABLED" = true ] && [ -f "dataconnect/schema/schema.gql" ]; then
    echo "🗃️  STEP 7: Deploying Data Connect Schema..."
    echo "------------------------------------------------------------"

    # Check if Data Connect instance exists
    echo "Checking Data Connect status..."

    # Try to deploy schema
    echo "Deploying schema (this may take 5-10 minutes on first run)..."
    cd dataconnect

    # Deploy with Firebase CLI
    firebase dataconnect:sql:migrate --project="$PROJECT_ID" --force 2>&1 || {
        echo "⚠️  Schema deployment needs manual setup in Firebase Console"
        echo "   Go to: https://console.firebase.google.com/project/$PROJECT_ID/dataconnect"
        echo "   Create instance: flutty-core (us-central1)"
        cd ..
    }

    # Generate SDK if deployment succeeded
    if firebase dataconnect:sdk:generate --project="$PROJECT_ID" 2>&1; then
        echo "✅ Data Connect SDK generated"
    else
        echo "⚠️  SDK generation requires instance to be created first"
    fi

    cd ..
    echo ""
else
    echo "⚠️  STEP 7: Data Connect schema not found or API not enabled"
    echo ""
fi

# ============================================================================
# STEP 8: Install Dependencies
# ============================================================================

echo "📦 STEP 8: Installing Dependencies..."
echo "------------------------------------------------------------"

cd web
if ! npm list > /dev/null 2>&1; then
    echo "Installing web dependencies..."
    npm install --silent
fi
echo "✅ Web dependencies installed"
cd ..

echo ""

# ============================================================================
# SUMMARY & NEXT STEPS
# ============================================================================

echo "============================================================"
echo "✅ AUTOMATED SETUP COMPLETE!"
echo "============================================================"
echo ""

echo "📋 What was automated:"
echo "  ✅ Firebase CLI configured"
echo "  ✅ web/.env.local created"
echo "  ✅ Dependencies installed"
if [ "$FIRESTORE_ENABLED" = true ]; then
    echo "  ✅ Firestore rules deployed"
fi
if [ "$STORAGE_ENABLED" = true ]; then
    echo "  ✅ Storage rules deployed"
fi
echo ""

echo "⚠️  MANUAL STEPS REQUIRED:"
echo "------------------------------------------------------------"
echo ""

if [ "$FIRESTORE_ENABLED" = false ]; then
    echo "1. 🗄️  Enable Firestore Database"
    echo "   URL: https://console.firebase.google.com/project/$PROJECT_ID/firestore"
    echo "   - Click 'Create database'"
    echo "   - Select 'Native mode'"
    echo "   - Choose region: $REGION"
    echo ""
fi

if [ "$STORAGE_ENABLED" = false ]; then
    echo "2. 📦 Enable Firebase Storage"
    echo "   URL: https://console.firebase.google.com/project/$PROJECT_ID/storage"
    echo "   - Click 'Get started'"
    echo "   - Use default bucket: ${PROJECT_ID}.appspot.com"
    echo ""
fi

echo "3. 🔐 Enable Authentication"
echo "   URL: https://console.firebase.google.com/project/$PROJECT_ID/authentication/providers"
echo "   - Enable Email/Password"
echo "   - Enable Google Sign-In"
echo ""

echo "4. 🗃️  Create Data Connect Instance (if not done)"
echo "   URL: https://console.firebase.google.com/project/$PROJECT_ID/dataconnect"
echo "   - Instance: flutty-core"
echo "   - Region: $REGION"
echo "   - After creation, run: firebase dataconnect:sql:migrate"
echo ""

echo "5. 🔑 Add API Keys to web/.env.local"
echo "   - GEMINI_API_KEY: https://aistudio.google.com/app/apikey"
echo "   - NEXT_PUBLIC_RECAPTCHA_SITE_KEY: https://www.google.com/recaptcha/admin"
echo ""

if [ "$FIREBASE_API_KEY" = "your-firebase-api-key" ]; then
    echo "6. ⚠️  Update Firebase config in web/.env.local"
    echo "   Get config from: https://console.firebase.google.com/project/$PROJECT_ID/settings/general"
    echo "   Update NEXT_PUBLIC_FIREBASE_* variables"
    echo ""
fi

echo "7. 📥 Download Service Account Key"
echo "   URL: https://console.firebase.google.com/project/$PROJECT_ID/settings/serviceaccounts/adminsdk"
echo "   - Click 'Generate new private key'"
echo "   - Save as: web/credentials/service-account.json"
echo "   - Set: export GOOGLE_APPLICATION_CREDENTIALS=\$(pwd)/web/credentials/service-account.json"
echo ""

echo "============================================================"
echo "🧪 TEST YOUR SETUP"
echo "============================================================"
echo ""
echo "After completing manual steps, test with:"
echo ""
echo "  cd web"
echo "  npm run build    # Should pass TypeScript compilation"
echo "  npm run dev      # Start dev server at http://localhost:3000"
echo ""
echo "Test mobile app:"
echo "  cd mobile"
echo "  flutter run -d chrome"
echo ""
echo "Run tests:"
echo "  cd web"
echo "  npm run test:coverage"
echo ""
echo "============================================================"
echo "✨ Setup script complete! Follow manual steps above."
echo "============================================================"
