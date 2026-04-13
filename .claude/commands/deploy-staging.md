---
description: Run pre-deployment checklist then deploy to staging environment.
---

## Pre-Deploy Checklist

Run the following and report status:

!`npm run lint`
!`npm run test`
!`npm run build`

## Environment Check
!`cat .env.example`

## Git Status
!`git log --oneline -10`

If all checks pass, summarize what will be deployed and ask for confirmation before proceeding.
Then run: `npm run deploy:staging`
