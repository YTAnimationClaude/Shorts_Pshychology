#!/usr/bin/env python3
"""Check that every beat boundary of the narration falls BETWEEN the right words (not one word late or early).

    ../.venv/bin/python tools/pause_check.py

Whisper (small.en, local) gives word times for build/voice.wav; its words are aligned to the script's words; for
every beat the last word must end before the beat boundary (the midpoint of the gap to the next beat in
timing.json would not do: we use the inserted pauses) and the next beat's first word must start after it.
Reports beats whose last word is heard after, or whose first word is heard before, the silence the script put there.
"""
import difflib, json, os, re, sys
from pathlib import Path
import numpy as np, soundfile as sf
VID = Path(__file__).resolve().parent.parent / os.environ.get("LF_VIDEO", "video"); B = VID / "build"
norm = lambda s: re.sub(r"[^a-z0-9']", "", s.lower())

def main():
    import librosa
    from faster_whisper import WhisperModel
    script = json.loads((VID / "script.json").read_text())
    beats = [b for c in script["chapters"] for b in c["beats"] if b.get("say")]
    want = []                                             # (word, beat index)
    for i, b in enumerate(beats):
        for w in b.get("tts", b["say"]).replace("-", " ").split():
            if norm(w): want.append((norm(w), i))
    y, _ = librosa.load(str(B / "voice.wav"), sr=16000, mono=True)
    segs, _ = WhisperModel("small.en", device="cpu", compute_type="int8").transcribe(y, beam_size=5, word_timestamps=True, vad_filter=False)
    got = [(norm(w.word), w.start, w.end) for s in segs for w in s.words if norm(w.word)]
    sm = difflib.SequenceMatcher(None, [w for w, _ in want], [g[0] for g in got], autojunk=False)
    first, last = {}, {}                                  # beat -> heard start of its first matched word / end of its last
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag != "equal": continue
        for k in range(i2 - i1):
            bi = want[i1 + k][1]; s, e = got[j1 + k][1], got[j1 + k][2]
            first.setdefault(bi, (want[i1 + k][0], s)); last[bi] = (want[i1 + k][0], e)
    # inserted pauses = runs of digital silence of 0.45 s or more in the voice track
    x, sr = sf.read(B / "voice.wav", dtype="float32"); z = np.abs(x) < 1e-4
    edges = np.diff(np.concatenate([[0], z.astype(np.int8), [0]])); st, en = np.where(edges == 1)[0] / sr, np.where(edges == -1)[0] / sr
    sil = [(a, b) for a, b in zip(st, en) if b - a >= 0.95]      # the voice's own pauses are shorter than this
    bad = 0
    for a, b in sil:
        # words heard inside a silence cannot be; words straddling tell us the cut is in the wrong place
        prev = max((i for i in last if last[i][1] <= a + 0.25), default=None, key=lambda i: last[i][1])
        nxt = min((i for i in first if first[i][1] >= b - 0.25), default=None, key=lambda i: first[i][1])
        if prev is None or nxt is None: continue
        # between the silence's two sides the beat index must change, and no beat may have words on both sides
        both = [i for i in first if first[i][1] < a and i in last and last[i][1] > b]
        for i in both:
            bad += 1; print(f"PAUSE INSIDE BEAT '{beats[i]['id']}' at {a:.2f}-{b:.2f}s: \"{beats[i]['say'][:60]}\"")
    print(f"pause_check: {len(sil)} inserted pauses, {bad} inside a beat")
    sys.exit(1 if bad else 0)

if __name__ == "__main__":
    main()
