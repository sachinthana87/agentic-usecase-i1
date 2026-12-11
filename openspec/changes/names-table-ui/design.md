# Design

## Context

`apps/web/app/page.tsx` is a single client component that fetches `/api/health` in an effect with a cancel flag and a three-state union (`loading`, `healthy`, `unreachable`). Tests mock global `fetch` with Vitest and Testing Library. The page uses inline styles; there is no UI library. Next.js in this repo has breaking changes from older versions: read the relevant guide in `apps/web/node_modules/next/dist/docs/` before writing code (see `apps/web/AGENTS.md`).

## Goals / Non-Goals

**Goals:**
- Show the names in a plain, accessible HTML table, following the existing page's fetch pattern.
- Keep the health and names requests independent.

**Non-Goals:**
- Sorting, filtering, pagination, search or editing.
- Any backend or API-contract change.
- Adding a UI or table library, or a global styling system.

## Decisions

- **Plain `<table>` with `<thead>`/`<tbody>`, one "Name" column.** The API returns bare strings, so there is nothing else to show. Alternatives (a table library, a list) add a dependency or lose the table the user asked for.
- **Separate state and fetch for names, in a small `NamesTable` component** rendered by the page. Keeps `page.tsx` readable and lets the two requests fail independently. Alternative: extend the single `Status` union in `page.tsx`; rejected because it couples two unrelated failures.
- **Same pattern as health:** `fetch` in `useEffect` with a cancel flag, reading the base URL from the existing `NEXT_PUBLIC_API_URL` constant (shared rather than duplicated).
- **Validate the body** as an array of strings; anything else is the error state. The backend is trusted for shape but the page must not crash on a surprise.
- **React keys:** rows are keyed by index plus name, since names are not guaranteed unique.

## Risks / Trade-offs

- [`names-api` is not archived yet, so `openspec/specs/` has no names endpoint spec] → this change depends only on the endpoint behaviour, which is merged on `main`; archive order does not matter.
- [CORS blocks the browser request] → `names-api` already specifies the same CORS policy as health; the manual check in tasks covers it.

## Assumptions

- Column header is "Name"; no row-number column.
- Loading, empty and error messages are plain text, worded in the tests.
