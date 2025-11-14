# Agent 7: Testing & Quality Assurance

**Role**: QA Engineer & DevOps Specialist
**Phase**: 4 (Quality Assurance)
**Duration**: 2 hours
**Dependencies**: All previous agents (1-6) must be complete

---

## What is Flutty?

Flutty is an AI-powered platform that generates complete Flutter mobile applications from natural language descriptions. Users describe their app idea in a chat interface, and Flutty's 13 specialized AI agents collaboratively design, architect, code, test, and deploy a production-ready Flutter app with backend infrastructure.

**Key Features:**
- Natural language to Flutter app generation
- Multi-agent AI system (13 specialized agents)
- Real-time code generation with streaming
- RAG-powered code reuse from existing projects
- Automatic backend API generation
- One-click deployment to Firebase

---

## Technology Stack

### Frontend Testing
- **Next.js 16**: React 19, TypeScript 5.7+
- **Vitest**: 2.x (unit tests, faster than Jest)
- **React Testing Library**: 16.x (component tests)
- **Playwright**: 1.50.x (E2E tests)

### Backend Testing
- **Jest**: 29.x (Cloud Functions)
- **Supertest**: 7.x (API endpoint tests)
- **Firebase Emulators**: Local testing

### Mobile Testing
- **Flutter Test**: Built-in testing framework
- **Mockito**: 5.x (mocking)
- **Integration Test**: Widget & integration tests

### Code Quality
- **ESLint**: 9.x (JavaScript/TypeScript linting)
- **Prettier**: 3.x (code formatting)
- **dart analyze**: Flutter static analysis

### CI/CD
- **GitHub Actions**: Automated workflows
- **Cloud Build**: Production deployments
- **Firebase Hosting**: Automated web deploys

---

## Your Responsibilities

Create comprehensive testing and quality assurance infrastructure:

1. **Unit Tests** (70% coverage minimum)
   - Next.js components and utilities
   - Cloud Functions business logic
   - Flutter widgets and services

2. **Integration Tests** (20% coverage)
   - API endpoint integration
   - Firebase service integration
   - Database operations

3. **E2E Tests** (10% coverage)
   - Critical user journeys (signup, chat, generate)
   - Cross-browser testing
   - Mobile app flows

4. **Code Quality**
   - Linters configured
   - Formatters configured
   - Pre-commit hooks

5. **CI/CD Pipeline**
   - Automated testing on PR
   - Automated deployment on merge
   - Test coverage reporting

---

## Project Structure

```
flutty-gcp-firebase-vertex-love/
├── web/                                # Next.js testing
│   ├── __tests__/
│   │   ├── unit/
│   │   │   ├── components/
│   │   │   │   ├── ChatInterface.test.tsx
│   │   │   │   └── ProjectCard.test.tsx
│   │   │   └── lib/
│   │   │       └── utils.test.ts
│   │   └── integration/
│   │       ├── api/
│   │       │   ├── chat.test.ts
│   │       │   └── projects.test.ts
│   │       └── firebase/
│   │           └── auth.test.ts
│   ├── e2e/
│   │   ├── auth.spec.ts
│   │   ├── chat.spec.ts
│   │   └── generation.spec.ts
│   ├── vitest.config.ts
│   ├── playwright.config.ts
│   └── .eslintrc.js
│
├── mobile/                             # Flutter testing
│   ├── test/
│   │   ├── unit/
│   │   │   ├── models/
│   │   │   └── services/
│   │   ├── widget/
│   │   │   ├── chat_screen_test.dart
│   │   │   └── project_card_test.dart
│   │   └── integration/
│   │       └── app_test.dart
│   └── analysis_options.yaml
│
├── functions/                          # Cloud Functions testing
│   ├── __tests__/
│   │   ├── unit/
│   │   │   ├── triggers/
│   │   │   │   ├── generateApp.test.ts
│   │   │   │   └── getProjectStatus.test.ts
│   │   │   └── services/
│   │   │       └── vertexAI.test.ts
│   │   └── integration/
│   │       └── functions.test.ts
│   └── jest.config.js
│
├── .github/
│   └── workflows/
│       ├── test.yml                    # Run tests on PR
│       ├── deploy-web.yml              # Deploy Next.js
│       └── deploy-functions.yml        # Deploy Cloud Functions
│
├── .husky/                             # Git hooks
│   ├── pre-commit
│   └── pre-push
│
├── .eslintrc.js                        # Root ESLint config
├── .prettierrc                         # Root Prettier config
└── .editorconfig                       # Editor config
```

