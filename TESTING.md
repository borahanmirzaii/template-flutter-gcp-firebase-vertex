# Testing Guide

This document provides comprehensive information about testing infrastructure in the Flutty project.

## Overview

The Flutty project uses a multi-layered testing approach:
- **Unit Tests**: 70%+ coverage target
- **Integration Tests**: 20%+ coverage target
- **E2E Tests**: Critical user journeys

## Quick Start

### Install Dependencies

```bash
# Web (Next.js)
cd web
npm install

# Cloud Functions
cd functions
npm install

# Mobile (Flutter) - when available
cd mobile
flutter pub get
```

### Run Tests

```bash
# Web - Unit tests
cd web
npm run test              # Watch mode
npm run test:coverage     # With coverage report

# Web - E2E tests
npm run test:e2e          # Run Playwright tests
npm run test:e2e:ui       # Run with UI

# Cloud Functions
cd functions
npm run test              # Run tests
npm run test:coverage     # With coverage
npm run test:watch        # Watch mode
```

## Test Structure

### Next.js (Web)

```
web/
├── __tests__/
│   ├── unit/
│   │   ├── components/     # Component unit tests
│   │   └── lib/            # Utility function tests
│   └── integration/
│       ├── api/            # API route tests
│       └── firebase/       # Firebase integration tests
├── e2e/                     # Playwright E2E tests
├── vitest.config.ts         # Vitest configuration
└── playwright.config.ts     # Playwright configuration
```

### Cloud Functions

```
functions/
├── __tests__/
│   ├── unit/
│   │   ├── triggers/        # Cloud Function trigger tests
│   │   └── services/        # Service layer tests
│   └── integration/         # Integration tests
└── jest.config.js           # Jest configuration
```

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

## Code Quality

### Linting

```bash
# Web
cd web && npm run lint

# Functions
cd functions && npm run lint
```

### Formatting

```bash
# Web
cd web && npm run format        # Format files
cd web && npm run format:check  # Check formatting

# Functions
cd functions && npm run format
cd functions && npm run format:check
```

## CI/CD

### GitHub Actions Workflows

1. **test.yml**: Runs on every PR and push to main
   - Linting and formatting checks
   - Unit tests with coverage
   - E2E tests
   - Coverage upload to Codecov

2. **deploy-web.yml**: Deploys Next.js app on merge to main
   - Runs tests
   - Builds application
   - Deploys to Firebase Hosting

3. **deploy-functions.yml**: Deploys Cloud Functions on merge to main
   - Runs tests
   - Builds functions
   - Deploys to Cloud Functions

## Git Hooks

### Pre-commit Hook
- Runs linters (ESLint)
- Checks code formatting (Prettier)
- Prevents committing code that doesn't meet quality standards

### Pre-push Hook
- Runs test suites with coverage
- Ensures all tests pass before pushing
- Prevents pushing broken code

## Viewing Coverage Reports

### Web (Next.js)

```bash
cd web
npm run test:coverage
open coverage/index.html
```

### Cloud Functions

```bash
cd functions
npm run test:coverage
open coverage/lcov-report/index.html
```

## Best Practices

### Test Structure
- Use AAA pattern (Arrange, Act, Assert)
- One assertion per test when possible
- Clear, descriptive test names

### Mocking
- Mock external dependencies (APIs, Firebase)
- Use dependency injection for testability
- Don't mock what you don't own (Firebase SDK)

### E2E Tests
- Test critical user journeys only
- Use Page Object pattern
- Run in CI on every PR

### Performance
- Run unit tests in parallel
- Cache dependencies in CI
- Use `test.only` for debugging

## Troubleshooting

### Tests timing out
- Increase timeout in test config
- Check for async/await issues
- Verify mocks are working

### Coverage below threshold
- Run `npm run test:coverage` to see gaps
- Add tests for uncovered lines
- Exclude generated code from coverage

### E2E tests failing in CI
- Check Playwright browser installation
- Verify environment variables
- Review GitHub Actions logs

### Pre-commit hooks not running
- Run `npx husky install`
- Check `.husky/` directory exists
- Verify hooks are executable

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

## Resources

- [Vitest Documentation](https://vitest.dev/)
- [Playwright Documentation](https://playwright.dev/)
- [Jest Documentation](https://jestjs.io/)
- [React Testing Library](https://testing-library.com/react)
- [Flutter Testing](https://docs.flutter.dev/testing)

