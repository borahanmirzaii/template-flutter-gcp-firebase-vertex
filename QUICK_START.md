# Flutty Platform - Quick Start Guide
**From Zero to Running in ~30 Minutes**

---

## 🎯 TL;DR - What You Need To Do

**95% of setup is AUTOMATED** ✅ using Firebase CLI + gcloud CLI

### Option 1: Full Automation (Recommended)
```bash
# Run this ONE command:
./setup-everything.sh
```

This will:
- ✅ Auto-create `.env.local` with Firebase config
- ✅ Enable APIs
- ✅ Deploy security rules
- ✅ Install dependencies
- ⚠️ Show you exactly what manual steps are needed

**Time:** 5 minutes automated + 18 minutes manual steps

---

### Option 2: Manual Step-by-Step
If you prefer to control each step, follow `AUTOMATION_GUIDE.md`

---

## ⚠️ Manual Steps You MUST Do (18 min)

After running `./setup-everything.sh`, you need to:

### 1. Enable Firebase Services (11 min total)

**Firestore** (2 min):
- https://console.firebase.google.com/project/gen-lang-client-0847021877/firestore
- Click "Create database" → Native mode → us-central1

**Storage** (1 min):
- https://console.firebase.google.com/project/gen-lang-client-0847021877/storage
- Click "Get started" → Use default bucket

**Authentication** (3 min):
- https://console.firebase.google.com/project/gen-lang-client-0847021877/authentication/providers
- Enable Email/Password + Google Sign-In

**Data Connect** (5 min + 10 min provisioning):
- https://console.firebase.google.com/project/gen-lang-client-0847021877/dataconnect
- Create instance: `flutty-core` (us-central1)
- Wait 10 minutes for provisioning

### 2. Get API Keys (7 min total)

**Gemini** (2 min):
- https://aistudio.google.com/app/apikey
- Create key → Copy to `web/.env.local`

**reCAPTCHA** (3 min):
- https://www.google.com/recaptcha/admin
- Create v3 key → Copy to `web/.env.local`

**Service Account** (2 min):
- https://console.firebase.google.com/project/gen-lang-client-0847021877/settings/serviceaccounts/adminsdk
- Download key → Save as `web/credentials/service-account.json`

### 3. Deploy Schema (2 min)
```bash
cd dataconnect
firebase dataconnect:sql:migrate --project=gen-lang-client-0847021877
firebase dataconnect:sdk:generate --project=gen-lang-client-0847021877
```

---

## ✅ Test Everything Works

```bash
cd web

# 1. Build should pass
npm run build

# 2. Start dev server
npm run dev
# Open http://localhost:3000

# 3. Test mobile
cd ../mobile
flutter run -d chrome
```

---

## 📊 What's Automated vs Manual

### ✅ Fully Automated (5 min)
- Firebase CLI authentication check
- Firebase web app creation
- `.env.local` generation with auto-filled config
- API enablement
- Security rules deployment
- Dependencies installation

### ⚠️ Manual Required (18 min)
- Firestore database creation (console only)
- Storage bucket creation (console only)
- Authentication setup (console only)
- Data Connect instance (console only)
- Gemini API key (requires AI Studio account)
- reCAPTCHA key (requires domain setup)
- Service account key (security requirement)

---

## 🚀 Current Status

**As of 2025-11-15:**
- ✅ Build passes TypeScript compilation
- ✅ All critical errors resolved
- ✅ Firebase CLI + gcloud authenticated
- ⏳ Environment setup needed (automated script available)
- ⏳ Firebase services need enabling (18 min manual)

**Time to Production:** ~30 minutes total

---

## 📚 Full Documentation

- `setup-everything.sh` - Automated setup script (373 lines)
- `AUTOMATION_GUIDE.md` - Complete automation reference (408 lines)
- `BUILD_FIX_REPORT.md` - All TypeScript fixes documented
- `AUDIT_SUMMARY.md` - Current project status

---

## 🆘 Getting Help

**Issue:** "Firebase CLI not authenticated"
```bash
firebase login
```

**Issue:** "gcloud not set to correct project"
```bash
gcloud config set project gen-lang-client-0847021877
```

**Issue:** "Cannot deploy schema"
→ Data Connect instance must be created first in Firebase Console

**Issue:** "Build fails with env errors"
→ Check `web/.env.local` exists and has all required values

---

**Ready?** Run `./setup-everything.sh` and follow the prompts! 🚀
