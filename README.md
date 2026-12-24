# Operation Monitor

An initial multi-tenant cloud operations dashboard. Organizations can sign in, register public HTTPS projects, view recorded uptime/latency checks, and track incidents. This version uses **real backend records**, not invented monitoring metrics.

## Implemented

- React 19, TypeScript, Vite, responsive admin dashboard, project search, incident history.
- Supabase Auth email/password login and signup.
- PostgreSQL organization workspaces, memberships, projects, endpoint checks, incidents.
- Row-level security restricting users to their organization, with admin/manager project writes.
- Protected scheduled Supabase Edge Function that checks public HTTPS endpoints and records outages/recoveries.
- GitHub Actions CI configuration and small unit-test suite.

## Setup

1. Create a Supabase project.
2. Run `supabase/migrations/20261225000000_initial.sql` in Supabase SQL Editor (or apply the migration with Supabase CLI).
3. Copy `.env.example` to `.env`; set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to your **public** Supabase project URL and anonymous key.
4. Run `npm install` then `npm run dev`.
5. Run `npm run build` and `npm test`.

## Monitoring worker

Deploy `supabase/functions/monitor-check/index.ts` to Supabase Edge Functions. Set `MONITOR_CRON_SECRET` to a long random server-side secret, and ensure `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` exist in the **server function** environment. For an external scheduler, use `--no-verify-jwt` if appropriate, because the function itself requires the `x-monitor-secret` header.

Schedule a protected POST every 1–5 minutes:

```sh
curl -X POST https://YOUR_PROJECT.supabase.co/functions/v1/monitor-check \
  -H 'x-monitor-secret: YOUR_PRIVATE_CRON_SECRET'
```

Do not place the scheduler secret or Supabase service-role key in browser environment variables, URLs, or version control. The worker checks no more often than each project's `interval_minutes` (default five minutes). Successful 2xx/3xx checks are recorded as up; failures are recorded as down and open incidents, with recovery automatically resolving open incidents.

**Security limitation:** The worker rejects obvious private-address hosts and never follows redirects, but it does not currently verify resolved DNS addresses. Before allowing arbitrary untrusted URLs in production, add outbound private-network blocking / DNS rebinding protection or restrict destinations to an allowlist. Configure per-org quotas, monitoring concurrency limits, and retention before high-scale operation.

## Deploy frontend

In Vercel, import this GitHub repo, use the Vite framework preset, `npm run build` and the `dist` output folder. Set the two public `VITE_SUPABASE_...` environment values. Configure Supabase Auth allowed redirect URLs. Deployment of the frontend **does not automatically deploy** the database or monitoring worker.

## Project status

This is the **first implementation**, not a verified production release. Dependency installation and local build could not run in the coding environment because the npm registry could not be reached. GitHub CI is configured but must be checked for a passing run. No live deployment has been performed.

Planned next: authenticated team invitations, GitHub/Vercel/Render integrations, SSL validation, alert delivery, audit log, host agents, SaaS billing and AI incident investigation.
