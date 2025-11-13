# Flutty Infrastructure Setup Guide

## Overview

Complete checklist and configuration guide for setting up GCP and Firebase resources for Flutty production environment.

**Assumptions:**
- **Project ID**: `flutty-prod`
- **Region**: `europe-west1` (single region, consistent throughout)

---

## 1. Concrete GCP + Firebase Resources Checklist

### 1.1 Core Project & APIs

In GCP:

- [ ] Create **GCP project** `flutty-prod`
- [ ] Link to a **billing account**
- [ ] Enable APIs:
  - [ ] `firebase.googleapis.com`
  - [ ] `firestore.googleapis.com`
  - [ ] `sqladmin.googleapis.com` (Cloud SQL, for Data Connect)
  - [ ] `data.googleapis.com` (Data Connect backend)
  - [ ] `run.googleapis.com` (Cloud Run)
  - [ ] `cloudbuild.googleapis.com`
  - [ ] `cloudfunctions.googleapis.com` (for Gen2 / Functions Framework)
  - [ ] `aiplatform.googleapis.com` (Vertex AI)
  - [ ] `storage.googleapis.com` / `firebasestorage.googleapis.com`
  - [ ] `secretmanager.googleapis.com`
  - [ ] `monitoring.googleapis.com`, `logging.googleapis.com`

---

### 1.2 Firebase Setup

In Firebase console, attach the `flutty-prod` project and enable:

#### Firebase Auth

- [ ] **Firebase Auth** enabled
  - Providers:
    - [ ] Email/password
    - [ ] Google
    - [ ] (Optional) Apple, GitHub, etc.

#### Firestore

- [ ] **Firestore** enabled
  - Mode: Native
  - Location: `europe-west1`
  - Collections:
    - `/projects/{projectId}/realtime/status`
    - `/projects/{projectId}/realtime/logs/{logId}`
    - `/tenants/{tenantId}/presence/{userId}`
    - `/notifications/{userId}/{notificationId}`

#### Firebase Storage

- [ ] **Firebase Storage** enabled
  - Default bucket: `flutty-prod.appspot.com`
  - Folders:
    - `apps/{projectId}/source.zip`
    - `apps/{projectId}/builds/{platform}/{buildId}.*`
    - `assets/{projectId}/images/{assetId}.png`

#### Firebase Hosting

- [ ] **Firebase Hosting** enabled
  - Site: `flutty-console`
    - Used for: Next.js web console (static + SSR via Cloud Run / Functions proxy)

#### Firebase App Check

- [ ] **Firebase App Check** enabled
  - Providers:
    - [ ] reCAPTCHA v3 for Web
    - [ ] DeviceCheck / SafetyNet / Play Integrity for mobile
  - [ ] Enforce App Check on:
    - Firestore
    - Storage
    - Callable Functions

#### Firebase Data Connect

- [ ] **Firebase Data Connect** enabled
  - [ ] Create **PostgreSQL instance** (via wizard)
    - Instance ID: `flutty-dc-sql`
    - Region: `europe-west1`
  - [ ] Create Data Connect backend:
    - Backend name: `flutty-core`
    - Schema file: `schema/schema.gql`
  - [ ] Configure:
    - [ ] Connection to `flutty-dc-sql`
    - [ ] Migrations enabled
    - [ ] Auth level mapping (`USER` uses `request.auth.uid`)

---

### 1.3 Data Model (Data Connect)

Tables (from schema):
- `user`
- `project`
- `generated_file`
- (optional) `tenant`, `tenant_member`, `usage_event`, `build`

Indexes:
- [ ] `project.user_id`
- [ ] `project.status`
- [ ] `generated_file.project_id`
- [ ] `generated_file.embedding` (pgvector index)
- [ ] `tenant_member.tenant_id`, `tenant_member.user_id`

---

### 1.4 IAM & Service Accounts

Create service accounts:

#### 1. `flutty-backend@flutty-prod.iam.gserviceaccount.com`

Used by Cloud Run services & the Next.js backend.

Roles:
- `roles/dataconnect.user`
- `roles/datastore.user` (Firestore)
- `roles/storage.objectAdmin`
- `roles/aiplatform.user`
- `roles/run.invoker`
- `roles/secretmanager.secretAccessor`
- `roles/cloudbuild.builds.editor` (if triggering builds)

