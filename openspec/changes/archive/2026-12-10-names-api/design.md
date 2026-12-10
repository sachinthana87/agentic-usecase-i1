# Design

## Context

`apps/api/app/main.py` builds the FastAPI app in `create_app()`, with CORS middleware and one route,
`/api/health` (see the archived `walking-skeleton` change and the `api-health` spec). The stack and layout come
from [ADR 0001](../../../docs/decisions/0001-stack-and-repository-layout.md). See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- Add the endpoint with the least code and no new dependency.
- Reuse the existing CORS middleware so the policy is defined once.

**Non-Goals:**
- A data layer, response models for future fields, or configuration of the names.

## Decisions

1. **Names are a module-level constant** (`NAMES = ["Sachin", "Jenny"]`) returned by a new route in `create_app()`.
   Alternatives: environment variable or config file (rejected by the developer: they chose to keep the real names
   in code), or a database (no data layer exists and none is needed).
2. **Response is a bare JSON array of strings**, as the developer asked ("return as a json array"). Alternative:
   an object like `{"names": [...]}` or a list of objects, which would be easier to extend but was not requested.
   Changing the shape later is a breaking change to clients; no client uses it yet.
3. **Return a copy of the list** from the route so a caller or later code cannot mutate the constant.
4. **No new ADR:** the choice is small and easily reversible. The decision to publish real names is recorded here
   and in the proposal.

## Risks / Trade-offs

- [Personal data in a public repository, in code, tests and git history] -> Accepted by the developer, who also
  chose to include a family member's first name. It cannot be fully undone later, because git history keeps it.
- [A bare array cannot grow extra fields] -> Acceptable for now; a future change can add a new versioned or
  differently named endpoint.

## Security and data privacy

The endpoint is read-only, takes no input and needs no authentication, so injection and authorization risks do not
apply. CORS stays an explicit allow-list. The only data-privacy consideration is the publication of two real first
names, described above; no other personal data (surnames, contact details) is included.
