# Firebase Services Setup Guide

**Project**: gen-lang-client-0847021877  
**Status**: Manual configuration required  
**Estimated Time**: 15-20 minutes

## Overview

Firebase services require manual configuration through the Firebase Console. This guide provides step-by-step instructions.

## Prerequisites

- ✅ Firebase project linked to GCP project
- ✅ Firebase CLI authenticated (`firebase login`)
- ✅ Project selected (`firebase use gen-lang-client-0847021877`)

## Step-by-Step Setup

### 1. Firebase Authentication (5 min)

**URL**: https://console.firebase.google.com/project/gen-lang-client-0847021877/authentication

1. Click **"Get started"** or navigate to Authentication
2. Go to **Sign-in method** tab
3. Enable **Email/Password**:
   - Click "Email/Password"
   - Toggle "Enable"
   - Click "Save"
4. Enable **Google**:
   - Click "Google"
   - Toggle "Enable"
   - Select support email
   - Click "Save"

**Verification**:
```bash
# Check auth providers
firebase auth:export users.json --project=gen-lang-client-0847021877
```

### 2. Firestore Database (5 min)

**URL**: https://console.firebase.google.com/project/gen-lang-client-0847021877/firestore

1. Click **"Create database"**
2. Select **"Start in production mode"** (Native mode)
3. Choose location: **us-central1**
4. Click **"Enable"**

**Collections to create** (after database is created):
- `/projects/{projectId}/realtime/status`
- `/projects/{projectId}/realtime/logs/{logId}`
- `/tenants/{tenantId}/presence/{userId}`
- `/notifications/{userId}/{notificationId}`

**Verification**:
```bash
# Check Firestore rules
firebase firestore:rules:get --project=gen-lang-client-0847021877
```

### 3. Firebase Storage (3 min)

**URL**: https://console.firebase.google.com/project/gen-lang-client-0847021877/storage

1. Click **"Get started"**
2. Review security rules (default is fine for now)
3. Select location: **us-central1**
4. Click **"Done"**

**Folder Structure** (will be created automatically):
- `apps/{projectId}/source.zip`
- `apps/{projectId}/builds/{platform}/{buildId}.*`
- `assets/{projectId}/images/{assetId}.png`

**Verification**:
```bash
# Check storage bucket
gsutil ls gs://gen-lang-client-0847021877.appspot.com
```

### 4. Firebase Hosting (3 min)

**URL**: https://console.firebase.google.com/project/gen-lang-client-0847021877/hosting

1. Click **"Get started"**
2. Click **"Add another site"** (if needed)
3. Site ID: **flutty-console**
4. Click **"Continue"**

**Or use CLI**:
```bash
firebase init hosting
# Select: Use an existing site
# Site: flutty-console
```

**Verification**:
```bash
firebase hosting:sites:list --project=gen-lang-client-0847021877
```

### 5. Firebase Data Connect (5 min)

**URL**: https://console.firebase.google.com/project/gen-lang-client-0847021877/data-connect

1. Click **"Get started"** or **"Create instance"**
2. Instance ID: **flutty-dc-sql**
3. Region: **us-central1**
4. Click **"Create"**
5. Wait for instance to be created (~2-3 minutes)
6. Create backend:
   - Backend name: **flutty-core**
   - Connect to instance: **flutty-dc-sql**
   - Click **"Create"**

**After instance is created**:
```bash
# Deploy schema
cd dataconnect
firebase dataconnect:deploy

# Verify
firebase dataconnect:info
```

### 6. Firebase App Check (3 min)

**URL**: https://console.firebase.google.com/project/gen-lang-client-0847021877/appcheck

1. Click **"Get started"**
2. For **Web apps**:
   - Click **"reCAPTCHA v3"**
   - Register site at https://www.google.com/recaptcha/admin
   - Enter Site Key and Secret Key
   - Click **"Save"**
3. For **iOS apps**:
   - Click **"DeviceCheck"**
   - Enter Apple Team ID
   - Click **"Save"**
4. For **Android apps**:
   - Click **"Play Integrity"**
   - Enter Package name
   - Click **"Save"**

**Note**: App Check can be configured later if reCAPTCHA keys are not ready.

## Verification Checklist

After completing all steps:

```bash
# 1. Verify Firebase project
firebase projects:list | grep gen-lang-client-0847021877

# 2. Verify Firestore
firebase firestore:databases:list --project=gen-lang-client-0847021877

# 3. Verify Storage
gsutil ls gs://gen-lang-client-0847021877.appspot.com

# 4. Verify Hosting
firebase hosting:sites:list --project=gen-lang-client-0847021877

# 5. Verify Data Connect
firebase dataconnect:info --project=gen-lang-client-0847021877

# 6. Check all services in Console
# Go to: https://console.firebase.google.com/project/gen-lang-client-0847021877/settings/overview
```

## Troubleshooting

### Authentication not working
- Check that Email/Password and Google providers are enabled
- Verify OAuth consent screen is configured in GCP Console

### Firestore location error
- Ensure location matches other services (us-central1)
- Check billing is enabled

### Data Connect not available
- Data Connect may require specific project settings
- Check if feature is available in your region
- May need to enable via GCP Console first

### Storage bucket not created
- Check that Storage API is enabled
- Verify service account has storage permissions

## Next Steps

After Firebase is configured:

1. ✅ Deploy Data Connect schema: `cd dataconnect && firebase dataconnect:deploy`
2. ✅ Generate SDKs: `firebase dataconnect:sdk:generate`
3. ✅ Update `.env` files with Firebase config
4. ✅ Test authentication in Next.js app
5. ✅ Test Firestore writes/reads
6. ✅ Deploy Cloud Run service

## Support

- Firebase Console: https://console.firebase.google.com/project/gen-lang-client-0847021877
- Firebase Docs: https://firebase.google.com/docs
- GCP Console: https://console.cloud.google.com/?project=gen-lang-client-0847021877

