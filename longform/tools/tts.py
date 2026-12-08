#!/usr/bin/env python3
"""Long-form narration with the FREE local voice only: video/script.json -> video/build/voice.wav + timing.json (+ captions.srt).

    ../.venv/bin/python tools/tts.py [--speed 1.0]

Kokoro `af_heart` (channel/voice.json, the Shorts' draft voice). Each beat is synthesised on its own and
cached by (voice, speed, text), so editing one line re-voices only that line. No paid voice is ever called here.

script.json: { slug, voice: {speed, gap}, chapters: [{ id, title, lead, tail, beats: [{ id, say, tts?, pause?, hold?, speed? }] }] }
  say   the words as shown in captions; tts = optional respelling for the voice (same word count)
  pause extra silence after the beat (s); hold = a silent beat of that many seconds (no say)
timing.json: { duration, chapters: [{id, title, start, end}], beats: [{ id, chapter, start, end, words: [{w, s, e, p}] }] }
"""
import argparse, hashlib, json, re, sys
from pathlib import Path
import numpy as np, soundfile as sf

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
VID = ROOT / "video"
SR = 48000
PUNCT = ".,!?;:…—"


def split_words(text):
    out = []
    for raw in text.split():
        m = re.match(r"^(.*?)([%s\"”’)]*)$" % re.escape(PUNCT), raw)
        w, p = m.group(1), m.group(2)
        if not re.search(r"[A-Za-z0-9]", w):
            if out: out[-1]["p"] += raw
            continue
        out.append({"w": w, "p": p})
    return out


