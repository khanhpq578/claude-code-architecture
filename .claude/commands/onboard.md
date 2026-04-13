---
description: Onboard a new developer. Explore the codebase and generate a summary.
---

## Project Files
!`find . -name "CLAUDE.md" | head -20`

## Package Info
!`cat package.json`

## Folder Structure
!`find . -type d -not -path "*/node_modules/*" -not -path "*/.git/*" | head -40`

Based on the above, generate a comprehensive onboarding summary including:

1. **What this project does** (1 paragraph)
2. **Tech stack** with versions
3. **How to run locally** (step by step)
4. **Key files to know** (top 10 most important)
5. **Architecture overview** (how data flows)
6. **First tasks a new dev should tackle**
