---
name: security-review
description: Security review workflow. Use before deployments, when reviewing auth code, or when user mentions security, vulnerability, or audit.
---

# Security Review Skill

## Checklist

### Input Validation
- [ ] All API routes have Zod schema validation
- [ ] File uploads check type and size
- [ ] Query params sanitized before DB use

### Authentication & Authorization
- [ ] Auth middleware on all protected routes
- [ ] Role checks (not just auth checks)
- [ ] JWT expiry configured
- [ ] Refresh token rotation implemented

### Data Exposure
- [ ] No sensitive fields in API responses (passwords, tokens)
- [ ] Pagination on all list endpoints (no unbounded queries)
- [ ] Error messages don't expose internals in production

### Infrastructure
- [ ] CORS configured to allow only known origins
- [ ] Rate limiting on auth endpoints
- [ ] HTTPS enforced
- [ ] Security headers (helmet.js or equivalent)

### Secrets
- [ ] No hardcoded secrets in codebase
- [ ] `.env` is gitignored
- [ ] Secrets rotated regularly

## Severity Levels
- 🔴 **Critical** — immediate fix, block deploy
- 🟠 **High** — fix before next release
- 🟡 **Medium** — schedule in next sprint
- 🟢 **Low** — nice to have improvement
