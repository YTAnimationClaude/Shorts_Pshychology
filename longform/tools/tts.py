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
import argparse, hashlib, json, os, re, sys
from pathlib import Path
import numpy as np, soundfile as sf

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
VID = ROOT / os.environ.get("LF_VIDEO", "video")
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
    st.eleven_beats(fake, st.CFG, approved, VID / "build" / "elevenlabs")      # pays only for requests not in the cache
    (VID / "build" / "elevenlabs_approval.txt").write_text(approved + "\n")
    return cut_paid(st, fake, VID / "build" / "elevenlabs"), heads, el["voice_name"]


_wm = None
def _whisper():
    global _wm
    if _wm is None:
        from faster_whisper import WhisperModel
        _wm = WhisperModel("small.en", device="cpu", compute_type="int8")
    return _wm


def cut_paid(st, fake, cache_dir):
    """Cut each cached request into beats ONLY in the middle of real silences (never at the service's time marks,
    which run late at sentence edges and split words: 4 stutters in the word list with the Shorts cutter).
    Pieces keep the voice's own pauses, so joining them with no added silence reproduces the take exactly.
    Word-list beats (ids w1..wN) are cut at the longest silences of their stretch, whatever the marks say."""
    import base64, hashlib, subprocess, tempfile
    el = st.CFG["elevenlabs"]; out = {}
    for seg in st.eleven_segments(fake):
        if not seg[0].get("say"): continue
        body = {"text": st.eleven_text(seg), "model_id": el["model_id"], "voice_settings": el["voice_settings"]}
        if el.get("seed") is not None: body["seed"] = el["seed"]
        key = hashlib.sha256(json.dumps([el["voice_id"], body], sort_keys=True).encode()).hexdigest()[:16]
        resp = json.loads((cache_dir / f"{key}.json").read_text()); al = resp.get("alignment") or resp["normalized_alignment"]
        with tempfile.TemporaryDirectory() as td:
            (Path(td) / "a.mp3").write_bytes(base64.b64decode(resp["audio_base64"]))
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", f"{td}/a.mp3", "-ac", "1", "-ar", str(SR), f"{td}/a.wav"], check=True)
            audio, _ = sf.read(f"{td}/a.wav", dtype="float32")
        # Word times: the service's marks are up to 0.5 s late around pauses ("Yes. [pause] It was."), so the words are
        # timed by local speech recognition on the request's audio instead (cached next to the response).
        wj = cache_dir / f"{key}.words.json"
        if wj.exists(): heard = json.loads(wj.read_text())
        else:
            from scipy.signal import resample_poly
            heard = [(re.sub(r"[^a-z0-9']", "", w.word.lower()), float(w.start), float(w.end)) for sg in _whisper().transcribe(resample_poly(audio, 1, 3).astype(np.float32), beam_size=5, word_timestamps=True)[0] for w in sg.words]
            heard = [h for h in heard if h[0]]; wj.write_text(json.dumps(heard))
        want = [(re.sub(r"[^a-z0-9']", "", w["w"].lower()), bi) for bi, b in enumerate(seg) for w in split_words(b.get("tts", b["say"]))]
        import difflib
        tm = [None] * len(want)
        for tag, i1, i2, j1, j2 in difflib.SequenceMatcher(None, [w for w, _ in want], [h[0] for h in heard], autojunk=False).get_opcodes():
            if tag == "equal":
                for q in range(i2 - i1): tm[i1 + q] = (heard[j1 + q][1], heard[j1 + q][2])
            elif i2 > i1 and j2 > j1:                      # replaced words ("fifteen" heard as "15"): share the heard span
                a0, a1 = heard[j1][1], heard[j2 - 1][2]
                for q in range(i2 - i1): tm[i1 + q] = (a0 + (a1 - a0) * q / (i2 - i1), a0 + (a1 - a0) * (q + 1) / (i2 - i1))
        known = [i for i, x in enumerate(tm) if x]
        for i in range(len(tm)):                           # anything still unknown sits between its neighbours
            if tm[i] is None:
                pv = max((k for k in known if k < i), default=None); nx = min((k for k in known if k > i), default=None)
                a0 = tm[pv][1] if pv is not None else 0.0; a1 = tm[nx][0] if nx is not None else len(audio) / SR
                tm[i] = (a0, max(a0 + 0.02, min(a1, a0 + 0.4)))
        parts = []
        for bi, b in enumerate(seg):
            idx = [i for i, (_, x) in enumerate(want) if x == bi]
            parts.append((b, [(want[i][0], tm[i][0], tm[i][1]) for i in idx]))
        hop = int(SR * 0.005); n = len(audio) // hop
        db = 20 * np.log10(np.sqrt((audio[: n * hop].astype(np.float64).reshape(n, hop) ** 2).mean(axis=1)) + 1e-9)
        quiet = db < max(np.percentile(db, 95) - 38, -62)
        runs = []; i = 0                                   # silent runs (start, end) in seconds, at least 60 ms
        while i < n:
            if quiet[i]:
                j = i
                while j < n and quiet[j]: j += 1
                if (j - i) * 0.005 >= 0.06: runs.append((i * 0.005, j * 0.005))
                i = j
            else: i += 1
        snd = np.where(~quiet)[0]
        last_word = max((h[2] for h in heard), default=0.0)
        while len(snd) > 1:                                # a click alone after the last word (< 40 ms, > 0.2 s after it ends) is not speech
            br = np.where(np.diff(snd) > 1)[0]
            if not len(br): break
            tail = snd[br[-1] + 1:]
            if len(tail) * 0.005 < 0.04 and tail[0] * 0.005 > last_word + 0.2: snd = snd[:br[-1] + 1]; quiet[tail] = True
            else: break
        t_first, t_last = snd[0] * 0.005, (snd[-1] + 1) * 0.005
        def best_run(lo, hi):
            c = [r for r in runs if r[1] > lo and r[0] < hi]
            return max(c, key=lambda r: min(r[1], hi) - max(r[0], lo)) if c else None
        ids = [b["id"] for b, _ in parts]; cuts = [None] * (len(parts) + 1)
        cuts[0] = max(0.0, t_first - 0.05); cuts[-1] = min(len(audio) / SR, t_last + 0.10)
        isw = [bool(re.fullmatch(r"w\d+", x)) and len(split_words(b.get("tts", b["say"]))) <= 3 for (b, _), x in zip(parts, ids)]   # a word list: beats w1, w2 ... of one to three words each (video 1), not any beat named w<n>
        for k in range(1, len(parts)):
            if isw[k - 1] and isw[k]: continue             # inside the word list: handled below
            sa, sb = parts[k - 1][1], parts[k][1]
            lo = (sa[-1][2] if sa else cuts[0]) - 0.12; hi = (sb[0][1] if sb else cuts[-1]) + 0.12
            r = best_run(lo, hi)
            cuts[k] = (r[0] + r[1]) / 2 if r else None
        k = 0
        while k < len(parts):                              # word list: the longest silences between its two outer cuts
            if not isw[k]: k += 1; continue
            m = k
            while m < len(parts) and isw[m]: m += 1
            lo, hi = cuts[k] if cuts[k] is not None else cuts[0], cuts[m] if cuts[m] is not None else cuts[-1]
            inner = sorted(sorted([r for r in runs if r[0] > lo + 0.05 and r[1] < hi - 0.05], key=lambda r: r[0] - r[1])[: m - k - 1])
            if len(inner) != m - k - 1: sys.exit(f"word list: found {len(inner)} silences for {m - k} words")
            for q, r in enumerate(inner): cuts[k + 1 + q] = (r[0] + r[1]) / 2
            k = m
        # a boundary with no silence is not cut: the two beats stay glued (marked by cut None -> merged below)
        k = 0
        while k < len(parts):
            m = k + 1
            while cuts[m] is None: m += 1
            c0, c1 = cuts[k], cuts[m]
            piece = audio[int(c0 * SR):int(c1 * SR)].copy(); f = min(240, len(piece) // 2); fade = np.linspace(0, 1, f, dtype=np.float32); piece[:f] *= fade; piece[-f:] *= fade[::-1]
            isl = np.where(~quiet[int(c0 / 0.005):int(c1 / 0.005)])[0]
            for q in range(k, m):
                b, spans = parts[q][0], parts[q][1]
                if isw[q] and len(isl): spans = [(spans[0][0] if spans else b["say"], c0 + isl[0] * 0.005, c0 + (isl[-1] + 1) * 0.005)]
                sp = [(t, min(max(s - c0, 0.0), c1 - c0), min(max(e - c0, 0.02), c1 - c0)) for t, s, e in spans]
                # glued beats: the first carries the audio, the others carry none and share its clock
                out[b["id"]] = (piece if q == k else np.zeros(0, np.float32), sp, 0.0 if q == k else -(c1 - c0), q != k or m - k > 1)
            if m - k > 1: print(f"  no silence between {[ids[q] for q in range(k, m)]}: kept as one piece", file=sys.stderr)
            k = m
    return out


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
        gap = 0.0                                        # pauses inside a request are the voice's own; only script pauses are added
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
                audio, spans, shift, glued = paid[b["id"]]
                if b["id"] in heads and i > 0: silence(vcfg.get("gap", 0.3))             # between requests: a full sentence gap
                if shift: t += shift                                                      # glued to the previous beat: same clock
            else: audio, spans = cached(b.get("tts", b["say"]).strip(), a.voice, float(b.get("speed", speed)), cache)
            words = split_words(b["say"]); dur = len(audio) / SR
            if not spread(words, [(x, t + s, t + e) for x, s, e in spans], t, t + dur):
                print(f"  note: '{b['id']}': {len(spans)} spoken tokens vs {len(words)} caption words -> proportional timing", file=sys.stderr)
            beats.append({"id": b["id"], "chapter": c["id"], "start": words[0]["s"], "end": words[-1]["e"], "words": words})
            parts.append(audio); t += dur
            if paid is not None and shift: t += -shift - dur
            pz = float(b.get("pause", 0))
            if paid is not None: pz = pz if pz >= 0.5 else 0.0           # the voice makes its own short pauses
            silence(pz + (gap if i + 1 < len(c["beats"]) else 0))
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
