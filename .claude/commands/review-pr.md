---
description: Review current branch diff before merging. Checks code quality, security, and test coverage.
---

## Branch Changes
!`git diff --name-only main...HEAD`

## Detailed Diff
!`git diff main...HEAD`

## Review Checklist

Review the above changes for:

1. **Code Quality** — naming, readability, duplication, complexity
2. **Security** — SQL injection, XSS, exposed secrets, auth gaps
3. **Tests** — missing coverage for new logic
4. **Performance** — N+1 queries, missing indexes, unnecessary loops
5. **Types** — proper TypeScript types, no `any`
6. **Conventions** — follows patterns in CLAUDE.md

Give specific, actionable feedback per file. Flag blockers vs. suggestions.
