# 0001. Stack and repository layout

- Status: Accepted (approved by Sachin Senevirathna, 2026-12-10)
- Date: 2026-12-10

## Context
The user wants a small web app with a Next.js frontend and a Python backend, eventually on Google Cloud. The first
increment is to run both locally and connect them over REST. The product itself is not defined yet, so the choice
should be small, conventional and easy to change.

## Decision
- One repository with two apps: `apps/web` (Next.js, TypeScript) and `apps/api` (Python 3.12, FastAPI).
- The frontend talks to the backend over JSON REST under `/api/...`. Locally the web app calls the API at a
  configurable base URL (`NEXT_PUBLIC_API_URL`, default `http://localhost:8000`); the API allows that origin via CORS.
- Hosting, database and authentication are not decided here; they get their own ADRs when an increment needs them.

## Consequences
- Two toolchains (Node and Python), so CI and the README must cover both.
- FastAPI provides OpenAPI docs, which helps later contract checks.
- Backend and frontend can be deployed separately later without restructuring.
- Alternative considered: Flask (simpler but no built-in request validation or OpenAPI); a Next.js-only app was
  ruled out because the user asked for a Python backend.
