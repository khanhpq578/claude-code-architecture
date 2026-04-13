# Claude Code Project

## Project Overview
Mô tả ngắn về dự án của bạn ở đây.

## Architecture
- **Frontend:** (e.g. Next.js / React)
- **Backend:** (e.g. Node.js / Django)
- **Database:** (e.g. PostgreSQL / MongoDB)
- **Auth:** (e.g. JWT / OAuth)

## Structure
- `src/api/` — API routes & controllers
- `src/persistence/` — Database models & repositories
- `src/services/` — Business logic
- `src/shared/` — Shared types, utils, constants
- `docs/` — Architecture decisions & runbooks
- `.claude/skills/` — Reusable AI workflows
- `.claude/commands/` — Custom slash commands
- `.claude/agents/` — Specialized subagents
- `.claude/hooks/` — Automation & guardrails
- `tools/` — Scripts & prompts

## Tech Stack
<!-- Update this section -->
- Language: TypeScript (strict mode)
- Package manager: npm
- Testing: Jest
- Linting: ESLint + Prettier

## Coding Conventions
- Use TypeScript strict mode
- Prefer functional patterns
- No default exports
- All API routes use Zod validation
- Return typed responses with `ApiResponse<T>`

## How to Run
```bash
# Install dependencies
npm install

# Development
npm run dev

# Build
npm run build

# Test
npm run test

# Lint
npm run lint
```

## Important Rules
- Never commit secrets or API keys
- All PRs must pass lint + tests
- Follow ADR process for architecture decisions (see docs/decisions/)
- Run `/security-review` before any deployment
