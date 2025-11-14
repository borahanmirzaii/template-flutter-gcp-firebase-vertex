# Testing Guide

This directory contains all tests for the Flutty Next.js web application.

## Test Structure

```
__tests__/
├── unit/              # Unit tests for components and utilities
│   ├── components/   # Component tests
│   └── lib/          # Utility function tests
└── integration/      # Integration tests
    ├── api/          # API route tests
    └── firebase/     # Firebase service tests
```

## Running Tests

### Unit Tests
```bash
npm run test              # Run tests in watch mode
npm run test:coverage     # Run tests with coverage report
npm run test:ui          # Run tests with Vitest UI
```

### E2E Tests
```bash
npm run test:e2e          # Run Playwright E2E tests
npm run test:e2e:ui      # Run with Playwright UI
```

### All Tests
```bash
npm run test && npm run test:e2e
```

## Test Helpers

E2E tests use helper classes located in `e2e/helpers/`:
- `AuthHelper` - Authentication operations
- `ChatHelper` - Chat interface operations
- `ProjectHelper` - Project management operations

## Coverage Targets

- **Unit Tests**: 70%+ coverage
- **Integration Tests**: 20%+ coverage
- **E2E Tests**: Critical user journeys only
- **Overall**: 80%+ coverage

## Writing Tests

### Unit Test Example
```typescript
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import MyComponent from '@/components/MyComponent';

describe('MyComponent', () => {
  it('renders correctly', () => {
    render(<MyComponent />);
    expect(screen.getByText('Hello')).toBeInTheDocument();
  });
});
```

### E2E Test Example
```typescript
import { test, expect } from '@playwright/test';
import { AuthHelper } from './helpers/auth';

test('user can login', async ({ page }) => {
  const authHelper = new AuthHelper(page);
  await authHelper.login();
  expect(await authHelper.isLoggedIn()).toBe(true);
});
```

## Best Practices

1. **AAA Pattern**: Arrange, Act, Assert
2. **One assertion per test** when possible
3. **Clear, descriptive test names**
4. **Mock external dependencies**
5. **Use helper classes for E2E tests**

