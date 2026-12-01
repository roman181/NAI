#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_DIR"
PORT="${PORT:-3000}"
export PORT

run_timed() {
  local label="$1"
  shift
  printf '+ %s\n' "$label"
  /usr/bin/time -p "$@"
}

run_timed 'Install project dependencies' npm install --no-audit --no-fund
run_timed 'Build static app into dist' npm run build

metadata_dir="${OPENCODE_WEB_DIR:-/home/runner/work/_temp/omgithub-web}"
run_timed 'Create deployment metadata directory' mkdir -p "$metadata_dir"
run_timed 'Write deployment output metadata' node --input-type=module -e '
import { writeFileSync } from "node:fs";
const project = process.cwd();
const directory = `${project}/dist`;
writeFileSync(`${process.env.OPENCODE_WEB_DIR || "/home/runner/work/_temp/omgithub-web"}/deployment-output.json`, JSON.stringify({ project, directory }, null, 2) + "\n");
'

printf 'Serving %s on 0.0.0.0:%s\n' "$PROJECT_DIR/dist" "$PORT"
run_timed 'Serve built static app (foreground)' node scripts/serve-static.mjs
