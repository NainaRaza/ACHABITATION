#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
if command -v node >/dev/null 2>&1; then
  node scripts/static-server.mjs
elif command -v python3 >/dev/null 2>&1; then
  python3 -m http.server 5173
elif command -v python >/dev/null 2>&1; then
  python -m http.server 5173
else
  echo "Node ou Python est requis pour servir le front web statique. Aucun npm install n'est nécessaire." >&2
  exit 1
fi
