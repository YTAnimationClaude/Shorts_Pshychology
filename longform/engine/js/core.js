// Lobe & Behold LONG-FORM render engine (16:9) — core: design tokens, cue resolver, chapter context.
// Adapted from the Shorts engine (engine/js/core.js); the Shorts engine itself is not touched.
// Everything here must be deterministic: the renderer seeks to arbitrary times
// in parallel workers, so no Math.random(), no Date, no CSS animations.

export const W = 1920, H = 1080;

// 16:9 safe area: keep text inside 5% margins (TV overscan) and clear of the YouTube progress bar / end-screen zones.
export const SAFE = { left: 110, right: 1810, top: 64, bottom: 1000, cx: 960, cy: 540 };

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
// timing.json (tools/tts.py): { duration, chapters: [{ id, start, end }], beats: [{ id, chapter, start, end, words: [{ w, s, e, p }] }] }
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
// One context per chapter. All times inside a chapter are LOCAL (0 = chapter start); ctx.T0 is the
// chapter's start in the whole video, so anything that must be continuous across chapters uses T0 + t.
export function makeContext({ stage, script, timing, chapter, mode }) {
  /* global gsap */
  const tl = gsap.timeline({ paused: true, defaults: { ease: EASE.soft, duration: 0.4 } });
  const frameFns = [];
  const sfxList = [];
  const gcue = makeCue(timing);
  const T0 = chapter.start;
  const cue = (ref) => (typeof ref === 'number' ? ref : Math.max(0, +(gcue(ref) - T0).toFixed(4)));
  const ctx = {
    W, H, SAFE, C, EASE, mode, script, timing, tl, cue, stage, chapter, T0,
    slug: script.slug,
    dur: +(chapter.end - chapter.start).toFixed(4),
    total: timing.duration,
    beat: (id) => { const b = timing.beats.find((x) => x.id === id); return b && { ...b, s: b.start - T0, e: b.end - T0 }; },
    rng: (seed) => rng(hash(script.slug + ':' + chapter.id + ':' + seed)),
    layer(name, z) { const l = el('div', 'layer'); l.dataset.name = name; if (z != null) l.style.zIndex = z; stage.appendChild(l); return l; },
    onFrame(fn) { frameFns.push(fn); return fn; },
    // Register a sound effect (see tools/sfx.py). at: cue ref or chapter-local seconds.
    sfx(name, at, opts = {}) { sfxList.push({ name, t: +(cue(at) + T0).toFixed(3), gain: opts.gain ?? 1, pan: opts.pan ?? 0, pitch: opts.pitch ?? 0 }); },
    _frameFns: frameFns, _sfx: sfxList,
  };
  return ctx;
}
