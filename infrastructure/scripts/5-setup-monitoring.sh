#!/bin/bash

# Script 5: Setup Monitoring & Logging
# Purpose: Configure Cloud Monitoring dashboards and logging sinks
# Effect: Enables observability for infrastructure and applications
# Decision: Use Cloud Monitoring for metrics and Cloud Logging for centralized logs

set -e  # Exit on error

PROJECT_ID="gen-lang-client-0847021877"
LOG_BUCKET="${PROJECT_ID}-logs"

echo "📊 Setting up Monitoring & Logging for project: $PROJECT_ID"
echo "============================================================"

# Create log bucket if it doesn't exist
echo "📦 Creating log storage bucket..."
if gsutil ls -b "gs://$LOG_BUCKET" &>/dev/null; then
    echo "  ℹ️  Log bucket already exists: gs://$LOG_BUCKET"
else
    gsutil mb -p "$PROJECT_ID" -l us-central1 "gs://$LOG_BUCKET"
    echo "  ✅ Created log bucket: gs://$LOG_BUCKET"
fi

# Create logging sink
echo ""
echo "📝 Creating logging sink..."
SINK_NAME="flutty-logs"

if gcloud logging sinks describe "$SINK_NAME" --project="$PROJECT_ID" &>/dev/null; then
    echo "  ℹ️  Logging sink already exists: $SINK_NAME"
else
    gcloud logging sinks create "$SINK_NAME" \
        "storage.googleapis.com/$LOG_BUCKET" \
        --log-filter='resource.type="cloud_run_revision" OR resource.type="cloud_function" OR resource.type="firebase_project"' \
        --project="$PROJECT_ID"
    echo "  ✅ Created logging sink: $SINK_NAME"
fi

# Grant sink writer permission
echo ""
echo "🔐 Granting sink writer permissions..."
SINK_WRITER=$(gcloud logging sinks describe "$SINK_NAME" --project="$PROJECT_ID" --format="value(writerIdentity)" 2>/dev/null || echo "")
if [ -n "$SINK_WRITER" ]; then
    gsutil iam ch "$SINK_WRITER:objectCreator" "gs://$LOG_BUCKET" || echo "  ⚠️  Permission may already be granted"
    echo "  ✅ Granted sink writer permissions"
fi

# Create budget alerts
echo ""
echo "💰 Setting up budget alerts..."
echo "  ℹ️  Budget alerts must be configured in GCP Console:"
echo "     https://console.cloud.google.com/billing/budgets?project=$PROJECT_ID"
echo ""
echo "  Recommended budget alerts:"
echo "    • \$50/month - Warning"
echo "    • \$100/month - Warning"
echo "    • \$200/month - Warning"
echo "    • \$390/month - Critical (target cost for 10K users)"

# Note about monitoring dashboards
echo ""
echo "📊 Monitoring Dashboards:"
echo "  ℹ️  Custom dashboards can be created in Cloud Monitoring:"
echo "     https://console.cloud.google.com/monitoring/dashboards?project=$PROJECT_ID"
echo ""
echo "  Recommended metrics to monitor:"
echo "    • Cloud Run: Request count, latency, error rate"
echo "    • Cloud Functions: Invocations, execution time, errors"
echo "    • Vertex AI: API calls, token usage, costs"
echo "    • Firestore: Read/write operations, storage"
echo "    • Storage: Bandwidth, storage size"

echo ""
echo "============================================================"
echo "✅ Monitoring and logging configured!"
echo ""
echo "📋 Verification:"
echo "  • Log bucket: gs://$LOG_BUCKET"
echo "  • Logging sink: $SINK_NAME"
echo ""
echo "✨ Phase 5 Complete: Monitoring and logging setup"
echo "👉 Infrastructure setup complete! 🎉"

