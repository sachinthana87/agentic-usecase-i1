# agentic-usecase-i1

A small web app with a Next.js frontend and a Python (FastAPI) backend, intended to run on Google Cloud. It is built by one developer; what the app does is still being decided (see [the product brief](docs/product/brief.md)).

This project uses the agentic SDLC framework: see [docs/framework/](docs/framework/README.md) and
[AGENTS.md](AGENTS.md).

## Quick start

```bash
npm install
npm run check
```

### Run the API (`apps/api`)

Requires Python 3.12.

```bash
cd apps/api
python3.12 -m venv .venv            # or: uv venv --python 3.12 .venv
.venv/bin/pip install -e ".[dev]"   # or: uv pip install --python .venv/bin/python -e ".[dev]"
.venv/bin/uvicorn app.main:app --reload --port 8000
curl localhost:8000/api/health      # {"status":"ok"}
```

Set `WEB_ORIGINS` (comma-separated) to change which web origins may call the API; the default is
`http://localhost:3000`.

Test and lint: `.venv/bin/pytest` and `.venv/bin/ruff check .`
