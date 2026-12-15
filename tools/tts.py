#!/usr/bin/env python3
"""Narration for a video: script.json -> build/voice.wav (48 kHz mono) + build/timing.json.

  .venv/bin/python tools/tts.py <slug> --engine kokoro                  free local draft voice (default)
  .venv/bin/python tools/tts.py <slug> --engine elevenlabs --dry-run    prints characters / credits, spends nothing
  .venv/bin/python tools/tts.py <slug> --engine elevenlabs --owner-approved "<quote of the owner's yes>"

ElevenLabs costs credits. It is only ever run after the owner has said yes in chat to
that specific use (see CLAUDE.md). Without --owner-approved the tool refuses.

timing.json = { engine, voice, duration, beats: [{ id, start, end, words: [{ w, s, e, p }] }] }
`w` is the caption word exactly as written in script.json, `p` its trailing punctuation.
"""
import argparse, base64, json, os, re, subprocess, sys, tempfile, urllib.request
from pathlib import Path

import numpy as np
import soundfile as sf

ROOT = Path(__file__).resolve().parent.parent
CFG = json.loads((ROOT / "channel" / "voice.json").read_text())
SR = 48000
PUNCT = ".,!?;:…—"


def split_words(text):
    """Caption words: whitespace tokens, trailing punctuation split off."""
    out = []
    for raw in text.split():
        m = re.match(r"^(.*?)([%s]*)$" % re.escape(PUNCT), raw)
        w, p = m.group(1), m.group(2)
        if not w:                      # a lone dash etc. attaches to the previous word
            if out: out[-1]["p"] += raw
            continue
        out.append({"w": w, "p": p})
    return out


def norm(s):
    return re.sub(r"[^a-z0-9']", "", s.lower())


def spread(words, spans, t0, t1):
    """Assign (s, e) to caption words from a list of spoken spans [(text, s, e)].
    1:1 when counts match, otherwise proportional to length across [t0, t1]."""
    if len(spans) == len(words):
        for w, (_, s, e) in zip(words, spans):
            w["s"], w["e"] = round(s, 3), round(e, 3)
        return words
    total = sum(len(w["w"]) + 1 for w in words) or 1
    t = t0
    for w in words:
        d = (t1 - t0) * (len(w["w"]) + 1) / total
        w["s"], w["e"] = round(t, 3), round(t + d, 3)
        t += d
    return words


# ----------------------------------------------------------------------------- Kokoro (free)
def kokoro_beats(script, voice, speed):
    import warnings; warnings.filterwarnings("ignore")
    sys.path.insert(0, str(ROOT / "tools")); from kokoro_env import prepare; prepare()   # before importing kokoro
    from kokoro import KPipeline
    from scipy.signal import resample_poly
    pipe = KPipeline(lang_code=voice[0], repo_id="hexgrad/Kokoro-82M")
    out = []
    for b in script["beats"]:
        if not b.get("say"):
            out.append({"id": b["id"], "audio": np.zeros(int(SR * float(b.get("hold", 0))), np.float32), "spans": [], "hold": True})
            continue
        text = b.get("tts", b["say"])
        chunks, spans, off = [], [], 0.0
        for r in pipe(text, voice=voice, speed=float(b.get("speed", speed)), split_pattern=None):
            a = r.audio.numpy().astype(np.float32)
            cur = None
            for tk in (r.tokens or []):
                if tk.start_ts is None or tk.end_ts is None:
                    continue
                if re.search(r"[A-Za-z0-9]", tk.text):
                    if cur is None: cur = [tk.text, off + tk.start_ts, off + tk.end_ts]
                    else: cur[0] += tk.text; cur[2] = off + tk.end_ts
                if tk.whitespace and cur is not None:
                    spans.append(tuple(cur)); cur = None
            if cur is not None: spans.append(tuple(cur))
            chunks.append(a); off += len(a) / 24000
        a = np.concatenate(chunks) if chunks else np.zeros(1, np.float32)
        # trim to just around the speech so beat gaps are controlled by the script
        if spans:
            s0 = max(0.0, spans[0][1] - 0.04); s1 = min(len(a) / 24000, spans[-1][2] + 0.10)
            a = a[int(s0 * 24000):int(s1 * 24000)]
            spans = [(t, s - s0, e - s0) for t, s, e in spans]
        fade = np.linspace(0, 1, 240, dtype=np.float32); a[:240] *= fade; a[-240:] *= fade[::-1]
        out.append({"id": b["id"], "audio": resample_poly(a, 2, 1).astype(np.float32), "spans": spans})
    return out


