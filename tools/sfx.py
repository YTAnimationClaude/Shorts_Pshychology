"""Procedural sound design for Lobe & Behold: every sound is synthesised here, so there
is nothing to license and nothing for Content ID to claim.

SFX names usable from scene.js via ctx.sfx(name, at, {gain, pan, pitch}):
  pop  tick  whoosh  swish  rise  thud  brake  ding  drop  wipe  shimmer  crunch  shepard  harm  sine
`pitch` is in semitones. All functions return stereo float32 arrays at 48 kHz.
"""
import numpy as np
from scipy.signal import butter, sosfilt

SR = 48000


def _t(d): return np.arange(int(SR * d)) / SR
def _env(n, a=0.005, r=0.05):
    e = np.ones(n); na, nr = max(1, int(SR * a)), max(1, int(SR * r))
    e[:na] = np.linspace(0, 1, na); e[-nr:] *= np.linspace(1, 0, nr); return e
def _bp(x, lo, hi): return sosfilt(butter(2, [lo / (SR / 2), min(0.99, hi / (SR / 2))], "band", output="sos"), x)
def _lp(x, f): return sosfilt(butter(2, min(0.99, f / (SR / 2)), "low", output="sos"), x)
def _hp(x, f): return sosfilt(butter(2, f / (SR / 2), "high", output="sos"), x)
def _st(x, pan=0.0):
    p = (np.clip(pan, -1, 1) + 1) * np.pi / 4
    return np.stack([x * np.cos(p), x * np.sin(p)], 1).astype(np.float32) * 1.414
def _sweepnoise(d, f0, f1, f2, q, rng, bell=2.0):
    """noise through a band-pass whose centre glides f0 -> f1 -> f2 (overlap-added blocks)."""
    n = int(SR * d); x = rng.standard_normal(n + 2048); out = np.zeros(n + 2048); hop = 256; w = np.hanning(1024)
    for i in range(0, n, hop):
        u = i / n
        f = f0 * (f1 / f0) ** (u * 2) if u < 0.5 else f1 * (f2 / f1) ** ((u - 0.5) * 2)
        out[i:i + 1024] += _bp(x[i:i + 1024] * w, f / q, f * q)
    out = out[:n]; u = np.linspace(0, 1, n)
    return out * np.sin(np.pi * u) ** bell


def pop(pitch=0, rng=None):
    t = _t(0.11); f = 480 * 2 ** (pitch / 12) * (1 + 0.9 * np.exp(-t * 70))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 38) * _env(len(t), 0.002, 0.02) * 0.8

def tick(pitch=0, rng=None):
    t = _t(0.06); x = np.sin(2 * np.pi * 2100 * 2 ** (pitch / 12) * t) * np.exp(-t * 120)
    return (x + 0.4 * _hp(rng.standard_normal(len(t)), 5000) * np.exp(-t * 400)) * 0.5

def whoosh(pitch=0, rng=None):
    return _sweepnoise(0.5, 260, 2200 * 2 ** (pitch / 12), 500, 1.8, rng) * 0.9

def swish(pitch=0, rng=None):
    return _sweepnoise(0.26, 900, 4200 * 2 ** (pitch / 12), 1500, 1.6, rng) * 0.7

def wipe(pitch=0, rng=None):
    x = _sweepnoise(0.42, 700, 5200, 2600, 1.5, rng, bell=1.2)
    t = _t(0.42); sq = np.sin(2 * np.pi * np.cumsum(900 + 1400 * t / 0.42) / SR) * np.sin(np.pi * t / 0.42) ** 2 * 0.12
    return x * 0.8 + sq

def rise(pitch=0, rng=None):
    d = 3.2; t = _t(d); u = t / d
    n = _sweepnoise(d, 400, 1500, 5000, 2.2, rng, bell=0.01) * u ** 2.5
    f = 180 * 2 ** (pitch / 12) * 2 ** (u * 1.6)
    s = (np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.5 * np.sin(2 * np.pi * np.cumsum(f * 1.5) / SR)) * u ** 3 * 0.25
    return (n * 0.5 + s) * _env(len(t), 0.2, 0.03)

