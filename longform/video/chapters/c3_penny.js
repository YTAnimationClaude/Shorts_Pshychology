// Chapter 3: pick the real penny (after Nickerson & Adams, 1979).
// A spinning penny lands back-up, four candidates A-D, a think hold, the reveal (C), the study
// (36 adults, 15 drawings, 1 correct), "seeing isn't saving", the penny melts into a sketch, and the
// sketch is framed like a sharp photo: it doesn't feel like a sketch.
import { W, H, C, el, svg, clamp, ease, lerp } from '/engine/js/core.js';
import { background, place, label, keyPhrase, tag, card, thinkRing, Lobe, fx, svgLayer, stamp, camera, figure, arrow, canvas2d } from '/engine/js/kit.js';

// ------------------------------------------------------------------ copper + silver palettes (flat, top-left light)
const CU = { rimL: '#F4B784', rim: '#BF6D38', rimD: '#6E3214', rec: '#7F3C1A', field: '#C06B37', relL: '#EAA46C', relD: '#6F3415', face: '#F2B47F', hair: '#A9562B', collar: '#FAD3AE', coat: '#D98A52', lapel: '#B5612F' };
const AG = { rimL: '#F7F9FC', rim: '#B9BFCB', rimD: '#5E6573', rec: '#737B8A', field: '#B3BAC7', relL: '#E2E6EE', relD: '#5E6573', face: '#E8ECF2', hair: '#8E96A6', collar: '#F7F9FC', coat: '#C9CFD9', lapel: '#9AA2B0' };

// Lincoln, flat silhouette bust, facing RIGHT in a 200 x 200 coin box (mirrored for left-facing coins).
const BUST = 'M100 36 C112 34 122 38 125 46 C127 51 128 55 128 59 C129 61 132 62 131 65 C130 67 130 68 131 69 L139 81 C140 83 138 85 134 85 C133 87 133 89 134 91 C135 93 133 94 134 96 C135 98 135 101 134 103 C134 108 131 113 125 115 C120 117 115 116 112 117 C112 119 113 121 114 122 L116 123 L116 129 L114 129 C112 145 108 170 104 200 L34 200 C38 170 50 146 66 132 C74 126 80 121 82 115 C78 109 72 100 70 88 C67 72 72 54 82 44 C87 39 93 36 100 36 Z';
const HAIR = 'M100 36 C112 34 122 38 125 46 C118 47 112 50 108 56 C106 62 104 68 100 74 C101 84 101 100 100 115 C90 116 87 116 85 115 C80 110 74 104 69 94 C65 88 68 82 66 76 C65 68 70 62 70 58 C71 50 76 46 82 44 C87 39 93 36 100 36 Z';
const BEARD = 'M101 76 C102 86 106 94 114 98 C120 100 128 99 134 97 C135 100 134 103 134 103 C134 108 131 113 125 115 C120 117 115 116 112 117 C104 117 98 116 94 114 C95 104 97 88 101 76 Z';
const COAT = 'M112 117 C112 119 113 121 114 122 L116 123 L116 129 L114 129 C112 145 108 170 104 200 L34 200 C38 170 50 146 66 132 C74 126 80 121 82 115 C90 119 102 120 112 117 Z';
const COLLAR = 'M112 117 L116 123 L116 129 L106 129 C104 125 103 121 103 119 C106 119 109 118 112 117 Z';
const LAPEL = 'M106 129 L114 129 C112 145 108 170 104 200 L80 200 C90 172 100 148 106 129 Z';
const MOTTO_ARC = 'M47.7 47.7 A74 74 0 0 1 152.3 47.7';
// slot centres (facing right): behind the back, and in front of the chest
const SLOT = { back: { x: 45, y: 124 }, front: { x: 147, y: 137 } };
const FONT = 'font-family:Bricolage;font-weight:800;font-stretch:75%;';

