# Tasks

## 1. Names endpoint (apps/api)

- [x] 1.1 Write tests in `apps/api/tests/test_names.py` for `GET /api/names` (200, exact array `["Sachin", "Jenny"]` in order, `application/json`, CORS for the default origin and none for an unlisted origin) and see them fail; verify `pytest` reports the failures for the missing route
- [x] 1.2 Implement the route in `apps/api/app/main.py` (constant list, returns a copy); verify `pytest` and `ruff check .` pass in `apps/api`
- [x] 1.3 Document `GET /api/names` in the "Run the API" section of `README.md`; verify that `curl localhost:8000/api/names` against a running API prints `["Sachin","Jenny"]` as documented

## 2. Wrap-up

- [x] 2.1 Run `npm run check` and the API and web test, lint and build commands; verify all pass
- [x] 2.2 Self review with `sdlc-code-review` and `sdlc-security-review` and fix findings; verify no open findings remain

## Workflow follow-up

- Open the PR with `sdlc-pr-preparation` (names `OpenSpec: names-api`) when the user asks.
- After merge, archive the change with `openspec-archive-change`.