---

## Deliverables

### 1. Next.js Testing Setup

**File: `web/vitest.config.ts`**
```typescript
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./vitest.setup.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html', 'lcov'],
      exclude: [
        'node_modules/',
        '__tests__/',
        '*.config.ts',
        '.next/',
      ],
      thresholds: {
        lines: 70,
        functions: 70,
        branches: 70,
        statements: 70,
      },
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './'),
    },
  },
});
```

**File: `web/vitest.setup.ts`**
```typescript
import '@testing-library/jest-dom';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

// Cleanup after each test
afterEach(() => {
  cleanup();
});

// Mock Next.js router
vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    back: vi.fn(),
  }),
  usePathname: () => '/',
  useSearchParams: () => new URLSearchParams(),
}));

// Mock Firebase
vi.mock('firebase/app', () => ({
  initializeApp: vi.fn(),
  getApps: vi.fn(() => []),
}));

vi.mock('firebase/auth', () => ({
  getAuth: vi.fn(),
  onAuthStateChanged: vi.fn(),
}));
```

---

**File: `web/__tests__/unit/components/ChatInterface.test.tsx`**
```typescript
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ChatInterface from '@/components/ChatInterface';

describe('ChatInterface', () => {
  it('renders chat input and send button', () => {
    render(<ChatInterface projectId="test-123" />);

    expect(screen.getByPlaceholderText(/describe your app/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /send/i })).toBeInTheDocument();
  });

  it('sends message when form is submitted', async () => {
    const onSendMessage = vi.fn();
    render(<ChatInterface projectId="test-123" onSendMessage={onSendMessage} />);

    const input = screen.getByPlaceholderText(/describe your app/i);
    const sendButton = screen.getByRole('button', { name: /send/i });

    fireEvent.change(input, { target: { value: 'Create a todo app' } });
    fireEvent.click(sendButton);

    await waitFor(() => {
      expect(onSendMessage).toHaveBeenCalledWith('Create a todo app');
    });
  });

  it('disables send button when input is empty', () => {
    render(<ChatInterface projectId="test-123" />);

    const sendButton = screen.getByRole('button', { name: /send/i });
    expect(sendButton).toBeDisabled();
  });

  it('displays streaming messages', async () => {
    render(<ChatInterface projectId="test-123" initialMessages={[
      { role: 'user', content: 'Hello' },
      { role: 'assistant', content: 'Hi there!' },
    ]} />);

    expect(screen.getByText('Hello')).toBeInTheDocument();
    expect(screen.getByText('Hi there!')).toBeInTheDocument();
  });
});
```

---

**File: `web/__tests__/integration/api/chat.test.ts`**
```typescript
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { POST } from '@/app/api/chat/route';
import { NextRequest } from 'next/server';

describe('Chat API', () => {
  it('returns streaming response for valid request', async () => {
    const request = new NextRequest('http://localhost:3000/api/chat', {
      method: 'POST',
      body: JSON.stringify({
        messages: [{ role: 'user', content: 'Create a todo app' }],
        projectId: 'test-123',
      }),
    });

    const response = await POST(request);

    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toContain('text/plain');
  });

  it('returns error for invalid request', async () => {
    const request = new NextRequest('http://localhost:3000/api/chat', {
      method: 'POST',
      body: JSON.stringify({}),
    });

    const response = await POST(request);

    expect(response.status).toBe(500);
  });
});
```

---

**File: `web/playwright.config.ts`**
```typescript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  },
});
```

---

**File: `web/e2e/chat.spec.ts`**
```typescript
import { test, expect } from '@playwright/test';

test.describe('Chat Flow', () => {
  test.beforeEach(async ({ page }) => {
    // Login before each test
    await page.goto('/login');
    await page.fill('input[name="email"]', 'test@example.com');
    await page.fill('input[name="password"]', 'password123');
    await page.click('button[type="submit"]');
    await page.waitForURL('/dashboard');
  });

  test('user can send message and receive AI response', async ({ page }) => {
    await page.goto('/chat/test-project');

    // Type message
    await page.fill('textarea[placeholder*="Describe your app"]', 'Create a todo app');

    // Send message
    await page.click('button:has-text("Send")');

    // Wait for AI response to appear
    await page.waitForSelector('[data-role="assistant"]', { timeout: 10000 });

    // Verify response exists
    const response = await page.locator('[data-role="assistant"]').textContent();
    expect(response).toBeTruthy();
    expect(response!.length).toBeGreaterThan(0);
  });

  test('user can start app generation', async ({ page }) => {
    await page.goto('/chat/test-project');

    // Send generation request
    await page.fill('textarea', 'Create a todo app with Firebase backend');
    await page.click('button:has-text("Send")');

    // Wait for AI response
    await page.waitForSelector('[data-role="assistant"]');

    // Click generate button
    await page.click('button:has-text("Generate App")');

    // Verify generation started
    await expect(page.locator('text=Generating')).toBeVisible({ timeout: 5000 });
  });
});
```

