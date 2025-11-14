# Environment Variables Setup Guide

This guide will help you configure `.env.local` for the Flutty Next.js web console.

## Quick Start

```bash
# 1. Copy the example file
cp .env.example .env.local

# 2. Edit .env.local with your actual values
# Use your preferred editor (nano, vim, VS Code, etc.)
nano .env.local

# 3. Test the configuration
npm run dev
```

## Required Environment Variables

### 1. Firebase Configuration (Required)

**Where to get:**
1. Go to [Firebase Console](https://console.firebase.google.com/project/gen-lang-client-0847021877/settings/general)
2. Navigate to Project Settings > General
3. Scroll to "Your apps" section
4. Click the Web app (`</>`) icon or create a new web app
5. Copy the `firebaseConfig` object values

**Variables to set:**
```env
NEXT_PUBLIC_FIREBASE_API_KEY=AIza...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=gen-lang-client-0847021877.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=gen-lang-client-0847021877
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=gen-lang-client-0847021877.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abc123
```

### 2. Firebase Admin SDK (Required for API routes)

**Where to get:**
1. Go to [GCP Service Accounts](https://console.cloud.google.com/iam-admin/serviceaccounts?project=gen-lang-client-0847021877)
2. Create or select a service account
3. Click "Keys" tab > "Add Key" > "Create new key"
4. Choose JSON format and download
5. Extract `client_email` and `private_key` from the JSON file

**Variables to set:**
```env
FIREBASE_CLIENT_EMAIL=your-service-account@gen-lang-client-0847021877.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEvQI...\n-----END PRIVATE KEY-----\n"
```

**Important:** 
- Keep the `FIREBASE_PRIVATE_KEY` secure and never commit it to git
- The private key must be wrapped in quotes and include `\n` for newlines
- For production, consider using Google Cloud Secret Manager

### 3. Google AI (Gemini) API Key (Required for AI features)

**Where to get:**
1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Get API key"
4. Create a new API key or use existing one
5. Copy the API key

**Variables to set:**
```env
GOOGLE_GENERATIVE_AI_API_KEY=AIza...
```

### 4. Firebase App Check / reCAPTCHA (Recommended for security)

**Where to get:**
1. Go to [reCAPTCHA Admin Console](https://www.google.com/recaptcha/admin)
2. Click "Create" to create a new site
3. Choose "reCAPTCHA v3"
4. Add domains: `localhost` (for dev) and your production domain
5. Copy the Site Key

**Variables to set:**
```env
NEXT_PUBLIC_RECAPTCHA_SITE_KEY=6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI
```

### 5. GCP Configuration (Usually auto-detected)

These are usually the same as your Firebase project:

```env
GCP_PROJECT_ID=gen-lang-client-0847021877
GCP_REGION=us-central1
VERTEX_AI_PROJECT_ID=gen-lang-client-0847021877
VERTEX_AI_LOCATION=us-central1
```

## Optional Configuration

### Cloud Storage Buckets

If you're using custom storage buckets:

```env
STORAGE_BUCKET_APPS=gen-lang-client-0847021877-generated-apps
STORAGE_BUCKET_ASSETS=gen-lang-client-0847021877-assets
```

## Verification

After setting up `.env.local`, verify your configuration:

```bash
# Check that the file exists
ls -la .env.local

# Start the dev server (it will validate on startup)
npm run dev

# If you see errors, check:
# - All required variables are set
# - No typos in variable names
# - Private key is properly formatted with quotes and \n
```

## Troubleshooting

### "Firebase: Error (auth/configuration-not-found)"
- Make sure all `NEXT_PUBLIC_FIREBASE_*` variables are set
- Verify values match Firebase Console
- Restart the dev server after changes

### "Firebase Admin: Failed to initialize"
- Check `FIREBASE_CLIENT_EMAIL` matches service account email
- Verify `FIREBASE_PRIVATE_KEY` includes quotes and `\n` characters
- Ensure service account has proper permissions

### "Google AI API: Invalid API key"
- Verify `GOOGLE_GENERATIVE_AI_API_KEY` is correct
- Check API key hasn't expired or been revoked
- Ensure billing is enabled for your Google Cloud project

### "Module not found: Can't resolve '@google-cloud/vertexai'"
- Run `npm install` to install dependencies
- If issue persists, run `npm install @google-cloud/vertexai`

## Security Best Practices

1. **Never commit `.env.local`** - It's already in `.gitignore`
2. **Use different API keys for dev/prod** - Create separate keys for each environment
3. **Rotate keys regularly** - Update API keys every 90 days
4. **Use Secret Manager for production** - Consider Google Cloud Secret Manager
5. **Limit API key permissions** - Only grant necessary permissions

## Production Deployment

For production, set environment variables in your hosting platform:

- **Firebase Hosting**: Use Firebase Functions config
- **Vercel**: Use Vercel Dashboard > Settings > Environment Variables
- **Other platforms**: Set environment variables in your hosting provider's dashboard

```bash
# Example: Set production variables (don't use in actual commands, just reference)
firebase functions:config:set \
  firebase.project_id="gen-lang-client-0847021877" \
  google.ai.api_key="your-key"
```

## Need Help?

If you're stuck:
1. Check the `.env.example` file for all available options
2. Review Firebase Console and GCP Console for correct values
3. Verify all dependencies are installed: `npm install`
4. Check the build output for specific error messages

