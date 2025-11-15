# Flutty Platform - Automation Guide
**What Can Be Automated vs Manual Work Required**

---

## ✅ Fully Automated (via `./setup-everything.sh`)

### 1. Authentication Verification ✅
**Tool:** Firebase CLI + gcloud CLI
**What it does:**
- Checks if Firebase CLI is authenticated
- Verifies gcloud project is set correctly
- Switches to correct Firebase project

**No manual work needed** - script handles everything

---

### 2. Firebase Web App Creation ✅
**Tool:** `firebase apps:create`
**What it does:**
- Creates Firebase Web App if it doesn't exist
- Fetches Firebase config (API key, auth domain, app ID, etc.)
- Automatically populates `.env.local`

**No manual work needed** - script handles everything

---

### 3. Environment File Creation ✅
**Tool:** Bash script
**What it does:**
- Creates `web/.env.local` with all environment variables
- Auto-fills Firebase config from Firebase CLI
- Sets project ID, region, and other constants

**No manual work needed** - script creates the file

**Note:** You still need to add:
- `GEMINI_API_KEY` (from AI Studio)
- `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` (from reCAPTCHA admin)

---

### 4. Security Rules Deployment ✅
**Tool:** `firebase deploy --only firestore:rules,storage:rules`
**What it does:**
- Deploys Firestore security rules
- Deploys Storage security rules

**Prerequisites:** Firestore and Storage must be enabled first (see manual steps)

---

### 5. Data Connect Schema Deployment ✅
**Tool:** `firebase dataconnect:sql:migrate`
**What it does:**
- Creates PostgreSQL database with pgvector
- Deploys schema (User, Project, GeneratedFile tables)
- Generates TypeScript SDK for queries/mutations

**Prerequisites:** Data Connect instance must be created first (see manual steps)

**Command:**
```bash
cd dataconnect
firebase dataconnect:sql:migrate --project=gen-lang-client-0847021877
firebase dataconnect:sdk:generate --project=gen-lang-client-0847021877
```

---

### 6. Dependencies Installation ✅
**Tool:** `npm install`
**What it does:**
- Installs all web dependencies
- Updates package-lock.json

**No manual work needed** - script handles everything

---

### 7. API Enablement ✅
**Tool:** `gcloud services enable`
**What it does:**
- Enables Firebase Data Connect API
- Enables other required GCP APIs (if needed)

**No manual work needed** - script handles everything

---

## ⚠️ Manual Work Required (Cannot Be Automated)

### 1. Firestore Database Creation ⚠️
**Why manual:** Firebase Console-only feature
**Time:** 2 minutes
**Steps:**
1. Go to: https://console.firebase.google.com/project/gen-lang-client-0847021877/firestore
2. Click "Create database"
3. Select **"Native mode"** (NOT Datastore mode)
4. Choose region: **us-central1**
5. Click "Enable"

**After enabling:**
```bash
firebase deploy --only firestore:rules
```

---

### 2. Firebase Storage Creation ⚠️
**Why manual:** Firebase Console-only feature
**Time:** 1 minute
**Steps:**
1. Go to: https://console.firebase.google.com/project/gen-lang-client-0847021877/storage
2. Click "Get started"
3. Use default bucket: `gen-lang-client-0847021877.appspot.com`
4. Click "Done"

**After enabling:**
```bash
firebase deploy --only storage:rules
```

---

### 3. Firebase Authentication Setup ⚠️
**Why manual:** Firebase Console-only feature
**Time:** 3 minutes
**Steps:**
1. Go to: https://console.firebase.google.com/project/gen-lang-client-0847021877/authentication/providers
2. Click "Email/Password" → Enable → Save
3. Click "Google" → Enable → Save
4. Configure OAuth consent screen if prompted

**No CLI equivalent available**

---

### 4. Firebase Data Connect Instance Creation ⚠️
**Why manual:** Firebase Console required for first setup
**Time:** 5 minutes (+ 5-10 min provisioning)
**Steps:**
1. Go to: https://console.firebase.google.com/project/gen-lang-client-0847021877/dataconnect
2. Click "Get started" or "Create instance"
3. Instance ID: **flutty-core**
4. Region: **us-central1**
5. Wait for provisioning (5-10 minutes)

