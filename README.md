# Real Estate CRM

Multi-tenant CRM foundation for real estate agencies, brokers, and developers.

## Apps

- `apps/web`: Next.js CRM dashboard for owners, team leads, and agents.
- `apps/mobile`: React Native Expo field app for agents.
- `apps/worker`: background jobs for reminders, matching, notifications, and analytics.

## Packages

- `packages/core`: domain types, matching logic, follow-up rules, tracking rules.
- `packages/api-client`: typed client contracts for web, mobile, and integrations.
- `packages/db`: Prisma/PostgreSQL schema.

## Quick Start

```bash
pnpm install
pnpm check
pnpm web:dev
pnpm mobile:dev
pnpm worker:dev
```

Copy `.env.example` to `.env` before running database or provider integrations.
