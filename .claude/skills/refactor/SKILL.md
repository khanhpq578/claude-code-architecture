---
name: refactor
description: Refactor code for clarity, performance, or structure. Use when asked to refactor, clean up, improve, or restructure code.
---

# Refactor Skill

## Principles
- Preserve behavior — tests must pass before and after
- Make one type of change at a time (rename, extract, restructure)
- Leave code better than you found it

## Common Refactors

### Extract Function
When a block of code does one thing and is used more than once or is complex:
```typescript
// Before
const result = users.filter(u => u.role === 'admin' && u.isActive)

// After
const getActiveAdmins = (users: User[]) =>
  users.filter(u => u.role === 'admin' && u.isActive)
```

### Replace Magic Numbers/Strings
```typescript
// Before
if (status === 3) { ... }

// After
const STATUS_PENDING = 3
if (status === STATUS_PENDING) { ... }
```

### Flatten Nested Conditionals (Early Return)
```typescript
// Before
function process(user) {
  if (user) {
    if (user.isActive) {
      // ... logic
    }
  }
}

// After
function process(user) {
  if (!user) return
  if (!user.isActive) return
  // ... logic
}
```

## Process
1. Run tests first — confirm they pass
2. Make the refactor
3. Run tests again — confirm still pass
4. Only then proceed
