// Lobe & Behold component kit: every recurring visual element of the channel.
// Scenes compose these; do not restyle them per video (see docs/STYLE.md).
import { W, H, C, EASE, SAFE, el, svg, rng, clamp, ease, lerp } from './core.js';

// ---------------------------------------------------------------- background
// Deep ink gradient, slow-drifting dot grid, two soft colour glows, vignette, film grain.
// In video mode the film grain is added by ffmpeg at encode time (tools/render.cjs): CSS grain makes
// every PNG frame incompressible and halves render speed. Stills and thumbnails get the CSS grain.
export function background(ctx, { glowA = C.violet, glowB = C.cyan, grid = true, grain = ctx.mode === 'video' ? 0 : 0.07 } = {}) {
  const L = ctx.layer('bg', 0);
  L.style.background = `radial-gradient(1200px 1100px at 50% 34%, ${C.ink3} 0%, ${C.ink2} 38%, ${C.ink} 78%)`;
  // soft glows as plain radial gradients (no CSS blur: blur filters make frame capture ~5x slower)
  const glow = (c, d, o) => el('div', 'abs', { width: d + 'px', height: d + 'px', opacity: o, background: `radial-gradient(closest-side, ${c} 0%, ${c}99 22%, ${c}33 55%, ${c}00 100%)` });
  const g1 = glow(glowA, 1500, 0.2);
  const g2 = glow(glowB, 1300, 0.13);
  L.append(g1, g2);
  let dots = null;
  if (grid) {
    dots = el('div', 'abs', { width: W + 160 + 'px', height: H + 160 + 'px', left: '-80px', top: '-80px', opacity: 0.5,
      backgroundImage: `radial-gradient(${C.line} 2.2px, transparent 2.6px)`, backgroundSize: '54px 54px' });
    L.append(dots);
  }
  const vig = el('div', 'layer', { background: 'radial-gradient(120% 85% at 50% 42%, transparent 55%, rgba(3,5,16,.72) 100%)' });
  L.append(vig);
  // grain: seeded noise tile, repositioned every 2 frames
  const G = ctx.layer('grain', 950);
  if (grain > 0) {
    const cv = document.createElement('canvas'); cv.width = cv.height = 256;
    const c2 = cv.getContext('2d'); const img = c2.createImageData(256, 256); const r = rng(7);
    for (let i = 0; i < img.data.length; i += 4) { const v = 90 + r() * 165; img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255; }
    c2.putImageData(img, 0, 0);
    Object.assign(G.style, { backgroundImage: `url(${cv.toDataURL()})`, mixBlendMode: 'overlay', opacity: grain });
  }
  ctx.onFrame((t) => {
    g1.style.transform = `translate(${(-500 + 90 * Math.sin(t * 0.21)).toFixed(1)}px, ${(-180 + 70 * Math.cos(t * 0.17)).toFixed(1)}px)`;
    g2.style.transform = `translate(${(210 + 80 * Math.cos(t * 0.19)).toFixed(1)}px, ${(710 + 90 * Math.sin(t * 0.23)).toFixed(1)}px)`;
    if (dots) dots.style.transform = `translate(${((t * 9) % 54).toFixed(2)}px, ${((t * 6) % 54).toFixed(2)}px)`;
    if (grain > 0) { const f = Math.floor(t * 15); G.style.backgroundPosition = `${(f * 97) % 256}px ${(f * 61) % 256}px`; }
  });
  return { layer: L, g1, g2, dots };
}

// ---------------------------------------------------------------- positioning
// place(node, x, y): centre an absolutely positioned node on (x, y) using GSAP
// percent transforms so later tweens of x/y/scale/rotation compose correctly.
export function place(node, x, y, extra = {}) {
  node.classList.add('abs');
  gsap.set(node, { x, y, xPercent: -50, yPercent: -50, ...extra });
  return node;
}

