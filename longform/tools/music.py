#!/usr/bin/env python3
"""Procedural score for long-form videos. Everything is synthesised here (nothing to license, nothing for Content ID).

The Shorts' sound identity (calm curious pulse in D minor at 100 bpm: soft pad, plucked arpeggio with dotted echo,
sub, whisper shaker) extended into a 10-minute score: all layers are rendered on ONE tempo grid for the whole
video, and "moods" are just time-varying gains per layer, so sections cross-fade in time and in key.

    render_score(duration, sections, seed) -> stereo float32 @ 48 kHz
    sections: [{ t: seconds, mood: name, fade: seconds }]  (sorted; a mood holds until the next section)
"""
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve

SR = 48000
BPM = 100
BEAT = 60 / BPM
BAR = 4 * BEAT

# (sub root, pad notes, arp notes) — two 4-chord loops, alternated every 8 chords so 10 minutes never feel like one loop
PROG_A = [
    (38, [62, 65, 69, 72, 76], [62, 69, 72, 76, 77, 76, 72, 69]),   # Dm9
    (34, [58, 62, 65, 69, 72], [58, 65, 69, 74, 77, 74, 69, 65]),   # Bbmaj7
    (41, [60, 65, 69, 72, 76], [65, 69, 72, 76, 79, 76, 72, 69]),   # Fmaj7
    (36, [60, 64, 67, 71, 74], [60, 67, 71, 74, 76, 74, 71, 67]),   # Cmaj9
]
PROG_B = [
    (43, [58, 62, 65, 69, 74], [62, 65, 70, 74, 77, 74, 70, 65]),   # Gm9
    (38, [60, 62, 65, 69, 72], [62, 69, 72, 77, 81, 77, 72, 69]),   # Dm7
    (34, [58, 62, 65, 69, 72], [58, 65, 69, 74, 77, 74, 69, 65]),   # Bbmaj7
    (33, [57, 61, 64, 67, 71], [57, 64, 67, 73, 76, 73, 67, 64]),   # A7 (leads home to Dm)
]
LAYERS = ["pad", "sub", "arp", "bass", "kick", "hat", "bell", "tick"]
MOODS = {
    #            pad   sub   arp   bass  kick  hat   bell  tick
    "silence": [0.00, 0.00, 0.00, 0.00, 0.00, 0.00, 0.00, 0.00],
    "intro":   [0.80, 0.70, 0.75, 0.00, 0.00, 0.45, 0.50, 0.00],
    "explain": [0.75, 0.80, 1.00, 0.70, 0.40, 0.70, 0.30, 0.00],
    "stare":   [1.00, 0.90, 0.00, 0.00, 0.00, 0.00, 0.25, 0.55],
    "calm":    [0.90, 0.70, 0.35, 0.00, 0.00, 0.00, 0.45, 0.00],
    "tension": [0.45, 0.90, 0.45, 1.00, 0.85, 1.00, 0.00, 0.00],
    "finale":  [1.00, 1.00, 1.00, 0.90, 0.75, 0.85, 1.00, 0.00],
}


def _hz(m): return 440.0 * 2 ** ((m - 69) / 12)
def _lp(x, f): return sosfilt(butter(2, min(0.99, f / (SR / 2)), "low", output="sos"), x)
def _hp(x, f): return sosfilt(butter(2, f / (SR / 2), "high", output="sos"), x)