---

### 2. Cloud Functions Testing

**File: `functions/jest.config.js`**
```javascript
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/src', '<rootDir>/__tests__'],
  testMatch: ['**/__tests__/**/*.test.ts'],
  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/index.ts',
  ],
  coverageThresholds: {
    global: {
      lines: 70,
      functions: 70,
      branches: 70,
      statements: 70,
    },
  },
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
};
```

---

**File: `functions/__tests__/unit/triggers/generateApp.test.ts`**
```typescript
import { generateApp } from '../../../src/triggers/generateApp';
import { getFirestore } from 'firebase-admin/firestore';
import { orchestrateAgents } from '../../../src/lib/agents';
import { triggerCloudBuild } from '../../../src/services/cloudBuild';

jest.mock('firebase-admin/firestore');
jest.mock('../../../src/lib/agents');
jest.mock('../../../src/services/cloudBuild');

describe('generateApp Cloud Function', () => {
  const mockDb = {
    collection: jest.fn().mockReturnThis(),
    doc: jest.fn().mockReturnThis(),
    update: jest.fn(),
    set: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (getFirestore as jest.Mock).mockReturnValue(mockDb);
  });

  it('successfully generates app', async () => {
    const mockRequest = {
      auth: { uid: 'user-123' },
      data: {
        projectId: 'project-123',
        userInput: 'Create a todo app',
        userId: 'user-123',
      },
    };

    (orchestrateAgents as jest.Mock).mockResolvedValue({
      files: [
        { path: 'lib/main.dart', content: 'void main() {}', language: 'dart' },
      ],
    });

    (triggerCloudBuild as jest.Mock).mockResolvedValue('build-123');

    const result = await generateApp.run(mockRequest);

    expect(result.success).toBe(true);
    expect(result.projectId).toBe('project-123');
    expect(result.buildId).toBe('build-123');
    expect(mockDb.collection).toHaveBeenCalledWith('projects');
    expect(orchestrateAgents).toHaveBeenCalledWith('Create a todo app', 'project-123');
  });

  it('throws error for unauthenticated request', async () => {
    const mockRequest = {
      auth: null,
      data: {
        projectId: 'project-123',
        userInput: 'Create a todo app',
        userId: 'user-123',
      },
    };

    await expect(generateApp.run(mockRequest)).rejects.toThrow('unauthenticated');
  });

  it('throws error for user ID mismatch', async () => {
    const mockRequest = {
      auth: { uid: 'user-123' },
      data: {
        projectId: 'project-123',
        userInput: 'Create a todo app',
        userId: 'user-456',
      },
    };

    await expect(generateApp.run(mockRequest)).rejects.toThrow('permission-denied');
  });
});
```

---

### 3. Flutter Testing

**File: `mobile/analysis_options.yaml`**
```yaml
include: package:flutter_lints/flutter.yaml

analyzer:
  strong-mode:
    implicit-casts: false
    implicit-dynamic: false
  errors:
    missing_required_param: error
    missing_return: error
    todo: ignore
  exclude:
    - lib/dataconnect/**
    - build/**

linter:
  rules:
    - always_declare_return_types
    - always_require_non_null_named_parameters
    - avoid_empty_else
    - avoid_print
    - prefer_const_constructors
    - prefer_final_fields
    - use_key_in_widget_constructors
```

---

