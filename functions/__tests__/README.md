# Cloud Functions Testing Guide

This directory contains all tests for Firebase Cloud Functions.

## Test Structure

```
__tests__/
├── unit/              # Unit tests
│   ├── triggers/     # Cloud Function trigger tests
│   └── services/     # Service layer tests
└── integration/      # Integration tests
```

## Running Tests

```bash
npm run test              # Run all tests
npm run test:watch       # Run tests in watch mode
npm run test:coverage    # Run tests with coverage report
```

## Coverage Targets

- **Unit Tests**: 70%+ coverage
- **Integration Tests**: 20%+ coverage
- **Overall**: 70%+ coverage

## Writing Tests

### Example Test
```typescript
import { describe, it, expect, jest } from '@jest/globals';

describe('MyFunction', () => {
  it('handles request correctly', async () => {
    const mockRequest = {
      auth: { uid: 'user-123' },
      data: { input: 'test' },
    };
    
    // Test implementation
    expect(result).toBeDefined();
  });
});
```

## Best Practices

1. **Mock external dependencies** (Firebase, GCP services)
2. **Test error cases** as well as success cases
3. **Use descriptive test names**
4. **Keep tests isolated** and independent

