#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_DIR"

run_timed() {
  local label="$1"
  shift
  printf '+ %s\n' "$label"
  /usr/bin/time -p "$@"
}

: "${CAPTURE_URL:?Set CAPTURE_URL to the exact URL to capture.}"
: "${CAPTURE_DIR:?Set CAPTURE_DIR to the evidence output directory.}"
if [[ "$CAPTURE_DIR" == "$PROJECT_DIR" || "$CAPTURE_DIR" == "$PROJECT_DIR/"* ]]; then
  printf 'CAPTURE_DIR must be outside the project source directory.\n' >&2
  exit 1
fi

run_timed 'Create screenshot output directory' mkdir -p "$CAPTURE_DIR"
run_timed 'Capture desktop and mobile views' node "$PROJECT_DIR/scripts/capture.mjs"
