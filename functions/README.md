# Flutty Cloud Functions

Cloud Functions Gen2 for Flutty platform - handles app generation, status tracking, embeddings, and build webhooks.

## Setup

```bash
npm install
npm run build
```

## Functions

- **generateApp**: Main function to trigger app generation workflow
- **getProjectStatus**: Real-time project build status polling
- **generateEmbeddings**: RAG vector embedding generation
- **handleBuildComplete**: Webhook handler for Cloud Build completion

## Deployment

```bash
npm run deploy
# or
firebase deploy --only functions
```

## Development

```bash
npm run dev  # Watch mode for TypeScript compilation
```

## Environment

- **Project ID**: `gen-lang-client-0847021877`
- **Region**: `us-central1`
- **Runtime**: Node.js 20

