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
# exact tested versions first (requirements.lock); if the lock cannot be satisfied, the open list
if command -v uv >/dev/null; then
  uv pip install --python .venv/bin/python -r requirements.lock || uv pip install --python .venv/bin/python -r requirements.txt
else
  .venv/bin/python -m pip install -r requirements.lock || .venv/bin/python -m pip install -r requirements.txt
fi
[ -d node_modules/gsap ] || npm install --no-audit --no-fund
node -e "require('playwright')" 2>/dev/null || { echo "Playwright is not available: in Claude cloud sessions it is pre-installed; elsewhere run: npm i -D playwright && npx playwright install chromium"; exit 1; }
command -v ffmpeg >/dev/null || { echo "ffmpeg is required"; exit 1; }
# Warm the model caches and prove both models actually run (free; Kokoro ~330 MB, Whisper ~460 MB).
# A failure here must fail the setup: a container that cannot speak cannot make a draft.
log="$(mktemp)"
if ! .venv/bin/python - >"$log" 2>&1 <<'PY'
import json, pathlib, sys, warnings; warnings.filterwarnings("ignore")
sys.path.insert(0, "tools"); from kokoro_env import prepare; prepare()
import spacy
assert spacy.util.is_package("en_core_web_sm"), "en_core_web_sm is not installed (see requirements.txt)"
from kokoro import KPipeline
v = json.loads(pathlib.Path("channel/voice.json").read_text())["kokoro"]["voice"]
p = KPipeline(lang_code=v[0], repo_id="hexgrad/Kokoro-82M")
r = next(iter(p("Setup complete.", voice=v)))
assert len(r.audio) > 8000 and any(t.start_ts is not None for t in r.tokens), "Kokoro produced no audio or no word timings"
print("kokoro ok:", v)
from faster_whisper import WhisperModel
WhisperModel("small.en", device="cpu", compute_type="int8"); print("whisper ok: small.en")
PY
then
  grep -v -i -E "warn|super\(\)|WeightNorm" "$log" | tail -20; echo "SETUP FAILED: the voice or speech-to-text model does not run (full log: $log)"; exit 1
fi
grep -E "^(kokoro|whisper) ok" "$log"; rm -f "$log"
echo "setup done"
