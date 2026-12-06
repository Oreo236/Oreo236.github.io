#!/usr/bin/env bash
# Serve the portfolio locally. Usage: ./run.sh [port]
set -e
cd "$(dirname "$0")"
PORT="${1:-8000}"

echo "♡ Portfolio running at http://localhost:${PORT}  (Ctrl+C to stop)"

if command -v python3 >/dev/null 2>&1; then
    exec python3 -m http.server "$PORT"
elif command -v npx >/dev/null 2>&1; then
    exec npx --yes serve -l "$PORT" .
else
    echo "Need python3 or Node (npx) installed to serve the site." >&2
    exit 1
fi
