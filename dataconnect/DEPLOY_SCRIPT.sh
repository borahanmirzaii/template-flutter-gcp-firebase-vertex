#!/bin/bash
# Database Schema Deployment Script
# Run this after PostgreSQL instance is created

set -e

echo "🚀 Deploying Flutty Database Schema..."

# Navigate to dataconnect directory
cd "$(dirname "$0")"

# Step 1: Setup database connection
echo "📊 Setting up database connection..."
firebase dataconnect:sql:setup flutty-core || {
    echo "⚠️  Setup failed - database may already be configured or instance doesn't exist"
    echo "   Continuing with migration..."
}

# Step 2: Migrate schema
echo "📝 Migrating schema to database..."
firebase dataconnect:sql:migrate flutty-core

# Step 3: Verify deployment
echo "✅ Verifying deployment..."
firebase dataconnect:services:list

# Step 4: Generate TypeScript SDK
echo "📦 Generating TypeScript SDK..."
cd ../web
firebase dataconnect:sdk:generate
echo "✅ TypeScript SDK generated in web/lib/dataconnect/"

# Step 5: Generate Dart SDK
echo "📦 Generating Dart SDK..."
cd ../mobile
firebase dataconnect:sdk:generate
echo "✅ Dart SDK generated in mobile/lib/dataconnect/"

echo ""
echo "🎉 Deployment complete!"
echo ""
echo "Next steps:"
echo "1. Verify SDKs in web/lib/dataconnect/ and mobile/lib/dataconnect/"
echo "2. Update web/lib/db/data-connect.ts to use generated SDK"
echo "3. Update web/agents/rag/rag-agent.ts to use vector search"
echo "4. Test queries in Firebase Console"

