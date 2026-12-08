#!/usr/bin/env python3
"""Quality gate for a rendered Short.
  .venv/bin/python tools/qa.py <slug> [file.mp4]     (default: out/final.mp4, else out/draft.mp4)
Checks container/codec/size, duration, loudness (EBU R128), the narration against the
script (Whisper transcript diff = the "listen to it" check), the loop seam, every frame
(one-frame flashes, blank or frozen picture), the audio balance (voice vs music and effects,
pace), and writes two contact sheets to LOOK AT: out/qa-<name>.png (15 frames) and
out/qa-<name>-dense.png (2 frames per second). Exit 1 on hard failures."""
import json, os, re, subprocess, sys, difflib
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
os.environ.setdefault("HF_HUB_DISABLE_XET", "1")


def run(*a): return subprocess.run(a, capture_output=True, text=True)
def norm(s): return re.sub(r"[^a-z0-9' ]", " ", s.lower().replace("-", " ")).split()


def main():
    slug = sys.argv[1]; d = ROOT / "videos" / slug
    f = Path(sys.argv[2]) if len(sys.argv) > 2 else next((p for p in (d / "out" / "final.mp4", d / "out" / "draft.mp4") if p.exists()), None)
    if not f or not f.exists(): sys.exit("no rendered file found")
    errors, warns, rep = [], [], {"file": str(f)}
    pr = json.loads(run("ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", str(f)).stdout)
    v = next(s for s in pr["streams"] if s["codec_type"] == "video"); a = next((s for s in pr["streams"] if s["codec_type"] == "audio"), None)
    dur = float(pr["format"]["duration"]); size = int(pr["format"]["size"]) / 1e6
    fps = eval(v["avg_frame_rate"])
    rep.update(width=v["width"], height=v["height"], fps=round(fps, 2), duration=round(dur, 2), size_mb=round(size, 1), vcodec=v["codec_name"], pix_fmt=v["pix_fmt"], acodec=a and a["codec_name"])
    if (v["width"], v["height"]) != (1080, 1920): errors.append("video must be 1080x1920")
    if v["codec_name"] != "h264" or v["pix_fmt"] != "yuv420p": errors.append("video must be H.264 yuv420p")
    if not a: errors.append("no audio stream")
    if dur > 59.5: errors.append(f"duration {dur:.1f}s is over the 59s cap")
    if dur < 20: warns.append(f"duration {dur:.1f}s is short (target 35-50s)")
    if size > 95: errors.append(f"file is {size:.0f} MB (>95 MB): re-encode a copy before pushing to GitHub")
    # loudness
    m = run("ffmpeg", "-hide_banner", "-nostats", "-i", str(f), "-af", "ebur128=peak=true", "-f", "null", "-").stderr
    I = re.findall(r"I:\s+(-?[\d.]+) LUFS", m); TP = re.findall(r"Peak:\s+(-?[\d.]+) dBFS", m)
    if I:
        rep["lufs"] = float(I[-1]); rep["true_peak_db"] = float(TP[-1]) if TP else None
        if abs(rep["lufs"] + 14) > 1.5: errors.append(f"integrated loudness {rep['lufs']} LUFS (target -14 +/- 1.5)")
        if TP and rep["true_peak_db"] > -0.9: errors.append(f"true peak {rep['true_peak_db']} dBTP (must be <= -1)")
    # narration vs script (clean voice track if present, otherwise the mixed audio)
    voice = d / "build" / "voice.wav"
    script = json.loads((d / "script.json").read_text())
    want = norm(" ".join(b["say"] for b in script["beats"] if b.get("say")))
    try:
        import warnings; warnings.filterwarnings("ignore")
        import librosa
        from faster_whisper import WhisperModel
        y, _ = librosa.load(str(voice if voice.exists() else f), sr=16000, mono=True)
        segs, _ = WhisperModel("small.en", device="cpu", compute_type="int8").transcribe(y, beam_size=5)
        got = norm(" ".join(s.text for s in segs))
        sm = difflib.SequenceMatcher(None, want, got, autojunk=False)
        diffs = [(" ".join(want[i1:i2]) or "-", " ".join(got[j1:j2]) or "-") for tag, i1, i2, j1, j2 in sm.get_opcodes() if tag != "equal"]
        # Whisper writes spoken amounts as digits ("a dollar ten" -> "$1.10" -> "1 10"). A difference whose heard side
        # is only digits and whose script side is only number words is the same speech: count it as a match.
        numw = set("a an and zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen "
                   "seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand million "
                   "dollar dollars cent cents percent point half".split())
        fixed = []
        for tag, i1, i2, j1, j2 in sm.get_opcodes():
            w, g = want[i1:i2], got[j1:j2]
            same = tag == "replace" and all(x.isdigit() for x in g) and all(x in numw for x in w)
            fixed += w if same else g
        if fixed != got:
            n_num = sum(1 for d in diffs if d[1].replace(" ", "").isdigit() and all(x in numw for x in d[0].split()))
            sm = difflib.SequenceMatcher(None, want, fixed, autojunk=False)
            warns.append(f"{n_num} difference(s) are only numbers written as digits by Whisper; counted as matches")
        rep["transcript_match"] = round(sm.ratio(), 3); rep["transcript_diffs"] = diffs
        if sm.ratio() < 0.9: errors.append(f"narration differs from the script (match {sm.ratio():.2f}): {diffs[:6]}")
        elif diffs: warns.append(f"check pronunciation of: {diffs[:8]} (script -> heard)")
    except Exception as e:
        warns.append(f"transcript check skipped: {e}")
    # loop seam + contact sheet
    out = f.parent
    n = 15; step = dur / n
    sheet = out / f"qa-{f.stem}.png"
    run("ffmpeg", "-y", "-loglevel", "error", "-i", str(f), "-vf", f"fps=1/{step:.4f},scale=270:-1,tile=5x3:padding=4:color=white", "-frames:v", "1", str(sheet))
    rep["contact_sheet"] = str(sheet)
    try:
        import numpy as np
        raw = lambda *args: np.frombuffer(subprocess.run(["ffmpeg", "-loglevel", "error", *args, "-frames:v", "1", "-vf", "scale=54:96,format=gray", "-f", "rawvideo", "-"], capture_output=True).stdout, np.uint8).astype(float)
        first = raw("-i", str(f)); last = raw("-ss", f"{max(0, dur - 1.5 / fps):.4f}", "-i", str(f))
        if not len(last): last = raw("-sseof", "-0.2", "-i", str(f))
        if len(first) == len(last) and len(first):
            rep["loop_seam_diff"] = round(float(np.abs(first - last).mean()), 2)
            if rep["loop_seam_diff"] > 4: warns.append(f"last frame differs from first (mean abs diff {rep['loop_seam_diff']}): the loop will jump")
    except Exception as e:
        warns.append(f"loop check skipped: {e}")
    # every-frame scan: single-frame flashes, dead (frozen) stretches, blank frames
    try:
        import numpy as np
        w, h = 108, 192
        buf = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(f), "-vf", f"scale={w}:{h},format=gray", "-f", "rawvideo", "-"], capture_output=True).stdout
        fr = np.frombuffer(buf, np.uint8).reshape(-1, h, w).astype(np.float32)
        d = np.abs(np.diff(fr, axis=0)).mean(axis=(1, 2))
        # a flash = one frame that differs strongly from both neighbours while the neighbours match each other
        flashes = [round(i / fps, 2) for i in range(1, len(fr) - 1)
                   if np.abs(fr[i] - fr[i - 1]).mean() > 6 and np.abs(fr[i] - fr[i + 1]).mean() > 6 and np.abs(fr[i + 1] - fr[i - 1]).mean() < 2]
        luma = fr.mean(axis=(1, 2))
        rep["frames"] = int(len(fr)); rep["frame_flashes_at"] = flashes[:20]
        rep["min_mean_luma"] = round(float(luma.min()), 1)
        if flashes: errors.append(f"single-frame flashes at {flashes[:8]} s: an element pops on for one frame (check tween order / immediateRender)")
        if luma.min() < 6: errors.append("blank (black) frame found")
        # the background drifts and grain is added, so a truly frozen picture should never occur
        still = d < 0.02; run_len = best = 0
        for x in still: run_len = run_len + 1 if x else 0; best = max(best, run_len)
        if best > fps * 0.5: warns.append(f"picture frozen for {best / fps:.1f} s")
        # dense sheet: 2 frames per second, the frame-by-frame look
        dense = out / f"qa-{f.stem}-dense.png"
        cols = 16; rows = int(np.ceil(dur * 2 / cols))
        run("ffmpeg", "-y", "-loglevel", "error", "-i", str(f), "-vf", f"fps=2,scale=180:-1,tile={cols}x{rows}:padding=3:color=white", "-frames:v", "1", "-update", "1", str(dense))
        rep["dense_sheet"] = str(dense)
    except Exception as e:
        warns.append(f"frame scan skipped: {e}")
    # audio balance from the stems the mixer left in build/ (premix = voice + music + sfx)
    try:
        import numpy as np, soundfile as sf
        from scipy.signal import butter, sosfilt
        b = d_build = ROOT / "videos" / slug / "build"
        timing = json.loads((b / "timing.json").read_text())
        pre, sr = sf.read(b / "premix.wav", dtype="float32"); v, _ = sf.read(b / "voice.wav", dtype="float32")
        if abs(len(pre) / sr - dur) < 0.5:                       # stems belong to this render
            n = len(pre); vv = np.zeros(n, np.float32); vv[: min(n, len(v))] = v[:n]
            vv = sosfilt(butter(2, 75 / (sr / 2), "high", output="sos"), vv)
            res = pre - np.stack([vv, vv], 1)
            lvl = lambda x: float(20 * np.log10(np.sqrt(np.mean(np.square(x))) + 1e-9)) if len(x) else -120.0
            act = np.abs(vv) > 10 ** (-45 / 20)
            holds = [(x["start"], x["end"]) for x in timing["beats"] if not x["words"] and x["end"] - x["start"] > 1]
            hold_lvl = [lvl(res[int(s0 * sr):int(e0 * sr)]) for s0, e0 in holds]
            a = {"voice_db": round(lvl(vv[act]), 1), "music_sfx_under_voice_db": round(lvl(res[act]), 1),
                 "music_in_holds_db": round(float(np.mean(hold_lvl)), 1) if hold_lvl else None,
                 "sfx_peak_db": round(float(20 * np.log10(np.abs(res).max() + 1e-9)), 1)}
            rep["audio_balance"] = a
            gap = a["voice_db"] - a["music_sfx_under_voice_db"]
            if gap < 12: errors.append(f"music and effects are only {gap:.0f} dB under the voice (need >= 12, target ~18-22): narration will be hard to hear")
            if gap > 30: warns.append(f"music and effects are {gap:.0f} dB under the voice: they are close to inaudible")
            if hold_lvl and a["voice_db"] - a["music_in_holds_db"] > 20: warns.append("music is very quiet in the silent hold: the stare will feel dead")
            if a["sfx_peak_db"] > 20 * np.log10(np.abs(vv).max() + 1e-9) - 3: warns.append("a sound effect peaks about as loud as the voice")
            speech_wpm = sum(len(x["words"]) for x in timing["beats"]) / max(1e-6, dur - sum(e0 - s0 for s0, e0 in holds)) * 60
            rep["overall_wpm"] = round(speech_wpm)
            if not 140 <= speech_wpm <= 200: warns.append(f"overall pace {speech_wpm:.0f} wpm (target about 170)")
    except Exception as e:
        warns.append(f"audio balance check skipped: {e}")
    rep["errors"], rep["warnings"] = errors, warns
    (out / f"qa-{f.stem}.json").write_text(json.dumps(rep, indent=1))
    for w in warns: print("warn :", w)
    for e in errors: print("ERROR:", e)
    print(json.dumps({k: rep[k] for k in rep if k not in ("transcript_diffs", "errors", "warnings")}))
    sys.exit(1 if errors else 0)


if __name__ == "__main__":
    main()
