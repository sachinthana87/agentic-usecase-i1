# Proposal

## Why

The product idea is still open, but the stack is decided (ADR 0001). Before building anything real we need
proof that the Next.js frontend and the Python backend run on a laptop and talk to each other over REST. This is
increment 1 of the brief and the foundation every later feature builds on.

## What Changes

- Add `apps/api`: a FastAPI service exposing `GET /api/health`, with CORS for the local web origin.
- Add `apps/web`: a Next.js page that calls the API (base URL from `NEXT_PUBLIC_API_URL`) and shows whether the backend is reachable.
- Add automated tests for both apps and a documented one-command-per-app way to run them locally.
- Fill in the run, lint and test commands in `AGENTS.md` and `README.md`, and add both apps to `.github/workflows/project-ci.yml`.

## Capabilities

### New Capabilities
- `api-health`: the backend reports its own liveness over REST and accepts browser calls from the configured web origin.
- `web-connection-status`: the web page shows the backend's health, or a clear message when the backend is unreachable.

### Modified Capabilities
<!-- None: no specs exist yet. -->

## Impact

- New directories `apps/api` (Python 3.12, FastAPI) and `apps/web` (Node 22, Next.js, TypeScript).
- New dependencies in each app; no database, authentication or cloud resources.
- Changes `.github/workflows/project-ci.yml`, `README.md` and the "Stack and commands" section of `AGENTS.md` (followed by `npm run agents:sync`).

## Out of scope

- Any product feature, database, authentication or user accounts.
- Deployment, containers, Terraform or any Google Cloud resource (brief increment 4).
- Production hardening: rate limiting, logging pipelines, API versioning.
- Styling beyond a minimal readable page.

## Success verification

- Automated: API tests (health response, CORS header) and web tests (shows healthy and unreachable states) pass; `npm run check` passes; project CI passes.
- Manual: following the README, start the API and the web app, open the page in a browser and see the backend's status; stop the API and see the unreachable message.