**File: `mobile/test/widget/chat_screen_test.dart`**
```dart
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:mockito/mockito.dart';
import 'package:flutty/features/chat/chat_screen.dart';

class MockChatService extends Mock implements ChatService {}

void main() {
  group('ChatScreen Widget Tests', () {
    late MockChatService mockChatService;

    setUp(() {
      mockChatService = MockChatService();
    });

    testWidgets('displays chat input and send button', (WidgetTester tester) async {
      await tester.pumpWidget(
        ProviderScope(
          child: MaterialApp(
            home: ChatScreen(projectId: 'test-123'),
          ),
        ),
      );

      expect(find.byType(TextField), findsOneWidget);
      expect(find.byType(IconButton), findsOneWidget);
    });

    testWidgets('sends message when button is pressed', (WidgetTester tester) async {
      when(mockChatService.sendMessage(any, any))
          .thenAnswer((_) async => 'Response');

      await tester.pumpWidget(
        ProviderScope(
          overrides: [
            chatServiceProvider.overrideWithValue(mockChatService),
          ],
          child: MaterialApp(
            home: ChatScreen(projectId: 'test-123'),
          ),
        ),
      );

      // Enter text
      await tester.enterText(find.byType(TextField), 'Create a todo app');
      await tester.pump();

      // Tap send button
      await tester.tap(find.byType(IconButton));
      await tester.pumpAndSettle();

      verify(mockChatService.sendMessage('test-123', 'Create a todo app')).called(1);
    });

    testWidgets('displays messages', (WidgetTester tester) async {
      await tester.pumpWidget(
        ProviderScope(
          child: MaterialApp(
            home: ChatScreen(
              projectId: 'test-123',
              initialMessages: [
                Message(role: 'user', content: 'Hello'),
                Message(role: 'assistant', content: 'Hi there!'),
              ],
            ),
          ),
        ),
      );

      expect(find.text('Hello'), findsOneWidget);
      expect(find.text('Hi there!'), findsOneWidget);
    });
  });
}
```

---

### 4. Code Quality Tools

**File: `.eslintrc.js`**
```javascript
module.exports = {
  root: true,
  env: {
    browser: true,
    es2022: true,
    node: true,
  },
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:react/recommended',
    'plugin:react-hooks/recommended',
    'next/core-web-vitals',
    'prettier',
  ],
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
  },
  plugins: ['@typescript-eslint', 'react'],
  rules: {
    '@typescript-eslint/no-explicit-any': 'warn',
    '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    'react/react-in-jsx-scope': 'off',
    'react/prop-types': 'off',
    'no-console': ['warn', { allow: ['warn', 'error'] }],
  },
  settings: {
    react: {
      version: 'detect',
    },
  },
};
```

---

**File: `.prettierrc`**
```json
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 100,
  "tabWidth": 2,
  "useTabs": false,
  "arrowParens": "always",
  "endOfLine": "lf"
}
```

---

**File: `.editorconfig`**
```ini
root = true

[*]
charset = utf-8
end_of_line = lf
insert_final_newline = true
trim_trailing_whitespace = true

[*.{js,jsx,ts,tsx,json,css,scss}]
indent_style = space
indent_size = 2

[*.{dart}]
indent_style = space
indent_size = 2

[*.md]
trim_trailing_whitespace = false

[Makefile]
indent_style = tab
```

---

### 5. CI/CD Pipeline

**File: `.github/workflows/test.yml`**
```yaml
name: Test

on:
  pull_request:
    branches: [main]
  push:
    branches: [main]

jobs:
  test-web:
    name: Test Next.js Web App
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
          cache-dependency-path: web/package-lock.json

      - name: Install dependencies
        working-directory: ./web
        run: npm ci

      - name: Run linter
        working-directory: ./web
        run: npm run lint

      - name: Run unit tests
        working-directory: ./web
        run: npm run test:coverage

      - name: Upload coverage
        uses: codecov/codecov-action@v4
        with:
          files: ./web/coverage/lcov.info
          flags: web

  test-functions:
    name: Test Cloud Functions
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
          cache-dependency-path: functions/package-lock.json

      - name: Install dependencies
        working-directory: ./functions
        run: npm ci

      - name: Run tests
        working-directory: ./functions
        run: npm run test:coverage

      - name: Upload coverage
        uses: codecov/codecov-action@v4
        with:
          files: ./functions/coverage/lcov.info
          flags: functions

  test-mobile:
    name: Test Flutter Mobile App
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - name: Setup Flutter
        uses: subosito/flutter-action@v2
        with:
          flutter-version: '3.27.x'
          channel: 'stable'

      - name: Install dependencies
        working-directory: ./mobile
        run: flutter pub get

      - name: Run analyzer
        working-directory: ./mobile
        run: flutter analyze

      - name: Run tests
        working-directory: ./mobile
        run: flutter test --coverage

      - name: Upload coverage
        uses: codecov/codecov-action@v4
        with:
          files: ./mobile/coverage/lcov.info
          flags: mobile

  e2e-tests:
    name: E2E Tests
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
          cache-dependency-path: web/package-lock.json

      - name: Install dependencies
        working-directory: ./web
        run: npm ci

      - name: Install Playwright browsers
        working-directory: ./web
        run: npx playwright install --with-deps

      - name: Run E2E tests
        working-directory: ./web
        run: npm run test:e2e

      - name: Upload Playwright report
        if: always()
        uses: actions/upload-artifact@v4
        with:
          name: playwright-report
          path: web/playwright-report/
```

