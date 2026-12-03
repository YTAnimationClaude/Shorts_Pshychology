#!/usr/bin/env python3
"""Quality gate for a rendered Short.
  .venv/bin/python tools/qa.py <slug> [file.mp4]     (default: out/final.mp4, else out/draft.mp4)
Checks container/codec/size, duration, loudness (EBU R128), the narration against the
script (Whisper transcript diff = the "listen to it" check), the loop seam, and writes a
contact sheet (out/qa-<name>.png) to look at. Exit 1 on hard failures."""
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
    rep["errors"], rep["warnings"] = errors, warns
    (out / f"qa-{f.stem}.json").write_text(json.dumps(rep, indent=1))
    for w in warns: print("warn :", w)
    for e in errors: print("ERROR:", e)
    print(json.dumps({k: rep[k] for k in rep if k not in ("transcript_diffs", "errors", "warnings")}))
    sys.exit(1 if errors else 0)


if __name__ == "__main__":
    main()
