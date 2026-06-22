#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# Demo-Start für "GerüstWerk Rhein-Main" — baut das Frontend, befüllt den
# Katalog und startet App + API auf einer Origin (http://localhost:8080).
# Admin-Bereich: /admin  ·  Token: demo-admin-2026
# Beenden mit Strg+C.
# ─────────────────────────────────────────────────────────────────────────────
set -euo pipefail
cd "$(dirname "$0")"

export NODE_ENV=production
export PORT="${PORT:-8080}"
export ADMIN_TOKEN="${ADMIN_TOKEN:-demo-admin-2026}"
export DB_PATH="${DB_PATH:-./data/geruestwerk.db}"

echo "→ Abhängigkeiten prüfen…"
[ -d node_modules ] || npm install

echo "→ Frontend bauen…"
npm run build

echo "→ Katalog seeden…"
npm run seed

echo ""
echo "─────────────────────────────────────────────"
echo "  Demo läuft auf:  http://localhost:$PORT"
echo "  Admin-Bereich:   http://localhost:$PORT/admin"
echo "  Admin-Token:     $ADMIN_TOKEN"
echo "─────────────────────────────────────────────"
echo ""

exec node server/index.js
