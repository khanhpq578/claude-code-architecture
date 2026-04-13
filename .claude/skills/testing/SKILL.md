---
name: testing
description: Write or improve tests. Use when asked to test, write tests, add coverage, or use TDD.
---

# Testing Skill

## Test Structure
```typescript
describe('ServiceName', () => {
  describe('methodName', () => {
    it('should <expected> when <condition>', async () => {
      // Arrange
      const input = getMockUser({ role: 'admin' })

      // Act
      const result = await service.method(input)

      // Assert
      expect(result).toEqual({ ... })
    })
  })
})
```

## Factory Functions
Always use factories for test data:
```typescript
// src/shared/test-utils/factories.ts
export const getMockUser = (overrides?: Partial<User>): User => ({
  id: 'test-uuid',
  email: 'test@example.com',
  name: 'Test User',
  role: UserRole.USER,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  ...overrides,
})
```

## Mocking
```typescript
// Mock external modules
jest.mock('../persistence/user.repository')

// Reset between tests
beforeEach(() => {
  jest.clearAllMocks()
})

// Mock implementation
mockUserRepo.findById.mockResolvedValue(getMockUser())
```

## Coverage Targets
- Statements: >80%
- Branches: >75%
- Functions: >80%

## Test Types
- **Unit** — single function, all deps mocked
- **Integration** — multiple layers, real DB (test DB)
- **E2E** — full HTTP request to response
