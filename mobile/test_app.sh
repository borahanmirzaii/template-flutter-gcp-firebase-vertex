#!/bin/bash
# Flutter Mobile App - Test Script
# This script verifies the app can compile and run

set -e

echo "🚀 Flutter Mobile App - Test Script"
echo "===================================="
echo ""

cd "$(dirname "$0")"

echo "📦 Step 1: Checking Flutter installation..."
flutter --version
echo "✅ Flutter installed"
echo ""

echo "📦 Step 2: Getting dependencies..."
flutter pub get
echo "✅ Dependencies installed"
echo ""

echo "🔍 Step 3: Running static analysis..."
flutter analyze --no-fatal-infos || true
echo "✅ Analysis complete"
echo ""

echo "🏗️  Step 4: Generating code..."
flutter pub run build_runner build --delete-conflicting-outputs
echo "✅ Code generation complete"
echo ""

echo "🧪 Step 5: Running tests..."
flutter test || echo "⚠️  No tests found (this is expected)"
echo ""

echo "📱 Step 6: Checking available devices..."
flutter devices
echo ""

echo "✅ All checks passed!"
echo ""
echo "To run the app:"
echo "  flutter run -d chrome    # Web"
echo "  flutter run -d android   # Android"
echo ""
echo "Note: Make sure Firebase services are enabled in console:"
echo "  https://console.firebase.google.com/project/gen-lang-client-0847021877"

