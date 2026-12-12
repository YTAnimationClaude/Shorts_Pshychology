#!/usr/bin/env python3
"""Mix narration + synthesised SFX + music bed, master to -14 LUFS / -1.5 dBTP, mux with the video.

  .venv/bin/python tools/mix.py <slug> --out videos/<slug>/out/draft.mp4 [--no-music] [--music-db -21]

Inputs (from earlier stages): build/voice.wav, build/timing.json, build/sfx.json, build/video.mp4
"""
import argparse, json, subprocess, sys, re
from pathlib import Path
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt

sys.path.insert(0, str(Path(__file__).resolve().parent))
from sfx import SR, render_sfx, render_bed

ROOT = Path(__file__).resolve().parent.parent
TARGET_I, TARGET_TP = -14.0, -1.5


def db(x): return 10 ** (x / 20)
def rms_db(x): return 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("slug"); ap.add_argument("--out", required=True)
    ap.add_argument("--no-music", action="store_true"); ap.add_argument("--music-db", type=float, default=-12.0)
    ap.add_argument("--sfx-db", type=float, default=-4.0)
    a = ap.parse_args()
    b = ROOT / "videos" / a.slug / "build"
    meta = json.loads((b / "sfx.json").read_text()); dur = meta["duration"]
    timing = json.loads((b / "timing.json").read_text())
    n = int(SR * dur)
    voice, sr = sf.read(b / "voice.wav", dtype="float32"); assert sr == SR
    v = np.zeros(n, np.float32); v[: min(n, len(voice))] = voice[:n]
    v = sosfilt(butter(2, 75 / (SR / 2), "high", output="sos"), v).astype(np.float32)
    speech = np.abs(v) > db(-45)
    v_level = rms_db(v[speech]) if speech.any() else -20
    seed = sum(map(ord, a.slug)) % 9973 + 1

    sfx = render_sfx(meta["sfx"], dur, seed) * db(v_level + a.sfx_db + 14)

    mix = np.stack([v, v], 1) + sfx
    if not a.no_music:
        # lift the arpeggio a little during silent holds so the stare never feels dead
        holds = [(x["start"], x["end"]) for x in timing["beats"] if not x["words"]]
        def energy(t):
            e = np.full(len(t), 0.8)
            for s, e1 in holds: e += 0.35 * np.clip((t - s + 0.4) / 0.4, 0, 1) * np.clip((e1 + 0.4 - t) / 0.4, 0, 1)
            return e
        bed = render_bed(dur, seed, energy)
        bed *= db(v_level + a.music_db) / (np.sqrt(np.mean(bed ** 2)) + 1e-9)
        # beats marked "music": "off" in script.json (e.g. while the video plays a sound the viewer must
        # listen to) silence the bed, with 0.3 s fades either side
        script = json.loads((ROOT / "videos" / a.slug / "script.json").read_text())
        off = {x["id"] for x in script["beats"] if x.get("music") == "off"}
        if off:
            tt = np.arange(n) / SR; keep = np.ones(n)
            for x in timing["beats"]:
                if x["id"] in off:
                    keep = np.minimum(keep, 1 - np.clip((tt - x["start"] + 0.3) / 0.3, 0, 1) * np.clip((x["end"] + 0.3 - tt) / 0.3, 0, 1))
            bed *= keep[:, None]
        # sidechain duck under the voice: -10 dB, 60 ms attack, 450 ms release
        blk = 64; env = np.zeros(n); lvl = 0.0; aa = np.exp(-blk / (SR * 0.06)); rr = np.exp(-blk / (SR * 0.45)); av = np.abs(v)
        for i in range(0, n, blk):
            x = av[i:i + blk].max(); c = aa if x > lvl else rr; lvl = c * lvl + (1 - c) * x; env[i:i + blk] = lvl
        duck = 1 - (1 - db(-10)) * np.clip(env / db(v_level + 3), 0, 1)
        mix += bed * duck[:, None]

    pre = b / "premix.wav"; sf.write(pre, np.clip(mix, -1, 1), SR, subtype="PCM_24")
    # two-pass EBU R128 loudness normalisation
    m = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(pre), "-af", f"loudnorm=I={TARGET_I}:TP={TARGET_TP}:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
    j = json.loads(re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", m, re.S).group(0))
    final = b / "mix.wav"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(pre), "-af",
                    f"loudnorm=I={TARGET_I}:TP={TARGET_TP}:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true",
                    "-ar", str(SR), str(final)], check=True)
    out = Path(a.out); out.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(b / "video.mp4"), "-i", str(final), "-c:v", "copy", "-af", "apad", "-c:a", "aac", "-b:a", "256k",
                    "-shortest", "-movflags", "+faststart", str(out)], check=True)   # pad audio to the last video frame so the loop is seamless
    print(json.dumps({"out": str(out), "duration": dur, "premix_lufs": float(j["input_i"]), "sfx_events": len(meta["sfx"]), "music": not a.no_music}))


if __name__ == "__main__":
    main()
