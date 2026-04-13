---
name: deploy
description: Deployment workflow. Use when asked to deploy, ship, publish, or push to an environment.
---

# Deploy Skill

## Environments
| Env | Branch | URL |
|-----|--------|-----|
| Development | any | localhost:3000 |
| Staging | `develop` | staging.your-domain.com |
| Production | `main` | your-domain.com |

## Pre-Deploy Gates
All must pass before deploying:
```bash
npm run lint      # No lint errors
npm run test      # All tests pass
npm run build     # Build succeeds
```

## Deploy Commands
```bash
# Staging
npm run deploy:staging

# Production (requires manual confirmation)
npm run deploy:production
```

## Post-Deploy Verification
1. Check health endpoint: `GET /api/health`
2. Run smoke tests
3. Check error monitoring (Sentry/Datadog)
4. Verify key user flows work

## Rollback
```bash
# Revert to previous version
npm run rollback:staging
npm run rollback:production
```

## Never Deploy When
- Tests are failing
- It's Friday afternoon
- A major incident is open
- You don't have rollback access
