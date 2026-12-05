#!/bin/bash
# SessionStart hook: makes a fresh Claude Code cloud container ready to produce videos
# (Python venv with Kokoro + Whisper, npm deps, model caches) by running tools/setup.sh.
# Synchronous on purpose: a worker must not start rendering before the tools exist.
set -euo pipefail

if [ "${CLAUDE_CODE_REMOTE:-}" != "true" ]; then
  exit 0
fi

cd "${CLAUDE_PROJECT_DIR:-.}"

# Run the install only if a file that decides what gets installed has changed since the
# install last succeeded. The hash file lives inside .venv (git-ignored), so it disappears
# together with the packages.
hashes=.venv/.session-start.sha256
if ! sha256sum --check --status "$hashes" 2>/dev/null || [ ! -d node_modules/gsap ]; then
  rm -f "$hashes"
  bash tools/setup.sh
  sha256sum .claude/hooks/session-start.sh tools/setup.sh tools/kokoro_env.py requirements.txt requirements.lock package.json package-lock.json > "$hashes" || rm -f "$hashes"
fi
