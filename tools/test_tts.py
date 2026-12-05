#!/usr/bin/env python3
"""Offline test of the ElevenLabs path in tts.py: fake character timings, no API call, no credits."""
import importlib.util, json, sys
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parent.parent
sys.argv = ["tts"]
spec = importlib.util.spec_from_file_location("tts", ROOT / "tools" / "tts.py"); tts = importlib.util.module_from_spec(spec); spec.loader.exec_module(tts)
script = {"beats": [
    {"id": "a", "say": "Stare at the white dot. Don't look away.", "pause": 0.2},
    {"id": "h", "hold": 2.0},
    {"id": "b", "say": "It's called motion-induced blindness, first described in 2001."},
    {"id": "c", "say": "You don't see the world.", "pause": 0.1},
]}
segs = tts.eleven_segments(script)
assert [[b["id"] for b in s] for s in segs] == [["a"], ["h"], ["b", "c"]], segs
seg = segs[2]; text = tts.eleven_text(seg); chars = list(text); st, en, t = [], [], 0.3
for ch in chars:
    d = 0.04 if ch == " " else 0.06; st.append(t); t += d; en.append(t)
    if ch in ".?!": t += 0.3
parts = tts.align_segment(seg, chars, st, en)
for b, spans, _, _ in parts:
    assert len(spans) == len(tts.split_words(b["say"])), (b["id"], [s[0] for s in spans])
assert parts[0][1][2][0] == "motion-induced", parts[0][1][2]           # hyphenated word stays one caption word
audio = (np.random.default_rng(0).standard_normal(int((t + 0.2) * tts.SR)) * 0.01).astype(np.float32)
lo, hi = parts[0][1][-1][2], parts[1][1][0][1]; audio[int(lo * tts.SR) + 2000:int(lo * tts.SR) + 4000] = 0
q = tts.quietest(audio, lo, hi); assert lo < q < hi and abs(q - (lo + 3000 / tts.SR)) < 0.03, q
beats = []
for b, sp, _, _ in parts:                                            # each beat: its words re-based to 50 ms after the cut
    rel = [(x, s - sp[0][1] + 0.05, e - sp[0][1] + 0.05) for x, s, e in sp]
    beats.append({"id": b["id"], "audio": audio[: int((rel[-1][2] + 0.1) * tts.SR)], "spans": rel})
_, timing = tts.assemble({"beats": seg}, beats, 0.04)
ws = [w for b in timing["beats"] for w in b["words"]]
assert all(b2["start"] >= b1["end"] for b1, b2 in zip(timing["beats"], timing["beats"][1:]))
assert all(w["e"] >= w["s"] for w in ws) and ws[-1]["p"] == "."
print("tts alignment ok")
