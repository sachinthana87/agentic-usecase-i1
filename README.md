# agentic-usecase-i1

A small web app with a Next.js frontend and a Python (FastAPI) backend, intended to run on Google Cloud. It is built by one developer; what the app does is still being decided (see [the product brief](docs/product/brief.md)).

This project uses the agentic SDLC framework: see [docs/framework/](docs/framework/README.md) and
[AGENTS.md](AGENTS.md).

## Quick start

```bash
npm install
npm run check
```

### Run both apps for testing

```bash
./run-local.sh        # sets up what is missing, starts API (:8000) and web (:3000); Ctrl+C stops both
```

Override ports with `API_PORT` and `WEB_PORT`. Needs Node 22+ and `uv` or `python3.12`. The two sections below
describe running each app on its own.

### Run the API (`apps/api`)

Requires Python 3.12.

```bash
cd apps/api
python3.12 -m venv .venv            # or: uv venv --python 3.12 .venv
.venv/bin/pip install -e ".[dev]"   # or: uv pip install --python .venv/bin/python -e ".[dev]"
.venv/bin/uvicorn app.main:app --reload --port 8000
curl localhost:8000/api/health      # {"status":"ok"}
```

Endpoints:

| Endpoint | Returns |
|---|---|
| `GET /api/health` | `{"status":"ok"}` |
| `GET /api/names` | `["Sachin","Jenny"]` (a fixed list) |

Set `WEB_ORIGINS` (comma-separated) to change which web origins may call the API; the default is
`http://localhost:3000`.

Test and lint: `.venv/bin/pytest` and `.venv/bin/ruff check .`

### Run the web app (`apps/web`)

Requires Node 22 or later. Start the API first (above), then:

```bash
cd apps/web
npm ci
cp .env.example .env.local   # optional: the API URL defaults to http://localhost:8000
npm run dev                  # http://localhost:3000
```

The page shows "Backend is healthy" when it can reach the API, and "Backend is unreachable" when it cannot.
Below that, a table lists the names returned by `GET /api/names` (one row per name). It shows "Loading names…" while
waiting, "There are no names." for an empty list, and "The names could not be loaded." if the request fails; the API
must be running for the table to fill. The table and the health message work independently.
`NEXT_PUBLIC_API_URL` sets the API base URL; it is visible in the browser, so never put a secret in it.

Test, lint and build: `npm test`, `npm run lint` and `npm run build`.
