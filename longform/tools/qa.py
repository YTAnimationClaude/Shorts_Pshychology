#!/usr/bin/env python3
"""Checks on the long-form video. Writes video/out/qa.json, qa-frames.png and chapters.txt.

    ../.venv/bin/python tools/qa.py [--voice-only] [--file video/out/<slug>.mp4]

1. Transcript: Whisper (small.en, local) hears build/voice.wav; every difference from the script is listed.
2. Flash check on the final file: mean-luminance jumps between frames (downscaled); a "flash" is a pair of opposing
   changes of 10% of full range or more over at least a quarter of the picture; more than 3 in any second fails.
3. Loudness (integrated LUFS, true peak) of the final file; video stream facts; file size.
4. Frames sheet (one frame every 10 s) and YouTube chapters from timing.json.
"""
import argparse, difflib, json, os, re, subprocess, sys
from pathlib import Path
import numpy as np

VID = Path(__file__).resolve().parent.parent / os.environ.get("LF_VIDEO", "video")
B, OUT = VID / "build", VID / "out"
norm = lambda s: re.sub(r"[^a-z0-9' ]", " ", s.lower().replace("-", " ")).split()


def transcript(script):
    import librosa
    from faster_whisper import WhisperModel
    want = norm(" ".join(b.get("tts", b.get("say", "")) for c in script["chapters"] for b in c["beats"]))
    y, _ = librosa.load(str(B / "voice.wav"), sr=16000, mono=True)
    segs, _ = WhisperModel("small.en", device="cpu", compute_type="int8").transcribe(y, beam_size=5, vad_filter=True)
    got = norm(" ".join(s.text for s in segs))
    sm = difflib.SequenceMatcher(None, want, got, autojunk=False)
    diffs = [{"script": " ".join(want[i1:i2]) or "-", "heard": " ".join(got[j1:j2]) or "-", "context": " ".join(want[max(0, i1 - 4):i1])} for tag, i1, i2, j1, j2 in sm.get_opcodes() if tag != "equal"]
    return {"script_words": len(want), "heard_words": len(got), "match": round(sm.ratio(), 4), "diffs": diffs}


def flashes(f):
    w, h = 64, 36
    p = subprocess.Popen(["ffmpeg", "-loglevel", "error", "-i", str(f), "-vf", f"scale={w}:{h},format=gray", "-f", "rawvideo", "-"], stdout=subprocess.PIPE)
    raw = np.frombuffer(p.stdout.read(), np.uint8); p.wait()
    fr = raw[: len(raw) // (w * h) * (w * h)].reshape(-1, h, w).astype(np.int16)
    fps = float(eval(subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=r_frame_rate", "-of", "csv=p=0", str(f)], capture_output=True, text=True).stdout.strip()))
    d = np.diff(fr, axis=0)
    up = (d >= 26).mean(axis=(1, 2)) >= 0.25; down = (d <= -26).mean(axis=(1, 2)) >= 0.25      # 26/255 ~ 10% of range, 25% of area
    ev = [(i, 1) for i in np.where(up)[0]] + [(i, -1) for i in np.where(down)[0]]; ev.sort()
    trans = []
    for i, s in ev:                                   # merge runs of same-direction changes (a fade is one transition)
        if trans and trans[-1][1] == s and i - trans[-1][0] <= 2: trans[-1] = (i, s)
        else: trans.append((i, s))
    # a flash = two opposing transitions; count opposing pairs inside any 1-second window
    worst, where = 0, 0.0
    t = [(i / fps, s) for i, s in trans]
    for k in range(len(t)):
        n = 0; last = t[k][1]
        for j in range(k + 1, len(t)):
            if t[j][0] - t[k][0] > 1.0: break
            if t[j][1] != last: n += 1; last = t[j][1]
        if n > worst: worst, where = n, t[k][0]
    return {"frames": int(len(fr)), "fps": fps, "large_luminance_transitions": len(trans), "max_opposing_changes_in_1s": worst, "at": round(where, 2), "pass": worst / 2 <= 3,
            "transition_times": [round(x[0], 2) for x in t][:80]}


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--voice-only", action="store_true"); ap.add_argument("--file")
    a = ap.parse_args()
    script = json.loads((VID / "script.json").read_text()); timing = json.loads((B / "timing.json").read_text())
    OUT.mkdir(exist_ok=True); rep = {}
    rep["transcript"] = transcript(script)
    print(f"transcript: {rep['transcript']['match']:.3f} match, {len(rep['transcript']['diffs'])} differences")
    for d in rep["transcript"]["diffs"]: print(f"   ...{d['context']} [{d['script']}] heard as [{d['heard']}]")
    # chapters
    lines = [f"{int(c['start'] // 60)}:{int(c['start'] % 60):02d} {c['title']}" for c in timing["chapters"]]
    lines[0] = "0:00 " + timing["chapters"][0]["title"]; (OUT / "chapters.txt").write_text("\n".join(lines) + "\n")
    if not a.voice_only:
        f = Path(a.file) if a.file else OUT / f"{script['slug']}.mp4"
        pr = json.loads(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration,size,bit_rate:stream=codec_name,width,height,r_frame_rate,pix_fmt,color_space,color_range,sample_rate,channels", "-of", "json", str(f)], capture_output=True, text=True).stdout)
        rep["file"] = {"path": str(f), "size_mb": round(int(pr["format"]["size"]) / 1e6, 1), "duration": float(pr["format"]["duration"]), "streams": pr["streams"]}
        m = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(f), "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
        j = json.loads(re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", m, re.S).group(0))
        rep["loudness"] = {"lufs": float(j["input_i"]), "true_peak": float(j["input_tp"]), "lra": float(j["input_lra"])}
        rep["flash"] = flashes(f)
        n = int(rep["file"]["duration"] // 10) + 1; cols = 8; rows = -(-n // cols)
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(f), "-vf", f"fps=1/10,scale=384:-1,tile={cols}x{rows}:padding=3", "-frames:v", "1", str(OUT / "qa-frames.png")], check=True)
        print(json.dumps({k: rep[k] for k in ("file", "loudness")}, indent=1)); print("flash:", {k: v for k, v in rep["flash"].items() if k != "transition_times"})
    (OUT / "qa.json").write_text(json.dumps(rep, indent=1))


if __name__ == "__main__":
    main()