def _chord(ci):
    prog = PROG_B if (ci // 8) % 3 == 2 else PROG_A            # A A B A A B ...
    return prog[ci % 4]


def _reverb(x, seed, decay=2.2, wet=0.25):
    rng = np.random.default_rng(seed); n = int(SR * decay); t = np.arange(n) / SR
    ir = rng.standard_normal((n, 2)) * np.exp(-t * 6.9 / decay)[:, None]
    ir[: int(SR * 0.012)] = 0
    for c in range(2): ir[:, c] = _hp(_lp(ir[:, c], 5200), 250)
    ir /= np.sqrt((ir ** 2).sum(axis=0)) + 1e-9
    out = np.stack([fftconvolve(x[:, c], ir[:, c])[: len(x)] for c in range(2)], 1)
    return x + wet * out


def render_layers(duration, seed=1):
    rng = np.random.default_rng(seed)
    n = int(SR * duration); t = np.arange(n) / SR
    clen = 2 * BAR; step = BEAT / 2
    out = {k: np.zeros((n + SR * 4, 2)) for k in LAYERS}
    # pad + sub ---------------------------------------------------------------
    padL = np.zeros(n); padR = np.zeros(n); sub = np.zeros(n)
    for ci in range(int(duration / clen) + 1):
        root, notes, _ = _chord(ci); t0 = ci * clen
        i0 = max(0, int((t0 - 0.7) * SR)); i1 = min(n, int((t0 + clen + 0.7) * SR))
        if i0 >= i1: continue
        tt = t[i0:i1]; env = np.clip((tt - t0 + 0.6) / 1.2, 0, 1) * np.clip((t0 + clen + 0.6 - tt) / 1.2, 0, 1)
        for k, m in enumerate(notes):
            f = _hz(m); d = 0.6 + 0.25 * k; a = 0.5 / (1 + k * 0.35)
            padL[i0:i1] += a * env * (np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(2 * np.pi * 2 * f * tt + 0.5 * np.sin(2 * np.pi * 0.11 * tt + k)))
            padR[i0:i1] += a * env * (np.sin(2 * np.pi * (f * (1 + d / 400)) * tt + 1.3) + 0.3 * np.sin(2 * np.pi * 2 * f * (1 - d / 500) * tt))
        fr = _hz(root)
        sub[i0:i1] += (np.sin(2 * np.pi * fr * tt) + 0.5 * np.sin(2 * np.pi * 2 * fr * tt) + 0.2 * np.sin(2 * np.pi * 3 * fr * tt)) * env
    trem = 1 + 0.12 * np.sin(2 * np.pi * 0.23 * t)
    out["pad"][:n, 0] = _lp(padL, 1800) * trem * 0.2; out["pad"][:n, 1] = _lp(padR, 1800) * trem[::-1] * 0.2
    out["sub"][:n, 0] = out["sub"][:n, 1] = sub * 0.1
    # arpeggio (plucks, dotted-eighth echo) -------------------------------------
    arp = np.zeros(n + SR * 4)
    for si in range(int(duration / step) + 1):
        t0 = si * step; ci = int(t0 / clen); notes = _chord(ci)[2]
        if si % 8 in (3, 6) and rng.random() < 0.55: continue
        m = notes[si % len(notes)] + 12 + (12 if rng.random() < 0.1 else 0)
        f = _hz(m); d = int(SR * 0.5); tt = np.arange(d) / SR
        vel = (0.55 + 0.45 * rng.random()) * (1.15 if si % 4 == 0 else 0.85)
        note = (np.sin(2 * np.pi * f * tt) + 0.35 * np.sin(2 * np.pi * 2 * f * tt) * np.exp(-tt * 18) + 0.12 * np.sin(2 * np.pi * 3 * f * tt) * np.exp(-tt * 30)) * np.exp(-tt * 9) * np.clip(tt * 160, 0, 1) * vel
        i0 = int(t0 * SR); arp[i0:i0 + d] += note
    dl = int(SR * BEAT * 0.75); echo = np.zeros_like(arp)
    for k in range(1, 4): echo[dl * k:] += arp[:-dl * k] * (0.42 ** k)
    out["arp"][:, 0] = (arp + 0.6 * echo) * 0.3; out["arp"][:, 1] = (arp * 0.75 + 0.9 * np.roll(echo, int(SR * 0.012))) * 0.3
    # bass (round pluck: root on 1, fifth pickup, octave) -------------------------
    bass = np.zeros(n + SR * 4)
    pat = [(0, 0, 1.0), (1.5, 0, 0.6), (2.5, 7, 0.7), (3.5, 12, 0.5)]              # (beat in bar, semitone offset, velocity)
    for bi in range(int(duration / BAR) + 1):
        root = _chord(int(bi * BAR / clen))[0]
        for (b, off, vel) in pat:
            if b == 3.5 and bi % 2 == 0: continue
            t0 = bi * BAR + b * BEAT; f = _hz(root + off); d = int(SR * 0.42); tt = np.arange(d) / SR
            x = (np.sin(2 * np.pi * f * tt + 0.8 * np.sin(2 * np.pi * f * tt) * np.exp(-tt * 14)) + 0.3 * np.sin(2 * np.pi * 2 * f * tt) * np.exp(-tt * 10)) * np.exp(-tt * 6.5) * np.clip(tt * 300, 0, 1) * vel
            i0 = int(t0 * SR); bass[i0:i0 + d] += x
    out["bass"][:, 0] = out["bass"][:, 1] = _lp(bass, 900) * 0.26
    # kick (soft, on 1 and the "and" of 2) ----------------------------------------
    kick = np.zeros(n + SR * 4)
    for bi in range(int(duration / BAR) + 1):
        for b in (0, 2.5):
            t0 = bi * BAR + b * BEAT; d = int(SR * 0.3); tt = np.arange(d) / SR
            f = 48 * (1 + 1.5 * np.exp(-tt * 30))
            i0 = int(t0 * SR); kick[i0:i0 + d] += np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 13) * np.clip(tt * 500, 0, 1) * (1.0 if b == 0 else 0.7)
    out["kick"][:, 0] = out["kick"][:, 1] = kick * 0.30
    # hat / shaker (off-beats, plus soft 16ths every other bar) ---------------------
    sh = np.zeros(n + SR * 4)
    for si in range(int(duration / (BEAT / 4)) + 1):
        on8 = si % 4 == 2; on16 = si % 2 == 1 and (si // 16) % 2 == 1
        if not (on8 or on16): continue
        i0 = int(si * BEAT / 4 * SR); d = int(SR * 0.05)
        sh[i0:i0 + d] += rng.standard_normal(d) * np.exp(-np.arange(d) / SR * 90) * ((0.6 + 0.4 * rng.random()) if on8 else 0.28)
    shf = _hp(sh, 6500) * 0.04
    out["hat"][:, 0] = shf; out["hat"][:, 1] = shf * 0.8
    # bell (sparse answer phrase from the chord, every 2 bars) -----------------------
    bell = np.zeros((n + SR * 4, 2))
    for ci in range(int(duration / clen) + 1):
        notes = _chord(ci)[1]; picks = [(0.0, notes[4]), (1.5, notes[2]), (3.0, notes[3])] if ci % 2 == 0 else [(4.0, notes[3]), (5.0, notes[4]), (6.5, notes[1] + 12)]
        for (b, m) in picks:
            if rng.random() < 0.25: continue
            f = _hz(m + 12); d = int(SR * 1.6); tt = np.arange(d) / SR
            x = (np.sin(2 * np.pi * f * tt) + 0.4 * np.sin(2 * np.pi * 2.0 * f * tt) * np.exp(-tt * 5) + 0.15 * np.sin(2 * np.pi * 3.01 * f * tt) * np.exp(-tt * 8)) * np.exp(-tt * 3.4) * np.clip(tt * 400, 0, 1)
            i0 = int((ci * clen + b * BEAT) * SR); pan = rng.uniform(-0.5, 0.5)
            m_ = min(d, len(bell) - i0)
            if m_ <= 0: continue
            bell[i0:i0 + m_, 0] += x[:m_] * (1 - pan) * 0.5; bell[i0:i0 + m_, 1] += x[:m_] * (1 + pan) * 0.5
    out["bell"] = bell * 0.11
    # tick (soft wooden clock tick on every beat: "stare" sections) --------------------
    tick = np.zeros(n + SR * 4)
    for bi in range(int(duration / BEAT) + 1):
        i0 = int(bi * BEAT * SR); d = int(SR * 0.05); tt = np.arange(d) / SR
        tick[i0:i0 + d] += np.sin(2 * np.pi * (1250 if bi % 2 == 0 else 990) * tt) * np.exp(-tt * 110) * (1.0 if bi % 4 == 0 else 0.6)
    out["tick"][:, 0] = out["tick"][:, 1] = tick * 0.10
    return {k: v[:n] for k, v in out.items()}


def mood_gains(duration, sections):
    """-> array (n, len(LAYERS)) of smooth gains."""
    n = int(SR * duration); g = np.zeros((n, len(LAYERS))); t = np.arange(n) / SR
    cur = np.array(MOODS[sections[0]["mood"]], float); g[:] = cur
    for s in sections[1:]:
        tgt = np.array(MOODS[s["mood"]], float); f = max(0.05, float(s.get("fade", 1.5)))
        k = np.clip((t - (s["t"] - f / 2)) / f, 0, 1); k = k * k * (3 - 2 * k)
        g = g * (1 - k[:, None]) + tgt[None, :] * k[:, None]
    return g


def render_score(duration, sections, seed=1):
    layers = render_layers(duration, seed); g = mood_gains(duration, sections)
    n = int(SR * duration); dry = np.zeros((n, 2)); wetbus = np.zeros((n, 2))
    for i, k in enumerate(LAYERS):
        x = layers[k] * g[:, i:i + 1]
        if k in ("arp", "bell", "pad", "tick"): wetbus += x
        else: dry += x
    mix = dry + _reverb(wetbus, seed + 7)
    t = np.arange(n) / SR
    fade = np.clip(t / 0.4, 0, 1) * np.clip((duration - t) / 2.5, 0, 1)
    return (mix * fade[:, None]).astype(np.float32)


if __name__ == "__main__":
    import sys, soundfile as sf
    secs = [{"t": 0, "mood": "intro"}, {"t": 10, "mood": "explain"}, {"t": 22, "mood": "stare"}, {"t": 34, "mood": "tension"}, {"t": 46, "mood": "finale"}]
    x = render_score(60, secs)
    sf.write(sys.argv[1] if len(sys.argv) > 1 else "/tmp/score.wav", x, SR)
    for s, e in [(0, 10), (10, 22), (22, 34), (34, 46), (46, 58)]:
        seg = x[s * SR:e * SR]; print(s, round(20 * np.log10(np.sqrt((seg ** 2).mean()) + 1e-9), 1), "dB rms, peak", round(float(np.abs(seg).max()), 3))
