# DuoDex CareBoard

DuoDex CareBoard is a non-dosing diabetes care-coordination MVP.

> **Global disclaimer:** DuoDex CareBoard is not a medical device, does not provide medical advice, and does not make dosing decisions.

## Stack
- Next.js App Router + TypeScript + Tailwind
- Prisma + PostgreSQL
- Auth.js/NextAuth placeholder
- Zod validation
- Recharts charts
- jsPDF export

## Core screens
- Landing page + disclaimer
- Login / sign-up
- Role dashboards: patient, caregiver, provider, admin
- Patient profile
- CGM upload (CSV)
- Pattern insights
- Alerts/tasks
- Visit summary export
- Audit log
- Consent management

## Setup
1. `npm install`
2. Configure `.env`:
   - `DATABASE_URL=postgresql://...`
   - `NEXTAUTH_SECRET=...`
   - `NEXTAUTH_URL=http://localhost:3000`
3. `npx prisma generate`
4. `npx prisma migrate dev --name init`
5. `npm run prisma:seed`
6. `npm run dev`

## CSV format
Columns:
- `timestamp` (ISO string)
- `glucose` (number)
- `mealTag` (optional)

## Pattern detection
Deterministic `insightEngine` rules only:
- overnight lows
- repeated morning highs
- high variability
- missing data gaps
- post-meal spikes (if meal tags exist)

All outputs are non-dosing and use language like: “Pattern detected. Discuss with your clinician.”

## Compliance-minded architecture
- Role-based access control scaffolding
- Consent record model before caregiver/provider access
- Audit log model + helper for PHI-related access events
- No AI dosing logic and no treatment instructions
- Designed for future HIPAA-hosted deployment migration