def thud(pitch=0, rng=None):
    t = _t(0.42); f = 46 * 2 ** (pitch / 12) * (1 + 1.6 * np.exp(-t * 26))
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)
    click = _lp(rng.standard_normal(len(t)), 1800) * np.exp(-t * 180) * 0.35
    return (body + click) * _env(len(t), 0.002, 0.08)

def brake(pitch=0, rng=None):
    d = 0.75; t = _t(d); u = t / d; f = 420 * 2 ** (pitch / 12) * (0.16 / 1.0) ** (u ** 0.8)
    ph = 2 * np.pi * np.cumsum(f) / SR
    x = np.sin(ph) + 0.35 * np.sin(2 * ph) + 0.15 * np.sin(3 * ph)
    return _lp(x, 1600) * (1 - u) ** 0.6 * _env(len(t), 0.01, 0.12) * 0.45

def ding(pitch=0, rng=None):
    t = _t(1.3); f0 = 1046.5 * 2 ** (pitch / 12); x = np.zeros(len(t))
    for k, (m, a, dcy) in enumerate([(1, 1, 4.2), (2.0, 0.42, 6), (3.01, 0.2, 8), (4.2, 0.1, 11)]):
        x += a * np.sin(2 * np.pi * f0 * m * t) * np.exp(-t * dcy)
    return x * _env(len(t), 0.002, 0.2) * 0.4

def drop(pitch=0, rng=None):
    t = _t(0.28); u = t / 0.28; f = 760 * 2 ** (pitch / 12) * (0.25) ** u
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * (1 - u) ** 1.5 * _env(len(t), 0.004, 0.04) * 0.55

def shimmer(pitch=0, rng=None):
    t = _t(0.9); x = np.zeros(len(t))
    for i in range(7):
        f = 1800 * 2 ** (pitch / 12) * 2 ** (rng.uniform(0, 1.6)); x += np.sin(2 * np.pi * f * t + rng.uniform(0, 6.28)) * np.exp(-t * rng.uniform(3, 7)) * np.clip((t - i * 0.05) * 60, 0, 1)
    return x * 0.09 * _env(len(t), 0.01, 0.2)

def crunch(pitch=0, rng=None):
    """a bite into something crisp: a cluster of tiny cracks over a short noisy body.
    pitch >= 0 keeps (and with more pitch, brightens) the crackly highs; pitch < 0 muffles it."""
    d = 0.34; n = int(SR * d); x = np.zeros(n)
    for tt in np.sort(rng.uniform(0, 0.2, 26)) * rng.uniform(0.9, 1.1):
        i = int(tt * SR); L = int(SR * rng.uniform(0.003, 0.011)); L = min(L, n - i)
        x[i:i + L] += rng.standard_normal(L) * np.exp(-np.arange(L) / SR * rng.uniform(300, 800)) * rng.uniform(0.25, 1.0)
    t = _t(d); x += rng.standard_normal(n) * np.exp(-t * 16) * 0.18
    if pitch >= 0: x = _hp(x, 600) + (0.5 + 0.08 * pitch) * _hp(x, 3500 * 2 ** (pitch / 24))
    else: x = _lp(x, 2200 * 2 ** (pitch / 12))
    return x * _env(n, 0.001, 0.06)

def shepard(pitch=0, rng=None):
    """one step of a Shepard tone: the same note in every octave at once, loudest in the middle
    (bell curve over log-frequency, centred near 520 Hz) and fading to nothing at both ends.
    pitch = step number in semitones; only pitch % 12 matters, so step 12 sounds exactly like step 0
    and a run of steps 0, 1, 2, ... seems to climb forever."""
    d = 0.42; t = _t(d); x = np.zeros(len(t)); pc = int(round(pitch)) % 12
    for k in range(10):
        f = 27.5 * 2 ** (k + pc / 12)                       # A0 upward, one partial per octave
        if f > 16000: break
        w = np.exp(-0.5 * ((np.log2(f) - np.log2(520)) / 1.0) ** 2)
        x += w * np.sin(2 * np.pi * f * t + 1.3 * k)
    return x * _env(len(t), 0.012, 0.07) * (1 - 0.35 * t / d)


