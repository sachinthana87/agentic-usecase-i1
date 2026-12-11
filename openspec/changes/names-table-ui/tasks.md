# Tasks

## 1. Names table in the web app

- [x] 1.1 Write failing tests in `apps/web/__tests__/` for each `names-table` scenario (rows in order, empty list, loading, network failure, non-2xx, non-string-array body, names/health independence). Verify: `npm test` in `apps/web` fails only on the new tests.
- [x] 1.2 Implement the `NamesTable` component and render it from the home page, sharing the API base URL constant. Verify: the new tests pass and the existing health tests still pass (`npm test`).
- [ ] 1.3 Document the names table in the web section of `README.md`. Verify: the README describes what the page shows and mentions it needs the API running.

## 2. Verification

- [ ] 2.1 Run `npm run lint`, `npm test` and `npm run build` in `apps/web`, and `npm run check` at the repo root. Verify: all exit 0.
- [ ] 2.2 Start the API and the web app and open http://localhost:3000. Verify: the table shows Sachin and Jenny, and stopping the API shows the error message instead.
- [ ] 2.3 Run `sdlc-code-review` and `sdlc-security-review` on the diff. Verify: no unresolved findings.