---

**File: `.github/workflows/deploy-web.yml`**
```yaml
name: Deploy Web Console

on:
  push:
    branches: [main]
    paths:
      - 'web/**'

jobs:
  deploy:
    name: Deploy to Firebase Hosting
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
          cache-dependency-path: web/package-lock.json

      - name: Install dependencies
        working-directory: ./web
        run: npm ci

      - name: Run tests
        working-directory: ./web
        run: npm run test

      - name: Build
        working-directory: ./web
        run: npm run build
        env:
          NEXT_PUBLIC_FIREBASE_API_KEY: ${{ secrets.FIREBASE_API_KEY }}
          NEXT_PUBLIC_FIREBASE_PROJECT_ID: gen-lang-client-0847021877

      - name: Deploy to Firebase
        uses: FirebaseExtended/action-hosting-deploy@v0
        with:
          repoToken: ${{ secrets.GITHUB_TOKEN }}
          firebaseServiceAccount: ${{ secrets.FIREBASE_SERVICE_ACCOUNT }}
          channelId: live
          projectId: gen-lang-client-0847021877
```

---

**File: `.github/workflows/deploy-functions.yml`**
```yaml
name: Deploy Cloud Functions

on:
  push:
    branches: [main]
    paths:
      - 'functions/**'

jobs:
  deploy:
    name: Deploy to Cloud Functions
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
          cache-dependency-path: functions/package-lock.json

      - name: Install dependencies
        working-directory: ./functions
        run: npm ci

      - name: Run tests
        working-directory: ./functions
        run: npm run test

      - name: Build
        working-directory: ./functions
        run: npm run build

      - name: Authenticate to Google Cloud
        uses: google-github-actions/auth@v2
        with:
          credentials_json: ${{ secrets.GCP_SERVICE_ACCOUNT_KEY }}

      - name: Deploy to Cloud Functions
        working-directory: ./functions
        run: npm run deploy
```

---

### 6. Git Hooks

**File: `.husky/pre-commit`**
```bash
#!/usr/bin/env sh
. "$(dirname -- "$0")/_/husky.sh"

echo "Running pre-commit checks..."

# Run linters
cd web && npm run lint || exit 1
cd ../functions && npm run lint || exit 1
cd ../mobile && flutter analyze || exit 1

# Run formatters
cd ../web && npm run format:check || exit 1
cd ../mobile && dart format --set-exit-if-changed . || exit 1

echo "Pre-commit checks passed!"
```

---

**File: `.husky/pre-push`**
```bash
#!/usr/bin/env sh
. "$(dirname -- "$0")/_/husky.sh"

echo "Running pre-push tests..."

# Run unit tests
cd web && npm run test || exit 1
cd ../functions && npm run test || exit 1
cd ../mobile && flutter test || exit 1

echo "Pre-push tests passed!"
```

---

## Setup Instructions

### 1. Install Testing Dependencies

**Next.js Web:**
```bash
cd web
npm install -D vitest @vitest/ui @testing-library/react @testing-library/jest-dom \
  @testing-library/user-event playwright @playwright/test
```

**Cloud Functions:**
```bash
cd functions
npm install -D jest ts-jest @types/jest supertest @types/supertest
```

**Mobile:**
```bash
cd mobile
flutter pub add dev:mockito dev:build_runner
flutter pub get
```

### 2. Install Quality Tools

```bash
cd web
npm install -D eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin \
  eslint-config-prettier prettier husky
```

### 3. Setup Git Hooks

```bash
# Install husky
npm install -D husky
npx husky install

# Create hooks
npx husky add .husky/pre-commit
npx husky add .husky/pre-push
```

---

## Testing & Verification

### 1. Run All Tests Locally

