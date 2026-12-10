# Design

## Context

Greenfield: the repo holds only framework files. Stack and layout are fixed by
[ADR 0001](../../../docs/decisions/0001-stack-and-repository-layout.md) (`apps/web` Next.js + TypeScript,
`apps/api` Python 3.12 + FastAPI, JSON REST under `/api`, base URL from `NEXT_PUBLIC_API_URL`). See proposal.md
for motivation.

## Goals / Non-Goals

**Goals:**
- Smallest end-to-end path that proves browser -> Next.js -> REST -> FastAPI locally.
- Tests that run without a browser or a running server.
- Commands simple enough to document in a few lines and run in CI unchanged.

**Non-Goals:**
- Server-side rendering of backend data, a proxy in Next.js, or any shared type generation.
- Containers or cloud configuration.

## Decisions

1. **Browser fetches the API directly (client component), with CORS on the API.** This matches ADR 0001 and keeps the
   frontend/backend boundary explicit, as it will be when deployed separately. Alternative: Next.js rewrites proxying
   `/api` to the backend would avoid CORS but hide the real deployment shape and add config.
2. **Allowed origins from env `WEB_ORIGINS`** (comma-separated, default `http://localhost:3000`) on the API. Explicit
   allow-list, no wildcard.
3. **API layout:** `apps/api/app/main.py` creates the FastAPI app; dependencies and tool config in
   `apps/api/pyproject.toml`; tests with `pytest` and FastAPI's `TestClient`; lint with `ruff`; virtualenv in
   `apps/api/.venv` (git-ignored). Alternative considered: `requirements.txt`; rejected because `pyproject.toml`
   holds tool config in one place.
4. **Web layout:** Next.js App Router in `apps/web`, home page `app/page.tsx` as a client component that fetches in
   `useEffect`; tests with Vitest and React Testing Library with `fetch` mocked; lint with `next lint`/ESLint.
   Alternative: Jest; rejected as Vitest needs less configuration.
5. **Ports:** API on 8000, web on 3000 (framework defaults).
6. **Project CI:** two jobs in `project-ci.yml` (`api`: Python 3.12, `ruff` and `pytest`; `web`: Node 22, `npm ci`,
   lint, test, `next build`), each with a `working-directory`. The root `package.json` stays the framework's.

## Risks / Trade-offs

- [Local machine lacks Python 3.12 or Node 22] -> README states the versions; check them before implementing and
  report a mismatch rather than changing the ADR.
- [Mocked `fetch` tests could pass while real wiring fails] -> a manual end-to-end check (both servers running) is
  part of the tasks and the success criteria.
- [CORS misconfiguration is easy to miss in tests] -> explicit tests for allowed and disallowed origins.

## Security and data privacy

No user data, authentication or secrets. The only security-relevant surface is CORS: an explicit allow-list, no
wildcard, no credentials. `NEXT_PUBLIC_API_URL` is public by design and must never hold a secret. Dependencies are
pinned through lockfiles (`package-lock.json`, and a constrained `pyproject.toml`).
