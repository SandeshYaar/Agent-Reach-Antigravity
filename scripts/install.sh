#!/usr/bin/env bash
set -euo pipefail

# Install Agent Reach for Antigravity on macOS / Linux.
# Credits: Neo Reid (@iamneopan / Panniantong) — https://github.com/Panniantong/Agent-Reach

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

if command -v node >/dev/null 2>&1; then
  exec node "$SCRIPT_DIR/install.mjs" "$@"
fi

REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
TARGET="${HOME}/.gemini/config/plugins/agent-reach-antigravity"
FORCE=0
WITH_CLI=0

for arg in "$@"; do
  case "$arg" in
    --workspace) TARGET="${PWD}/.agents/plugins/agent-reach-antigravity" ;;
    --force) FORCE=1 ;;
    --with-cli) WITH_CLI=1 ;;
  esac
done

if [[ -e "$TARGET" && "$FORCE" -ne 1 ]]; then
  echo "Destination already exists: $TARGET (re-run with --force to replace)" >&2
  exit 1
fi

rm -rf "$TARGET"
mkdir -p "$TARGET"

for item in plugin.json README.md CREDITS.md LICENSE NOTICE mcp_config.json.example assets rules skills docs; do
  cp -R "$REPO_ROOT/$item" "$TARGET/$item"
done

echo "Installed Agent Reach for Antigravity to: $TARGET"
echo "Credits: Neo Reid (@iamneopan / Panniantong) — https://github.com/Panniantong/Agent-Reach"

if [[ "$WITH_CLI" -eq 1 ]]; then
  uv tool install --force https://github.com/Panniantong/Agent-Reach/releases/latest/download/agent-reach.zip
  agent-reach setup
fi