```bash
# Next.js tests
cd web
npm run test              # Unit tests
npm run test:e2e          # E2E tests
npm run test:coverage     # With coverage

# Cloud Functions tests
cd functions
npm run test
npm run test:coverage

# Flutter tests
cd mobile
flutter test
flutter test --coverage
```

### 2. Check Code Quality

```bash
# Linting
cd web && npm run lint
cd functions && npm run lint
cd mobile && flutter analyze

# Formatting
cd web && npm run format:check
cd mobile && dart format --set-exit-if-changed .
```

### 3. View Coverage Reports

```bash
# Next.js
cd web
npm run test:coverage
open coverage/index.html

# Cloud Functions
cd functions
npm run test:coverage
open coverage/lcov-report/index.html

# Flutter
cd mobile
flutter test --coverage
genhtml coverage/lcov.info -o coverage/html
open coverage/html/index.html
```

### 4. Verify CI/CD Pipeline

```bash
# Push to GitHub and check Actions
git add .
git commit -m "Add comprehensive testing"
git push origin main

# Check GitHub Actions: https://github.com/YOUR_REPO/actions
```

---

## Coverage Targets

### Minimum Requirements
- **Overall**: 80%+ coverage
- **Unit Tests**: 70%+ coverage
- **Integration Tests**: 20%+ coverage
- **E2E Tests**: Critical paths only

### Priority Areas
1. **High Priority** (90%+ coverage)
   - Authentication logic
   - Payment processing
   - Data persistence
   - API endpoints

2. **Medium Priority** (70%+ coverage)
   - UI components
   - Business logic
   - Utilities

3. **Low Priority** (50%+ coverage)
   - Presentation components
   - Configuration files
   - Types/interfaces

---

## Best Practices

### 1. Test Structure
- Use AAA pattern (Arrange, Act, Assert)
- One assertion per test when possible
- Clear, descriptive test names

### 2. Mocking
- Mock external dependencies (APIs, Firebase)
- Use dependency injection for testability
- Don't mock what you don't own (Firebase SDK)

### 3. E2E Tests
- Test critical user journeys only
- Use Page Object pattern
- Run in CI on every PR

### 4. Performance
- Run unit tests in parallel
- Cache dependencies in CI
- Use test.only for debugging

---

## Success Criteria

After completing this agent's work, verify:

- [ ] All testing frameworks installed and configured
- [ ] Unit test coverage ≥ 70%
- [ ] Integration tests passing
- [ ] E2E tests for critical paths
- [ ] Linters configured (ESLint, dart analyze)
- [ ] Formatters configured (Prettier, dart format)
- [ ] Pre-commit hooks working
- [ ] Pre-push hooks working
- [ ] GitHub Actions workflows created
- [ ] CI runs tests on every PR
- [ ] CD deploys on merge to main
- [ ] Coverage reports generated
- [ ] All tests passing locally
- [ ] All tests passing in CI

---

## Maintenance

### Weekly Tasks
- Review coverage reports
- Update dependencies
- Fix flaky tests
- Add tests for new features

### Monthly Tasks
- Review test performance
- Update testing strategy
- Prune obsolete tests
- Optimize CI/CD pipeline

---

## Troubleshooting

### "Tests timing out"
- Increase timeout in test config
- Check for async/await issues
- Verify mocks are working

### "Coverage below threshold"
- Run `npm run test:coverage` to see gaps
- Add tests for uncovered lines
- Exclude generated code from coverage

### "E2E tests failing in CI"
- Check Playwright browser installation
- Verify environment variables
- Review GitHub Actions logs

### "Pre-commit hooks not running"
- Run `npx husky install`
- Check `.husky/` directory exists
- Verify hooks are executable

---

## Next Steps

After Agent 7 completes:

1. **Production Deployment**: Deploy everything to production
2. **Monitoring**: Set up error tracking (Sentry)
3. **Performance**: Optimize based on real usage
4. **Documentation**: Write API docs and user guides

---

**You have 2 hours to complete this. Good luck! 🚀**

---

## Congratulations! 🎉

With all 7 agents complete, you now have a **production-ready Flutty platform** with:
- ✅ Complete infrastructure
- ✅ Type-safe database
- ✅ Next.js web console
- ✅ Flutter mobile app
- ✅ 13 AI agents operational
- ✅ Full API layer
- ✅ 80%+ test coverage
- ✅ CI/CD pipeline

**Total development time: ~12 hours**
**Ready to serve 10,000 users at $390/month!**
