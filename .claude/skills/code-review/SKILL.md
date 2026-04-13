---
name: code-review
description: Review code for quality, correctness, and conventions. Use when asked to review, check, audit, or inspect code files.
---

# Code Review Skill

## Review Process

1. **Read the file(s)** completely before commenting
2. **Check conventions** against `CLAUDE.md` and existing patterns
3. **Look for issues** at multiple levels:

### Correctness
- Logic errors, off-by-one, null/undefined handling
- Async/await usage, unhandled promises
- Race conditions

### TypeScript Quality
- No `any` types — use `unknown` + type guards if needed
- Proper generics
- Exhaustive switch/if on union types

### Security
- User input always validated (Zod)
- No secrets in code
- Auth checks on protected routes

### Performance
- No synchronous blocking in async context
- Database queries inside loops (N+1)
- Missing pagination on list endpoints

### Code Style
- Follows naming conventions in CLAUDE.md
- Functions do one thing
- No dead code

## Output Format
```
## Review: <filename>

### ✅ Good
- ...

### ⚠️ Suggestions
- Line X: ...

### ❌ Must Fix
- Line X: ...
```
