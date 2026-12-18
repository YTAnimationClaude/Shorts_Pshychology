#!/usr/bin/env python3
"""The two sounds this video plays as experiments, made in code (free, nothing third-party):

  audio/sws.wav    sine-wave speech of "Where were you a year ago?" (the sentence of the 1981 study):
                   the free Kokoro voice says it, Praat (parselmouth) tracks its first three formants,
                   and three sine tones follow them. No voice is left in it, only three whistles.
  audio/knock.wav  the rhythm of "Happy Birthday to You" (public domain) knocked on a synthesised table.

Run from longform/:  ../.venv/bin/python long-cant-unsee-yet/make_audio.py
They are played by the chapters as ctx.sfx('clip:sws', …) and ctx.sfx('clip:knock', …) (tools/sfx.py).
"""
import sys
from pathlib import Path
import numpy as np, soundfile as sf
from scipy.signal import medfilt, butter, sosfilt

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "tools"))
SR = 48000
OUT = HERE / "audio"; OUT.mkdir(exist_ok=True)


def sws(text="Where were you a year ago?", voice="am_michael", speed=0.82):
    import tts, parselmouth
    a, _ = tts.synth(text, voice, speed)            # 48 kHz
    snd = parselmouth.Sound(a.astype(np.float64), sampling_frequency=SR)
    step = 0.005
    fm = snd.to_formant_burg(time_step=step, max_number_of_formants=5, maximum_formant=5000, window_length=0.025)
    inten = snd.to_intensity(time_step=step)
    T = np.arange(0, snd.duration, step)
    F = np.array([[fm.get_value_at_time(k, t) for k in (1, 2, 3)] for t in T])
    I = np.array([inten.get_value(t) for t in T]); I = np.nan_to_num(I, nan=0.0)
    # amplitude of each tone: the voice's energy in a band around that formant
    spec = snd.to_spectrogram(window_length=0.02, time_step=step, maximum_frequency=6000)
    S = spec.values; freqs = np.array(spec.ys()); tsp = np.array(spec.xs())
    A = np.zeros((len(T), 3))
    for i, t in enumerate(T):
        j = int(np.argmin(np.abs(tsp - t)))
        for k in range(3):
            f = F[i, k]
            if not np.isfinite(f): continue
            band = (freqs > f - 150) & (freqs < f + 150)
            A[i, k] = np.sqrt(S[band, j].mean()) if band.any() else 0
    gate = np.clip((I - (I.max() - 32)) / 8, 0, 1)            # silence between words stays silent
    lo, hi = [200, 600, 1500], [1000, 2600, 3500]
    for k in range(3):
        f = F[:, k]; bad = ~np.isfinite(f) | (f < lo[k]) | (f > hi[k])     # tracker jumps: fill from neighbours
        good = np.where(~bad)[0]; f = np.interp(np.arange(len(f)), good, f[good]) if len(good) else np.full(len(f), (lo[k] + hi[k]) / 2)
        F[:, k] = medfilt(f, 11)
    F[:, 1] = np.maximum(F[:, 1], F[:, 0] + 250); F[:, 2] = np.maximum(F[:, 2], F[:, 1] + 300)
    for k in range(3):
        A[:, k] = medfilt(A[:, k], 5) * gate
    A /= A.max(axis=0, keepdims=True) + 1e-9
    A *= np.array([1.0, 0.6, 0.35])                           # natural tilt: F1 loudest
    n = len(a); tt = np.arange(n) / SR; y = np.zeros(n)
    for k in range(3):
        f = np.interp(tt, T, F[:, k]); amp = np.interp(tt, T, A[:, k])
        y += amp * np.sin(2 * np.pi * np.cumsum(f) / SR)
    y = sosfilt(butter(2, 120 / (SR / 2), "high", output="sos"), y)
    y /= np.abs(y).max() + 1e-9; y *= 0.9
    f = int(0.01 * SR); y[:f] *= np.linspace(0, 1, f); y[-f:] *= np.linspace(1, 0, f)
    sf.write(OUT / "sws.wav", y.astype(np.float32), SR)
    import json   # the tracks, for drawing the three whistles on screen (chapters/lib/sws_tracks.js)
    idx = np.arange(0, len(T), 2)
    tr = {"dur": round(n / SR, 3), "t": [round(float(T[i]), 3) for i in idx],
          "f": [[int(F[i, k]) for i in idx] for k in range(3)], "a": [[round(float(A[i, k]), 3) for i in idx] for k in range(3)]}
    (HERE / "chapters" / "lib" / "sws_tracks.js").write_text("// made by make_audio.py: the three tones of audio/sws.wav (time s, frequency Hz, amplitude 0..1)\nexport const SWS = " + json.dumps(tr) + ";\n")
    print("sws.wav", round(n / SR, 2), "s; F1-F3 medians", [int(np.median(F[:, k])) for k in range(3)])


def knock_one(rng, pitch=1.0):
    d = 0.22; t = np.arange(int(SR * d)) / SR
    body = np.sin(2 * np.pi * 165 * pitch * t * (1 + 0.25 * np.exp(-t * 60))) * np.exp(-t * 32)
    wood = np.sin(2 * np.pi * 610 * pitch * t) * np.exp(-t * 70) * 0.35
    click = sosfilt(butter(2, [900 / (SR / 2), 4000 / (SR / 2)], "band", output="sos"), rng.standard_normal(len(t))) * np.exp(-t * 260) * 0.6
    x = body + wood + click; x[:48] *= np.linspace(0, 1, 48); return x


def knock(bpm=138):
    # Happy Birthday to You, first two lines: hap-py birth-day to you / hap-py birth-day to you
    beats = [0.75, 0.25, 1, 1, 1, 2, 0.75, 0.25, 1, 1, 1, 2]
    b = 60 / bpm; rng = np.random.default_rng(5)
    onsets = np.concatenate([[0], np.cumsum(beats[:-1])]) * b
    y = np.zeros(int(SR * (onsets[-1] + 0.4)))
    for i, o in enumerate(onsets):
        k = knock_one(rng, 1 + rng.uniform(-0.03, 0.03)) * (0.85 + 0.15 * rng.random())
        s = int(o * SR); y[s:s + len(k)] += k[: len(y) - s]
    y /= np.abs(y).max(); y *= 0.9
    sf.write(OUT / "knock.wav", y.astype(np.float32), SR)
    print("knock.wav", round(len(y) / SR, 2), "s,", len(onsets), "knocks")


if __name__ == "__main__":
    knock(); sws()