// ---------------------------------------------------------------- text
// headline(ctx, parent, 'Line one\n*highlighted* words', {x, y, size})
// Markup: *sun*  _coral_  ~cyan~ . Returns node with .words (spans) for staggered entrances.
export function headline(parent, text, { x = SAFE.cx, y = 620, size = 120, color = C.paper, align = 'center', width = 900, cls = 't-display' } = {}) {
  const html = text.split('\n').map((ln) => ln.split(/\s+/).filter(Boolean).map((tok) => {
    let c = '';
    const m = /^([*_~])(.+?)\1([.,!?…]*)$/.exec(tok);
    if (m) { c = m[1] === '*' ? ' hl' : m[1] === '_' ? ' hc' : ' hy'; tok = m[2] + m[3]; }
    return `<span class="word${c}">${tok.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</span>`;
  }).join(' ')).join('\n');
  const n = el('div', `headline ${cls}`, { fontSize: size + 'px', color, textAlign: align, width: width + 'px' }, html);
  parent.appendChild(n); place(n, x, y);
  n.words = [...n.querySelectorAll('.word')];
  return n;
}

export function label(parent, text, { x = SAFE.cx, y = 0, size = 44, color = C.paper, cls = 't-body', width = null, align = 'center', weight = null } = {}) {
  const n = el('div', cls, { fontSize: size + 'px', color, textAlign: align, whiteSpace: width ? 'pre-line' : 'pre', ...(width ? { width: width + 'px' } : {}), ...(weight ? { fontWeight: weight } : {}) }, text);
  parent.appendChild(n); place(n, x, y); return n;
}

export function kicker(parent, text, { x = SAFE.cx, y = 340, color = C.cyan } = {}) {
  const n = el('div', 'kicker', { color }, text); parent.appendChild(n); place(n, x, y); return n;
}

// Citation chip. Owner, 2026-12-06: "it has to stop showing in the video the references". The chip is never
// shown: chip() still returns a node so older scenes run unchanged, but it is hidden for good (display:none wins
// over every fade or pop that sets opacity or visibility). Do not call chip() in new scenes.
export function chip(parent, text, { x = SAFE.cx, y = 1290, tag = 'STUDY' } = {}) {
  const n = el('div', 'chip', { display: 'none' }, '');
  parent.appendChild(n); place(n, x, y); return n;
}

// ---------------------------------------------------------------- motion presets
export const fx = {
  // pop in (scale + fade). Returns the timeline for chaining.
  in(tl, node, at, { dur = 0.38, from = 0.7, y = 26, ease: e = EASE.in } = {}) {
    const y0 = +gsap.getProperty(node, 'y') || 0, s0 = +gsap.getProperty(node, 'scale') || 1;
    gsap.set(node, { autoAlpha: 0 });
    return tl.fromTo(node, { autoAlpha: 0, scale: s0 * from, y: y0 + y }, { autoAlpha: 1, scale: s0, y: y0, duration: dur, ease: e, immediateRender: false }, at);
  },
  // fade + drift out, relative to wherever the node is at that moment
  out(tl, node, at, { dur = 0.22, to = 0.92, y = -18 } = {}) {
    return tl.to(node, { autoAlpha: 0, scale: (i, t) => (+gsap.getProperty(t, 'scale') || 1) * to, y: (i, t) => (+gsap.getProperty(t, 'y') || 0) + y, duration: dur, ease: EASE.out }, at);
  },
  fadeIn(tl, node, at, dur = 0.3) { gsap.set(node, { autoAlpha: 0 }); return tl.to(node, { autoAlpha: 1, duration: dur, ease: 'none' }, at); },
  fadeOut(tl, node, at, dur = 0.25) { return tl.to(node, { autoAlpha: 0, duration: dur, ease: 'none' }, at); },
  // word-by-word headline entrance
  words(tl, node, at, { stagger = 0.07, dur = 0.34 } = {}) {
    gsap.set(node, { autoAlpha: 1 }); gsap.set(node.words, { autoAlpha: 0, y: 40, scale: 0.8 });
    return tl.to(node.words, { autoAlpha: 1, y: 0, scale: 1, duration: dur, ease: EASE.in, stagger }, at);
  },
  // quick attention pulse
  pulse(tl, node, at, { scale = 1.12, dur = 0.32 } = {}) {
    return tl.to(node, { scale, duration: dur / 2, ease: 'power2.out', yoyo: true, repeat: 1 }, at);
  },
  // SVG stroke draw-on (path/line/circle with pathLength=1)
  draw(tl, pathNode, at, dur = 0.5) {
    pathNode.setAttribute('pathLength', 1); pathNode.style.strokeDasharray = 1; gsap.set(pathNode, { strokeDashoffset: 1 });
    return tl.to(pathNode, { strokeDashoffset: 0, duration: dur, ease: 'power2.inOut' }, at);
  },
};