let UID = 0;
function coinText(str, x, y, size, len, M, extra = {}) {
  const mk = (fill, dx) => { const t = svg('text', { x: x + dx, y: y + dx, 'text-anchor': 'middle', 'font-size': size, textLength: len, lengthAdjust: 'spacingAndGlyphs', fill, style: FONT, ...extra }); t.textContent = str; return t; };
  const sh = mk(M.relD, 1.3), fg = mk(M.relL, 0);
  const g = svg('g', {}, [sh, fg]); g.fg = fg; return g;
}
// One coin face as SVG (viewBox 0 0 200 200). o: { faceRight, lib: back|front|top|none, date: back|front|none, motto, metal, bust, blank }
function coinSVG(o = {}) {
  const { faceRight = true, lib = 'back', date = 'front', motto = true, M = CU, bust = true, blank = false, libSize = 20.5, libLen = 55 } = o;
  const id = 'pn' + (++UID);
  const s = svg('svg', { viewBox: '0 0 200 200', width: '100%', height: '100%' });
  Object.assign(s.style, { position: 'absolute', left: 0, top: 0, overflow: 'visible' });
  s.appendChild(svg('defs', {}, [
    svg('clipPath', { id: id + 'f' }, [svg('circle', { cx: 100, cy: 100, r: 86 })]),
    svg('clipPath', { id: id + 'c' }, [svg('circle', { cx: 100, cy: 100, r: 99 })]),
    svg('radialGradient', { id: id + 'g', cx: 0.3, cy: 0.24, r: 0.85 }, [svg('stop', { offset: 0, 'stop-color': '#FFFFFF', 'stop-opacity': 0.34 }), svg('stop', { offset: 0.45, 'stop-color': '#FFFFFF', 'stop-opacity': 0.06 }), svg('stop', { offset: 1, 'stop-color': '#000000', 'stop-opacity': 0.18 })]),
    svg('path', { id: id + 'm', d: MOTTO_ARC }),
  ]));
  // rim (light top-left, shade bottom-right) and the recessed field
  const base = svg('g', {}, [
    svg('circle', { cx: 100, cy: 100, r: 99, fill: M.rimD }),
    svg('circle', { cx: 98.2, cy: 98.2, r: 97, fill: M.rimL, 'clip-path': `url(#${id}c)` }),
    svg('circle', { cx: 100, cy: 100, r: 92.5, fill: M.rim }),
    svg('circle', { cx: 100, cy: 100, r: 87, fill: M.rec }),
    svg('circle', { cx: 101.6, cy: 101.6, r: 85.6, fill: M.field, 'clip-path': `url(#${id}f)` }),
  ]);
  s.appendChild(base);
  const detail = svg('g', { 'clip-path': `url(#${id}f)` }); s.appendChild(detail);
  const parts = { svg: s, base, detail, id };
  if (!blank) {
    if (bust) {
      const flip = faceRight ? '' : 'translate(200 0) scale(-1 1)';
      const b = svg('g', { transform: flip }, [
        svg('path', { d: BUST, fill: M.relD, transform: 'translate(2 2)' }),
        svg('path', { d: BUST, fill: M.rimL, transform: 'translate(-1.2 -1.2)' }),
        svg('path', { d: BUST, fill: M.face }),
        svg('path', { d: COAT, fill: M.coat }),
        svg('path', { d: HAIR, fill: M.hair }),
        svg('path', { d: BEARD, fill: M.hair }),
        svg('ellipse', { cx: 94.5, cy: 87, rx: 4, ry: 7.4, fill: M.face, transform: 'rotate(8 94.5 87)' }),
        svg('path', { d: LAPEL, fill: M.lapel }),
        svg('path', { d: COLLAR, fill: M.collar }),
      ]);
      detail.appendChild(b); parts.bust = b;
    }
    if (motto) {
      const mk = (fill, dx) => { const t = svg('text', { 'font-size': 13, fill, style: FONT + 'letter-spacing:0.5px', transform: `translate(${dx} ${dx})` }); const tp = svg('textPath', { href: `#${id}m`, startOffset: '50%', 'text-anchor': 'middle', textLength: 106, lengthAdjust: 'spacingAndGlyphs' }); tp.textContent = 'IN GOD WE TRUST'; t.appendChild(tp); return t; };
      parts.motto = svg('g', {}, [mk(M.relD, 1.1), mk(M.relL, 0)]); detail.appendChild(parts.motto);
    }
    const pos = (slot) => { if (slot === 'top') return { x: 100, y: 30 }; const p = SLOT[slot]; return faceRight ? { ...p } : { x: 200 - p.x, y: p.y }; };
    if (lib !== 'none') {
      const p = pos(lib);
      const hi = svg('rect', { x: p.x - libLen / 2 - 5, y: p.y - libSize * 0.82, width: libLen + 10, height: libSize * 1.02, rx: 6, fill: '#0A0F24', opacity: 0 });
      const t = coinText('LIBERTY', p.x, p.y, libSize, libLen, M);
      parts.lib = svg('g', {}, [hi, t]); parts.libHi = hi; parts.libText = t.fg; parts.libPos = p; detail.appendChild(parts.lib);
    }
    if (date !== 'none') { const p = pos(date); parts.date = coinText('2019', p.x, p.y, 19, 40, M); detail.appendChild(parts.date); }
  }
  parts.sheen = svg('circle', { cx: 100, cy: 100, r: 99, fill: `url(#${id}g)` }); s.appendChild(parts.sheen);
  return parts;
}
// Coin with a soft contact shadow; .lift is the part that rises, .sh the floor shadow.
function coin(parent, x, y, size, o = {}) {
  const w = el('div', '', { width: size + 'px', height: size + 'px' });
  const sh = el('div', 'abs', { left: size * 0.12 + 'px', top: size * 0.9 + 'px', width: size * 0.76 + 'px', height: size * 0.17 + 'px', borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(2,4,14,.62), rgba(2,4,14,.25) 60%, rgba(2,4,14,0))' });
  const lift = el('div', 'abs', { width: size + 'px', height: size + 'px' });
  const c = coinSVG(o); lift.appendChild(c.svg);
  w.append(sh, lift); parent.appendChild(w); place(w, x, y);
  w.sh = sh; w.lift = lift; w.parts = c; w.size = size;
  return w;
}
// Reverse (shield) side, only for the opening spin.
function backSVG(M = CU) {
  const p = coinSVG({ blank: true, M });
  const id = p.id;
  const shield = 'M64 56 H136 V110 C136 136 120 152 100 162 C80 152 64 136 64 110 Z';
  p.svg.querySelector('defs').appendChild(svg('clipPath', { id: id + 's' }, [svg('path', { d: shield })]));
  const g = svg('g', { 'clip-path': `url(#${id}f)` }, [
    svg('path', { d: shield, fill: M.relD, transform: 'translate(1.8 1.8)' }),
    svg('path', { d: shield, fill: M.face }),
    svg('g', { 'clip-path': `url(#${id}s)` }, [svg('path', { d: 'M60 52 H140 V78 H60 Z', fill: M.hair }),
      ...[0, 1, 2, 3, 4, 5].map((i) => svg('rect', { x: 72 + i * 11, y: 82, width: 5, height: 90, fill: M.hair }))]),
    svg('path', { d: 'M46 98 C70 92 130 92 154 98 L150 116 C128 110 72 110 50 116 Z', fill: M.relD, transform: 'translate(1.5 1.5)' }),
    svg('path', { d: 'M46 98 C70 92 130 92 154 98 L150 116 C128 110 72 110 50 116 Z', fill: M.collar }),
  ]);
  const t = svg('text', { x: 100, y: 111, 'text-anchor': 'middle', 'font-size': 14, textLength: 74, lengthAdjust: 'spacingAndGlyphs', fill: M.rec, style: FONT }); t.textContent = 'ONE CENT';
  g.appendChild(t);
  p.svg.insertBefore(g, p.sheen);
  return p.svg;
}
// A deliberately vague face: spin blur (concentric rings, no detail) so the answer is never shown early.
function blurSVG(M = CU) {
  const p = coinSVG({ blank: true, M });
  const g = svg('g', { 'clip-path': `url(#${p.id}f)` }, [
    svg('ellipse', { cx: 100, cy: 104, rx: 46, ry: 62, fill: M.relL, opacity: 0.35 }),
    svg('ellipse', { cx: 100, cy: 104, rx: 28, ry: 50, fill: M.relL, opacity: 0.35 }),
    svg('rect', { x: 20, y: 92, width: 160, height: 6, fill: M.rimL, opacity: 0.25 }),
  ]);
  p.svg.insertBefore(g, p.sheen); return p.svg;
}
// Hand-drawn wobbly circle (two passes) for the "sketch" penny.
function wobbleCircle(R, seed, r0 = 88, amp = 2.6) {
  const ph = [R() * 6.28, R() * 6.28, R() * 6.28];
  let d = '';
  const N = 64, turns = 1.9;
  for (let i = 0; i <= N * turns; i++) {
    const a = -2.2 + (i / N) * Math.PI * 2;
    const r = r0 + amp * Math.sin(3 * a + ph[0]) + amp * 0.7 * Math.sin(5 * a + ph[1]) + (i / N) * 2.2 - 1.5 + 0.8 * Math.sin(11 * a + ph[2]);
    d += (i ? 'L' : 'M') + (100 + r * Math.cos(a)).toFixed(1) + ' ' + (100 + r * Math.sin(a)).toFixed(1) + ' ';
  }
  return d;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const world = ctx.layer('world', 10), ui = ctx.layer('ui', 20);
  const cam = camera(world);
  tl.to(world, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3); tl.to(ui, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);

  const t3 = tag(ui, 'Experiment 3 / 5'); fx.fadeIn(tl, t3, cue('y1:Experiment') - 0.1, 0.4);

  // ------------------------------------------------------------ Lobe (own idle so it can freeze during the think hold)
  const lobe = Lobe(world, { x: 1480, y: 540, size: 300 }); lobe.look(-0.8, 0.1);
  gsap.set(lobe, { autoAlpha: 0 }); fx.in(tl, lobe, 0.9, { dur: 0.45 });
  const holdA = cue('ythink') - 0.2, holdB = cue('y5') - 0.1;
  ctx.onFrame((t) => {
    const env = t < holdA ? 1 : t > holdB ? clamp((t - holdB) / 0.4) : clamp(1 - (t - holdA) / 0.3);
    const k = Math.sin(t * 1.6) * env;
    lobe.inner.setAttribute('transform', `translate(0 ${(k * 7).toFixed(2)})`);
    lobe.shadow.setAttribute('rx', (58 - k * 4).toFixed(2));
  });
  const blinks = [2.2, 5.0, 9.0, 12.9, 24.6, 29.2, 33.0, 39.6, 44.9, 49.6, 53.9, 58.6];
  blinks.forEach((b) => lobe.blink(tl, b));

  // ------------------------------------------------------------ y1: the spinning penny, back up
  const SZ = 440, PX = 820, PY = 450;
  const spinW = el('div', '', { width: SZ + 'px', height: SZ + 'px' }); world.appendChild(spinW); place(spinW, PX, PY);
  const floorSh = el('div', 'abs', { left: SZ * 0.1 + 'px', top: SZ * 0.92 + 'px', width: SZ * 0.8 + 'px', height: SZ * 0.16 + 'px', borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(2,4,14,.62), rgba(2,4,14,.25) 60%, rgba(2,4,14,0))' });
  const spinBody = el('div', 'abs', { width: SZ + 'px', height: SZ + 'px' });
  const edgeDisc = el('div', 'abs', { width: SZ + 'px', height: SZ + 'px', borderRadius: '50%', background: '#7A3816' });
  const edgeRect = el('div', 'abs', { width: '10px', height: SZ + 'px', background: 'repeating-linear-gradient(180deg, #8E4520 0 6px, #74361A 6px 9px)' });
  const faceBack = el('div', 'abs', { width: SZ + 'px', height: SZ + 'px' }); faceBack.appendChild(backSVG());
  const faceBlur = el('div', 'abs', { width: SZ + 'px', height: SZ + 'px' }); faceBlur.appendChild(blurSVG());
  spinBody.append(edgeDisc, edgeRect, faceBlur, faceBack); spinW.append(floorSh, spinBody);
  const drop = { y: -760 };
  const spin = { a: 11 * Math.PI };
  tl.fromTo(drop, { y: -760 }, { y: 0, duration: 1.25, ease: 'bounce.out', immediateRender: false }, 0.5);
  tl.fromTo(spin, { a: 11 * Math.PI }, { a: Math.PI, duration: 2.3, ease: 'power3.out', immediateRender: false }, 0.5);
  // second, quick spin when it splits into four (y2)
  const split = cue('y2:Only') - 0.15;
  tl.to(spin, { a: 5 * Math.PI, duration: 0.55, ease: 'power2.in' }, split - 0.35);
  const thick = 26;
  ctx.onFrame((t) => {
    const a = spin.a, sx = Math.cos(a), s = Math.max(Math.abs(sx), 0.035), off = thick * Math.sin(a) * (sx < 0 ? -1 : 1);
    faceBack.style.transform = `scaleX(${s.toFixed(4)})`; faceBlur.style.transform = faceBack.style.transform;
    faceBack.style.visibility = sx < 0 ? 'visible' : 'hidden'; faceBlur.style.visibility = sx < 0 ? 'hidden' : 'visible';
    edgeDisc.style.transform = `translateX(${off.toFixed(2)}px) scaleX(${s.toFixed(4)})`;
    edgeRect.style.width = Math.abs(off).toFixed(2) + 'px'; edgeRect.style.left = (SZ / 2 + Math.min(0, off)).toFixed(2) + 'px';
    spinBody.style.transform = `translateY(${drop.y.toFixed(2)}px)`;
    const h = clamp(-drop.y / 500);
    floorSh.style.transform = `scale(${(1 - 0.5 * h).toFixed(3)}, ${(1 - 0.4 * h).toFixed(3)})`; floorSh.style.opacity = (1 - 0.7 * h).toFixed(3);
  });
  ctx.sfx('whoosh', 0.5, { gain: 0.5 }); ctx.sfx('tick', 1.72, { gain: 0.6 }); ctx.sfx('tick', 2.05, { gain: 0.35, pitch: 3 }); ctx.sfx('swish', 1.9, { gain: 0.35 });
  lobe.lookTo(tl, 1.0, -0.9, -0.5, 0.2); lobe.lookTo(tl, 1.75, -0.9, 0.2, 0.2);
  const seen = keyPhrase(world, 'Seen it *thousands* of times', { x: 960, y: 880, size: 84 });
  fx.in(tl, seen, cue('y1:thousands') - 0.15); fx.out(tl, seen, cue('y2') - 0.2);
  fx.pulse(tl, spinW, cue('y1:penny') - 0.1, { scale: 1.06, dur: 0.4 }); lobe.surprise(tl, cue('y1:penny'), 0.5);
  ctx.sfx('pop', cue('y1:penny') - 0.05, { gain: 0.5 });

  // ------------------------------------------------------------ y2: four candidates
  tl.to(lobe, { x: 1735, y: 860, scale: 0.5, duration: 0.7, ease: 'power3.inOut' }, cue('y2') - 0.3);
  lobe.lookTo(tl, cue('y2'), -0.7, -0.6);
  const easy = keyPhrase(world, 'Should be *easy*', { x: 960, y: 880, size: 84 });
  fx.in(tl, easy, cue('y2:easy') - 0.2); fx.out(tl, easy, cue('y2:one') - 0.15);
  tl.to(spinW, { scale: 0.5, autoAlpha: 0, duration: 0.3, ease: 'power2.in' }, split);
  ctx.sfx('whoosh', split, { gain: 0.5 });

  const CS = 390, CY = 440, XS = [330, 750, 1170, 1590];
  const CONF = [
    { faceRight: false, lib: 'back', date: 'front' },  // A: mirrored real coin
    { faceRight: true, lib: 'front', date: 'back' },   // B
    { faceRight: true, lib: 'back', date: 'front' },   // C: the real layout
    { faceRight: false, lib: 'front', date: 'back' },  // D
  ];
  const coins = CONF.map((o, i) => coin(world, XS[i], CY, CS, o));
  const letters = ['A', 'B', 'C', 'D'].map((L, i) => label(world, L, { x: XS[i], y: 735, size: 84, cls: 't-display', color: C.paper }));
  coins.forEach((c, i) => {
    const at = split + 0.18 + i * 0.1;
    tl.fromTo(c, { x: PX, y: PY, scale: 0.3, autoAlpha: 0 }, { x: XS[i], y: CY, scale: 1, autoAlpha: 1, duration: 0.55, ease: 'back.out(1.3)', immediateRender: false }, at);
    gsap.set(c, { autoAlpha: 0 });
    fx.in(tl, letters[i], at + 0.3, { dur: 0.3 });
    ctx.sfx('pop', at + 0.1, { pitch: i * 2, gain: 0.45 });
  });
  const oneReal = keyPhrase(world, 'Only *one* is real', { x: 960, y: 880, size: 84 });
  fx.in(tl, oneReal, cue('y2:real') - 0.2); fx.out(tl, oneReal, cue('y3') - 0.15);
  lobe.lookTo(tl, cue('y2:four'), -0.9, -0.5); lobe.lookTo(tl, cue('y2:real'), -0.4, -0.6);

  // ------------------------------------------------------------ y3: which way? where is LIBERTY?
  const arrows = svgLayer(world);
  const chev = (x, dir) => {
    const g = svg('g', {}, [svg('path', { d: `M${-dir * 18} -34 L${dir * 22} 0 L${-dir * 18} 34`, fill: 'none', stroke: C.sun, 'stroke-width': 14, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
      svg('path', { d: `M${-dir * 58} -34 L${-dir * 18} 0 L${-dir * 58} 34`, fill: 'none', stroke: C.sun, 'stroke-width': 14, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0.45 })]);
    arrows.appendChild(svg('g', { transform: `translate(${x} 880)` }, [g])); return g;
  };
  const way = keyPhrase(world, 'Which *way?*', { x: 960, y: 880, size: 88 });
  const cl = chev(640, -1), cr = chev(1280, 1);
  const wayIn = cue('y3:Lincoln') - 0.2, wayOut = cue('y3:where') - 0.15;
  fx.in(tl, way, wayIn); [cl, cr].forEach((g) => { gsap.set(g, { autoAlpha: 0 }); tl.to(g, { autoAlpha: 1, duration: 0.2 }, wayIn + 0.1); tl.to(g, { autoAlpha: 0, duration: 0.2 }, wayOut); });
  tl.fromTo(cl, { x: 0 }, { x: -28, duration: 0.22, yoyo: true, repeat: 1, ease: 'power2.out', immediateRender: false }, cue('y3:face') - 0.05);
  tl.fromTo(cr, { x: 0 }, { x: 28, duration: 0.22, yoyo: true, repeat: 1, ease: 'power2.out', immediateRender: false }, cue('y3:face') + 0.4);
  tl.fromTo(cl, { x: 0 }, { x: -28, duration: 0.22, yoyo: true, repeat: 1, ease: 'power2.out', immediateRender: false }, cue('y3:face') + 0.85);
  fx.out(tl, way, wayOut);
  ctx.sfx('tick', cue('y3:face') - 0.05, { gain: 0.4, pan: -0.4 }); ctx.sfx('tick', cue('y3:face') + 0.4, { gain: 0.4, pan: 0.4 });
  lobe.lookTo(tl, cue('y3:face') - 0.05, -0.9, -0.3, 0.15); lobe.lookTo(tl, cue('y3:face') + 0.4, 0.3, -0.5, 0.15);
  const where = keyPhrase(world, "Where's *Liberty?*", { x: 960, y: 880, size: 88 });
  fx.in(tl, where, cue('y3:word') - 0.2); fx.out(tl, where, cue('y4') - 0.15);
  coins.forEach((c, i) => {
    const at = cue('y3:liberty') - 0.08 + i * 0.05;
    tl.to(c.parts.libHi, { opacity: 0.72, duration: 0.2 }, at); tl.to(c.parts.libText, { attr: { fill: C.sun }, duration: 0.2 }, at);
    tl.to(c.parts.libHi, { opacity: 0, duration: 0.3 }, cue('y4') - 0.1); tl.to(c.parts.libText, { attr: { fill: CU.relL }, duration: 0.3 }, cue('y4') - 0.1);
  });
  ctx.sfx('shimmer', cue('y3:liberty') - 0.1, { gain: 0.35 });
  lobe.lookTo(tl, cue('y3:liberty'), -0.6, -0.6);

  // ------------------------------------------------------------ y4 + think hold: lock it in
  ['A', 'B', 'C', 'D'].forEach((L, i) => {
    const at = cue('y4:' + L) - 0.05;
    tl.to(letters[i], { scale: 1.22, color: C.sun, duration: 0.12, ease: 'power2.out' }, at).to(letters[i], { scale: 1, color: C.paper, duration: 0.25 }, at + 0.14);
    tl.to(coins[i].lift, { y: -14, duration: 0.12, ease: 'power2.out' }, at).to(coins[i].lift, { y: 0, duration: 0.25, ease: 'power2.inOut' }, at + 0.14);
    ctx.sfx('tick', at, { gain: 0.35, pitch: i * 2 });
  });
  const lock = keyPhrase(world, 'Lock in your *answer*', { x: 900, y: 880, size: 84 });
  fx.in(tl, lock, cue('y4:Lock') - 0.15);
  const ring = thinkRing(world, { x: 1415, y: 878, r: 34, width: 10 }); gsap.set(ring, { autoAlpha: 0 });
  const ringA = cue('y4:answer') + 0.25, ringB = cue('y5') - 0.2;
  tl.to(ring, { autoAlpha: 1, duration: 0.15 }, ringA - 0.15); ring.run(tl, ringA, ringB - ringA); tl.to(ring, { autoAlpha: 0, duration: 0.15 }, ringB);
  fx.out(tl, lock, ringB);
  lobe.lookTo(tl, cue('y4:Lock'), -0.5, -0.5); tl.to(lobe.state, { lid: 0.4, duration: 0.25, onUpdate: lobe.apply }, cue('y4:answer'));
  tl.to(lobe.state, { lid: 0, duration: 0.15, onUpdate: lobe.apply }, cue('y5') - 0.15);

  // ------------------------------------------------------------ y5: it's C
  const atC = cue('y5:C') - 0.08;
  const real = stamp(coins[2], 'Real', { x: CS * 1.0, y: -CS * 0.05, size: 64, color: C.mint, rotate: -10 });
  fx.stamp(tl, real, atC + 0.1); ctx.sfx('thud', atC + 0.26, { gain: 0.55 }); ctx.sfx('ding', atC + 0.3, { gain: 0.45 });
  tl.to(coins[2].lift, { y: -36, duration: 0.35, ease: 'back.out(2)' }, atC);
  tl.to(coins[2].sh, { scale: 0.82, opacity: 0.6, duration: 0.35 }, atC);
  tl.to(letters[2], { color: C.mint, scale: 1.15, duration: 0.25 }, atC);
  [0, 1, 3].forEach((i) => { tl.to([coins[i], letters[i]], { opacity: 0.25, duration: 0.3 }, atC); });
  lobe.surprise(tl, atC + 0.05, 0.6); lobe.lookTo(tl, atC, -0.5, -0.6);
  // the losers leave, C moves to centre stage
  const zoomAt = cue('y5:faces') - 0.25;
  [0, 1, 3].forEach((i, k) => { tl.to(coins[i], { y: CY + 120, autoAlpha: 0, duration: 0.35, ease: 'power2.in' }, zoomAt + k * 0.04); fx.out(tl, letters[i], zoomAt, { dur: 0.2 }); });
  fx.out(tl, letters[2], zoomAt, { dur: 0.2 });
  tl.to(coins[2], { x: 960, y: 460, scale: 1.3, duration: 0.6, ease: 'power3.inOut' }, zoomAt);
  ctx.sfx('swish', zoomAt, { gain: 0.4 });
  // geometry of C at centre: size 390 * 1.3 = 507, lift -36 * 1.3
  const CZ = CS * 1.3, cx0 = 960 - CZ / 2, cy0 = 460 - CZ / 2 - 36 * 1.3, k = CZ / 200;
  const anno = svgLayer(world);
  const faceArrow = arrow(anno, cx0 + 140 * k, cy0 + 76 * k, 1440, 300, { color: C.sun, width: 10, bend: -0.18 });
  fx.draw(tl, faceArrow.path, cue('y5:right') - 0.25, 0.35); fx.draw(tl, faceArrow.head, cue('y5:right') + 0.05, 0.15);
  const fr = label(world, 'Faces right', { x: 1580, y: 250, size: 56, color: C.cyan }); fx.in(tl, fr, cue('y5:right') - 0.1);
  const libX = cx0 + SLOT.back.x * k, libY = cy0 + (SLOT.back.y - 8) * k;
  const libArrow = arrow(anno, 430, 610, libX - 70, libY + 30, { color: C.sun, width: 10, bend: -0.25 });
  fx.draw(tl, libArrow.path, cue('y5:behind') - 0.25, 0.35); fx.draw(tl, libArrow.head, cue('y5:behind') + 0.05, 0.15);
  const lb = label(world, 'Liberty\nbehind his back', { x: 400, y: 700, size: 54, color: C.cyan, width: 480 }); fx.in(tl, lb, cue('y5:behind') - 0.15);
  tl.to(coins[2].parts.libHi, { opacity: 0.72, duration: 0.2 }, cue('y5:liberty') - 0.08); tl.to(coins[2].parts.libText, { attr: { fill: C.sun }, duration: 0.2 }, cue('y5:liberty') - 0.08);
  ctx.sfx('pop', cue('y5:right') - 0.05, { gain: 0.45, pitch: 3 }); ctx.sfx('pop', cue('y5:behind') - 0.05, { gain: 0.45, pitch: 5 });
  lobe.lookTo(tl, cue('y5:right'), 0.2, -0.9); lobe.lookTo(tl, cue('y5:liberty'), -0.9, -0.4);

  // ------------------------------------------------------------ y6: you're in the majority; the study
  const y6 = cue('y6');
  tl.to(coins[2], { scale: 0.4, autoAlpha: 0, duration: 0.35, ease: 'power2.in' }, y6 - 0.15);
  [fr, lb].forEach((n) => fx.out(tl, n, y6 - 0.2)); tl.to(anno, { autoAlpha: 0, duration: 0.2 }, y6 - 0.2);
  tl.to(lobe, { x: 960, y: 470, scale: 1, duration: 0.7, ease: 'power3.inOut' }, y6 - 0.1);
  lobe.lookTo(tl, y6 + 0.3, 0, 0.2); tl.to(lobe.state, { lid: 0.35, duration: 0.25, onUpdate: lobe.apply }, cue('y6:majority') - 0.1).to(lobe.state, { lid: 0, duration: 0.2, onUpdate: lobe.apply }, cue('y6:In#2') - 0.3);
  const maj = keyPhrase(world, "You're in the *majority*", { x: 960, y: 820, size: 88 });
  fx.in(tl, maj, cue('y6:majority') - 0.2); fx.out(tl, maj, cue('y6:In#2') - 0.2);
  // crowd peeks in behind Lobe on "majority"
  const crowd = el('div', 'layer'); world.insertBefore(crowd, lobe);
  const crowdFigs = [];
  for (let i = 0; i < 10; i++) { const side = i < 5 ? -1 : 1, j = i % 5; const f = figure(crowd, { x: 960 + side * (300 + j * 120), y: 520 + (j % 2) * 40, size: 130 - j * 6, color: j % 2 ? C.paper : '#CFC9BC' }); crowdFigs.push(f); gsap.set(f, { autoAlpha: 0 }); fx.in(tl, f, cue('y6:majority') - 0.1 + j * 0.05, { dur: 0.3 }); }
  tl.to(crowd, { autoAlpha: 0, duration: 0.25 }, cue('y6:In#2') - 0.2);
  // study card
  const studyAt = cue('y6:classic') - 0.3;
  tl.to(lobe, { x: 1735, y: 860, scale: 0.5, duration: 0.6, ease: 'power3.inOut' }, studyAt - 0.3);
  const lab = card(world, { x: 960, y: 450, w: 1640, h: 560, fill: C.ink3, rim: 'rgba(120,140,255,.35)' });
  fx.in(tl, lab, studyAt, { from: 0.94 }); ctx.sfx('swish', studyAt, { gain: 0.4 });
  const div = el('div', 'abs', { left: '820px', top: '60px', width: '4px', height: '440px', background: 'rgba(42,52,104,1)', borderRadius: '2px' }); lab.appendChild(div);
  const pawns = []; const pawnAt = cue('y6:thirty-six') - 0.2;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) {
    const f = figure(world, { x: 196 + c * 79, y: 300 + r * 94, size: 72, color: C.paper }); pawns.push(f);
    const i = r * 9 + c; gsap.set(f, { autoAlpha: 0 });
    tl.fromTo(f, { autoAlpha: 0, scale: 0.5, y: 300 + r * 94 + 20 }, { autoAlpha: 1, scale: 1, y: 300 + r * 94, duration: 0.3, ease: 'back.out(2)', immediateRender: false }, pawnAt + (c + r) * 0.03);
  }
  ctx.sfx('pop', pawnAt, { gain: 0.4 }); ctx.sfx('pop', pawnAt + 0.2, { gain: 0.35, pitch: 3 });
  const l36 = label(world, '36 adults', { x: 512, y: 672, size: 56, color: C.cyan }); fx.in(tl, l36, cue('y6:adults') - 0.2);
  // the wall of fifteen drawings, only one correct
  const R = ctx.rng('wall');
  const WALL = [];
  const opts = [['back', 'front'], ['front', 'back'], ['top', 'front'], ['none', 'front'], ['back', 'none'], ['front', 'none']];
  const CORRECT = 8;
  for (let i = 0; i < 15; i++) {
    let o;
    if (i === CORRECT) o = { faceRight: true, lib: 'back', date: 'front', motto: true };
    else {
      const faceRight = R() < 0.5; let [lib, date] = opts[Math.floor(R() * opts.length)]; const motto = R() < 0.6;
      if (faceRight && lib === 'back' && date === 'front' && motto) { lib = 'front'; date = 'back'; }
      o = { faceRight, lib: lib === 'top' && motto ? 'front' : lib, date, motto };
    }
    WALL.push(o);
  }
  const wallAt = cue('y6:fifteen') - 0.2;
  const wall = WALL.map((o, i) => {
    const c = i % 5, r = Math.floor(i / 5);
    const w = coin(world, 1080 + c * 136, 300 + r * 136, 118, o);
    gsap.set(w, { autoAlpha: 0 }); fx.in(tl, w, wallAt + (i % 5) * 0.05 + r * 0.08, { dur: 0.3, y: 14 });
    return w;
  });
  ctx.sfx('tick', wallAt, { gain: 0.35 }); ctx.sfx('tick', wallAt + 0.15, { gain: 0.3, pitch: 2 }); ctx.sfx('tick', wallAt + 0.3, { gain: 0.3, pitch: 4 });
  const l15 = label(world, '15 drawings', { x: 1210, y: 672, size: 56, color: C.cyan }); fx.in(tl, l15, cue('y6:drawings') - 0.2);
  const okAt = cue('y6:correct') - 0.15;
  wall.forEach((w, i) => { if (i !== CORRECT) tl.to(w, { opacity: 0.35, duration: 0.3 }, okAt); });
  const okRing = svgLayer(world); const okC = svg('circle', { cx: 1080 + 3 * 136, cy: 300 + 136, r: 70, fill: 'none', stroke: C.mint, 'stroke-width': 8 }); okRing.appendChild(okC);
  fx.draw(tl, okC, okAt, 0.4); tl.to(wall[CORRECT], { scale: 1.12, duration: 0.3, ease: 'back.out(2)' }, okAt);
  const l1 = label(world, '1 correct', { x: 1560, y: 672, size: 56, color: C.mint }); fx.in(tl, l1, okAt + 0.1);
  ctx.sfx('ding', okAt + 0.05, { gain: 0.45 });
  lobe.lookTo(tl, pawnAt, -1, -0.6); lobe.lookTo(tl, wallAt, -0.6, -0.9); lobe.lookTo(tl, okAt, -0.7, -0.9);

  // ------------------------------------------------------------ y7: fewer than half picked it
  const R2 = ctx.rng('picked'); const order = pawns.map((_, i) => i).sort(() => R2() - 0.5); const picked = new Set(order.slice(0, 15));
  const pickAt = cue('y7') - 0.05;
  pawns.forEach((f, i) => {
    if (picked.has(i)) { const at = pickAt + [...picked].indexOf(i) * 0.05; tl.to([f.children[1], f.children[2]], { attr: { fill: C.sun }, duration: 0.2 }, at); tl.to(f, { y: '-=10', duration: 0.15, yoyo: true, repeat: 1, ease: 'power2.out' }, at); }
    else tl.to(f, { opacity: 0.4, duration: 0.3 }, pickAt + 0.3);
  });
  ctx.sfx('rise', pickAt - 0.1, { gain: 0.3 });
  const half = keyPhrase(world, 'Fewer than *half*', { x: 960, y: 880, size: 88 });
  fx.in(tl, half, cue('y7:half') - 0.25); fx.out(tl, half, cue('y8') - 0.2);
  lobe.lookTo(tl, pickAt, -1, -0.4); lobe.squint(tl, cue('y7:picked'), 0.5, 0.3);
  const studyOut = cue('y8') - 0.25;
  [lab, l36, l15, l1, okRing].forEach((n) => fx.out(tl, n, studyOut));
  pawns.forEach((f) => tl.to(f, { autoAlpha: 0, duration: 0.2 }, studyOut)); wall.forEach((w) => tl.to(w, { autoAlpha: 0, duration: 0.2 }, studyOut));

  // ------------------------------------------------------------ y8: seeing isn't saving
  const eye = svg('svg', { width: 300, height: 200, viewBox: '-150 -100 300 200' }); eye.style.overflow = 'visible';
  const eyeWhite = svg('path', { d: 'M-130 0 C-80 -78 80 -78 130 0 C80 78 -80 78 -130 0 Z', fill: C.paper });
  const iris = svg('circle', { cx: 18, cy: 0, r: 50, fill: C.cyan }); const irisD = svg('circle', { cx: 18, cy: 0, r: 50, fill: '#1C9CC4', 'clip-path': 'none' });
  const pupil = svg('circle', { cx: 24, cy: 2, r: 24, fill: C.ink }); const glint = svg('circle', { cx: 36, cy: -14, r: 9, fill: C.paper });
  const eyeClipId = 'pennyEyeClip';
  const eyeIn = svg('g', { 'clip-path': `url(#${eyeClipId})` }, [svg('path', { d: 'M-130 0 C-80 -78 80 -78 130 0 C80 78 -80 78 -130 0 Z', fill: '#CFC9BC', transform: 'translate(8 10)' }), svg('path', { d: 'M-130 0 C-80 -78 80 -78 130 0 C80 78 -80 78 -130 0 Z', fill: C.paper, transform: 'translate(0 -4)' }), irisD, iris, pupil, glint]);
  gsap.set(iris, { attr: { r: 46 } });
  eye.append(svg('defs', {}, [svg('clipPath', { id: eyeClipId }, [eyeWhite.cloneNode()])]), svg('ellipse', { cx: 0, cy: 92, rx: 110, ry: 12, fill: 'rgba(3,5,16,.4)' }), eyeIn);
  const eyeLid = svg('path', { d: 'M-130 0 C-80 -78 80 -78 130 0 C80 -78 -80 -78 -130 0 Z', fill: C.coral }); eyeIn.appendChild(eyeLid);
  world.appendChild(eye); place(eye, 400, 450);
  const lidSt = { v: 0 }; const setLid = () => { const v = lidSt.v; eyeLid.setAttribute('d', `M-130 0 C-80 -78 80 -78 130 0 C80 ${(-78 + 156 * v).toFixed(1)} -80 ${(-78 + 156 * v).toFixed(1)} -130 0 Z`); };
  setLid();
  const y8 = cue('y8');
  gsap.set(eye, { autoAlpha: 0 }); fx.in(tl, eye, y8 - 0.1);
  tl.to(lidSt, { v: 1, duration: 0.07, ease: 'none', onUpdate: setLid }, cue('y8:times') - 0.1).to(lidSt, { v: 0, duration: 0.1, ease: 'none', onUpdate: setLid }, '>');
  tl.to(lidSt, { v: 1, duration: 0.07, ease: 'none', onUpdate: setLid }, cue('y8:But') - 0.1).to(lidSt, { v: 0, duration: 0.1, ease: 'none', onUpdate: setLid }, '>');
  const mem = card(world, { x: 1400, y: 450, w: 440, h: 520, fill: C.ink3, rim: 'rgba(120,140,255,.35)' });
  mem.append(el('div', 't-mono', { position: 'absolute', left: '40px', top: '34px', fontSize: '34px', letterSpacing: '.18em', color: C.cyan }, 'MEMORY'),
    el('div', '', { position: 'absolute', left: '40px', top: '104px', width: '360px', height: '370px', border: '5px dashed rgba(141,148,184,.45)', borderRadius: '24px' }));
  const ghostMark = el('div', '', { position: 'absolute', left: '170px', top: '235px', width: '100px', height: '100px', borderRadius: '50%', border: '5px solid ' + CU.rim, opacity: 0 }); mem.appendChild(ghostMark);
  fx.in(tl, mem, y8 + 0.05);
  ctx.sfx('swish', y8, { gain: 0.4 });
  // the stream: many copies of the penny fly from the eye, almost none land
  const { cv: streamCv, g: sg } = canvas2d(world); world.insertBefore(streamCv, mem);
  const spr = document.createElement('canvas'); spr.width = spr.height = 72; { const g = spr.getContext('2d'); g.translate(36, 36);
    g.fillStyle = CU.rimD; g.beginPath(); g.arc(0, 0, 34, 0, 6.2832); g.fill(); g.fillStyle = CU.rimL; g.beginPath(); g.arc(-1.2, -1.2, 33, 0, 6.2832); g.fill();
    g.fillStyle = CU.rim; g.beginPath(); g.arc(0, 0, 31, 0, 6.2832); g.fill(); g.fillStyle = CU.field; g.beginPath(); g.arc(0.6, 0.6, 28, 0, 6.2832); g.fill();
    g.save(); g.beginPath(); g.arc(0, 0, 28.5, 0, 6.2832); g.clip(); g.translate(-100 * 0.33, -100 * 0.33); g.scale(0.33, 0.33); g.fillStyle = CU.face; g.fill(new Path2D(BUST)); g.fillStyle = CU.hair; g.fill(new Path2D(HAIR)); g.fill(new Path2D(BEARD)); g.restore(); }
  const S0 = y8 + 0.35, S1 = cue('y9') - 0.6, FL = 0.95; const NS = 46; const R3 = ctx.rng('stream');
  const flights = Array.from({ length: NS }, (_, i) => ({ t0: S0 + (S1 - S0 - FL) * Math.pow(i / (NS - 1), 0.8), dy: (R3() - 0.5) * 330, arc: 60 + R3() * 140, rot: R3() * 6, land: i === 9 || i === 31 }));
  ctx.onFrame((t) => {
    sg.clearRect(0, 0, W, H);
    if (t < S0 || t > S1 + 0.2) return;
    for (const f of flights) {
      const p = (t - f.t0) / FL; if (p < 0 || p > 1) continue;
      const e = 0.55 * p + 0.45 * ease.inOut(p);
      const x = lerp(540, 1210, e), y = 450 + f.dy * Math.sin(e * Math.PI) * 0.6 - f.arc * Math.sin(e * Math.PI) + (f.land ? 0 : 0);
      let a = clamp(p * 6) * (f.land ? 1 : 1 - clamp((p - 0.72) / 0.22)); const sc = f.land ? 1 : 1 - 0.5 * clamp((p - 0.7) / 0.3);
      sg.save(); sg.globalAlpha = a; sg.translate(x, y); sg.rotate(Math.sin(f.rot + t * 3) * 0.4); sg.scale(sc, sc); sg.drawImage(spr, -36, -36); sg.restore();
    }
  });
  tl.to(ghostMark, { opacity: 0.22, duration: 0.3 }, flights[9].t0 + FL - 0.05); tl.to(ghostMark, { opacity: 0.38, duration: 0.3 }, flights[31].t0 + FL - 0.05);
  for (let i = 0; i < NS; i += 6) ctx.sfx('tick', flights[i].t0 + 0.05, { gain: 0.18, pitch: (i % 12) / 2 });
  fx.pulse(tl, mem, cue('y8:save') - 0.05, { scale: 1.04 });
  const saving = keyPhrase(world, "Seeing *isn't* saving", { x: 960, y: 880, size: 88 });
  fx.in(tl, saving, cue('y8:seeing#2') - 0.2); fx.out(tl, saving, cue('y9') - 0.2);
  tl.to(mem, { x: '+=14', duration: 0.06, yoyo: true, repeat: 3, ease: 'sine.inOut' }, cue('y8:saving') - 0.05);
  ctx.sfx('drop', cue('y8:saving'), { gain: 0.45 });
  lobe.lookTo(tl, y8 + 0.2, -1, -0.5); lobe.lookTo(tl, cue('y8:save'), -0.4, -0.8); lobe.squint(tl, cue('y8:saving'), 0.5, 0.35);
  fx.out(tl, eye, cue('y9') - 0.3); fx.out(tl, mem, cue('y9') - 0.28);

  // ------------------------------------------------------------ y9: what memory kept
  const PS = 420, KX = 700, KY = 450;
  const kept = coin(world, KX, KY, PS, { faceRight: true, lib: 'back', date: 'front' });
  const y9 = cue('y9'); fx.in(tl, kept, y9 - 0.1); ctx.sfx('pop', y9, { gain: 0.45 });
  // the sketch: flat disc + wobbly pencil outline, on top of the coin in the same box
  const R4 = ctx.rng('sketch');
  const sk = svg('svg', { viewBox: '0 0 200 200', width: '100%', height: '100%' }); Object.assign(sk.style, { position: 'absolute', left: 0, top: 0, overflow: 'visible' });
  const skDisc = svg('circle', { cx: 100, cy: 100, r: 85, fill: '#C9773F' });
  const skShade = svg('path', { d: 'M160 40 A85 85 0 0 1 40 160 A95 95 0 0 0 160 40 Z', fill: '#A85A2E', opacity: 0.55 });
  const skLine = svg('path', { d: wobbleCircle(R4, 1), fill: 'none', stroke: C.paper, 'stroke-width': 3.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  const skFace = svg('path', { d: 'M92 58 C104 50 120 54 122 66 C124 72 130 76 126 80 C124 84 126 90 122 94 C118 104 104 106 96 98 C86 90 82 72 92 58 Z', fill: 'none', stroke: C.paper, 'stroke-width': 3.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  const skNeck = svg('path', { d: 'M98 100 C98 112 94 122 84 130 M118 100 C116 112 118 122 128 130', fill: 'none', stroke: C.paper, 'stroke-width': 3.4, 'stroke-linecap': 'round' });
  const skG = svg('g', {}, [skDisc, skShade]); sk.append(skG, skLine, skFace, skNeck);
  kept.lift.appendChild(sk); gsap.set(skG, { opacity: 0 }); gsap.set([skFace, skNeck], { opacity: 0 });
  const meltAt = cue('y9:kept') - 0.1;
  tl.to(kept.parts.detail, { opacity: 0, y: 10, duration: 0.8, ease: 'power2.in' }, meltAt);
  tl.to([kept.parts.base, kept.parts.sheen], { opacity: 0, duration: 0.6 }, meltAt + 0.4);
  tl.to(skG, { opacity: 1, duration: 0.6 }, meltAt + 0.3);
  fx.draw(tl, skLine, meltAt + 0.3, 0.8);
  ctx.sfx('wipe', meltAt, { gain: 0.4 });
  // three labels on the words
  const LX = 1280; const lines = svgLayer(world);
  const mkLab = (text, y, at) => {
    const n = label(world, text, { x: LX, y, size: 64, color: C.cyan, cls: 't-display' }); gsap.set(n, { xPercent: 0, x: LX - 140 }); fx.in(tl, n, at);
    const ln = svg('line', { x1: KX + 200, y1: y, x2: LX - 170, y2: y, stroke: C.cyan, 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-dasharray': '2 14', opacity: 0.8 });
    lines.appendChild(ln); gsap.set(ln, { autoAlpha: 0 }); tl.to(ln, { autoAlpha: 1, duration: 0.2 }, at); ctx.sfx('pop', at, { gain: 0.4, pitch: y / 100 });
    return [n, ln];
  };
  const [lSmall, lnSmall] = mkLab('Small', 320, cue('y9:Small') - 0.15);
  tl.to(kept, { scale: 0.88, duration: 0.4, ease: 'back.out(2)' }, cue('y9:Small') - 0.1);
  const [lCopper, lnCopper] = mkLab('Copper', 450, cue('y9:Copper') - 0.15);
  tl.to(skDisc, { attr: { fill: '#E08A4E' }, duration: 0.15, yoyo: true, repeat: 1 }, cue('y9:Copper') - 0.05);
  const [lFace, lnFace] = mkLab('A face', 580, cue('y9:face') - 0.25);
  tl.to([skFace, skNeck], { opacity: 1, duration: 0.01 }, cue('y9:Some') - 0.05); fx.draw(tl, skFace, cue('y9:Some') - 0.05, 0.5); fx.draw(tl, skNeck, cue('y9:face') - 0.05, 0.3);
  lobe.lookTo(tl, y9, -1, -0.6); lobe.lookTo(tl, cue('y9:Small'), -0.6, -0.9);
  // the dime
  const dimeAt = cue('y9:enough') - 0.2;
  [lSmall, lCopper, lFace].forEach((n) => fx.out(tl, n, dimeAt - 0.2)); tl.to(lines, { autoAlpha: 0, duration: 0.2 }, dimeAt - 0.2);
  tl.to(kept, { x: 640, duration: 0.6, ease: 'power3.inOut' }, dimeAt - 0.2);
  const dime = el('div', '', { width: '386px', height: '386px' }); world.appendChild(dime); place(dime, 1250, KY + 17);
  const dSh = el('div', 'abs', { left: '46px', top: '348px', width: '294px', height: '66px', borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(2,4,14,.62), rgba(2,4,14,.25) 60%, rgba(2,4,14,0))' });
  const dSvg = svg('svg', { viewBox: '0 0 200 200', width: '100%', height: '100%' }); Object.assign(dSvg.style, { position: 'absolute', left: 0, top: 0, overflow: 'visible' });
  dSvg.append(svg('circle', { cx: 100, cy: 100, r: 85, fill: '#BCC3CF' }), svg('path', { d: 'M160 40 A85 85 0 0 1 40 160 A95 95 0 0 0 160 40 Z', fill: '#8E96A6', opacity: 0.6 }),
    svg('path', { d: wobbleCircle(R4, 2), fill: 'none', stroke: C.paper, 'stroke-width': 3.2, 'stroke-linecap': 'round' }));
  dime.append(dSh, dSvg); gsap.set(dime, { autoAlpha: 0 }); fx.in(tl, dime, dimeAt + 0.1, { dur: 0.45 });
  ctx.sfx('pop', dimeAt + 0.15, { gain: 0.45, pitch: 6 });
  const apart = label(world, 'Enough to tell them apart', { x: 945, y: 800, size: 56, color: C.paper }); fx.in(tl, apart, cue('y9:tell') - 0.15);
  fx.pulse(tl, dime, cue('y9:dime') - 0.1, { scale: 1.06 }); fx.pulse(tl, kept, cue('y9:penny') - 0.1, { scale: 1.05 });
  lobe.lookTo(tl, dimeAt + 0.2, -0.8, -0.8); lobe.lookTo(tl, cue('y9:penny'), -1, -0.6); lobe.lookTo(tl, cue('y9:dime'), -0.5, -0.9);

  // ------------------------------------------------------------ y10: the rest was never stored
  const y10 = cue('y10');
  fx.out(tl, dime, y10 - 0.2); fx.out(tl, apart, y10 - 0.2);
  const SX = 760, SY = 430;
  tl.to(kept, { x: SX, y: SY, duration: 0.6, ease: 'power3.inOut' }, y10 - 0.2);
  // ghost detail layers, each its own svg so they can fall separately
  const gL = el('div', 'layer'); world.appendChild(gL);
  const ghost = (build) => { const s = svg('svg', { viewBox: '0 0 200 200', width: 370, height: 370 }); s.style.overflow = 'visible'; s.appendChild(build()); gL.appendChild(s); place(s, SX, SY); gsap.set(s, { autoAlpha: 0 }); return s; };
  const gTxt = (str, x, y, size, len) => { const t = svg('text', { x, y, 'text-anchor': 'middle', 'font-size': size, textLength: len, lengthAdjust: 'spacingAndGlyphs', fill: C.paper, style: FONT }); t.textContent = str; return t; };
  const gs = [
    ghost(() => svg('g', {}, [svg('path', { d: BUST, fill: 'none', stroke: C.paper, 'stroke-width': 2.4, 'stroke-dasharray': '5 5' })])),
    ghost(() => { const g = svg('g'); const d = svg('defs', {}, [svg('path', { id: 'ghostArc', d: MOTTO_ARC })]); const t = svg('text', { 'font-size': 13, fill: C.paper, style: FONT }); const tp = svg('textPath', { href: '#ghostArc', startOffset: '50%', 'text-anchor': 'middle', textLength: 106, lengthAdjust: 'spacingAndGlyphs' }); tp.textContent = 'IN GOD WE TRUST'; t.appendChild(tp); g.append(d, t); return g; }),
    ghost(() => gTxt('LIBERTY', SLOT.back.x, SLOT.back.y, 20.5, 55)),
    ghost(() => gTxt('2019', SLOT.front.x, SLOT.front.y, 19, 40)),
  ];
  const gIn = y10 + 0.15, gFall = cue('y10:never') - 0.05;
  gs.forEach((s, i) => { tl.fromTo(s, { autoAlpha: 0, y: SY }, { autoAlpha: 0.85, y: SY - 80 - i * 12, duration: 0.4, ease: 'power2.out', immediateRender: false }, gIn + i * 0.06); });
  const fallDx = [-60, 40, -120, 110], fallRot = [-14, 10, -22, 18];
  gs.forEach((s, i) => { tl.to(s, { y: SY + 420, x: SX + fallDx[i], rotation: fallRot[i], autoAlpha: 0, duration: 1.2, ease: 'power2.in' }, gFall + i * 0.12); });
  ctx.sfx('drop', gFall + 0.2, { gain: 0.4 });
  const never = label(world, 'Never stored', { x: 1370, y: 430, size: 72, color: C.coral, cls: 't-display' }); fx.in(tl, never, cue('y10:never') - 0.1); fx.out(tl, never, cue('y10:memory') - 0.15);
  lobe.lookTo(tl, gIn, -1, -0.7); lobe.lookTo(tl, gFall + 0.4, -1, 0.2);
  // "a memory starts out as a sketch": the pencil goes round once more
  const skLine2 = svg('path', { d: wobbleCircle(R4, 3, 84, 3.4), fill: 'none', stroke: C.paper, 'stroke-width': 2.2, 'stroke-linecap': 'round', opacity: 0.6 }); sk.appendChild(skLine2);
  fx.draw(tl, skLine2, cue('y10:memory') - 0.05, 0.9);
  tl.to(kept, { rotation: -4, duration: 0.5, ease: 'power3.inOut' }, cue('y10:memory') - 0.05);
  const sketchK = keyPhrase(world, 'A *sketch*', { x: 960, y: 880, size: 96 }); fx.in(tl, sketchK, cue('y10:sketch') - 0.2); fx.out(tl, sketchK, cue('y11') - 0.2);
  ctx.sfx('swish', cue('y10:sketch') - 0.1, { gain: 0.35 });

  // ------------------------------------------------------------ y11: it doesn't feel like a sketch
  const y11 = cue('y11');
  tl.to(lobe, { x: 1420, y: 470, scale: 1.05, duration: 0.8, ease: 'power3.inOut' }, y11 - 0.1);
  lobe.lookTo(tl, y11 + 0.4, -1, 0); lobe.squint(tl, cue('y11:strange'), 0.6, 0.35);
  const glow = el('div', '', { width: '760px', height: '760px', borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(255,210,63,.55), rgba(255,210,63,.18) 55%, rgba(255,210,63,0))' });
  world.insertBefore(glow, kept); place(glow, SX, SY); gsap.set(glow, { autoAlpha: 0, scale: 0.6 });
  const frame = el('div', '', { width: '470px', height: '470px', borderRadius: '22px', border: '14px solid ' + C.paper, boxShadow: '0 30px 50px rgba(2,4,14,.45), inset 3px 3px 0 rgba(255,255,255,.5)' });
  world.appendChild(frame); place(frame, SX, SY + 6, { rotation: -4 });
  const brackets = svgLayer(world);
  const bk = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy]) => { const x = SX + sx * 262, y = SY + 6 + sy * 262; const p = svg('path', { d: `M${x} ${y - sy * 60} L${x} ${y} L${x - sx * 60} ${y}`, fill: 'none', stroke: C.sun, 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); brackets.appendChild(p); return p; });
  const feelAt = cue('y11:It') - 0.1;
  fx.in(tl, frame, feelAt, { from: 1.25, y: 0, dur: 0.35, ease: 'power3.out' }); ctx.sfx('shimmer', feelAt, { gain: 0.45 });
  gsap.set(brackets, { autoAlpha: 0, scale: 1.15, transformOrigin: `${SX}px ${SY}px` }); tl.to(brackets, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(2)' }, feelAt + 0.15);
  tl.to(glow, { autoAlpha: 1, scale: 1, duration: 0.6, ease: 'power2.out' }, feelAt + 0.1);
  // shimmer sweep across the sketch (clipped to the disc)
  const sweepClip = el('div', 'abs', { left: PS * 0.08 + 'px', top: PS * 0.08 + 'px', width: PS * 0.84 + 'px', height: PS * 0.84 + 'px', borderRadius: '50%', overflow: 'hidden' });
  const sweep = el('div', 'abs', { left: '-200px', top: '-100px', width: '120px', height: '700px', background: 'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,.55), rgba(255,255,255,0))' });
  sweepClip.appendChild(sweep); kept.lift.appendChild(sweepClip); gsap.set(sweep, { rotation: 20, x: -40 });
  tl.fromTo(sweep, { x: -40 }, { x: 640, duration: 0.8, ease: 'power2.inOut', immediateRender: false }, feelAt + 0.35);
  tl.fromTo(sweep, { x: -40 }, { x: 640, duration: 0.8, ease: 'power2.inOut', immediateRender: false }, cue('y11:sketch') - 0.1);
  const complete = label(world, 'Feels complete', { x: SX, y: 770, size: 56, color: C.sun, cls: 't-display' }); fx.in(tl, complete, cue('y11:feel') - 0.1);
  const feelK = keyPhrase(world, "It doesn't *feel* like a sketch", { x: 960, y: 900, size: 80 }); fx.in(tl, feelK, cue('y11:It') - 0.05);
  lobe.surprise(tl, cue('y11:feel'), 0.9); lobe.lookTo(tl, cue('y11:feel'), -1, -0.1);
  cam.drift(tl, cue('y9'), ctx.dur - cue('y9'), 0.025);
}
export { coin };
