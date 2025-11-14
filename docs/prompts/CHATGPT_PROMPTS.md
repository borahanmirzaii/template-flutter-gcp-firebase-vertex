# ChatGPT Max Prompts for Flutty Development

## Overview

Code generation and implementation prompts for ChatGPT Max to rapidly generate production-ready code during the 12-hour sprint.

---

## Project Structure Generation

### Complete Next.js 16 Project Structure

```
Context: Building Flutty web console - FULL PRODUCTION APP
Framework: Next.js 16.0 + React 19.0 + TypeScript 5.7+
UI: shadcn/ui + Tailwind CSS 4.0
State: Zustand 5.0 (UI) + TanStack Query 5.0 (Server)
Firebase: firebase 11.x (modular SDK)
Editor: Monaco Editor

Task: Generate COMPLETE Next.js 16 project structure with:

1. PROJECT STRUCTURE:
   - app/ directory (App Router)
     - (auth)/login/page.tsx
     - (auth)/signup/page.tsx
     - (dashboard)/dashboard/page.tsx
     - (dashboard)/projects/page.tsx
     - (dashboard)/projects/[id]/page.tsx
     - (dashboard)/projects/[id]/chat/page.tsx
     - (dashboard)/projects/[id]/code/page.tsx
     - (dashboard)/settings/page.tsx
     - (dashboard)/billing/page.tsx
     - api/ routes for all endpoints
   - components/ directory (all shadcn/ui components)
   - lib/ directory (utilities, Firebase config, AI SDK setup)
   - hooks/ directory (custom React hooks)
   - types/ directory (TypeScript types)
   - styles/ directory (global styles, Tailwind config)

2. CONFIGURATION FILES:
   - next.config.ts (with Turbopack, React Compiler)
   - tailwind.config.ts (with design tokens)
   - tsconfig.json (strict TypeScript)
   - package.json (all dependencies)
   - .env.example (environment variables)

3. CORE FILES:
   - lib/firebase.ts (Firebase initialization)
   - lib/ai.ts (Vercel AI SDK setup)
   - lib/dataconnect.ts (Firebase Data Connect client)
   - components/providers.tsx (React Query, Zustand providers)
   - app/layout.tsx (root layout with providers)

4. FEATURES:
   - Authentication (Firebase Auth)
   - Real-time updates (Firestore)
   - AI chat interface (Vercel AI SDK streaming)
   - Code editor (Monaco Editor)
   - File tree browser
   - Project management
   - Settings and billing

Requirements:
- Production-ready code structure
- TypeScript strict mode
- All imports and exports properly configured
- Environment variables properly typed
- Ready for immediate development

Generate complete file structure with placeholder implementations.
```

### Complete Flutter Project Structure

```
Context: Building Flutty mobile app - FULL PRODUCTION APP
Framework: Flutter 3.27.x + Dart 3.6.x
State: Riverpod 2.6.x
Navigation: GoRouter 14.x
Design: Material 3
Firebase: Firebase Data Connect SDK

Task: Generate COMPLETE Flutter project structure with:

1. PROJECT STRUCTURE:
   - lib/
     - main.dart
     - app.dart
     - core/ (theme, routes, constants)
     - features/
       - auth/ (login, signup)
       - projects/ (list, detail, create)
       - chat/ (chat interface)
       - code/ (code viewer)
       - profile/ (settings, billing)
     - shared/ (widgets, models, services)
     - providers/ (Riverpod providers)

2. CONFIGURATION:
   - pubspec.yaml (all dependencies)
   - analysis_options.yaml (linter rules)
   - android/ and ios/ configurations

3. CORE FILES:
   - Theme configuration (Material 3, light/dark)
   - Routing setup (GoRouter)
   - Firebase initialization
   - Data Connect client setup
   - Riverpod providers setup

4. FEATURES:
   - Authentication flow
   - Project management
   - Chat interface with streaming
   - Code viewer
   - Settings and profile

Requirements:
- Production-ready structure
- Riverpod state management patterns
- Material 3 theming
- Firebase Data Connect integration
- Ready for immediate development

Generate complete file structure with placeholder implementations.
```

---

## Code Generation

### Next.js API Route Generation

```
Context: Flutty web console - Next.js 16 API routes
Framework: Next.js 16 App Router
AI: Vercel AI SDK + Gemini 2.5

Task: Generate complete API route for [SPECIFIC ENDPOINT]:

Endpoint: /api/[endpoint-name]
Method: [GET/POST/PUT/DELETE]

Requirements:
1. TypeScript with proper types
2. Request validation (Zod schema)
3. Authentication check (Firebase Auth)
4. Error handling (try/catch, proper status codes)
5. Response formatting
6. Logging
7. Rate limiting (if needed)
8. CORS handling

Example for Requirements Agent:
- Input: { prompt: string, userId: string }
- Process: Call Gemini 2.5 Flash via Vercel AI SDK
- Output: Structured requirements JSON
- Stream: Real-time progress updates

Generate complete implementation with:
- Route handler
- Type definitions
- Validation schema
- Error handling
- Response types
```

### Flutter Widget Generation

