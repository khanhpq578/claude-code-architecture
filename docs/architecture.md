# Architecture Overview

## System Design

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Client    │────▶│     API     │────▶│  Database   │
│ (Frontend)  │     │  (Backend)  │     │ (Postgres)  │
└─────────────┘     └─────────────┘     └─────────────┘
                           │
                    ┌──────▼──────┐
                    │  Services   │
                    │ (Business   │
                    │   Logic)    │
                    └─────────────┘
```

## Layers

### API Layer (`src/api/`)
- Route definitions
- Request validation (Zod)
- Response formatting

### Service Layer (`src/services/`)
- Business logic
- Orchestration between repositories
- No direct DB access

### Persistence Layer (`src/persistence/`)
- Database models
- Repository pattern
- Migrations

### Shared (`src/shared/`)
- Types & interfaces
- Utility functions
- Constants & enums

## Key Decisions
See [docs/decisions/](./decisions/) for Architecture Decision Records (ADRs).
