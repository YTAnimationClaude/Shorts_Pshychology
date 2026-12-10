#!/usr/bin/env python3
"""Mix narration + procedural score + synthesised effects, master to -14 LUFS / -1.5 dBTP, mux with build/video.mp4.

    ../.venv/bin/python tools/mix.py [--out video/out/<slug>.mp4] [--music-db -20] [--audio-only]

Music moods come from script.json: a chapter's "music" sets the mood at its start, a beat's "music" changes it at
that beat. Ducking is driven by the script timings (not by the signal): the bed sits `--music-db` under the voice
while a line is spoken and rises by 8 dB in gaps longer than 0.6 s (holds, think time).
"""
import argparse, json, os, re, subprocess, sys
from pathlib import Path
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from sfx import render_sfx
from music import render_score, SR

VID = HERE.parent / os.environ.get("LF_VIDEO", "video")
B = VID / "build"
TARGET_I, TARGET_TP = -14.0, -1.5
def db(x): return 10 ** (x / 20)
def rms_db(x): return 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--out"); ap.add_argument("--music-db", type=float, default=-20.0)
    ap.add_argument("--gap-lift-db", type=float, default=8.0); ap.add_argument("--sfx-db", type=float, default=-7.0); ap.add_argument("--audio-only", action="store_true")
    a = ap.parse_args()
    script = json.loads((VID / "script.json").read_text()); timing = json.loads((B / "timing.json").read_text())
    dur = timing["duration"]; n = int(SR * dur)
    voice, sr = sf.read(B / "voice.wav", dtype="float32"); assert sr == SR
    v = np.zeros(n, np.float32); v[: min(n, len(voice))] = voice[:n]
    v = sosfilt(butter(2, 75 / (SR / 2), "high", output="sos"), v).astype(np.float32)
    speech = np.abs(v) > db(-45); v_level = rms_db(v[speech])
    tb = {b["id"]: b for b in timing["beats"]}; tc = {c["id"]: c for c in timing["chapters"]}
    # music sections
    secs = []
    for c in script["chapters"]:
        if c.get("music"): secs.append({"t": tc[c["id"]]["start"], "mood": c["music"], "fade": 1.6})
        for b in c["beats"]:
            if b.get("music"): secs.append({"t": tb[b["id"]]["start"], "mood": b["music"], "fade": 0.5 if b["music"] == "silence" else 1.4})
    secs.sort(key=lambda s: s["t"])
    if not secs or secs[0]["t"] > 0: secs.insert(0, {"t": 0, "mood": "intro"})
    bed = render_score(dur, secs, seed=7)
    ref = np.sqrt(np.mean(bed ** 2)) + 1e-9
    bed *= db(v_level + a.music_db) / ref * 1.6          # 1.6: the score's moods average under its loudest mood
    # script-driven ducking: 1 while speaking, lifts in gaps > 0.6 s
    t = np.arange(n) / SR; talk = np.zeros(n, np.float32)
    spoken = [(b["start"], b["end"]) for b in timing["beats"] if b["words"]]
    merged = []
    for s, e in spoken:
        if merged and s - merged[-1][1] < 0.6: merged[-1][1] = e
        else: merged.append([s, e])
    for s, e in merged: talk[max(0, int((s - 0.12) * SR)):min(n, int((e + 0.1) * SR))] = 1
    k = int(SR * 0.5); ker = np.hanning(k); ker /= ker.sum(); talk = np.convolve(talk, ker, mode="same")
    gain = db(a.gap_lift_db * (1 - talk))
    bed *= gain[:, None]
    # voice-band dip in the bed so it never masks consonants
    sfx_meta = json.loads((B / "sfx.json").read_text()) if (B / "sfx.json").exists() else {"sfx": []}
    sfx = render_sfx(sfx_meta["sfx"], dur, 7) * db(v_level + a.sfx_db + 14)
    mix = np.stack([v, v], 1) + bed + sfx
    pre = B / "premix.wav"; sf.write(pre, np.clip(mix, -1, 1), SR, subtype="PCM_24")
    m = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(pre), "-af", f"loudnorm=I={TARGET_I}:TP={TARGET_TP}:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
    j = json.loads(re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", m, re.S).group(0))
    final = B / "mix.wav"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(pre), "-af",
                    f"loudnorm=I={TARGET_I}:TP={TARGET_TP}:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true",
                    "-ar", str(SR), str(final)], check=True)
    info = {"duration": dur, "premix_lufs": float(j["input_i"]), "sfx_events": len(sfx_meta["sfx"]), "sections": len(secs),
            "bed_vs_voice_db_speaking": round(float(rms_db(bed[talk > 0.9]) - v_level), 1), "bed_vs_voice_db_gaps": round(float(rms_db(bed[talk < 0.1]) - v_level), 1) if (talk < 0.1).any() else None}
    if not a.audio_only:
        out = Path(a.out) if a.out else VID / "out" / f"{script['slug']}.mp4"; out.parent.mkdir(parents=True, exist_ok=True)
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(B / "video.mp4"), "-i", str(final), "-c:v", "copy", "-af", "apad", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", str(out)], check=True)
        info["out"] = str(out)
    print(json.dumps(info))


if __name__ == "__main__":
    main()