_pipe = None
def synth(text, voice, speed):
    """-> (audio 48 kHz float32 trimmed to the speech, spans [(text, s, e)])"""
    global _pipe
    from scipy.signal import resample_poly
    if _pipe is None:
        import warnings; warnings.filterwarnings("ignore")
        sys.path.insert(0, str(HERE)); from kokoro_env import prepare; prepare()
        from kokoro import KPipeline
        _pipe = KPipeline(lang_code=voice[0], repo_id="hexgrad/Kokoro-82M")
    chunks, spans, off = [], [], 0.0
    for r in _pipe(text, voice=voice, speed=speed, split_pattern=None):
        a = r.audio.numpy().astype(np.float32); cur = None
        for tk in (r.tokens or []):
            if tk.start_ts is None or tk.end_ts is None: continue
            if re.search(r"[A-Za-z0-9]", tk.text):
                if cur is None: cur = [tk.text, off + tk.start_ts, off + tk.end_ts]
                else: cur[0] += tk.text; cur[2] = off + tk.end_ts
            if tk.whitespace and cur is not None: spans.append(tuple(cur)); cur = None
        if cur is not None: spans.append(tuple(cur))
        chunks.append(a); off += len(a) / 24000
    a = np.concatenate(chunks) if chunks else np.zeros(1, np.float32)
    if spans:
        # trim to the speech, with the edges found from the sound itself (time marks can run late)
        env = np.abs(a); thr = max(env.max() * 0.012, 1e-4); idx = np.where(env > thr)[0]
        s0 = max(0.0, min(spans[0][1], idx[0] / 24000) - 0.03); s1 = min(len(a) / 24000, max(spans[-1][2], idx[-1] / 24000) + 0.06)
        a = a[int(s0 * 24000):int(s1 * 24000)].copy(); spans = [(t, s - s0, e - s0) for t, s, e in spans]
    n = min(240, len(a) // 2); fade = np.linspace(0, 1, n, dtype=np.float32); a[:n] *= fade; a[-n:] *= fade[::-1]
    return resample_poly(a, 2, 1).astype(np.float32), spans


def cached(text, voice, speed, cache):
    key = hashlib.sha1(f"{voice}|{speed:.3f}|{text}".encode()).hexdigest()[:16]
    w, j = cache / f"{key}.wav", cache / f"{key}.json"
    if w.exists() and j.exists():
        a, _ = sf.read(w, dtype="float32"); return a, [tuple(x) for x in json.loads(j.read_text())]
    a, spans = synth(text, voice, speed)
    sf.write(w, a, SR, subtype="FLOAT"); j.write_text(json.dumps(spans)); return a, spans


def spread(words, spans, t0, t1):
    if len(spans) == len(words):
        for w, (_, s, e) in zip(words, spans): w["s"], w["e"] = round(s, 3), round(e, 3)
        return True
    total = sum(len(w["w"]) + 1 for w in words) or 1; t = t0
    for w in words:
        d = (t1 - t0) * (len(w["w"]) + 1) / total; w["s"], w["e"] = round(t, 3), round(t + d, 3); t += d
    return False


def srt_time(t):
    ms = int(round(t * 1000)); return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"


def eleven_all(script, approved, dry):
    """PAID voice (ElevenLabs, channel/voice.json). Only ever run on the owner's explicit yes in chat for this take.
    Uses the Shorts tool's request, cache and cutting code (imported, not changed). One request per group of
    consecutive spoken beats inside a chapter (at most ~900 characters), every response cached in build/elevenlabs/.
    -> {beat id: (audio, spans)}, set of beat ids that start a new request."""
    import importlib.util
    spec = importlib.util.spec_from_file_location("shorts_tts", ROOT.parent / "tools" / "tts.py"); st = importlib.util.module_from_spec(spec); spec.loader.exec_module(st)
    flat, heads, n = [], set(), 0
    for c in script["chapters"]:
        size = 0; flat.append({"id": f"_split{n}", "hold": 0}); n += 1; new = True
        for b in c["beats"]:
            if not b.get("say"): flat.append({"id": f"_split{n}", "hold": 0}); n += 1; size = 0; new = True; continue
            L = len(b.get("tts", b["say"]))
            if size and size + L > 900: flat.append({"id": f"_split{n}", "hold": 0}); n += 1; size = 0; new = True
            if new: heads.add(b["id"]); new = False
            flat.append({k: b[k] for k in ("id", "say", "tts") if k in b}); size += L + 1
    fake = {"beats": flat}
    chars = sum(len(st.eleven_text(sg)) for sg in st.eleven_segments(fake) if sg[0].get("say")); el = st.CFG["elevenlabs"]
    print(f"ElevenLabs: {el['voice_name']} ({el['model_id']}): {chars} characters ~ {int(chars * el.get('credits_per_char', 1))} credits, {len(heads)} requests")
    if dry: sys.exit(0)
    if not approved.strip(): sys.exit("REFUSED: the paid voice needs the owner's yes in chat; pass --owner-approved \"<their words>\"")
    res = st.eleven_beats(fake, st.CFG, approved, VID / "build" / "elevenlabs")
    (VID / "build" / "elevenlabs_approval.txt").write_text(approved + "\n")
    return {r["id"]: (r["audio"], r["spans"]) for r in res if not r.get("hold")}, heads, el["voice_name"]


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--speed", type=float); ap.add_argument("--voice", default="af_heart")
    ap.add_argument("--engine", default="kokoro", choices=["kokoro", "elevenlabs"]); ap.add_argument("--dry-run", action="store_true"); ap.add_argument("--owner-approved", default="")
    a = ap.parse_args()
    script = json.loads((VID / "script.json").read_text())
    vcfg = script.get("voice", {}); speed = a.speed or vcfg.get("speed", 1.0); gap = vcfg.get("gap", 0.22)
    build = VID / "build"; cache = build / "tts-cache"; cache.mkdir(parents=True, exist_ok=True)
    ids = [b["id"] for c in script["chapters"] for b in c["beats"]]
    dup = {i for i in ids if ids.count(i) > 1}; assert not dup, f"beat ids must be unique: {dup}"
    paid = None
    if a.engine == "elevenlabs":
        paid, heads, a.voice = eleven_all(script, a.owner_approved, a.dry_run)
        gap = vcfg.get("gap_paid", 0.10)                 # pauses inside a request are the voice's own; this is added on top
    parts, beats, chapters, t = [], [], [], 0.0
    def silence(d):
        nonlocal t
        if d > 0: parts.append(np.zeros(int(round(SR * d)), np.float32)); t += int(round(SR * d)) / SR
    for c in script["chapters"]:
        c0 = t; silence(float(c.get("lead", 0.5)))
        for i, b in enumerate(c["beats"]):
            if not b.get("say"):
                h = float(b.get("hold", 0)); beats.append({"id": b["id"], "chapter": c["id"], "start": round(t, 3), "end": round(t + h, 3), "words": []}); silence(h); continue
            if paid is not None:
                audio, spans = paid[b["id"]]
                if b["id"] in heads and i > 0: silence(vcfg.get("gap", 0.3) - gap)       # between requests: a full sentence gap
            else: audio, spans = cached(b.get("tts", b["say"]).strip(), a.voice, float(b.get("speed", speed)), cache)
            words = split_words(b["say"]); dur = len(audio) / SR
            if not spread(words, [(x, t + s, t + e) for x, s, e in spans], t, t + dur):
                print(f"  note: '{b['id']}': {len(spans)} spoken tokens vs {len(words)} caption words -> proportional timing", file=sys.stderr)
            beats.append({"id": b["id"], "chapter": c["id"], "start": words[0]["s"], "end": words[-1]["e"], "words": words})
            parts.append(audio); t += dur
            silence(float(b.get("pause", 0)) + (gap if i + 1 < len(c["beats"]) else 0))
        silence(float(c.get("tail", 0.6)))
        chapters.append({"id": c["id"], "title": c.get("title", ""), "start": round(c0, 3), "end": round(t, 3)})
    audio = np.concatenate(parts); audio = audio / (np.abs(audio).max() or 1.0) * 0.89
    sf.write(build / "voice.wav", audio, SR, subtype="PCM_16")
    timing = {"engine": a.engine, "voice": a.voice, "speed": speed, "duration": round(t, 3), "chapters": chapters, "beats": beats}
    (build / "timing.json").write_text(json.dumps(timing, indent=1))
    # captions file for YouTube (not burned in): one cue per beat, long beats split at commas
    cues = []
    for b in beats:
        ws = b["words"]; cur = []
        for k, w in enumerate(ws):
            cur.append(w)
            chars = sum(len(x["w"]) + 1 for x in cur)
            if k == len(ws) - 1 or (chars > 38 and re.search(r"[,;:—.?!]", w["p"])) or chars > 64:
                cues.append((cur[0]["s"], cur[-1]["e"], " ".join(x["w"] + x["p"] for x in cur))); cur = []
    with open(build / "captions.srt", "w") as f:
        for i, (s, e, txt) in enumerate(cues):
            e = min(e + 0.25, cues[i + 1][0] - 0.02) if i + 1 < len(cues) else e + 0.25
            f.write(f"{i + 1}\n{srt_time(s)} --> {srt_time(max(e, s + 0.3))}\n{txt}\n\n")
    n = sum(len(b["words"]) for b in beats); speech = sum(b["end"] - b["start"] for b in beats if b["words"])
    print(json.dumps({"voice": a.voice, "speed": speed, "duration": timing["duration"], "minutes": round(t / 60, 2), "words": n, "wpm_in_speech": round(n / speech * 60) if speech else 0,
                      "chapters": {c["id"]: round(c["end"] - c["start"], 1) for c in chapters}}))
    sys.path.insert(0, str(HERE)); from stray_check import strays
    found = strays(audio, SR)
    for x in found: print(f"STUTTER at {x['at']:.2f}s: a {x['length'] * 1000:.0f} ms sound alone before a {x['pause_after']:.2f}s pause, speech again at {x['next_speech']:.2f}s", file=sys.stderr)
    if found: sys.exit(f"STOP: {len(found)} stray sound(s) in the narration: fix the cut and re-run")


if __name__ == "__main__":
    main()
