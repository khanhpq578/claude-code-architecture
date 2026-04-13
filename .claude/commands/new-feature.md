---
description: Scaffold a new feature following project conventions.
---

I want to create a new feature. Please:

1. Ask me for:
   - Feature name (e.g. `user-notifications`)
   - What it does (1-2 sentences)
   - Any related entities from `docs/ECOSYSTEM.md`

2. Then create the following files following project conventions:
   - `src/api/<feature>/routes.ts` — route definitions
   - `src/api/<feature>/schema.ts` — Zod validation schemas
   - `src/services/<feature>.service.ts` — business logic
   - `src/persistence/<feature>.repository.ts` — DB access
   - `src/shared/types/<feature>.types.ts` — shared types
   - `src/api/<feature>/CLAUDE.md` — context for this module

3. Update `docs/api.md` with new endpoints.