# ----------------------------------------------------------------------------- ElevenLabs (credits!)
def eleven_segments(script):
    """Group consecutive spoken beats into one request each (keeps prosody); holds split segments."""
    segs, cur = [], []
    for b in script["beats"]:
        if b.get("say"): cur.append(b)
        else:
            if cur: segs.append(cur); cur = []
            segs.append([b])
    if cur: segs.append(cur)
    return segs


def eleven_text(seg):
    return " ".join(b.get("tts", b["say"]).strip() for b in seg)


def align_segment(seg, chars, starts, ends):
    """Map character-level alignment of one request back to beats.
    Returns [(beat, spans[(text, s, e)], cut_start, cut_end)] in segment time."""
    text = "".join(chars)
    res, pos = [], 0
    for b in seg:
        bt = b.get("tts", b["say"]).strip()
        i = text.find(bt, pos)
        if i < 0:                                   # model normalised the text: fall back to proportional split
            i = pos
        j = min(len(text), i + len(bt)); pos = j
        spans, cur = [], None
        for k in range(i, j):
            ch = chars[k]
            if ch.strip() and re.search(r"[A-Za-z0-9']", ch):
                if cur is None: cur = [ch, starts[k], ends[k]]
                else: cur[0] += ch; cur[2] = ends[k]
            elif ch.isspace() and cur is not None:
                spans.append(tuple(cur)); cur = None
            elif cur is not None and ch in "-‑":      # hyphenated words stay one caption word
                cur[0] += ch
        if cur is not None: spans.append(tuple(cur))
        res.append([b, spans])
    out = []
    for n, (b, spans) in enumerate(res):
        first = spans[0][1] if spans else 0.0
        last = spans[-1][2] if spans else first
        prev_last = res[n - 1][1][-1][2] if n and res[n - 1][1] else None
        next_first = res[n + 1][1][0][1] if n + 1 < len(res) and res[n + 1][1] else None
        c0 = 0.0 if prev_last is None else (prev_last + first) / 2
        c1 = None if next_first is None else (last + next_first) / 2
        out.append((b, spans, c0, c1))
    return out


def split_onset(audio, c0, c1, max_len=0.12, quiet_before=0.10, loud_db=38.0):
    """Start time of a short sound alone at the end of audio[c0:c1] (at most `max_len`, after at least
    `quiet_before` of quiet, and still sounding at c1): the next beat's first sound, cut off by a late time
    mark. None if there is none."""
    hop = int(0.005 * SR); n = len(audio) // hop
    if n < 10 or c1 - c0 < 0.3: return None
    db = 20 * np.log10(np.sqrt((audio[: n * hop].astype(np.float64).reshape(n, hop) ** 2).mean(axis=1)) + 1e-9)
    loud = db > np.percentile(db, 95) - loud_db
    i0, i1 = int(c0 / 0.005), min(n, int(c1 / 0.005))
    idx = np.where(loud[i0:i1])[0] + i0
    if len(idx) < 2: return None
    gaps = np.where(np.diff(idx) > 3)[0]                   # dips of up to 15 ms belong to the same sound
    if not len(gaps): return None
    start = idx[gaps[-1] + 1]
    touches_cut = i1 - (idx[-1] + 1) <= 3                    # the sound runs on into the cut: a word split by it
    if touches_cut and (idx[-1] + 1 - start) * 0.005 <= max_len and (start - idx[gaps[-1]] - 1) * 0.005 >= quiet_before:
        return start * 0.005
    return None