// ---------------------------------------------------------------- SVG canvas
export function canvas(parent, { x = 0, y = 0, w = W, h = H } = {}) {
  const s = svg('svg', { width: w, height: h, viewBox: `0 0 ${w} ${h}` });
  s.classList.add('abs'); s.style.left = x + 'px'; s.style.top = y + 'px'; s.style.overflow = 'visible';
  parent.appendChild(s); return s;
}

// Hand-drawn style arrow from (x1,y1) to (x2,y2) with a curve; returns <g> with .path for fx.draw
export function arrow(svgRoot, x1, y1, x2, y2, { color = C.sun, width = 9, bend = 0.25 } = {}) {
  const mx = (x1 + x2) / 2 - (y2 - y1) * bend, my = (y1 + y2) / 2 + (x2 - x1) * bend;
  const ang = Math.atan2(y2 - my, x2 - mx), a = 0.5, L = 34;
  const path = svg('path', { d: `M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`, fill: 'none', stroke: color, 'stroke-width': width, 'stroke-linecap': 'round' });
  const head = svg('path', { d: `M${x2 - L * Math.cos(ang - a)} ${y2 - L * Math.sin(ang - a)} L${x2} ${y2} L${x2 - L * Math.cos(ang + a)} ${y2 - L * Math.sin(ang + a)}`, fill: 'none', stroke: color, 'stroke-width': width, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  const g = svg('g', {}, [path, head]); svgRoot.appendChild(g); g.path = path; g.head = head; return g;
}

// Countdown / progress ring. ring.set(p) with p in 0..1 (call from ctx.onFrame).
export function ring(svgRoot, cx, cy, r, { color = C.sun, track = 'rgba(244,241,234,.14)', width = 10 } = {}) {
  const circ = 2 * Math.PI * r;
  const tr = svg('circle', { cx, cy, r, fill: 'none', stroke: track, 'stroke-width': width });
  const fg = svg('circle', { cx, cy, r, fill: 'none', stroke: color, 'stroke-width': width, 'stroke-linecap': 'round', 'stroke-dasharray': circ, 'stroke-dashoffset': circ, transform: `rotate(-90 ${cx} ${cy})` });
  const g = svg('g', {}, [tr, fg]); svgRoot.appendChild(g);
  g.set = (p) => fg.setAttribute('stroke-dashoffset', (circ * (1 - clamp(p))).toFixed(2));
  return g;
}

// ---------------------------------------------------------------- Lobe (mascot)
// A flat coral brain-blob with two eyes. Expression comes from the eyes only (adult, minimal).
// lobe.look(dx, dy)  — pupils, -1..1
// lobe.lid(v)        — 0 open .. 1 closed ; lobe.wide(v) — 0 normal .. 1 surprised
// All setters are plain functions so they can be driven by gsap proxies or ctx.onFrame.
export function Lobe(parent, { x = SAFE.cx, y = 700, size = 320, color = C.coral, shadow = true } = {}) {
  const dark = '#D93F3A', lite = '#FF8A78';
  const s = svg('svg', { width: size, height: size * 1.12, viewBox: '0 0 200 224' });
  s.style.overflow = 'visible';
  const sh = svg('ellipse', { cx: 100, cy: 208, rx: 58, ry: 9, fill: 'rgba(3,5,16,.45)' });
  const body = svg('path', { fill: color, d: 'M100 14 C132 6 166 22 176 52 C196 66 198 104 180 124 C178 152 152 172 124 166 C112 180 84 182 72 168 C44 172 20 152 22 124 C2 106 4 66 26 52 C34 22 68 6 100 14 Z' });
  const folds = svg('g', { fill: 'none', stroke: dark, 'stroke-width': 5.5, 'stroke-linecap': 'round', opacity: 0.55 }, [
    svg('path', { d: 'M100 16 C96 34 104 46 100 62' }),
    svg('path', { d: 'M52 44 C64 38 74 46 72 58' }),
    svg('path', { d: 'M148 44 C136 38 126 46 128 58' }),
    svg('path', { d: 'M30 112 C42 118 46 132 40 142' }),
    svg('path', { d: 'M170 112 C158 118 154 132 160 142' }),
    svg('path', { d: 'M84 150 C92 158 108 158 116 150' }),
  ]);
  const hi = svg('path', { d: 'M44 58 C50 38 70 28 86 28', fill: 'none', stroke: lite, 'stroke-width': 7, 'stroke-linecap': 'round', opacity: 0.8 });
  const mkEye = (cx) => {
    const white = svg('ellipse', { cx, cy: 100, rx: 21, ry: 25, fill: C.paper });
    const pupil = svg('circle', { cx, cy: 100, r: 10.5, fill: C.ink });
    const glint = svg('circle', { cx: cx + 4, cy: 95, r: 3.2, fill: C.paper });
    const lid = svg('rect', { x: cx - 24, y: 72, width: 48, height: 0, fill: color });
    const clipId = 'eye' + cx + '_' + Math.round(x) + '_' + Math.round(y);
    const clip = svg('clipPath', { id: clipId }, [svg('ellipse', { cx, cy: 100, rx: 21, ry: 25 })]);
    const inner = svg('g', { 'clip-path': `url(#${clipId})` }, [pupil, glint, lid]);
    return { g: svg('g', {}, [clip, white, inner]), white, pupil, glint, lid, cx };
  };
  const eL = mkEye(72), eR = mkEye(128);
  const inner = svg('g', {}, [body, folds, hi, eL.g, eR.g]);
  if (shadow) s.appendChild(sh);
  s.appendChild(inner); parent.appendChild(s); place(s, x, y);
  const st = { dx: 0, dy: 0, lid: 0, wide: 0 };
  const apply = () => {
    for (const e of [eL, eR]) {
      const ry = 25 * (1 + 0.16 * st.wide), rx = 21 * (1 + 0.06 * st.wide);
      e.white.setAttribute('ry', ry); e.white.setAttribute('rx', rx);
      e.pupil.setAttribute('cx', e.cx + st.dx * 8); e.pupil.setAttribute('cy', 100 + st.dy * 10);
      e.pupil.setAttribute('r', 10.5 * (1 - 0.22 * st.wide));
      e.glint.setAttribute('cx', e.cx + 4 + st.dx * 8); e.glint.setAttribute('cy', 95 + st.dy * 10);
      e.lid.setAttribute('height', (56 * st.lid).toFixed(2));
    }
  };
  s.state = st; s.apply = apply; s.shadow = sh; s.inner = inner;
  s.look = (dx, dy) => { st.dx = dx; st.dy = dy; apply(); };
  s.lid = (v) => { st.lid = v; apply(); };
  s.wide = (v) => { st.wide = v; apply(); };
  // timeline helpers ------------------------------------------------------
  s.lookTo = (tl, at, dx, dy, dur = 0.25) => tl.to(st, { dx, dy, duration: dur, ease: 'power2.out', onUpdate: apply }, at);
  s.blink = (tl, at) => tl.to(st, { lid: 1, duration: 0.07, ease: 'none', onUpdate: apply }, at).to(st, { lid: 0, duration: 0.1, ease: 'none', onUpdate: apply }, '>');
  s.surprise = (tl, at, hold = 0.8) => tl.to(st, { wide: 1, duration: 0.16, ease: 'back.out(3)', onUpdate: apply }, at).to(st, { wide: 0, duration: 0.3, onUpdate: apply }, `>+${hold}`);
  s.squint = (tl, at, hold = 0.8, amt = 0.45) => tl.to(st, { lid: amt, duration: 0.18, onUpdate: apply }, at).to(st, { lid: 0, duration: 0.2, onUpdate: apply }, `>+${hold}`);
  // idle: gentle float + breathing (analytic, add once)
  s.idle = (ctx, { amp = 10, speed = 1.6, phase = 0 } = {}) => ctx.onFrame((t) => {
    const k = Math.sin(t * speed + phase);
    inner.setAttribute('transform', `translate(0 ${(k * amp * 200 / size).toFixed(2)}) `);
    sh.setAttribute('rx', (58 - k * 4).toFixed(2));
  });
  apply();
  return s;
}

// ---------------------------------------------------------------- highlight rings
// Expanding rings that say "look here" without covering the thing. points: [[x, y], ...] in stage px.
// const r = rings(svgRoot, [[300, 500]]);  fx.rings(tl, r, cue('beat:word'));
export function rings(svgRoot, points, { color = C.sun, width = 7 } = {}) {
  return points.map(([x, y]) => { const c = svg('circle', { cx: x, cy: y, r: 20, fill: 'none', stroke: color, 'stroke-width': width, opacity: 0 }); svgRoot.appendChild(c); return c; });
}
fx.rings = (tl, list, at, { stagger = 0.12, r1 = 22, r2 = 74, dur = 0.55 } = {}) => {
  list.forEach((c, i) => tl.fromTo(c, { attr: { r: r1 }, opacity: 0.95 }, { attr: { r: r2 }, opacity: 0, duration: dur, ease: 'power2.out', immediateRender: false }, at + i * stagger));
  return tl;
};

// ---------------------------------------------------------------- panel
// A quiet rounded container for a diagram or a "screen". Children are positioned in stage px as usual.
export function panel(parent, { x = SAFE.cx, y = 700, w = 860, h = 620, fill = C.ink3, radius = 44 } = {}) {
  const n = el('div', '', { width: w + 'px', height: h + 'px', background: fill, border: `4px solid ${C.line}`, borderRadius: radius + 'px' });
  parent.appendChild(n); place(n, x, y); return n;
}

// ---------------------------------------------------------------- figure (people in experiments)
// The only way people are drawn on this channel: a flat pawn shape, no face, no outline.
// Use colour to tell roles apart (paper = participant, cyan = researcher, coral = "the odd one").
export function figure(parent, { x = SAFE.cx, y = 700, size = 220, color = C.paper } = {}) {
  const s = svg('svg', { width: size, height: size, viewBox: '0 0 100 100' }); s.style.overflow = 'visible';
  s.appendChild(svg('ellipse', { cx: 50, cy: 99, rx: 34, ry: 4.5, fill: 'rgba(3,5,16,.45)' }));
  s.appendChild(svg('path', { d: 'M12 98 C12 66 28 50 50 50 C72 50 88 66 88 98 Z', fill: color }));
  s.appendChild(svg('circle', { cx: 50, cy: 27, r: 19, fill: color }));
  parent.appendChild(s); place(s, x, y); return s;
}

// ---------------------------------------------------------------- big number
// A number that counts up as it is spoken:  const n = bigNumber(L, { to: 66, suffix: ' days' }); n.count(tl, cue('b:66') - 0.3);
export function bigNumber(parent, { x = SAFE.cx, y = 640, size = 260, from = 0, to = 100, decimals = 0, prefix = '', suffix = '', color = C.sun } = {}) {
  const n = el('div', 't-display', { fontSize: size + 'px', color, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' });
  const st = { v: from }; const show = () => { n.innerHTML = `${prefix}${st.v.toFixed(decimals)}<span style="font-size:.42em;color:${C.paper}">${suffix}</span>`; };
  show(); parent.appendChild(n); place(n, x, y);
  n.count = (tl, at, dur = 0.8) => tl.to(st, { v: to, duration: dur, ease: 'power2.out', onUpdate: show }, at);
  n.setValue = (v) => { st.v = v; show(); };
  return n;
}

// ---------------------------------------------------------------- bars
// 2–4 bar comparison. items: [{ label, value, color }]. Values are shown above the bars and count up.
// const b = bars(L, { items: [...], unit: '%' });  b.grow(tl, cue('b:word') - 0.2);
export function bars(parent, { x = SAFE.cx, y = 760, w = 800, h = 660, items = [], max = null, unit = '', decimals = 0 } = {}) {
  const top = max ?? Math.max(...items.map((i) => i.value));
  const root = el('div', '', { width: w + 'px', height: h + 'px' }); parent.appendChild(root); place(root, x, y);
  const slot = w / items.length, bw = Math.min(190, slot * 0.62), base = h - 86;
  root.appendChild(el('div', 'abs', { left: 0, top: base + 'px', width: w + 'px', height: '5px', background: C.line, borderRadius: '3px' }));
  const parts = items.map((it, i) => {
    const cx = slot * (i + 0.5), full = (base - 96) * (it.value / top);
    const bar = el('div', 'abs', { left: cx - bw / 2 + 'px', top: base + 'px', width: bw + 'px', height: '0px', background: it.color || C.cyan, borderRadius: '18px 18px 0 0' });
    const val = el('div', 't-display abs', { left: cx - 200 + 'px', top: base - 84 + 'px', width: '400px', textAlign: 'center', fontSize: '72px', color: C.paper, opacity: 0 }, '');
    const lab = el('div', 't-body abs', { left: cx - slot / 2 + 'px', top: base + 20 + 'px', width: slot + 'px', textAlign: 'center', fontSize: '38px', color: C.mute, whiteSpace: 'pre-line', lineHeight: 1.1 }, it.label);
    root.append(bar, val, lab);
    const st = { p: 0 };
    const draw = () => { const hh = full * st.p; bar.style.height = hh.toFixed(1) + 'px'; bar.style.top = (base - hh).toFixed(1) + 'px'; val.style.top = (base - hh - 84).toFixed(1) + 'px'; val.style.opacity = Math.min(1, st.p * 4); val.textContent = (it.value * st.p).toFixed(decimals) + unit; };
    draw(); return { st, draw };
  });
  root.grow = (tl, at, { stagger = 0.25, dur = 0.7 } = {}) => { parts.forEach((p, i) => tl.to(p.st, { p: 1, duration: dur, ease: 'power3.out', onUpdate: p.draw }, at + i * stagger)); return tl; };
  root.growOne = (tl, i, at, dur = 0.7) => tl.to(parts[i].st, { p: 1, duration: dur, ease: 'power3.out', onUpdate: parts[i].draw }, at);
  return root;
}

// ---------------------------------------------------------------- stamp (myth-or-real verdicts)
// stamp(L, 'MYTH', { color: C.coral });  fx.stamp(tl, node, cue('b:myth'));   Verdict words: MYTH, REAL, MIXED, OVERSTATED.
export function stamp(parent, text, { x = SAFE.cx, y = 700, size = 150, color = C.coral, rotate = -7 } = {}) {
  const n = el('div', 't-display', { fontSize: size + 'px', color, border: `${Math.round(size * 0.075)}px solid ${color}`, borderRadius: Math.round(size * 0.16) + 'px', padding: `${Math.round(size * 0.06)}px ${Math.round(size * 0.24)}px ${Math.round(size * 0.02)}px`, whiteSpace: 'nowrap', letterSpacing: '0.02em' }, text);
  parent.appendChild(n); place(n, x, y, { rotation: rotate }); return n;
}
fx.stamp = (tl, node, at) => {
  const r = +gsap.getProperty(node, 'rotation') || 0;
  gsap.set(node, { autoAlpha: 0 });
  return tl.fromTo(node, { autoAlpha: 0, scale: 2.4, rotation: r - 10 }, { autoAlpha: 1, scale: 1, rotation: r, duration: 0.2, ease: 'power4.in', immediateRender: false }, at)
           .to(node, { scale: 1.06, duration: 0.07, ease: 'power1.out', yoyo: true, repeat: 1 }, '>');
};

// Tiny wordmark used on end frames / thumbnails (not burned into every video).
export function wordmark(parent, { x = SAFE.cx, y = 1290, size = 40, color = C.paper } = {}) {
  const n = el('div', 't-display', { fontSize: size + 'px', color, whiteSpace: 'nowrap', letterSpacing: '0' }, `LOBE <span style="color:${C.coral}">&amp;</span> BEHOLD`);
  parent.appendChild(n); place(n, x, y); return n;
}

// Thumbnail template: the hook frame + one promise line + Lobe peeking in from the bottom.
// Called by the engine in thumb mode with the scene's `export const thumb = { line, lobe }`.
export function thumbOverlay(ctx, { line = '', lobe = true, y = 1400, size = 124 } = {}) {
  const T = ctx.layer('thumb', 800);
  T.appendChild(el('div', 'abs', { left: 0, top: '1180px', width: W + 'px', height: '740px', background: 'linear-gradient(180deg, rgba(10,15,36,0) 0%, rgba(10,15,36,.92) 30%, rgba(10,15,36,.98) 100%)' }));
  if (line) { const h = headline(T, line, { y, size }); h.style.textShadow = '0 8px 0 rgba(4,7,20,.6)'; }
  if (lobe) { const l = Lobe(T, { x: 540, y: 1700, size: 300, shadow: false }); l.look(0, -1); l.wide(0.6); }
  return T;
}

export { W, H, C, EASE, SAFE, el, svg, clamp, ease, lerp, rng };
