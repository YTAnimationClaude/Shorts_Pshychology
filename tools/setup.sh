#!/usr/bin/env bash
# One-time environment setup. Idempotent. Kokoro needs Python 3.10-3.12 (not 3.13).
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
export UV_SYSTEM_CERTS=1 HF_HUB_DISABLE_XET=1
PYBIN="$(command -v python3.12 || command -v python3.11 || command -v python3.10 || true)"
[ -n "$PYBIN" ] || { echo "need python3.10-3.12 for Kokoro"; exit 1; }
if [ ! -x .venv/bin/python ]; then
  if command -v uv >/dev/null; then uv venv --python "$PYBIN" .venv; else "$PYBIN" -m venv .venv; fi
fi
if command -v uv >/dev/null; then uv pip install --python .venv/bin/python -r requirements.txt
else .venv/bin/python -m pip install -r requirements.txt; fi
[ -d node_modules/gsap ] || npm install --no-audit --no-fund
node -e "require('playwright')" 2>/dev/null || { echo "Playwright is not available: in Claude cloud sessions it is pre-installed; elsewhere run: npm i -D playwright && npx playwright install chromium"; exit 1; }
command -v ffmpeg >/dev/null || { echo "ffmpeg is required"; exit 1; }
# warm the Kokoro model cache (free, ~330 MB, plain HTTPS)
.venv/bin/python - <<'PY' 2>&1 | grep -v -i -E "warn|super\(\)|WeightNorm" || true
import json, pathlib, warnings; warnings.filterwarnings("ignore")
from kokoro import KPipeline
v = json.loads(pathlib.Path("channel/voice.json").read_text())["kokoro"]["voice"]
p = KPipeline(lang_code=v[0], repo_id="hexgrad/Kokoro-82M")
for r in p("Setup complete.", voice=v): pass
print("kokoro ok:", v)
# speech-to-text model used by the QA gate (free, ~460 MB)
from faster_whisper import WhisperModel
WhisperModel("small.en", device="cpu", compute_type="int8"); print("whisper ok: small.en")
PY
echo "setup done"
