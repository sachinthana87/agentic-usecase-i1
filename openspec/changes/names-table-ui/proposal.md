# Proposal

## Why

`GET /api/names` returns a list of names, but nothing in the web app shows it yet. A table on the home page lets a person see the data the backend returns, as the first data-driven view on top of the walking skeleton.

## What Changes

- The web home page requests `GET /api/names` and shows the returned names in a table, one row per name, in the order returned.
- The page shows a loading message while waiting, an empty-state message when the list is empty, and an error message when the request fails or the response is not a list of strings.
- The existing backend-health display is unchanged and keeps working independently of the table.
- README documents the new view.

No backend change: the endpoint already exists (change `names-api`).

## Capabilities

### New Capabilities
- `names-table`: the web page lists the names returned by the backend names endpoint in a table, with loading, empty and error states.

### Modified Capabilities

None. `web-connection-status` keeps its requirements.

## Impact

- Code: `apps/web/app/page.tsx` (or a small component it renders) and `apps/web/__tests__/`.
- Docs: `README.md` (web section).
- API: none; consumes `GET /api/names` as specified by the in-flight change `names-api` (not yet archived).
- Dependencies: none.