def harm(pitch=1, rng=None):
    """one 0.85 s note of A2 (110 Hz) built from harmonics `pitch`..10 only (equal loudness):
    pitch=1 is the full note; pitch=4 has no 110, 220 or 330 Hz at all, yet most listeners still
    hear the same low A (the missing fundamental). Schroeder phases keep the waveform smooth."""
    d = 0.85; t = _t(d); x = np.zeros(len(t)); lo = max(1, int(round(pitch)))
    for n in range(lo, 11):
        x += np.sin(2 * np.pi * 110 * n * t + np.pi * n * (n - 1) / 10)
    return x * _env(len(t), 0.03, 0.14)

def sine(pitch=0, rng=None):
    """one 0.85 s pure tone at 440 Hz * 2**(pitch/12): no harmonics, nothing for the brain to fill in."""
    d = 0.85; t = _t(d)
    return np.sin(2 * np.pi * 440 * 2 ** (pitch / 12) * t) * _env(len(t), 0.03, 0.14)


SFX = dict(pop=pop, tick=tick, whoosh=whoosh, swish=swish, rise=rise, thud=thud, brake=brake, ding=ding, drop=drop, wipe=wipe, shimmer=shimmer, crunch=crunch, shepard=shepard, harm=harm, sine=sine)
# Peak level (dBFS) each effect is normalised to before the SFX bus gain: broadband noise
# sounds much louder than a tone at the same peak, so sweeps sit lower.
LEVEL = dict(pop=-7, tick=-9, whoosh=-13, swish=-15, rise=-15, thud=-5, brake=-11, ding=-9, drop=-9, wipe=-13, shimmer=-13, crunch=-8, shepard=-8, harm=-7, sine=-11)


def render_sfx(events, duration, seed=1):
    """events: [{name, t, gain, pan, pitch}] -> stereo track of `duration` seconds."""
    out = np.zeros((int(SR * duration) + SR, 2), np.float32)
    for i, ev in enumerate(events):
        fn = SFX.get(ev["name"])
        if fn is None: raise SystemExit(f"unknown sfx '{ev['name']}' (have: {', '.join(SFX)})")
        rng = np.random.default_rng(seed * 1000 + i)
        raw = fn(pitch=ev.get("pitch", 0), rng=rng)
        raw = raw / (np.abs(raw).max() + 1e-9) * 10 ** (LEVEL[ev["name"]] / 20)
        x = _st(raw * ev.get("gain", 1.0), ev.get("pan", 0.0))
        i0 = max(0, int(ev["t"] * SR)); i1 = min(len(out), i0 + len(x))
        out[i0:i1] += x[: i1 - i0]
    return out[: int(SR * duration)]


# ----------------------------------------------------------------------------- music bed
# The channel's sound identity: a calm, curious pulse in D minor at 100 bpm — soft pad,
# plucked arpeggio with a dotted echo, sub root, whisper-quiet off-beat shaker.
BPM = 100
CHORDS = [  # (root midi for sub, pad notes, arp notes)
    (38, [62, 65, 69, 72, 76], [62, 69, 72, 76, 77, 76, 72, 69]),   # Dm9
    (34, [58, 62, 65, 69, 72], [58, 65, 69, 74, 77, 74, 69, 65]),   # Bbmaj7
    (41, [60, 65, 69, 72, 76], [65, 69, 72, 76, 79, 76, 72, 69]),   # Fmaj7
    (36, [60, 64, 67, 71, 74], [60, 67, 71, 74, 76, 74, 71, 67]),   # Cmaj9
]
def _hz(m): return 440.0 * 2 ** ((m - 69) / 12)