def release_tail(audio, c0, c1, max_len=0.03, quiet_before=0.08, loud_db=38.0):
    """Start of the quiet before a tiny last sound in audio[c0:c1] (at most `max_len`, after at least `quiet_before`
    of quiet): a final stop's release burst that would sit alone before an inserted pause. None if there is none."""
    hop = int(0.005 * SR); n = len(audio) // hop
    if n < 10 or c1 - c0 < 0.3: return None
    db = 20 * np.log10(np.sqrt((audio[: n * hop].astype(np.float64).reshape(n, hop) ** 2).mean(axis=1)) + 1e-9)
    loud = db > max(np.percentile(db, 95) - loud_db, -70)
    i0, i1 = int(c0 / 0.005), min(n, int(c1 / 0.005))
    idx = np.where(loud[i0:i1])[0] + i0
    if len(idx) < 2: return None
    gaps = np.where(np.diff(idx) > 3)[0]
    if not len(gaps): return None
    start, prev_end = idx[gaps[-1] + 1], idx[gaps[-1]] + 1
    if (idx[-1] + 1 - start) * 0.005 <= max_len and (start - prev_end) * 0.005 >= quiet_before:
        return (prev_end + (start - prev_end) // 2) * 0.005
    return None


def sound_onset(audio, lo, c0, loud_db=38.0, pad=0.03):
    """Start of the sound that is already playing at c0, looked for back to lo (the quiet point between beats).
    The service's time marks can run 0.3 s late at a sentence start, so a cut 0.10 s before the mark can land
    inside the first word and drop its first sound ("Still" heard as "-till", choice-blindness-jam, 2026-12-08).
    Returns an earlier start (minus `pad`) or c0 unchanged when nothing is sounding there."""
    hop = int(0.005 * SR); i0, ic = max(0, int(lo / 0.005)), int(c0 / 0.005)
    n = len(audio) // hop
    if ic - i0 < 2 or ic >= n: return c0
    db = 20 * np.log10(np.sqrt((audio[: n * hop].astype(np.float64).reshape(n, hop) ** 2).mean(axis=1)) + 1e-9)
    loud = db > max(np.percentile(db, 95) - loud_db, -70)
    if not loud[max(i0, ic - 3):ic + 1].any(): return c0     # quiet at the cut: nothing to recover
    i, quiet = ic, 0
    while i > i0:
        i -= 1
        quiet = 0 if loud[i] else quiet + 1
        if quiet > 8: break                                    # more than 40 ms of quiet: the sound starts after it
        # (not 15 ms: a stop closure inside the word is 20-40 ms; "Researchers" lost "Resear-" at its "ch" gap and
        # was heard as "cheers", swearing-ice-water, 2026-12-15. The search still never goes back past lo.)
    start = (i + quiet) * 0.005
    return max(lo, min(c0, start - pad))


def quietest(audio, lo, hi, win=0.03):
    """Time (s) of the centre of the lowest-energy `win` window between lo and hi."""
    i0, i1, w = int(lo * SR), int(hi * SR), int(win * SR)
    if i1 - i0 <= w: return (lo + hi) / 2
    seg = audio[i0:i1].astype(np.float64) ** 2
    c = np.concatenate([[0.0], np.cumsum(seg)]); e = c[w:] - c[:-w]
    return (i0 + int(np.argmin(e)) + w // 2) / SR


def eleven_beats(script, cfg, approved, cache_dir):
    import urllib.error, hashlib
    cache_dir.mkdir(parents=True, exist_ok=True)
    el = cfg["elevenlabs"]
    url = f"https://api.elevenlabs.io/v1/text-to-speech/{el['voice_id']}/with-timestamps?output_format={el.get('output_format', 'mp3_44100_192')}"
    out = []
    for seg in eleven_segments(script):
        if not seg[0].get("say"):
            b = seg[0]
            out.append({"id": b["id"], "audio": np.zeros(int(SR * float(b.get("hold", 0))), np.float32), "spans": [], "hold": True})
            continue
        body = {"text": eleven_text(seg), "model_id": el["model_id"], "voice_settings": el["voice_settings"]}
        if el.get("seed") is not None: body["seed"] = el["seed"]
        # Every paid response is cached under build/elevenlabs/ keyed by voice+model+settings+text, so a
        # re-run with an unchanged script (or a crash after the call) never pays for the same audio twice.
        key = hashlib.sha256(json.dumps([el["voice_id"], body], sort_keys=True).encode()).hexdigest()[:16]
        cache = cache_dir / f"{key}.json"
        if cache.exists():
            resp = json.loads(cache.read_text()); print(f"  reusing cached ElevenLabs audio for {len(body['text'])} characters (no credits)", file=sys.stderr)
        else:
            # The proxy injects the real key; a dummy header keeps clients that insist on one happy.
            req = urllib.request.Request(url, data=json.dumps(body).encode(), headers={"Content-Type": "application/json", "xi-api-key": os.environ.get("ELEVENLABS_API_KEY", "proxy-injected")})
            try:
                with urllib.request.urlopen(req, timeout=300) as r: raw = r.read()
            except urllib.error.HTTPError as e:
                sys.exit(f"ElevenLabs error {e.code}: {e.read().decode()[:600]}")
            cache.write_bytes(raw); resp = json.loads(raw)
        al = resp.get("alignment") or resp.get("normalized_alignment")
        with tempfile.TemporaryDirectory() as td:
            src = Path(td) / "seg.mp3"; src.write_bytes(base64.b64decode(resp["audio_base64"]))
            wav = Path(td) / "seg.wav"
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(src), "-ac", "1", "-ar", str(SR), str(wav)], check=True)
            audio, _ = sf.read(wav, dtype="float32")
        parts = align_segment(seg, al["characters"], al["character_start_times_seconds"], al["character_end_times_seconds"])
        # Character timings are approximate at word edges, so cut between beats at the quietest
        # point of the gap (never through a word onset, tail or breath), not at the midpoint.
        cuts = [0.0]
        for (_, sp_a, _, _), (_, sp_b, _, _) in zip(parts, parts[1:]):
            lo, hi = (sp_a[-1][2] if sp_a else cuts[-1]), (sp_b[0][1] if sp_b else len(audio) / SR)
            cuts.append(quietest(audio, lo, max(lo, hi)))
        cuts.append(len(audio) / SR)
        bounds = []
        for k, (b, spans, _, _) in enumerate(parts):
            c0, c1 = cuts[k], cuts[k + 1]
            if spans:                                           # keep at most 0.10 s before and 0.16 s after the words
                c0 = max(c0, spans[0][1] - 0.10); c1 = min(c1, spans[-1][2] + 0.16)
                if k == 0: c0 = max(0.0, min(c0, spans[0][1] - 0.06))
                c0 = sound_onset(audio, cuts[k], c0)            # never start a beat inside its first word
            bounds.append([c0, c1])
        # The service's time marks run late at sentence edges, so a beat could end with the next beat's first sound,
        # which the pause then split off: "S ... [pause] ... So" (owner, 2026-12-08: "it says the first letter of the
        # new word, like a stutter"; choice-blindness-jam). Such a sound goes back to the start of the next beat.
        for k in range(len(bounds) - 1):
            frag = split_onset(audio, bounds[k][0], bounds[k][1])
            if frag is not None and parts[k + 1][1]:
                print(f"  moved a {bounds[k][1] - frag:.2f}s sound from the end of '{parts[k][0]['id']}' to the start of '{parts[k + 1][0]['id']}'", file=sys.stderr)
                bounds[k][1] = frag - 0.01; bounds[k + 1][0] = min(bounds[k + 1][0], frag - 0.02)
        # A final stop's release ("up" -> a 10 ms "p" burst after its closure) can sit alone at a beat's end, and the
        # pause inserted after it then reads as a stutter (wake-before-alarm, 2026-12-12). Such a tiny burst is cut
        # off at the beat's end: the word stays whole to the ear (an unreleased final stop), and nothing is left alone.
        for k in range(len(bounds)):
            rel = release_tail(audio, bounds[k][0], bounds[k][1])
            if rel is not None:
                print(f"  trimmed a {bounds[k][1] - rel:.2f}s release burst from the end of '{parts[k][0]['id']}'", file=sys.stderr)
                bounds[k][1] = rel
        for k, (b, spans, _, _) in enumerate(parts):
            c0, c1 = bounds[k]
            a = audio[int(c0 * SR):int(c1 * SR)].copy()
            spans = [(t, s - c0, e - c0) for t, s, e in spans]
            n = min(720, len(a) // 2); fade = np.linspace(0, 1, n, dtype=np.float32); a[:n] *= fade; a[-n:] *= fade[::-1]
            out.append({"id": b["id"], "audio": a, "spans": spans})
    return out


# ----------------------------------------------------------------------------- assemble
def assemble(script, beats, gap, lead_in=0.12, lead_out=0.10):
    by = {b["id"]: b for b in script["beats"]}
    t = lead_in; parts = [np.zeros(int(SR * lead_in), np.float32)]; timing = []
    for i, r in enumerate(beats):
        sb = by[r["id"]]; dur = len(r["audio"]) / SR
        words = []
        if sb.get("say"):
            words = spread(split_words(sb["say"]), [(x, t + s, t + e) for x, s, e in r["spans"]], t, t + dur)
            if len(r["spans"]) != len(words):
                print(f"  note: beat '{r['id']}': {len(r['spans'])} spoken tokens vs {len(words)} caption words -> proportional timing", file=sys.stderr)
        start = words[0]["s"] if words else t
        end = words[-1]["e"] if words else t + dur
        timing.append({"id": r["id"], "start": round(start, 3), "end": round(end, 3), "words": words})
        parts.append(r["audio"]); t += dur
        pause = float(sb.get("pause", 0)) + (gap if sb.get("say") and i + 1 < len(beats) else 0)
        if pause > 0: parts.append(np.zeros(int(SR * pause), np.float32)); t += pause
    parts.append(np.zeros(int(SR * lead_out), np.float32)); t += lead_out
    return np.concatenate(parts), {"duration": round(t, 3), "beats": timing}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("slug"); ap.add_argument("--engine", default="kokoro", choices=["kokoro", "elevenlabs"])
    ap.add_argument("--voice"); ap.add_argument("--speed", type=float)
    ap.add_argument("--dry-run", action="store_true"); ap.add_argument("--owner-approved", default="")
    a = ap.parse_args()
    vdir = ROOT / "videos" / a.slug
    script = json.loads((vdir / "script.json").read_text())
    build = vdir / "build"; build.mkdir(exist_ok=True)
    ids = [b["id"] for b in script["beats"]]
    assert len(ids) == len(set(ids)), "beat ids must be unique"

    if a.engine == "kokoro":
        k = CFG["kokoro"]; voice = a.voice or k["voice"]; speed = a.speed or k["speed"]
        beats = kokoro_beats(script, voice, speed); gap = k.get("gap", 0.16); label = voice
    else:
        chars = sum(len(eleven_text(s)) for s in eleven_segments(script) if s[0].get("say"))
        el = CFG["elevenlabs"]
        print(f"ElevenLabs: voice {el['voice_name']} ({el['voice_id']}), model {el['model_id']}: {chars} characters ~ {int(chars * el.get('credits_per_char', 1))} credits")
        if a.dry_run: return
        if not a.owner_approved.strip():
            sys.exit("REFUSED: ElevenLabs spends credits. Run only after the owner said yes in chat to this specific use, and pass --owner-approved \"<their words>\". Use --dry-run for the estimate.")
        beats = eleven_beats(script, CFG, a.owner_approved, build / "elevenlabs"); gap = el.get("gap", 0.0); label = el["voice_name"]
        (build / "elevenlabs_approval.txt").write_text(a.owner_approved + "\n")

    audio, timing = assemble(script, beats, gap)
    timing.update(engine=a.engine, voice=label)
    peak = float(np.max(np.abs(audio))) or 1.0
    audio = audio / peak * 0.89
    sf.write(build / "voice.wav", audio, SR, subtype="PCM_16")
    (build / "timing.json").write_text(json.dumps(timing, indent=1))
    n = sum(len(b["words"]) for b in timing["beats"]); speech = sum(b["end"] - b["start"] for b in timing["beats"] if b["words"])
    print(json.dumps({"voice": label, "duration": timing["duration"], "words": n, "wpm_in_speech": round(n / speech * 60) if speech else 0}))
    # Stutter check (owner, 2026-12-08: "it says the first letter of the new word, like a stutter"): no short piece of a
    # word may be left alone before a pause. Fix the cut and re-run (the take is cached in build/elevenlabs/, free); never a new take.
    sys.path.insert(0, str(ROOT / "tools")); from stray_check import strays
    found = strays(audio, SR)
    for x in found:
        print(f"STUTTER at {x['at']:.2f}s: a {x['length'] * 1000:.0f} ms sound alone before a {x['pause_after']:.2f}s pause, speech again at {x['next_speech']:.2f}s", file=sys.stderr)
    if found and os.environ.get("STUTTER_OK") != "1":
        sys.exit(f"STOP: the narration stutters ({len(found)} place(s)): fix the cut so no word is split by a pause, then re-run (cached, free); never a new take")


if __name__ == "__main__":
    main()