**After instance is created:**
```bash
cd dataconnect
firebase dataconnect:sql:migrate --project=gen-lang-client-0847021877
firebase dataconnect:sdk:generate --project=gen-lang-client-0847021877
```

---

### 5. Gemini API Key ⚠️
**Why manual:** Requires Google AI Studio account
**Time:** 2 minutes
**Steps:**
1. Go to: https://aistudio.google.com/app/apikey
2. Sign in with your Google account
3. Click "Create API key"
4. Copy the key
5. Add to `web/.env.local`:
   ```bash
   GEMINI_API_KEY=your-actual-api-key-here
   ```

**Security:** For production, store in Secret Manager:
```bash
echo -n "your-api-key" | gcloud secrets create GEMINI_API_KEY --data-file=- --project=gen-lang-client-0847021877
```

---

### 6. reCAPTCHA Site Key ⚠️
**Why manual:** Requires reCAPTCHA admin setup
**Time:** 3 minutes
**Steps:**
1. Go to: https://www.google.com/recaptcha/admin
2. Click "+ Create"
3. Label: "Flutty Web Console"
4. Type: reCAPTCHA v3
5. Domains: Add your domain (or `localhost` for dev)
6. Copy the site key
7. Add to `web/.env.local`:
   ```bash
   NEXT_PUBLIC_RECAPTCHA_SITE_KEY=your-recaptcha-site-key
   ```

---

### 7. Service Account Key Download ⚠️
**Why manual:** Security - requires explicit download
**Time:** 2 minutes
**Steps:**
1. Go to: https://console.firebase.google.com/project/gen-lang-client-0847021877/settings/serviceaccounts/adminsdk
2. Click "Generate new private key"
3. Confirm download
4. Save as: `web/credentials/service-account.json`
5. Add to `.gitignore` (already there)
6. Set environment variable:
   ```bash
   export GOOGLE_APPLICATION_CREDENTIALS=$(pwd)/web/credentials/service-account.json
   ```

**Security:** Never commit this file to git!

---

### 8. App Check Setup (Optional but Recommended) ⚠️
**Why manual:** Firebase Console-only feature
**Time:** 5 minutes
**Steps:**
1. Go to: https://console.firebase.google.com/project/gen-lang-client-0847021877/appcheck
2. Click "Get started"
3. For Web:
   - Select "reCAPTCHA v3"
   - Use site key from step 6
4. For iOS:
   - Select "DeviceCheck"
5. For Android:
   - Select "Play Integrity API"

---

## 🚀 Complete Automation Workflow

### Option A: Run Everything in One Command
```bash
# Run the all-in-one script
./setup-everything.sh
```

**What this does:**
1. ✅ Verifies authentication
2. ✅ Creates Firebase web app
3. ✅ Generates `web/.env.local`
4. ✅ Deploys security rules (if services enabled)
5. ✅ Installs dependencies
6. ⚠️ Shows manual steps needed

**Time:** 2-3 minutes + manual steps (15-20 min)

---

### Option B: Step-by-Step Manual Control
```bash
# 1. Enable APIs
cd infrastructure/scripts
./1-enable-apis.sh

# 2. Create service accounts
./2-create-service-accounts.sh

# 3. Setup Firebase (checks status + guides manual steps)
./3-setup-firebase-automated.sh

# 4. Setup secrets
./6-setup-secrets.sh

# 5. Create .env.local manually
cd ../../web
cp ../.env.example .env.local
# Edit .env.local with actual values

# 6. Deploy Data Connect schema
cd ../dataconnect
firebase dataconnect:sql:migrate
firebase dataconnect:sdk:generate
```

---

## 📊 Automation Summary