def render_bed(duration, seed=1, energy=None):
    """energy: optional function t(seconds, ndarray) -> 0..1 scaling the arpeggio (e.g. lift during a silent hold)."""
    rng = np.random.default_rng(seed)
    n = int(SR * duration); t = np.arange(n) / SR
    beat = 60 / BPM; bar = 4 * beat; clen = 2 * bar
    L = np.zeros(n); R = np.zeros(n)
    # pad -----------------------------------------------------------------
    pad = np.zeros(n); padR = np.zeros(n)
    for ci in range(int(duration / clen) + 2):
        root, notes, _ = CHORDS[ci % len(CHORDS)]
        t0 = ci * clen; env = np.clip((t - t0 + 0.6) / 1.2, 0, 1) * np.clip((t0 + clen + 0.6 - t) / 1.2, 0, 1)
        if not env.any(): continue
        for k, m in enumerate(notes):
            f = _hz(m); d = 0.6 + 0.25 * k
            a = 0.5 / (1 + k * 0.35)
            pad += a * env * (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * 2 * f * t + 0.5 * np.sin(2 * np.pi * 0.11 * t + k)))
            padR += a * env * (np.sin(2 * np.pi * (f * (1 + d / 400)) * t + 1.3) + 0.3 * np.sin(2 * np.pi * 2 * f * (1 - d / 500) * t))
        sub = (np.sin(2 * np.pi * _hz(root) * t) + 0.5 * np.sin(2 * np.pi * 2 * _hz(root) * t) + 0.2 * np.sin(2 * np.pi * 3 * _hz(root) * t)) * env * 0.1
        L += sub; R += sub
    trem = 1 + 0.12 * np.sin(2 * np.pi * 0.23 * t)
    L += _lp(pad, 1800) * trem * 0.2; R += _lp(padR, 1800) * trem[::-1] * 0.2
    # arpeggio --------------------------------------------------------------
    arp = np.zeros(n + SR * 3); step = beat / 2
    en = np.ones(n) if energy is None else energy(t)
    for si in range(int(duration / step) + 1):
        t0 = si * step; ci = int(t0 / clen) % len(CHORDS); notes = CHORDS[ci][2]
        if si % 8 in (3, 6) and rng.random() < 0.55: continue             # leave air in the pattern
        m = notes[si % len(notes)] + 12 + (12 if rng.random() < 0.1 else 0)
        f = _hz(m); d = int(SR * 0.5); tt = np.arange(d) / SR
        vel = (0.55 + 0.45 * rng.random()) * (1.15 if si % 4 == 0 else 0.85) * float(en[min(n - 1, int(t0 * SR))])
        note = (np.sin(2 * np.pi * f * tt) + 0.35 * np.sin(2 * np.pi * 2 * f * tt) * np.exp(-tt * 18) + 0.12 * np.sin(2 * np.pi * 3 * f * tt) * np.exp(-tt * 30)) * np.exp(-tt * 9) * np.clip(tt * 160, 0, 1) * vel
        i0 = int(t0 * SR); arp[i0:i0 + d] += note
    dl = int(SR * beat * 0.75); echo = arp.copy()
    for k in range(1, 4): echo[dl * k:] += arp[:-dl * k] * (0.42 ** k)
    arpL = arp + 0.6 * np.roll(echo - arp, 0); arpR = arp * 0.75 + 0.9 * np.roll(echo - arp, int(SR * 0.012))
    L += arpL[:n] * 0.3; R += arpR[:n] * 0.3
    # shaker ------------------------------------------------------------------
    sh = np.zeros(n + SR)
    for si in range(int(duration / (beat / 2)) + 1):
        if si % 2 == 0: continue
        i0 = int(si * beat / 2 * SR); d = int(SR * 0.05)
        sh[i0:i0 + d] += rng.standard_normal(d) * np.exp(-np.arange(d) / SR * 90) * (0.6 + 0.4 * rng.random())
    sh = _hp(sh[:n], 6500) * 0.035
    L += sh; R += sh * 0.8
    fade = np.clip(t / 0.25, 0, 1) * np.clip((duration - t) / 0.35, 0, 1)
    return (np.stack([L, R], 1) * fade[:, None]).astype(np.float32)
