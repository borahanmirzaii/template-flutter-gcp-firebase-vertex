#!/bin/bash

# Script 3: Setup Firebase Services
# Purpose: Configure Firebase services (Auth, Firestore, Storage, Hosting, Data Connect, App Check)
# Effect: Enables Firebase services for authentication, storage, and real-time features
# Decision: Use Firebase Console for manual setup (some services require UI configuration)

set -e  # Exit on error

PROJECT_ID="gen-lang-client-0847021877"

echo "🔥 Setting up Firebase Services for project: $PROJECT_ID"
echo "========================================================"

# Verify Firebase project
echo "📋 Verifying Firebase project..."
if ! firebase projects:list --json | grep -q "$PROJECT_ID"; then
    echo "⚠️  Firebase project not found in Firebase CLI"
    echo "🔧 Initializing Firebase..."
    firebase use "$PROJECT_ID" --add || firebase init
fi

echo ""
echo "========================================================"
echo "📝 MANUAL SETUP REQUIRED IN FIREBASE CONSOLE"
echo "========================================================"
echo ""
echo "Please complete these steps in Firebase Console:"
echo "👉 https://console.firebase.google.com/project/$PROJECT_ID"
echo ""
echo "1. 🔐 Firebase Authentication"
echo "   - Go to: Authentication > Sign-in methods"
echo "   - Enable: Email/Password"
echo "   - Enable: Google"
echo ""
echo "2. 🗄️  Firestore Database"
echo "   - Go to: Firestore Database > Create database"
echo "   - Mode: Native mode"
echo "   - Location: us-central1"
echo "   - Collections to create:"
echo "     • /projects/{projectId}/realtime/status"
echo "     • /projects/{projectId}/realtime/logs/{logId}"
echo "     • /tenants/{tenantId}/presence/{userId}"
echo "     • /notifications/{userId}/{notificationId}"
echo ""
echo "3. 📦 Firebase Storage"
echo "   - Go to: Storage > Get started"
echo "   - Default bucket: ${PROJECT_ID}.appspot.com"
echo "   - Folder structure:"
echo "     • apps/{projectId}/source.zip"
echo "     • apps/{projectId}/builds/{platform}/{buildId}.*"
echo "     • assets/{projectId}/images/{assetId}.png"
echo ""
echo "4. 🌐 Firebase Hosting"
echo "   - Go to: Hosting > Get started"
echo "   - Site name: flutty-console"
echo "   - Or run: firebase init hosting"
echo ""
echo "5. 🗃️  Firebase Data Connect"
echo "   - Go to: Data Connect > Get started"
echo "   - Instance name: flutty-dc-sql"
echo "   - Region: us-central1"
echo "   - Backend: flutty-core"
echo "   - Note: Schema will be created by Database Engineer"
echo ""
echo "6. 🛡️  Firebase App Check"
echo "   - Go to: App Check > Get started"
echo "   - Providers to enable:"
echo "     • reCAPTCHA v3 (for Web)"
echo "     • DeviceCheck (for iOS)"
echo "     • Play Integrity (for Android)"
echo ""
echo "========================================================"
echo "✅ After completing manual steps, run:"
echo "   firebase projects:list"
echo "   firebase use $PROJECT_ID"
echo ""
echo "✨ Phase 3 Complete: Firebase services configured"
echo "👉 Next step: Run 4-deploy-cloud-run.sh"

