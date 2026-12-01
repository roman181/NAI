#!/usr/bin/env bash
set -euo pipefail

printf '\nNClaw Nexus – Setup-Prüfung\n'
if ! command -v node >/dev/null 2>&1; then
  echo "FEHLER: Node.js 20+ ist nicht installiert. https://nodejs.org/"
  exit 1
fi
if ! command -v npm >/dev/null 2>&1; then
  echo "FEHLER: npm wurde nicht gefunden. Node.js inklusive npm installieren."
  exit 1
fi

NODE_MAJOR="$(node -p 'Number(process.versions.node.split(".")[0])')"
if [ "$NODE_MAJOR" -lt 20 ]; then
  echo "FEHLER: Node.js 20+ erforderlich; gefunden: $(node --version)"
  exit 1
fi

echo "Node: $(node --version)"
echo "npm:  $(npm --version)"

if [ ! -f .env ]; then
  cp .env.example .env
  echo ".env aus .env.example angelegt. Bitte lokale Werte prüfen."
else
  echo ".env existiert bereits – nicht überschrieben."
fi

npm install
npm test

cat <<'EOF'

Setup-Prüfung abgeschlossen.
Dashboard: index.html im Browser öffnen.
Hinweis: Die Agentenruntime ist noch nicht implementiert.
Siehe docs/IMPLEMENTATION_STATUS.md und docs/INSTALLATION.md.
EOF
