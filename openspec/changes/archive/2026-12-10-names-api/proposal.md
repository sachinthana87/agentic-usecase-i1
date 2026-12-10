# Proposal

## Why

The product idea is still open, so the next step is a first real read endpoint that returns data from the
backend, small enough to need no database. A list of names (the developer's and their wife's) gives the project
a first data-returning API to build on, and a concrete payload for the web app to show later.

## What Changes

- Add `GET /api/names` to `apps/api`, returning a JSON array of strings: `["Sachin", "Jenny"]`.
- The names are fixed in the backend code; nothing is stored, edited or read from configuration.
- The endpoint follows the same CORS rules as `/api/health`.
- Add automated tests for the response and for CORS, and document the endpoint in the README.

## Capabilities

### New Capabilities
- `names-list`: the backend exposes the fixed list of names over REST as a JSON array.

### Modified Capabilities
<!-- None: `api-health` is unchanged; CORS behaviour is reused, not changed. -->

## Impact

- `apps/api/app/main.py` (one route and one constant), `apps/api/tests/`, and the API section of `README.md`.
- No new dependencies, commands, CI jobs, database, authentication or cloud resources.
- **Privacy:** the real first names of the developer and their wife are committed to a public repository. This was a deliberate choice by the developer, made after the alternatives (configuration-only names, placeholder names) were offered.

## Out of scope

- Showing the names on the web page (a later change).
- Adding, editing or deleting names, request parameters, pagination or any storage.
- Reading names from environment variables or files.
- Authentication, rate limiting and deployment.

## Success verification

- Automated: new API tests pass (exact array and order, status and content type, CORS for allowed and unlisted origins); existing tests still pass; `npm run check` and project CI pass.
- Manual: start the API and run `curl localhost:8000/api/names`; it prints `["Sachin","Jenny"]`.