```
Context: Flutty mobile app - Flutter 3.27.x
State: Riverpod 2.6.x
Design: Material 3

Task: Generate complete Flutter widget for [WIDGET NAME]:

Widget Type: [StatelessWidget/StatefulWidget/ConsumerWidget]
Purpose: [What the widget does]

Requirements:
1. Material 3 design
2. Riverpod state management (if needed)
3. Responsive design
4. Dark mode support
5. Error handling
6. Loading states
7. Accessibility
8. Proper widget structure

Example for Project Card:
- Display project name, description, status
- Tap to navigate to project detail
- Swipe actions (delete, share)
- Loading skeleton
- Error state

Generate complete widget with:
- Widget class
- State management (if StatefulWidget)
- Styling (Material 3)
- Error handling
- All states (loading, error, success)
```

### AI Agent Implementation

```
Context: Flutty AI agent - [AGENT NAME]
Framework: Vercel AI SDK
Model: [Gemini 2.5 Flash/Pro]
Purpose: [Agent's specific purpose]

Task: Generate complete agent implementation:

Requirements:
1. Agent class/module structure
2. System prompt definition
3. Vercel AI SDK integration
4. Tool/function calling (if needed)
5. Error handling and retries
6. Response validation
7. State management
8. Logging and monitoring

Example for Requirements Agent:
- Input: User prompt (natural language)
- Process: Extract structured requirements
- Output: JSON schema with features, constraints, preferences
- Tools: None (simple extraction)
- Error handling: Retry 3 times with exponential backoff

Generate complete implementation with:
- Agent class
- Prompt template
- Vercel AI SDK setup
- Error handling
- Response validation
- Type definitions
```

---

## Configuration Files

### Tailwind CSS 4.0 Configuration

```
Context: Flutty web console - Tailwind CSS 4.0 + shadcn/ui
Design System: [Reference design system from Figma]

Task: Generate complete tailwind.config.ts:

Requirements:
1. Design tokens from Figma (colors, spacing, typography, etc.)
2. shadcn/ui plugin configuration
3. Dark mode configuration
4. Custom utilities
5. Animation configuration
6. Container configuration

Include:
- All color tokens
- Typography scale
- Spacing scale
- Border radius
- Shadows
- Animations
- Dark mode variants

Generate complete Tailwind config ready for use.
```

### Firebase Configuration

```
Context: Flutty platform - Firebase setup
Services: Auth, Firestore, Storage, Data Connect, Hosting, App Check

Task: Generate complete Firebase configuration:

1. Firebase initialization (firebase.ts):
   - Auth setup
   - Firestore setup
   - Storage setup
   - Data Connect client
   - App Check setup

2. Environment variables:
   - All required Firebase config
   - API keys
   - Project IDs

3. Type definitions:
   - Firebase types
   - Data Connect types

4. Helper functions:
   - Auth helpers
   - Firestore helpers
   - Storage helpers
   - Data Connect helpers

Generate complete Firebase setup with proper TypeScript types.
```

### Cloud Build YAML

```
Context: Flutty build pipeline - Cloud Build for Flutter apps
Platforms: Android, iOS, Web
Source: ZIP from Storage
Output: Artifacts to Storage

Task: Generate complete cloudbuild.yaml:

Requirements:
1. Flutter SDK installation
2. Dependency installation
3. Android build (APK and AAB)
4. iOS build (IPA) with certificate handling
5. Web build
6. Artifact upload to Storage
7. Build status notifications
8. Error handling
9. Caching for faster builds

Generate complete Cloud Build configuration with:
- All build steps
- Substitutions
- Artifact handling
- Error handling
- Notifications
```

---

## Test Generation

### Test Suite Generation

```
Context: [Component/Feature/API] testing
Framework: [Jest/Vitest/Flutter Test]
Type: [Unit/Integration/E2E]

Task: Generate complete test suite:

Requirements:
1. Test setup and configuration
2. Unit tests for all functions/methods
3. Integration tests for workflows
4. Edge case coverage
5. Error scenario testing
6. Mock setup
7. Test utilities

Example for Requirements Agent:
- Test: Valid prompt extraction
- Test: Invalid prompt handling
- Test: Edge cases (empty, very long, special characters)
- Test: Error handling (API failures, timeouts)
- Test: Response validation

Generate complete test suite with:
- Test files
- Test cases
- Mocks
- Utilities
- Configuration
```

---

## Documentation Generation

### API Documentation

```
Context: Flutty API endpoints
Framework: Next.js 16 API routes

Task: Generate complete API documentation:

For each endpoint:
1. Endpoint URL and method
2. Request format (body, query params, headers)
3. Response format (success, error)
4. Authentication requirements
5. Rate limits
6. Example requests/responses
7. Error codes and meanings

Generate Markdown documentation ready for Notion or docs site.
```

---

## Usage Instructions

1. **Copy relevant prompt** for your code generation need
2. **Fill in specific details** (endpoint names, widget names, etc.)
3. **Add context** from Flutty documentation
4. **Paste into ChatGPT Max**
5. **Review generated code** for accuracy
6. **Refine** with follow-up prompts if needed
7. **Integrate** into Flutty codebase

---

## Best Practices

- **Be Specific**: Include exact requirements and context
- **Provide Examples**: Reference similar implementations
- **Iterate**: Refine generated code with follow-up prompts
- **Review**: Always review and test generated code
- **Document**: Add comments and documentation

---

**Status**: Ready for 12-hour sprint code generation

