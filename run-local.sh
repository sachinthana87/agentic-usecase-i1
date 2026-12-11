#!/usr/bin/env bash
# Run the API (FastAPI) and the web app (Next.js) locally for manual testing.
#
#   ./run-local.sh            set up what is missing, start both, stop both on Ctrl+C
#   API_PORT=8001 WEB_PORT=3001 ./run-local.sh
#
# First run creates apps/api/.venv (Python 3.12, via uv or python3.12) and installs apps/web/node_modules.
# Needs: Node 22+, and either `uv` or `python3.12`.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
API_PORT="${API_PORT:-8000}"
WEB_PORT="${WEB_PORT:-3000}"
API_URL="http://localhost:${API_PORT}"
WEB_URL="http://localhost:${WEB_PORT}"

die() { echo "error: $*" >&2; exit 1; }

port_in_use() { lsof -nP -iTCP:"$1" -sTCP:LISTEN >/dev/null 2>&1; }

command -v node >/dev/null || die "node is not installed (need Node 22+)"
command -v npm  >/dev/null || die "npm is not installed"
node_major="$(node -p 'process.versions.node.split(".")[0]')"
[ "$node_major" -ge 22 ] || die "Node 22+ required, found $(node -v)"

port_in_use "$API_PORT" && die "port $API_PORT is already in use (set API_PORT to use another)"
port_in_use "$WEB_PORT" && die "port $WEB_PORT is already in use (set WEB_PORT to use another)"

# --- API setup ---------------------------------------------------------------------------------
if [ ! -x "$ROOT/apps/api/.venv/bin/uvicorn" ]; then
  echo "==> Setting up the API (apps/api/.venv)"
  cd "$ROOT/apps/api"
  if command -v uv >/dev/null; then
    uv venv --python 3.12 .venv
    uv pip install --python .venv/bin/python -e ".[dev]"
  elif command -v python3.12 >/dev/null; then
    python3.12 -m venv .venv
    .venv/bin/pip install -e ".[dev]"
  else
    die "need uv or python3.12 to create the API environment"
  fi
fi

# --- Web setup ---------------------------------------------------------------------------------
if [ ! -d "$ROOT/apps/web/node_modules" ]; then
  echo "==> Installing web dependencies (apps/web)"
  (cd "$ROOT/apps/web" && npm ci)
fi

# --- Start both --------------------------------------------------------------------------------
cleanup() {
  trap - INT TERM EXIT
  echo
  echo "==> Stopping API and web app"
  kill 0 2>/dev/null || true
}
trap cleanup INT TERM EXIT

prefix() { sed -u "s/^/[$1] /" 2>/dev/null || sed "s/^/[$1] /"; }

echo "==> Starting API on $API_URL"
(
  cd "$ROOT/apps/api"
  WEB_ORIGINS="$WEB_URL" exec .venv/bin/uvicorn app.main:app --reload --port "$API_PORT" 2>&1 | prefix api
) &

echo "==> Starting web app on $WEB_URL"
(
  cd "$ROOT/apps/web"
  NEXT_PUBLIC_API_URL="$API_URL" exec npm run dev -- --port "$WEB_PORT" 2>&1 | prefix web
) &

# Wait for the API to answer, then say where to look.
for _ in $(seq 1 60); do
  if curl -fsS "$API_URL/api/health" >/dev/null 2>&1; then
    echo
    echo "================================================================"
    echo " API:  $API_URL/api/health   $API_URL/api/names"
    echo " Web:  $WEB_URL"
    echo " Ctrl+C stops both."
    echo "================================================================"
    break
  fi
  sleep 1
done

wait
