#!/bin/bash

# Script 3: Automated Firebase Services Setup
# Purpose: Automate what can be automated and guide manual steps
# Effect: Sets up Firebase services with maximum automation
# Decision: Use Firebase CLI where possible, provide clear manual instructions

set -e  # Exit on error

PROJECT_ID="gen-lang-client-0847021877"

echo "🔥 Automated Firebase Services Setup for project: $PROJECT_ID"
echo "============================================================"

# Verify Firebase project
echo "📋 Verifying Firebase project..."
firebase use "$PROJECT_ID" 2>/dev/null || firebase use "$PROJECT_ID" --add

echo ""
echo "✅ Firebase CLI configured for project: $PROJECT_ID"
echo ""

# Check which services are already enabled
echo "🔍 Checking Firebase services status..."
echo ""

# Check Firestore
echo "📊 Checking Firestore..."
if firebase firestore:databases:list --project="$PROJECT_ID" 2>/dev/null | grep -q "default"; then
    echo "  ✅ Firestore is enabled"
    FIRESTORE_ENABLED=true
else
    echo "  ❌ Firestore not enabled - manual setup required"
    FIRESTORE_ENABLED=false
fi

# Check Storage
echo "📦 Checking Storage..."
if gsutil ls "gs://${PROJECT_ID}.appspot.com" 2>/dev/null | head -1 > /dev/null; then
    echo "  ✅ Storage bucket exists"
    STORAGE_ENABLED=true
else
    echo "  ❌ Storage not enabled - manual setup required"
    STORAGE_ENABLED=false
fi

# Check Hosting
echo "🌐 Checking Hosting..."
if firebase hosting:sites:list --project="$PROJECT_ID" 2>/dev/null | grep -q "."; then
    echo "  ✅ Hosting is configured"
    HOSTING_ENABLED=true
else
    echo "  ❌ Hosting not configured - can be automated"
    HOSTING_ENABLED=false
fi

echo ""
echo "============================================================"
echo "🚀 AUTOMATED SETUP"
echo "============================================================"
echo ""

# Deploy Firestore rules if Firestore is enabled
if [ "$FIRESTORE_ENABLED" = true ]; then
    echo "📝 Deploying Firestore rules..."
    firebase deploy --only firestore:rules --project="$PROJECT_ID" || echo "  ⚠️  Firestore rules deployment failed"
    echo ""
fi

# Deploy Storage rules if Storage is enabled
if [ "$STORAGE_ENABLED" = true ]; then
    echo "📝 Deploying Storage rules..."
    firebase deploy --only storage:rules --project="$PROJECT_ID" || echo "  ⚠️  Storage rules deployment failed"
    echo ""
fi

# Initialize Hosting if not enabled
if [ "$HOSTING_ENABLED" = false ]; then
    echo "🌐 Initializing Firebase Hosting..."
    echo "  ℹ️  This will create hosting site 'flutty-console'"
    firebase hosting:sites:create flutty-console --project="$PROJECT_ID" 2>/dev/null || echo "  ⚠️  Hosting site may already exist or needs manual setup"
    echo ""
fi

echo ""
echo "============================================================"
echo "📋 MANUAL SETUP REQUIRED"
echo "============================================================"
echo ""
echo "👉 Open Firebase Console: https://console.firebase.google.com/project/$PROJECT_ID"
echo ""

if [ "$FIRESTORE_ENABLED" = false ]; then
    echo "1. 🗄️  Firestore Database (REQUIRED)"
    echo "   - Go to: Firestore Database > Create database"
    echo "   - Mode: Native mode"
    echo "   - Location: us-central1"
    echo "   - After creation, run: firebase deploy --only firestore:rules"
    echo ""
fi

if [ "$STORAGE_ENABLED" = false ]; then
    echo "2. 📦 Firebase Storage (REQUIRED)"
    echo "   - Go to: Storage > Get started"
    echo "   - Default bucket: ${PROJECT_ID}.appspot.com"
    echo "   - After creation, run: firebase deploy --only storage:rules"
    echo ""
fi

echo "3. 🔐 Firebase Authentication (REQUIRED)"
echo "   - Go to: Authentication > Sign-in methods"
echo "   - Enable: Email/Password"
echo "   - Enable: Google"
echo ""

echo "4. 🗃️  Firebase Data Connect (REQUIRED)"
echo "   - Go to: Data Connect > Get started"
echo "   - Instance name: flutty-dc-sql"
echo "   - Region: us-central1"
echo "   - Backend: flutty-core"
echo "   - Note: Schema will be deployed by Database Engineer"
echo ""

echo "5. 🛡️  Firebase App Check (RECOMMENDED)"
echo "   - Go to: App Check > Get started"
echo "   - Providers:"
echo "     • reCAPTCHA v3 (for Web)"
echo "     • DeviceCheck (for iOS)"
echo "     • Play Integrity (for Android)"
echo ""

echo "============================================================"
echo "✅ Automated steps complete!"
echo ""
echo "After completing manual steps, verify with:"
echo "  firebase projects:list"
echo "  firebase firestore:databases:list"
echo "  firebase hosting:sites:list"
echo ""
echo "✨ Next: Deploy Firestore and Storage rules after services are enabled"

