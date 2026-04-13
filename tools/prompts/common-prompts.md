# Reusable Prompts

## Generate a new API endpoint
```
Create a new API endpoint for [feature].
- Route: [METHOD] /api/[path]
- Input: [describe request body/params]
- Output: [describe response]
- Auth: [required/optional/none]
Follow conventions in src/api/CLAUDE.md and use types from docs/ECOSYSTEM.md.
```

## Debug an error
```
I'm getting this error: [paste error]
Relevant file: [file path]
Help me find the root cause and fix it.
```

## Write a migration
```
Write a database migration to [describe change].
Follow the migration template in .claude/agents/database-specialist.md.
Check docs/ECOSYSTEM.md for field names.
```

## Add tests to a file
```
Write comprehensive tests for [file path].
Use factory functions from src/shared/test-utils/factories.ts.
Follow patterns in .claude/skills/testing/SKILL.md.
```