| Task | Automated? | Tool | Time |
|------|-----------|------|------|
| Firebase CLI auth verification | ✅ Yes | `firebase projects:list` | 10 sec |
| Create Firebase web app | ✅ Yes | `firebase apps:create` | 30 sec |
| Generate `.env.local` | ✅ Yes | Bash script | 10 sec |
| Enable GCP APIs | ✅ Yes | `gcloud services enable` | 1 min |
| Deploy security rules | ✅ Yes | `firebase deploy` | 30 sec |
| Deploy Data Connect schema | ✅ Yes* | `firebase dataconnect:sql:migrate` | 2 min |
| Install dependencies | ✅ Yes | `npm install` | 1 min |
| **Create Firestore database** | ❌ Manual | Firebase Console | 2 min |
| **Create Storage bucket** | ❌ Manual | Firebase Console | 1 min |
| **Enable Authentication** | ❌ Manual | Firebase Console | 3 min |
| **Create Data Connect instance** | ❌ Manual | Firebase Console | 5 min + 10 min provisioning |
| **Get Gemini API key** | ❌ Manual | AI Studio | 2 min |
| **Get reCAPTCHA key** | ❌ Manual | reCAPTCHA admin | 3 min |
| **Download service account key** | ❌ Manual | Firebase Console | 2 min |

**Total Automated Time:** ~5 minutes
**Total Manual Time:** ~18 minutes + 10 min provisioning
**Overall Time:** ~33 minutes

\* Requires Data Connect instance to be created first

---

## 🎯 Recommended Workflow

### Phase 1: Run Automation Script (5 min)
```bash
./setup-everything.sh
```

This creates `.env.local` with as much auto-filled as possible.

### Phase 2: Complete Manual Steps (18 min)
Follow the script's output for manual steps:
1. Enable Firestore (2 min)
2. Enable Storage (1 min)
3. Enable Authentication (3 min)
4. Create Data Connect instance (5 min + wait 10 min)
5. Get Gemini API key (2 min)
6. Get reCAPTCHA key (3 min)
7. Download service account key (2 min)

### Phase 3: Deploy Schema (2 min)
```bash
cd dataconnect
firebase dataconnect:sql:migrate --project=gen-lang-client-0847021877
firebase dataconnect:sdk:generate --project=gen-lang-client-0847021877
```

### Phase 4: Test (5 min)
```bash
cd web
npm run build   # Should pass ✅
npm run dev     # Test locally
```

---

## 💡 Why Some Steps Are Manual

### Firebase Console-Only Features
Firebase restricts certain operations to the console for **security and UX reasons**:
- **Firestore/Storage creation** - Prevents accidental database creation
- **Authentication setup** - Requires OAuth consent screen setup
- **Data Connect instance** - Infrastructure provisioning requires approval

### External APIs
- **Gemini API** - Requires Google AI Studio account creation
- **reCAPTCHA** - Requires domain verification and approval

### Security Keys
- **Service account keys** - Intentionally manual to prevent automated key leaks

---

## 🔒 Security Best Practices

### Development
- ✅ Use `.env.local` for local development
- ✅ Never commit `.env.local` to git
- ✅ Use placeholder keys for testing

### Production
- ✅ Use Secret Manager for sensitive keys:
  ```bash
  gcloud secrets create GEMINI_API_KEY --data-file=- --project=gen-lang-client-0847021877
  ```
- ✅ Use service account keys with minimal permissions
- ✅ Rotate keys regularly
- ✅ Enable App Check for API protection

---

## 📝 Quick Reference

### Run Full Automation
```bash
./setup-everything.sh
```

### Check What's Enabled
```bash
firebase projects:list
firebase firestore:databases:list
firebase hosting:sites:list
gcloud services list --enabled | grep firebase
```

### Deploy Everything
```bash
firebase deploy --project=gen-lang-client-0847021877
```

### Deploy Specific Services
```bash
firebase deploy --only firestore:rules
firebase deploy --only storage:rules
firebase deploy --only functions
firebase deploy --only hosting
```

---

**Created:** 2025-11-15
**Last Updated:** 2025-11-15
**Project:** Flutty Platform (gen-lang-client-0847021877)
