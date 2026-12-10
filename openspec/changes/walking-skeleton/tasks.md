# Tasks

## 1. Backend: health endpoint (apps/api)

- [x] 1.1 Create `apps/api` with `pyproject.toml` (FastAPI, uvicorn, pytest, httpx, ruff), `.gitignore` for `.venv`; verify `pip install -e ".[dev]"` succeeds in a fresh virtualenv on Python 3.12
- [x] 1.2 Write tests for `GET /api/health` (200, `status` is `ok`) and CORS (allowed default origin; unlisted origin gets no allow-origin header), see them fail, then implement `app/main.py` with `WEB_ORIGINS`; verify `pytest` and `ruff check` pass
- [x] 1.3 Document running the API (`uvicorn app.main:app --reload --port 8000`) in `README.md` and verify `curl localhost:8000/api/health` returns `{"status":"ok"}` when run as written

## 2. Frontend: connection status page (apps/web)

- [x] 2.1 Create `apps/web` (Next.js App Router, TypeScript, ESLint, Vitest, React Testing Library) and `.env.example` with `NEXT_PUBLIC_API_URL`; verify `npm ci`, `npm run lint` and `npm run build` succeed
- [x] 2.2 Write tests for the home page with `fetch` mocked (healthy shows `ok`; network failure shows unreachable; non-2xx shows unreachable), see them fail, then implement `app/page.tsx`; verify `npm test` passes
- [ ] 2.3 Document running the web app (`npm run dev`) and the env var in `README.md`; verify the commands run as written

## 3. Integration, CI and docs

- [ ] 3.1 Manual end-to-end check: start both apps, open http://localhost:3000 and confirm the healthy status, then stop the API and confirm the unreachable message
- [ ] 3.2 Update `.github/workflows/project-ci.yml` with `api` and `web` jobs per the design, replacing the placeholder job; verify the workflow YAML is valid and each job's commands pass locally
- [ ] 3.3 Replace the TBD in `AGENTS.md` "Stack and commands" with the real install, run, lint and test commands, run `npm run agents:sync`, and update the brief's increment 1 status; verify `npm run agents:check` passes
- [ ] 3.4 Run `npm run check` and verify it passes
- [ ] 3.5 Self review with `sdlc-code-review` and `sdlc-security-review` and fix findings; verify no open findings remain

## Workflow follow-up

- Open the PR with `sdlc-pr-preparation` (names `OpenSpec: walking-skeleton`) when the user asks.
- After merge, archive the change with `openspec-archive-change`.