#### 2. `flutty-codegen@flutty-prod.iam.gserviceaccount.com`

Used by **codegen Cloud Run service**.

Roles:
- `roles/storage.objectAdmin`
- `roles/source.writer` (if pushing to repos)
- `roles/aiplatform.user` (if it calls AI directly)
- `roles/dataconnect.user`

#### 3. `flutty-cloudbuild@flutty-prod.iam.gserviceaccount.com`

(or reuse the default Cloud Build SA, but explicit is nicer)

Roles:
- `roles/run.admin`
- `roles/storage.admin`
- `roles/serviceaccount.user`

Also:
- [ ] Allow Firebase service agents to:
  - Access Cloud Run (`roles/run.invoker`)
  - Access Data Connect & SQL (`roles/dataconnect.user`, `roles/cloudsql.client`)

---

### 1.5 Cloud Run Functions (Gen2) / Firebase Functions

You'll have a **functions repo** (Node 20 + TypeScript) with:

- `generateApp` (HTTP callable / HTTPS)
  - Input: `{ prompt, userId }`
  - Orchestrates: calls Vercel AI SDK multi-agent workflow `generateFlutterApp`
- `getProjectStatus`
- `getBuildDownloadUrl`
- `webhooks/cloudBuildStatus`
- `onProjectCreated` (Firestore trigger) → kicks generation / codegen pipeline

Infra:
- [ ] Deploy as Firebase Functions (Gen2) with region `europe-west1`
- Config per function:
  - Memory: `512MiB–1GiB` depending on AI use
  - Timeout: 60–300s for AI flows
  - Concurrency: `80–100`
  - `maxInstances` tuned to cost (e.g. `5–10` initially)

---

### 1.6 Cloud Run Services

At minimum:

#### 1. `flutty-codegen-svc`

- Container with:
  - Flutter SDK
  - Dart
  - Any analyzer/formatting tools
- Endpoints:
  - `POST /generate-project` → returns ZIP path + metadata
  - `POST /lint` → analyze generated code
- CPU: 2–4 vCPU
- RAM: 4–8 GB
- Region: `europe-west1`
- Min instances: 0
- Max instances: 3–5 initially

#### 2. (Optional) `flutty-build-svc` (if not using Cloud Build directly)

- Similar to above but specialized for building artifacts.

---

### 1.7 Cloud Build

Cloud Build **triggers**:

- [ ] **`flutty-app-build`**:
  - Trigger: HTTP / PubSub (from Functions or Cloud Run)
  - Substitutions:
    - `_PROJECT_ID` (generated app ID)
    - `_PLATFORM` (`android`, `ios`, `web`)
  - Steps:
    - Install Flutter
    - Fetch source from Storage (ZIP)
    - Build artifacts
    - Upload artifacts back to Storage
    - Emit build status event (PubSub / Firestore / Functions call)

---

### 1.8 Vertex AI

Models to configure/use:
- [ ] `gemini-2.5-flash`
- [ ] `gemini-2.5-pro`
- [ ] `text-embedding-004`
- [ ] `imagen-3.0` (whatever the current GA image model ID is in 2025)

Set **quotas & budget alerts**:
- [ ] Request quota for X requests/min/model
- [ ] Set per-day or per-month budget alerts in Billing

---

### 1.9 Secrets

In **Secret Manager**:
- [ ] `FLUTTY_OPENAI_API_KEY` (if you go multi-LLM)
- [ ] `FLUTTY_GEMINI_API_KEY` / uses GCP SA normally
- [ ] `FLUTTY_NEXT_PUBLIC_SOMETHING` (if needed at build)
- [ ] Any external API keys (GitHub, CI integration, etc.)

Bind `roles/secretmanager.secretAccessor` only to:
- Cloud Run SAs
- Functions SAs

---

## 2. Terraform-like Pseudo Config

Not full-blown valid Terraform, but **close enough** to guide real infra code.

### 2.1 Project & APIs

