# Product brief: agentic-usecase-i1

- Status: Approved (by Sachin Senevirathna, 2026-12-10)
- Last updated: 2026-12-10

A living document: it changes as we learn. The current state of the product is in `openspec/specs/`; this brief
is about intent, assumptions and what comes next.

## Vision
A small web app with a Next.js frontend and a Python backend, intended to run on Google Cloud. What the app
actually does is not decided yet; the first goal is a working frontend-to-backend foundation on a laptop.

## Users and their first job
| User | What they need to do first |
|---|---|
| The developer (the user) | Run the frontend and backend locally and see the frontend get data from the backend over a REST API |

End users of the product: not yet known (see Open questions).

## What we know
- "I want to build a small web app on Google Cloud."
- Next.js frontend and a Python backend.
- "I don't have an exact idea yet" for what the app does.
- "First I want to run this frontend and backend locally and have communication from frontend to backend using REST API."

## What we assume
| Assumption | Why | Revisit when |
|---|---|---|
| Project name `agentic-usecase-i1` | Taken from the repository folder | Anytime |
| Frontend in TypeScript; backend in Python 3.12 with FastAPI | Default offered at inception; FastAPI gives a REST API with OpenAPI docs and is small to start | Increment 1 proposal |
| One repository, with `apps/web` (Next.js) and `apps/api` (FastAPI) | Default offered; matches the layout in the project CI examples | Increment 1 proposal |
| Local development only for now; no cloud resources | The user's stated first goal | Increment 4 (deployment) |
| Code and CI on GitHub; the user is sole approver | Default offered; the framework's CI is GitHub Actions | Before the first PR |
| No compliance needs, non-sensitive data, small budget, no deadline | Defaults offered; the user did not name any constraint | Before storing real user data or deploying |
| No database and no authentication in the first increments | Not needed to prove the connection | Once the product idea is known |
| Success is "it runs locally and I can build on it" | User gave no other measure | When the product idea is known |

## Open questions
| Question | Needed by | Owner |
|---|---|---|
| What does the app do, and for whom? | Increment 3 (first real feature) | User |
| Which Google Cloud service hosts each part (e.g. Cloud Run, App Engine)? Is there a GCP project and billing account? | Increment 4 (deployment) | User |
| Does the app need a database or sign-in? Which? | When the product idea is known | User |
| Who may deploy to Google Cloud? | Increment 4 | User |

## Constraints
- Target platform: Google Cloud (service not chosen yet).
- Stack preferences: Next.js frontend, Python backend, REST between them.
- No other constraints known.

## Success
First milestone: from a clean checkout, following the README, one command per app starts the frontend and the
backend, and the page in the browser shows a value fetched from the backend's REST API.

## Increment backlog
Thin, end-to-end slices, in order. Each becomes an OpenSpec change when we start it.

| # | Increment | Someone can… | Status |
|---|---|---|---|
| 1 | Walking skeleton | Start the API and the web app locally and see the page display a response from `GET /api/health` | Done (archived `2026-12-10-walking-skeleton`) |
| 2 | Project CI | See lint and tests for both apps run on every pull request | Later |
| 3 | First feature | Use the first real feature, once the product idea is decided (one read and one write endpoint) | Later |
| 4 | Deploy to Google Cloud | Open the app at a public URL (needs the hosting and access decisions; each cloud step needs the user's go-ahead) | Later |

## Decisions
- [ADR 0001: Stack and repository layout](../decisions/0001-stack-and-repository-layout.md) (Accepted)

## Changes
| Date | What changed and why |
|---|---|
| 2026-12-10 | Initial brief from inception |
| 2026-12-10 | Increment 1 (walking skeleton) proposed and implemented on `feat/walking-skeleton` |
| 2026-12-10 | Increment 1 merged and archived; specs `api-health` and `web-connection-status` now in `openspec/specs/` |
| 2026-12-10 | Change `names-api` merged and archived: `GET /api/names` returns a fixed list (spec `names-list`); real first names published deliberately |
