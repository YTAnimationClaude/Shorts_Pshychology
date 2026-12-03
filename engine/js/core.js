// Lobe & Behold render engine — core: design tokens, cue resolver, context.
// Everything here must be deterministic: the renderer seeks to arbitrary times
// in parallel workers, so no Math.random(), no Date, no CSS animations.

export const W = 1080, H = 1920;

// Shorts UI safe zones (see docs/STYLE.md). Stage: y top..stageBottom, captions below it, nothing that matters under `bottom`;
// below SAFE.railTop also keep clear of x > SAFE.railX (like/comment rail).
export const SAFE = { left: 70, right: 1010, top: 290, bottom: 1400, stageBottom: 1200, railX: 900, railTop: 960, cx: 540 };

export const C = {
  ink: '#0A0F24', ink2: '#131A3A', ink3: '#1C2550', line: '#2A3468',
  paper: '#F4F1EA', mute: '#8D94B8',
  coral: '#FF5A4E', sun: '#FFD23F', cyan: '#3DDCFF', mint: '#35E0A1', violet: '#8B7BFF',
};

export const EASE = { in: 'back.out(1.6)', out: 'power2.in', move: 'power3.inOut', soft: 'power2.out', snap: 'expo.out' };

// ---------- deterministic RNG ----------
export function rng(seed = 1) {
  let s = (typeof seed === 'string' ? hash(seed) : seed) >>> 0 || 1;
  return () => { s |= 0; s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

// ---------- math helpers ----------
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const prog = (t, t0, t1) => clamp((t - t0) / (t1 - t0));           // 0..1 between two times
export const ease = {
  outCubic: (x) => 1 - Math.pow(1 - x, 3),
  inCubic: (x) => x * x * x,
  inOut: (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),
  outBack: (x, s = 1.70158) => 1 + (s + 1) * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2),
};

// ---------- DOM helpers ----------
const SVGNS = 'http://www.w3.org/2000/svg';
export function el(tag, cls, style, html) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (style) Object.assign(e.style, style);
  if (html != null) e.innerHTML = html;
  return e;
}
export function svg(tag, attrs = {}, children = []) {
  const e = document.createElementNS(SVGNS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  for (const c of children) e.appendChild(c);
  return e;
}

// ---------- word normalisation shared with tools/tts.py ----------
export const normWord = (w) => w.toLowerCase().replace(/[^a-z0-9']/g, '');

// ---------- timing ----------
// timing.json: { duration, beats: [{ id, start, end, words: [{ w, s, e, p }] }] }
export function estimateTiming(script, wps = 2.75) {
  let t = 0.15; const beats = [];
  for (const b of script.beats) {
    const start = t; const words = [];
    if (b.say) {
      for (const raw of b.say.split(/\s+/).filter(Boolean)) {
        const d = Math.max(0.16, (normWord(raw).length * 0.055 + 0.12)) / (wps / 2.75);
        const m = raw.match(/[.,!?;:…—]+$/);
        words.push({ w: raw.replace(/[.,!?;:…—]+$/, ''), s: +t.toFixed(3), e: +(t + d).toFixed(3), p: m ? m[0] : '' });
        t += d + (m ? 0.12 : 0);
      }
    } else if (b.hold) t += b.hold;
    const end = t; t += (b.pause ?? 0) + (b.say ? 0.16 : 0);
    beats.push({ id: b.id, start: +start.toFixed(3), end: +end.toFixed(3), words });
  }
  return { duration: +(t + 0.2).toFixed(3), beats, estimated: true };
}

export function makeCue(timing) {
  const byId = Object.fromEntries(timing.beats.map((b) => [b.id, b]));
  const RE = /^([A-Za-z0-9_]+)(?:\.(start|end)|:([^+#.\s]+)(?:#(\d+))?(\.end)?)?\s*([+-]\s*\d*\.?\d+)?$/;
  return function cue(ref) {
    if (typeof ref === 'number') return ref;
    if (ref === 'END') return timing.duration;
    const m = RE.exec(String(ref).trim());
    if (!m) throw new Error(`cue: cannot parse "${ref}"`);
    const [, id, edge, word, nth, wEnd, off] = m;
    const b = byId[id];
    if (!b) throw new Error(`cue: unknown beat "${id}" in "${ref}" (beats: ${Object.keys(byId).join(', ')})`);
    let t;
    if (word) {
      const target = normWord(word);
      const hits = b.words.filter((x) => normWord(x.w) === target);
      const hit = hits[(nth ? +nth : 1) - 1];
      if (!hit) throw new Error(`cue: word "${word}"${nth ? '#' + nth : ''} not in beat "${id}" (words: ${b.words.map((x) => x.w).join(' ')})`);
      t = wEnd ? hit.e : hit.s;
    } else t = edge === 'end' ? b.end : b.start;
    if (off) t += parseFloat(off.replace(/\s+/g, ''));
    return Math.max(0, +t.toFixed(4));
  };
}

// ---------- context ----------
export function makeContext({ stage, script, timing, slug, mode }) {
  /* global gsap */
  const tl = gsap.timeline({ paused: true, defaults: { ease: EASE.soft, duration: 0.4 } });
  const frameFns = [];
  const sfxList = [];
  const cue = makeCue(timing);
  const ctx = {
    W, H, SAFE, C, EASE, slug, mode, script, timing, tl, cue, stage,
    dur: timing.duration,
    beat: (id) => timing.beats.find((b) => b.id === id),
    rng: (seed) => rng(hash(slug + ':' + seed)),
    layer(name, z) { const l = el('div', 'layer'); l.dataset.name = name; if (z != null) l.style.zIndex = z; stage.appendChild(l); return l; },
    onFrame(fn) { frameFns.push(fn); return fn; },
    // Register a sound effect. name: see tools/sfx.py SFX table. at: cue ref or seconds.
    sfx(name, at, opts = {}) { sfxList.push({ name, t: +cue(at).toFixed(3), gain: opts.gain ?? 1, pan: opts.pan ?? 0, pitch: opts.pitch ?? 0 }); },
    _frameFns: frameFns, _sfx: sfxList,
  };
  return ctx;
}
