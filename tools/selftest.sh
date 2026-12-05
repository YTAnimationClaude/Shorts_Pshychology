#!/usr/bin/env bash
# One-minute toolchain check for a fresh container. Spends nothing, renders no full video.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
PY=.venv/bin/python; export HF_HUB_DISABLE_XET=1; ok() { echo "ok   $1"; }
for f in tools/*.py; do "$PY" -m py_compile "$f"; done; ok "python tools compile"
for f in tools/*.cjs; do node --check "$f"; done; ok "node tools parse"
for c in ffmpeg ffprobe node git; do command -v "$c" >/dev/null || { echo "MISSING $c"; exit 1; }; done; ok "ffmpeg, node, git present"
node -e "require('playwright')"; ok "playwright available"
"$PY" tools/test_tts.py; ok "narration alignment (mock ElevenLabs response, no API call)"
"$PY" - <<'PY'
import sys, numpy as np; sys.path.insert(0, "tools")
from sfx import SFX, render_sfx, render_bed
x = render_sfx([{"name": n, "t": i * 0.3} for i, n in enumerate(SFX)], 5.0); b = render_bed(4.0, 3)
assert np.isfinite(x).all() and np.isfinite(b).all() and abs(x).max() > 0 and abs(b).max() > 0
PY
ok "sound synthesis"
"$PY" tools/check.py motion-induced-blindness >/dev/null; ok "rules check passes on the reference video"
node tools/render.cjs motion-induced-blindness --info >/dev/null 2>&1; ok "reference scene builds in the browser"
node tools/render.cjs _kit-gallery --info >/dev/null 2>&1; ok "kit gallery builds (every shared component)"
d="$(mktemp -d)"; node tools/render.cjs motion-induced-blindness --still 0,20 --still-out "$d" >/dev/null 2>&1
[ "$(ls "$d" | wc -l)" = 2 ] && [ "$(stat -c %s "$d"/t000.00.png)" -gt 100000 ]; rm -rf "$d"; ok "frames render (1080x1920 stills)"
"$PY" - <<'PY' 2>/dev/null || { echo "FAILED: Kokoro does not run (try ./short setup; see docs/PLAYBOOK.md, Environment)"; exit 1; }
import warnings, sys; warnings.filterwarnings("ignore")
sys.path.insert(0, "tools"); from kokoro_env import prepare; prepare()
import json, pathlib, spacy
assert spacy.util.is_package("en_core_web_sm")
from kokoro import KPipeline
v = json.loads(pathlib.Path("channel/voice.json").read_text())["kokoro"]["voice"]
r = next(iter(KPipeline(lang_code=v[0], repo_id="hexgrad/Kokoro-82M")("Self test.", voice=v)))
assert len(r.audio) > 8000 and any(t.start_ts is not None for t in r.tokens)
PY
ok "Kokoro speaks and returns word timings"
echo "selftest passed"
