// Parts for writer B's chapters (c3_rule, c4_story) of long-logic-traps.
import { C, el, svg } from '/engine/js/core.js';
import { place, card } from '/engine/js/kit.js';

// Cue with a fallback: if the word is missing after a narration edit, use a fraction of the beat instead.
export function safeCue(ctx) {
  return (ref, frac = 0) => {
    try { return ctx.cue(ref); } catch (e) {
      const id = String(ref).split(/[:.]/)[0]; const b = ctx.beat(id);
      if (!b) throw e;
      console.warn('[b_parts] cue fallback for', ref);
      return +(b.s + frac * (b.e - b.s)).toFixed(3);
    }
  };
}

// A paper number tile (square-ish), Bricolage ink digits.
export function tile(parent, text, { x, y, w = 170, h = 170, size = 110, fill = C.paper, color = C.ink } = {}) {
  const n = el('div', '', { width: w + 'px', height: h + 'px' });
  const body = el('div', 'abs', { left: 0, top: 0, width: w + 'px', height: h + 'px', background: fill, borderRadius: '26px',
    boxShadow: '0 22px 40px rgba(2,4,14,.45), 0 5px 0 rgba(2,4,14,.3), inset 3px 3px 0 rgba(255,255,255,.6), inset -5px -6px 0 rgba(160,150,130,.28)' });
  const face = el('div', 't-display abs', { left: 0, top: 0, width: w + 'px', height: h + 'px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: size + 'px', color, lineHeight: 1 }, text);
  n.append(body, face); parent.appendChild(n); place(n, x, y); n.face = face; n.body = body;
  return n;
}

// An empty dashed slot.
export function slot(parent, { x, y, w = 170, h = 170 } = {}) {
  const n = el('div', '', { width: w + 'px', height: h + 'px', border: '7px dashed rgba(244,241,234,.55)', borderRadius: '26px', background: 'rgba(244,241,234,.05)', boxSizing: 'border-box' });
  parent.appendChild(n); place(n, x, y); return n;
}

// Round badge: tick (mint) or cross (coral).
export function badge(parent, kind, { x, y, r = 46 } = {}) {
  const s = svg('svg', { width: r * 2 + 8, height: r * 2 + 8, viewBox: `${-r - 4} ${-r - 4} ${r * 2 + 8} ${r * 2 + 8}` }); s.style.overflow = 'visible';
  const col = kind === 'tick' ? C.mint : C.coral;
  s.appendChild(svg('circle', { r, fill: col }));
  const k = r / 46;
  const d = kind === 'tick' ? `M${-20 * k} ${2 * k} L${-6 * k} ${16 * k} L${22 * k} ${-14 * k}` : `M${-15 * k} ${-15 * k} L${15 * k} ${15 * k} M${15 * k} ${-15 * k} L${-15 * k} ${15 * k}`;
  s.appendChild(svg('path', { d, fill: 'none', stroke: C.ink, 'stroke-width': 10 * k, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  parent.appendChild(s); place(s, x, y); return s;
}

// Sealed paper envelope with a label; .flap opens (rotationX via scaleY), .letter rises.
export function envelope(parent, { x, y, w = 440, h = 290, text = 'SECRET RULE' } = {}) {
  const n = el('div', '', { width: w + 'px', height: h + 'px' });
  const back = el('div', 'abs', { left: 0, top: 0, width: w + 'px', height: h + 'px', background: '#CFC9BC', borderRadius: '22px', boxShadow: '0 30px 50px rgba(2,4,14,.5), 0 6px 0 rgba(2,4,14,.35)' });
  const s = svg('svg', { width: w, height: h, viewBox: `0 0 ${w} ${h}` }); s.classList.add('abs');
  // front pocket (paper) with two side folds
  s.appendChild(svg('path', { d: `M0 ${h * 0.25} L${w / 2} ${h * 0.62} L${w} ${h * 0.25} L${w} ${h - 22} Q${w} ${h} ${w - 22} ${h} L22 ${h} Q0 ${h} 0 ${h - 22} Z`, fill: C.paper }));
  s.appendChild(svg('path', { d: `M0 ${h - 10} L${w * 0.42} ${h * 0.55} M${w} ${h - 10} L${w * 0.58} ${h * 0.55}`, stroke: '#CFC9BC', 'stroke-width': 5, fill: 'none' }));
  const flapS = svg('svg', { width: w, height: h * 0.62, viewBox: `0 0 ${w} ${h * 0.62}` }); flapS.classList.add('abs');
  flapS.appendChild(svg('path', { d: `M0 22 Q0 0 22 0 L${w - 22} 0 Q${w} 0 ${w} 22 L${w / 2} ${h * 0.62} Z`, fill: '#E6E0D3' }));
  const seal = el('div', 'abs', { left: w / 2 - 34 + 'px', top: h * 0.62 - 56 + 'px', width: '68px', height: '68px', borderRadius: '50%', background: C.coral, boxShadow: 'inset -4px -5px 0 #C93A31' });
  const flap = el('div', 'abs', { left: 0, top: 0, width: w + 'px', height: h * 0.62 + 'px', transformOrigin: '50% 0%' }); flap.append(flapS, seal);
  const lab = el('div', 't-display abs', { left: 0, top: h * 0.68 + 'px', width: w + 'px', textAlign: 'center', fontSize: '56px', color: C.ink }, text);
  const letter = el('div', 'abs', { left: '30px', top: '20px', width: w - 60 + 'px', height: h - 60 + 'px', background: '#FFFDF7', borderRadius: '14px' });
  n.append(back, letter, s, lab, flap); parent.appendChild(n); place(n, x, y);
  n.flap = flap; n.letter = letter; n.seal = seal; n.lab = lab;
  return n;
}

// A paper text card with ink Bricolage text (markup *x* = coral-dark emphasis on paper).
export function textCard(parent, html, { x, y, w = 1100, h = 160, size = 72, fill = C.paper, color = C.ink, align = 'center', font = 't-display', pad = 40 } = {}) {
  const c = card(parent, { x, y, w, h, fill, radius: 30 });
  const t = el('div', font + ' abs', { left: pad + 'px', top: 0, width: w - pad * 2 + 'px', height: h + 'px', display: 'flex', alignItems: 'center', justifyContent: align === 'center' ? 'center' : 'flex-start', textAlign: align, fontSize: size + 'px', color, lineHeight: 1.05 }, html);
  c.appendChild(t); c.text = t; return c;
}

// Thought bubble (coral) with text.
export function bubble(parent, text, { x, y, w = 360, h = 120, size = 62 } = {}) {
  const n = el('div', '', { width: w + 'px', height: h + 'px' });
  const b = el('div', 'abs', { left: 0, top: 0, width: w + 'px', height: h + 'px', background: C.coral, borderRadius: h / 2 + 'px', boxShadow: '0 20px 36px rgba(2,4,14,.45), inset -6px -7px 0 #C93A31' });
  const d1 = el('div', 'abs', { left: w * 0.62 + 'px', top: h + 10 + 'px', width: '34px', height: '34px', borderRadius: '50%', background: C.coral });
  const d2 = el('div', 'abs', { left: w * 0.7 + 'px', top: h + 52 + 'px', width: '20px', height: '20px', borderRadius: '50%', background: C.coral });
  const t = el('div', 't-display abs', { left: 0, top: 0, width: w + 'px', height: h + 'px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: size + 'px', color: C.paper }, text);
  n.append(b, d1, d2, t); parent.appendChild(n); place(n, x, y); return n;
}

// Simple flat telescope icon (svg) of width w.
export function telescope(parent, { x, y, w = 150 } = {}) {
  const s = svg('svg', { width: w, height: w, viewBox: '0 0 100 100' }); s.style.overflow = 'visible';
  s.appendChild(svg('g', { transform: 'rotate(-28 50 40)' }, [
    svg('rect', { x: 14, y: 30, width: 64, height: 18, rx: 4, fill: C.cyan }),
    svg('rect', { x: 70, y: 26, width: 16, height: 26, rx: 4, fill: '#1C9CC4' }),
    svg('rect', { x: 4, y: 33, width: 12, height: 12, rx: 3, fill: '#1C9CC4' }),
  ]));
  s.appendChild(svg('path', { d: 'M48 50 L30 94 M48 50 L66 94 M48 50 L48 94', stroke: C.ink3 || '#2A3468', 'stroke-width': 6, 'stroke-linecap': 'round' }));
  parent.appendChild(s); place(s, x, y); return s;
}
