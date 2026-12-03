// Kinetic word-by-word captions, generated automatically from timing.json.
// 1–3 words per chunk, active word highlighted, pop-in computed analytically
// from the frame time so any frame can be rendered in isolation.
import { el, clamp, ease, normWord } from './core.js';

const MAX_WORDS = 3, MAX_CHARS = 15, LINGER = 0.28, BRIDGE = 0.45;

export function buildChunks(script, timing) {
  const chunks = [];
  const scriptById = Object.fromEntries(script.beats.map((b) => [b.id, b]));
  for (const beat of timing.beats) {
    const sb = scriptById[beat.id] || {};
    const mode = sb.captions || 'normal';
    if (mode === 'off' || !beat.words?.length) continue;
    const emph = new Set((sb.emph || []).map(normWord));
    let cur = null;
    const flush = () => { if (cur) { chunks.push(cur); cur = null; } };
    for (const w of beat.words) {
      const len = w.w.length;
      if (cur && (cur.words.length >= MAX_WORDS || cur.chars + len > MAX_CHARS)) flush();
      if (!cur) cur = { words: [], chars: 0, mode, start: w.s, end: w.e };
      cur.words.push({ ...w, em: emph.has(normWord(w.w)) });
      cur.chars += len + 1; cur.end = w.e;
      if (w.p && /[.,!?;:…—]/.test(w.p)) flush();
    }
    flush();
  }
  // each chunk stays up until the next one starts (if close) or lingers briefly
  chunks.forEach((c, i) => {
    const next = chunks[i + 1];
    c.hideAt = next && next.start - c.end < BRIDGE ? next.start : c.end + LINGER;
  });
  return chunks;
}

export function mountCaptions(ctx) {
  const root = el('div'); root.id = 'captions'; ctx.stage.appendChild(root);
  const line = el('div', 'cap-line'); root.appendChild(line);
  const chunks = buildChunks(ctx.script, ctx.timing);
  let shown = -1, spans = [];
  ctx.captionChunks = chunks;
  // Scenes can move the caption band: ctx.captions.y = 1150 (default); tween it with gsap if needed.
  ctx.captions = { y: 1150, yQuiet: 1235, opacity: 1 };

  ctx.onFrame((t) => {
    let idx = -1;
    for (let i = 0; i < chunks.length; i++) { if (t >= chunks[i].start - 0.02 && t < chunks[i].hideAt) { idx = i; break; } }
    if (idx !== shown) {
      shown = idx; line.innerHTML = ''; spans = [];
      if (idx >= 0) {
        const c = chunks[idx];
        line.className = 'cap-line' + (c.mode === 'quiet' ? ' quiet' : '');
        for (const w of c.words) {
          const s = el('span', 'w' + (w.em ? ' em' : ''), null, esc(w.w + (c.mode === 'quiet' ? (w.p || '') : punct(w.p))));
          line.appendChild(s); spans.push(s);
        }
      }
    }
    if (idx < 0) { line.style.opacity = 0; return; }
    const c = chunks[idx];
    const quiet = c.mode === 'quiet';
    const k = clamp((t - (c.start - 0.02)) / 0.14);
    const sc = 0.82 + 0.18 * ease.outBack(k, 2.2);
    line.style.top = (quiet ? ctx.captions.yQuiet : ctx.captions.y) + 'px';
    line.style.opacity = ctx.captions.opacity * (quiet ? 0.8 : 1) * clamp(k * 3);
    line.style.transform = `translate(-50%, -50%) scale(${sc.toFixed(4)})`;
    c.words.forEach((w, i) => {
      const on = t >= w.s - 0.02 && (i === c.words.length - 1 || t < c.words[i + 1].s - 0.02);
      spans[i].classList.toggle('on', on && !quiet);
      const p = clamp((t - (w.s - 0.02)) / 0.12);
      const pop = on && !quiet ? 1 + 0.09 * Math.sin(Math.PI * p) : 1;
      spans[i].style.transform = `scale(${pop.toFixed(4)})`;
    });
  });
  return chunks;
}

const punct = (p) => (p && /[?!]/.test(p) ? p.replace(/[^?!]/g, '') : '');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