```hcl
resource "google_project" "flutty" {
  project_id = "flutty-prod"
  name       = "Flutty Production"
  org_id     = var.org_id
  billing_account = var.billing_account_id
}

resource "google_project_service" "enabled_apis" {
  for_each = toset([
    "firebase.googleapis.com",
    "firestore.googleapis.com",
    "run.googleapis.com",
    "cloudbuild.googleapis.com",
    "cloudfunctions.googleapis.com",
    "aiplatform.googleapis.com",
    "secretmanager.googleapis.com",
    "sqladmin.googleapis.com",
    "storage.googleapis.com",
  ])

  project = google_project.flutty.project_id
  service = each.value
}
```

---

### 2.2 Service Accounts

```hcl
resource "google_service_account" "backend" {
  account_id   = "flutty-backend"
  display_name = "Flutty Backend"
  project      = google_project.flutty.project_id
}

resource "google_service_account" "codegen" {
  account_id   = "flutty-codegen"
  display_name = "Flutty Codegen Service"
  project      = google_project.flutty.project_id
}

resource "google_project_iam_member" "backend_roles" {
  for_each = toset([
    "roles/dataconnect.user",
    "roles/datastore.user",
    "roles/storage.objectAdmin",
    "roles/aiplatform.user",
    "roles/run.invoker",
    "roles/secretmanager.secretAccessor",
  ])

  project = google_project.flutty.project_id
  role    = each.value
  member  = "serviceAccount:${google_service_account.backend.email}"
}
```

---

### 2.3 Cloud Run Service (Codegen)

```hcl
resource "google_cloud_run_service" "codegen" {
  name     = "flutty-codegen-svc"
  location = "europe-west1"
  project  = google_project.flutty.project_id

  template {
    spec {
      containers {
        image = "eu.gcr.io/flutty-prod/flutty-codegen:latest"
        resources {
          limits = {
            cpu    = "4"
            memory = "8Gi"
          }
        }
        env {
          name  = "GOOGLE_CLOUD_PROJECT"
          value = google_project.flutty.project_id
        }
      }
      service_account_name = google_service_account.codegen.email
    }

    metadata {
      annotations = {
        "autoscaling.knative.dev/maxScale" = "5"
      }
    }
  }

  traffic {
    percent         = 100
    latest_revision = true
  }
}

resource "google_cloud_run_service_iam_member" "codegen_invoker" {
  location        = google_cloud_run_service.codegen.location
  project         = google_cloud_run_service.codegen.project
  service         = google_cloud_run_service.codegen.name
  role            = "roles/run.invoker"
  member          = "serviceAccount:${google_service_account.backend.email}"
}
```

---

### 2.4 Cloud Build Trigger (Simplified)

```hcl
resource "google_cloudbuild_trigger" "app_build" {
  project = google_project.flutty.project_id
  name    = "flutty-app-build"

  trigger_template {
    branch_name = "main"
    repo_name   = "flutty-generated-apps" # if using repo
  }

  substitutions = {
    "_PLATFORM"   = "android"
    "_PROJECT_ID" = "example-project-id"
  }

  filename = "cloudbuild.yaml"
}
```

---

### 2.5 Secret Manager (Example)

```hcl
resource "google_secret_manager_secret" "external_api_key" {
  project   = google_project.flutty.project_id
  secret_id = "EXTERNAL_API_KEY"

  replication {
    automatic = true
  }
}

resource "google_secret_manager_secret_version" "external_api_key_v1" {
  secret      = google_secret_manager_secret.external_api_key.id
  secret_data = var.external_api_key
}
```

---

## 3. Next Steps

Potential follow-up documentation:

- **Day 0 / Day 1 / Day 2 Infrastructure Plan**: Step-by-step guide on which pieces to create first, which can wait
- **Data Connect Schema & Auth Rules**: Full GraphQL schema with detailed auth mapping to `request.auth.uid` and roles
- **Complete Terraform Configuration**: Production-ready Terraform modules for all resources
- **CI/CD Pipeline Setup**: Cloud Build configuration for automated deployments

---

## Notes

- All resources use `europe-west1` region for consistency
- Service accounts follow least-privilege principle
- Secrets are managed through Secret Manager with proper IAM bindings
- Cloud Run services are configured for cost optimization (min instances: 0)
- Firebase App Check is enforced for security

---

## Status

**Ready for implementation.** Use this checklist and configuration as a guide for setting up the Flutty production infrastructure.

