// Chapter 5: answer fast. READ 4 / 7 (bat and ball) and READ 5 / 7 (the Moses illusion).
// The puzzle as objects, a think hold, the read ("10¢"), the arithmetic both ways, 59 studies and the
// warning it walks past; then the ark, the read ("2"), MOSES struck for NOAH, about half missed, the
// fit meter (Bible, flood, beard fit both names; a name that doesn't fit gets caught), the swap of a
// hard question for an easy one, and the feeling of rightness that the narrator reads.
import { W, H, C, el, svg, clamp, lerp } from '/engine/js/core.js';
import { background, place, label, keyPhrase, tag, card, thinkRing, Lobe, fx, svgLayer, stamp, camera, figure, headline } from '/engine/js/kit.js';
import { readsTally } from './lib/cards.js';

const INK = '#151B38';
const WOOD = { body: '#D9A877', shade: '#B4834F', rim: '#F2D2A6', grip: '#2A3468', gripL: '#3A4684' };

// ------------------------------------------------------------------ props
function batSVG(w) {
  const h = w * 0.15;
  const s = svg('svg', { width: w, height: h, viewBox: '0 0 400 60', style: 'overflow:visible' });
  const BODY = 'M20 22 L150 23.5 C210 25 250 5 330 3.5 C380 2.5 394 15 394 30 C394 45 380 57.5 330 56.5 C250 55 210 35 150 36.5 L20 38 Z';
  s.appendChild(svg('path', { d: BODY, fill: 'rgba(2,4,14,.4)', transform: 'translate(6 9)' }));
  s.appendChild(svg('path', { d: BODY, fill: WOOD.body }));
  s.appendChild(svg('path', { d: 'M20 31 L150 31 C210 33 250 40 330 36 C370 34 390 30 394 30 C394 45 380 57.5 330 56.5 C250 55 210 35 150 36.5 L20 38 Z', fill: WOOD.shade }));
  s.appendChild(svg('path', { d: 'M160 25 C215 25 250 8 330 6.5 C360 6 378 10 386 16', stroke: WOOD.rim, 'stroke-width': 3.2, fill: 'none', 'stroke-linecap': 'round' }));
  s.appendChild(svg('rect', { x: 26, y: 21.5, width: 92, height: 17, rx: 3, fill: WOOD.grip }));
  for (let i = 0; i < 7; i++) s.appendChild(svg('path', { d: `M${32 + i * 13} 22 L${40 + i * 13} 38`, stroke: WOOD.gripL, 'stroke-width': 3 }));
  s.appendChild(svg('ellipse', { cx: 17, cy: 30, rx: 9, ry: 17, fill: WOOD.shade }));
  s.appendChild(svg('ellipse', { cx: 15.5, cy: 28, rx: 7, ry: 14, fill: WOOD.body }));
  return s;
}
function ballSVG(size) {
  const s = svg('svg', { width: size, height: size, viewBox: '0 0 100 100', style: 'overflow:visible' });
  const id = 'bc' + (ballSVG.n = (ballSVG.n || 0) + 1);
  s.appendChild(svg('ellipse', { cx: 54, cy: 101, rx: 34, ry: 6, fill: 'rgba(2,4,14,.4)' }));
  s.appendChild(svg('clipPath', { id }, [svg('circle', { cx: 50, cy: 50, r: 48 })]));
  s.appendChild(svg('circle', { cx: 50, cy: 50, r: 48, fill: C.paper }));
  s.appendChild(svg('circle', { cx: 62, cy: 62, r: 50, fill: '#CFC9BC', 'clip-path': `url(#${id})`, opacity: 0.9 }));
  s.appendChild(svg('circle', { cx: 46, cy: 46, r: 44, fill: C.paper, 'clip-path': `url(#${id})` }));
  for (const d of ['M24 10 C40 32 40 68 24 90', 'M76 10 C60 32 60 68 76 90']) {
    s.appendChild(svg('path', { d, fill: 'none', stroke: '#C93A31', 'stroke-width': 3, 'clip-path': `url(#${id})` }));
    s.appendChild(svg('path', { d, fill: 'none', stroke: C.coral, 'stroke-width': 9, 'stroke-dasharray': '2.5 5', 'clip-path': `url(#${id})` }));
  }
  s.appendChild(svg('path', { d: 'M18 30 C24 18 36 10 48 8', stroke: '#fff', 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round', opacity: 0.9 }));
  return s;
}
const wrapSVG = (parent, s, x, y) => { const w = el('div', '', { width: s.getAttribute('width') + 'px', height: s.getAttribute('height') + 'px' }); w.appendChild(s); parent.appendChild(w); place(w, x, y); return w; };

function stopwatch(parent, x, y, size) {
  const s = svg('svg', { width: size, height: size * 1.18, viewBox: '-100 -136 200 236', style: 'overflow:visible' });
  s.appendChild(svg('ellipse', { cx: 6, cy: 98, rx: 70, ry: 9, fill: 'rgba(2,4,14,.45)' }));
  s.appendChild(svg('rect', { x: -16, y: -122, width: 32, height: 26, rx: 6, fill: '#CFC9BC' }));
  s.appendChild(svg('rect', { x: -26, y: -132, width: 52, height: 16, rx: 7, fill: C.coral }));
  s.appendChild(svg('rect', { x: 52, y: -92, width: 22, height: 26, rx: 6, fill: '#CFC9BC', transform: 'rotate(40 63 -79)' }));
  s.appendChild(svg('circle', { cx: 0, cy: 0, r: 90, fill: '#CFC9BC' }));
  s.appendChild(svg('circle', { cx: -3, cy: -3, r: 87, fill: C.paper }));
  s.appendChild(svg('circle', { cx: 0, cy: 0, r: 72, fill: C.ink3 }));
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; s.appendChild(svg('line', { x1: Math.sin(a) * 58, y1: -Math.cos(a) * 58, x2: Math.sin(a) * (i % 3 ? 64 : 68), y2: -Math.cos(a) * (i % 3 ? 64 : 68), stroke: i % 3 ? C.mute : C.paper, 'stroke-width': i % 3 ? 3 : 5, 'stroke-linecap': 'round' })); }
  const sweep = svg('path', { d: 'M0 0 L0 -60 A60 60 0 0 1 0 -60 Z', fill: 'rgba(255,210,63,.28)' }); s.appendChild(sweep);
  const hand = svg('g', {}, [svg('line', { x1: 0, y1: 12, x2: 0, y2: -60, stroke: C.sun, 'stroke-width': 7, 'stroke-linecap': 'round' }), svg('circle', { r: 9, fill: C.sun })]);
  s.appendChild(hand);
  const w = wrapSVG(parent, s, x, y);
  const st = { a: 0 };
  w.set = () => { const a = st.a; hand.setAttribute('transform', `rotate(${a.toFixed(2)})`); const r = Math.min(a, 359.9) * Math.PI / 180; sweep.setAttribute('d', `M0 0 L0 -60 A60 60 0 ${r > Math.PI ? 1 : 0} 1 ${(Math.sin(r) * 60).toFixed(2)} ${(-Math.cos(r) * 60).toFixed(2)} Z`); };
  w.run = (tl, at, dur, deg = 330) => { tl.fromTo(st, { a: 0 }, { a: deg, duration: dur, ease: 'power2.out', onUpdate: w.set, immediateRender: false }, at); };
  w.set();
  return w;
}

function chip(parent, html, { x, y, size = 64, color = C.paper, bg = C.ink3, pad = null, radius = 24, cls = 't-display', rim = 'rgba(120,140,255,.35)' } = {}) {
  const n = el('div', cls, { fontSize: size + 'px', color, background: bg, padding: pad || `${Math.round(size * 0.22)}px ${Math.round(size * 0.42)}px ${Math.round(size * 0.12)}px`, borderRadius: radius + 'px', whiteSpace: 'nowrap',
    boxShadow: `0 16px 34px rgba(2,4,14,.45), 0 5px 0 rgba(2,4,14,.3), inset 3px 3px 0 ${rim}` }, html);
  parent.appendChild(n); place(n, x, y); return n;
}
function predCard(parent, text, { x, y, w = 340, h = 300, color = C.coral, rotate = -5, kick = 'FIRST THOUGHT' } = {}) {
  const c = card(parent, { x, y, w, h, fill: C.paper, rotate });
  c.append(el('div', 't-mono', { position: 'absolute', left: 0, top: Math.round(h * 0.09) + 'px', width: w + 'px', textAlign: 'center', fontSize: '30px', fontWeight: 700, letterSpacing: '.14em', color: '#1C9CC4' }, kick),
    el('div', 't-display', { position: 'absolute', left: 0, top: Math.round(h * 0.27) + 'px', width: w + 'px', textAlign: 'center', fontSize: Math.round(h * 0.58) + 'px', lineHeight: 1, color }, text));
  return c;
}
function mark(parent, kind, x, y, size, color) {
  const s = svg('svg', { width: size, height: size, viewBox: '-50 -50 100 100', style: 'overflow:visible' });
  s.appendChild(svg('circle', { r: 46, fill: color }));
  s.appendChild(svg('path', { d: kind === 'x' ? 'M-18 -18 L18 18 M18 -18 L-18 18' : 'M-22 2 L-6 18 L24 -16', stroke: C.ink, 'stroke-width': 12, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  return wrapSVG(parent, s, x, y);
}
function warnSign(parent, x, y) {
  const s = svg('svg', { width: 360, height: 560, viewBox: '-180 -200 360 560', style: 'overflow:visible' });
  s.appendChild(svg('ellipse', { cx: 10, cy: 352, rx: 90, ry: 10, fill: 'rgba(2,4,14,.45)' }));
  s.appendChild(svg('rect', { x: -11, y: 60, width: 22, height: 290, rx: 4, fill: '#8D94B8' }));
  s.appendChild(svg('rect', { x: 2, y: 60, width: 9, height: 290, fill: '#5E6573' }));
  s.appendChild(svg('path', { d: 'M8 -182 L188 -2 L8 178 L-172 -2 Z', fill: 'rgba(2,4,14,.4)' }));
  s.appendChild(svg('path', { d: 'M0 -190 L180 -10 Q190 0 180 10 L10 180 Q0 190 -10 180 L-180 10 Q-190 0 -180 -10 L-10 -180 Q0 -190 0 -190 Z', fill: '#D9A514' }));
  s.appendChild(svg('path', { d: 'M0 -176 L170 -6 L0 164 L-170 -6 Z', fill: C.sun }));
  s.appendChild(svg('path', { d: 'M0 -156 L150 -6 L0 144 L-150 -6 Z', fill: 'none', stroke: INK, 'stroke-width': 8 }));
  const t1 = svg('text', { x: 0, y: -16, 'text-anchor': 'middle', 'font-family': 'Bricolage', 'font-weight': 800, 'font-size': 64, fill: INK, style: 'font-stretch:80%' }); t1.textContent = 'SLOW';
  const t2 = svg('text', { x: 0, y: 46, 'text-anchor': 'middle', 'font-family': 'Bricolage', 'font-weight': 800, 'font-size': 64, fill: INK, style: 'font-stretch:80%' }); t2.textContent = 'DOWN';
  s.append(t1, t2);
  const w = el('div', '', { width: '360px', height: '560px', transformOrigin: '50% 90%' }); w.appendChild(s); parent.appendChild(w); place(w, x, y); return w;
}
// Flat animals (no eyes needed), light from the top-left.
function giraffe(scale = 1) {
  const g = svg('g', { transform: `scale(${scale})` });
  const col = '#E8B35A', dk = '#B9873A', sh = '#CC9842';
  g.append(svg('path', { d: 'M48 98 L60 28 L74 30 L66 100 Z', fill: col }), svg('path', { d: 'M66 100 L74 30 L70 29 L60 100 Z', fill: sh }),
    svg('ellipse', { cx: 40, cy: 104, rx: 32, ry: 18, fill: col }), svg('path', { d: 'M12 110 C20 124 60 124 70 108 L72 112 C62 128 18 128 10 112 Z', fill: sh }),
    svg('ellipse', { cx: 74, cy: 24, rx: 16, ry: 8.5, fill: col, transform: 'rotate(22 74 24)' }),
    svg('rect', { x: 64, y: 8, width: 3.5, height: 11, rx: 1.7, fill: dk }), svg('rect', { x: 71, y: 7, width: 3.5, height: 11, rx: 1.7, fill: dk }),
    svg('circle', { cx: 65.5, cy: 8, r: 3, fill: dk }), svg('circle', { cx: 72.5, cy: 7, r: 3, fill: dk }),
    svg('ellipse', { cx: 58, cy: 16, rx: 6, ry: 3, fill: sh, transform: 'rotate(-30 58 16)' }));
  for (const [x, y, r] of [[30, 98, 5], [46, 106, 4.5], [22, 110, 4], [62, 62, 3.6], [66, 80, 3.4], [58, 46, 3.2], [40, 92, 3.4]]) g.appendChild(svg('circle', { cx: x, cy: y, r, fill: dk }));
  return g;
}
function elephant(scale = 1) {
  const g = svg('g', { transform: `scale(${scale})` });
  const col = '#A3AABB', sh = '#7C8494', ear = '#8B93A5';
  g.append(svg('ellipse', { cx: 60, cy: 64, rx: 50, ry: 36, fill: col }), svg('path', { d: 'M14 74 C24 100 92 104 108 76 L110 82 C96 108 24 106 12 80 Z', fill: sh }),
    svg('circle', { cx: 108, cy: 46, r: 26, fill: col }),
    svg('path', { d: 'M126 56 C138 72 136 92 128 104 L120 101 C126 88 126 74 116 62 Z', fill: col }), svg('path', { d: 'M128 104 L120 101 L122 96 L130 99 Z', fill: sh }),
    svg('ellipse', { cx: 96, cy: 48, rx: 15, ry: 22, fill: ear }), svg('path', { d: 'M86 34 C94 28 104 30 108 36', stroke: '#C7CCD8', 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round' }));
  return g;
}
function arkSVG() {
  const s = svg('svg', { width: 860, height: 360, viewBox: '0 0 860 360', style: 'overflow:visible' });
  // animals stand on deck, behind the hull rim
  const an = svg('g', {});
  const gA = giraffe(1.55), gB = giraffe(1.45);
  an.append(svg('g', { transform: 'translate(70 4)' }, [gA]), svg('g', { transform: 'translate(160 16)' }, [gB]));
  const eA = elephant(1.15), eB = elephant(1.05);
  an.append(svg('g', { transform: 'translate(560 92)' }, [eA]), svg('g', { transform: 'translate(660 104)' }, [eB]));
  s.appendChild(an);
  // cabin
  s.append(svg('rect', { x: 300, y: 92, width: 240, height: 110, rx: 6, fill: '#C07A45' }), svg('rect', { x: 300, y: 92, width: 240, height: 10, fill: '#D99A62' }),
    svg('path', { d: 'M280 100 L420 34 L560 100 Z', fill: '#7A4220' }), svg('path', { d: 'M280 100 L420 34 L424 40 L292 102 Z', fill: '#9C5A2E' }),
    svg('rect', { x: 340, y: 124, width: 44, height: 40, rx: 6, fill: C.ink2 }), svg('rect', { x: 456, y: 124, width: 44, height: 40, rx: 6, fill: C.ink2 }));
  // hull
  s.append(svg('path', { d: 'M20 196 L840 196 L780 318 Q770 336 748 336 L112 336 Q90 336 80 318 Z', fill: 'rgba(2,4,14,.35)', transform: 'translate(8 10)' }),
    svg('path', { d: 'M20 196 L840 196 L780 318 Q770 336 748 336 L112 336 Q90 336 80 318 Z', fill: '#9C5A2E' }),
    svg('path', { d: 'M440 196 L840 196 L780 318 Q770 336 748 336 L440 336 Z', fill: '#8A4E27', opacity: 0.55 }),
    svg('path', { d: 'M44 240 L816 240 M66 284 L794 284', stroke: '#7A4220', 'stroke-width': 5 }),
    svg('rect', { x: 10, y: 182, width: 840, height: 22, rx: 8, fill: '#C07A45' }), svg('rect', { x: 10, y: 182, width: 840, height: 6, rx: 3, fill: '#E0A36C' }));
  return s;
}
// open book, waves, a pawn with a beard (no face)
function iconBook(size) {
  const s = svg('svg', { width: size, height: size, viewBox: '0 0 100 100', style: 'overflow:visible' });
  s.append(svg('path', { d: 'M8 26 Q30 18 50 28 Q70 18 92 26 L92 84 Q70 76 50 86 Q30 76 8 84 Z', fill: 'rgba(2,4,14,.4)', transform: 'translate(3 5)' }),
    svg('path', { d: 'M8 26 Q30 18 50 28 L50 86 Q30 76 8 84 Z', fill: C.paper }), svg('path', { d: 'M50 28 Q70 18 92 26 L92 84 Q70 76 50 86 Z', fill: '#CFC9BC' }),
    svg('path', { d: 'M17 38 Q30 33 42 38 M17 50 Q30 45 42 50 M17 62 Q30 57 42 62 M58 38 Q70 33 83 38 M58 50 Q70 45 83 50 M58 62 Q70 57 83 62', stroke: C.mute, 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round' }));
  return s;
}
function iconWaves(size) {
  const s = svg('svg', { width: size, height: size, viewBox: '0 0 100 100', style: 'overflow:visible' });
  const wv = (y, c) => svg('path', { d: `M6 ${y} Q19 ${y - 12} 32 ${y} T58 ${y} T84 ${y} T100 ${y - 4}`, stroke: c, 'stroke-width': 9, fill: 'none', 'stroke-linecap': 'round' });
  s.append(wv(34, '#A3EFFF'), wv(56, C.cyan), wv(78, '#1C9CC4'));
  return s;
}
function iconBeard(size) {
  const s = svg('svg', { width: size, height: size, viewBox: '0 0 100 100', style: 'overflow:visible' });
  s.append(svg('ellipse', { cx: 50, cy: 99, rx: 34, ry: 4.5, fill: 'rgba(3,5,16,.45)' }), svg('path', { d: 'M12 98 C12 66 28 50 50 50 C72 50 88 66 88 98 Z', fill: C.paper }),
    svg('circle', { cx: 50, cy: 27, r: 19, fill: C.paper }),
    svg('path', { d: 'M32 30 C34 44 40 66 50 72 C60 66 66 44 68 30 C62 38 38 38 32 30 Z', fill: '#B9BFCB' }), svg('path', { d: 'M50 72 C60 66 66 44 68 30 C66 40 60 52 52 60 Z', fill: '#9AA2B0' }));
  return s;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const world = ctx.layer('world', 10), ui = ctx.layer('ui', 20);
  const cam = camera(world);
  tl.to(world, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3); tl.to(ui, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);

  const reads = readsTally(ui); reads.set(3);
  const tag4 = tag(ui, 'READ 4 / 7'); fx.fadeIn(tl, tag4, 0.3, 0.4); fx.fadeOut(tl, tag4, cue('m1') - 0.4, 0.3);
  const tag5 = tag(ui, 'READ 5 / 7'); fx.fadeIn(tl, tag5, cue('m1') - 0.05, 0.4);

  // ------------------------------------------------------------ Lobe
  const lobe = Lobe(world, { x: 1460, y: 540, size: 300 }); lobe.idle(ctx); lobe.look(-0.7, 0);
  gsap.set(lobe, { autoAlpha: 0 }); fx.in(tl, lobe, 0.25, { dur: 0.45 });
  const CORNER = { x: 1700, y: 830, scale: 0.58 };
  [2.9, 7.6, 14.2, 21.4, 27.0, 33.2, 40.4, 44.8, 50.9, 54.6, 64.2, 67.9, 73.6, 80.2, 85.0, 88.8, 94.7, 98.0, 102.0].forEach((b) => lobe.blink(tl, b));

  // ------------------------------------------------------------ b1: read four, answer fast, out loud
  const h4 = headline(world, 'Read *4*', { x: 700, y: 450, size: 220, width: 900 });
  fx.words(tl, h4, cue('b1:Read') - 0.15, { stagger: 0.14 }); fx.out(tl, h4, cue('b1:Answer') - 0.35);
  ctx.sfx('pop', cue('b1:four') - 0.05, { pitch: 3, gain: 0.5 });
  const watch = stopwatch(world, 700, 420, 330);
  fx.in(tl, watch, cue('b1:Answer') - 0.15); watch.run(tl, cue('b1:Answer'), 2.6);
  ctx.sfx('tick', cue('b1:Answer') - 0.05, { gain: 0.5 }); ctx.sfx('tick', cue('b1:fast'), { gain: 0.4, pitch: 3 });
  const kFast = keyPhrase(world, 'Answer *fast*', { x: 700, y: 760, size: 92 }); fx.in(tl, kFast, cue('b1:fast') - 0.2); fx.out(tl, kFast, cue('b1:Out') - 0.15);
  const kLoud = keyPhrase(world, '*Out* loud', { x: 700, y: 760, size: 92 }); fx.in(tl, kLoud, cue('b1:Out') - 0.05); fx.out(tl, kLoud, cue('b2') - 0.35);
  fx.out(tl, watch, cue('b2') - 0.4);
  lobe.lookTo(tl, 0.6, -0.9, -0.2); lobe.lookTo(tl, cue('b1:Out'), 0, 0.1);
  tl.to(lobe, { ...CORNER, duration: 0.7, ease: 'power3.inOut' }, cue('b2') - 0.6);

  // ------------------------------------------------------------ b2: the puzzle as objects
  const bat = wrapSVG(world, batSVG(560), 560, 360); gsap.set(bat, { rotation: -18 });
  const ball = wrapSVG(world, ballSVG(150), 1030, 420);
  fx.in(tl, bat, cue('b2:bat') - 0.15, { from: 0.6 }); ctx.sfx('whoosh', cue('b2:bat') - 0.15, { gain: 0.4 });
  fx.in(tl, ball, cue('b2:ball') - 0.12); ctx.sfx('pop', cue('b2:ball') - 0.08, { gain: 0.5, pitch: 4 });
  const tot = chip(world, '$1.10 <span style="font-size:.55em;color:' + C.cyan + '">TOTAL</span>', { x: 790, y: 620, size: 96 });
  fx.in(tl, tot, cue('b2:dollar') - 0.15); ctx.sfx('pop', cue('b2:dollar') - 0.1, { gain: 0.45 });
  const brace = svgLayer(world); brace.appendChild(svg('path', { d: 'M330 545 Q330 520 360 520 L760 520 Q790 520 790 500 Q790 520 820 520 L1070 520 Q1100 520 1100 545', stroke: 'rgba(244,241,234,.45)', 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round' }));
  fx.draw(tl, brace.firstChild, cue('b2:dollar') - 0.1, 0.4);
  const eq = chip(world, 'Bat = ball + <span style="color:' + C.sun + '">$1.00</span>', { x: 790, y: 770, size: 70 });
  fx.in(tl, eq, cue('b2:bat#2') - 0.12); ctx.sfx('pop', cue('b2:more') - 0.1, { gain: 0.45, pitch: 2 });
  tl.to(bat, { x: '+=30', duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' }, cue('b2:bat#2') - 0.05);
  const q = headline(world, 'Ball = *?*', { x: 1340, y: 430, size: 120, width: 520 }); q.querySelectorAll('.word').forEach((w) => (w.style.color = C.sun));
  fx.in(tl, q, cue('b2:How') - 0.1); ctx.sfx('pop', cue('b2:ball#3') - 0.05, { gain: 0.5, pitch: 6 });
  tl.to(ball, { y: '-=22', duration: 0.2, yoyo: true, repeat: 1, ease: 'power2.out' }, cue('b2:ball#3') - 0.05);
  lobe.lookTo(tl, cue('b2:bat') - 0.1, -1, -0.6); lobe.lookTo(tl, cue('b2:ball'), -0.8, -0.6); lobe.lookTo(tl, cue('b2:dollar'), -0.9, -0.2);
  lobe.lookTo(tl, cue('b2:How'), -0.5, -0.8);
  // the pause: calm, a think ring, Lobe watches the viewer
  const b2e = ctx.beat('b2').e, b3s = cue('b3');
  const ring4 = thinkRing(world, { x: 1340, y: 580, r: 40, width: 11 }); gsap.set(ring4, { autoAlpha: 0 });
  tl.to(ring4, { autoAlpha: 1, duration: 0.2 }, b2e); ring4.run(tl, b2e + 0.1, b3s - b2e - 0.35); tl.to(ring4, { autoAlpha: 0, duration: 0.2 }, b3s - 0.2);
  lobe.lookTo(tl, b2e + 0.2, 0, 0.1, 0.4);

  // ------------------------------------------------------------ b3: the read, 10¢
  lobe.squint(tl, cue('b3:know') - 0.05, 1.3, 0.45);
  const bubbles = svgLayer(world); const bub = [[1615, 735, 12], [1565, 685, 18], [1515, 632, 24]].map(([x, y, r]) => { const c = svg('circle', { cx: x, cy: y, r, fill: C.paper, opacity: 0 }); bubbles.appendChild(c); return c; });
  bub.forEach((c, i) => { tl.fromTo(c, { opacity: 0, scale: 0.3, transformOrigin: '50% 50%' }, { opacity: 0.9, scale: 1, duration: 0.25, ease: 'back.out(2)', immediateRender: false }, cue('b3:popped') - 0.1 + i * 0.16); });
  ctx.sfx('pop', cue('b3:popped') - 0.05, { gain: 0.3, pitch: 2 }); ctx.sfx('pop', cue('b3:popped') + 0.27, { gain: 0.3, pitch: 6 });
  tl.to(q, { autoAlpha: 0, scale: 0.8, duration: 0.25, ease: 'power2.in' }, cue('b3:Ten') - 0.35);
  const p10 = predCard(world, '10¢', { x: 1330, y: 430, w: 380, h: 320 });
  fx.stamp(tl, p10, cue('b3:Ten') - 0.12); ctx.sfx('thud', cue('b3:Ten') + 0.05, { gain: 0.6 });
  reads.mark(tl, cue('b3:Ten'), 4); ctx.sfx('ding', cue('b3:Ten') + 0.1, { gain: 0.4 });
  lobe.surprise(tl, cue('b3:Ten'), 0.6); lobe.lookTo(tl, cue('b3:Ten'), -0.8, -0.8);
  tl.to(bubbles, { autoAlpha: 0, duration: 0.3 }, cue('b4') - 0.2);

  // ------------------------------------------------------------ b4: even unsaid, it showed up
  [bat, ball, tot, eq, brace].forEach((n) => fx.out(tl, n, cue('b4') - 0.15));
  tl.to(p10, { x: 960, y: 430, scale: 1.25, rotation: -3, duration: 0.6, ease: 'power3.inOut' }, cue('b4') - 0.1);
  const kShow = keyPhrase(world, 'It *showed* up', { x: 960, y: 760, size: 88 }); fx.in(tl, kShow, cue('b4:showed') - 0.15); fx.out(tl, kShow, cue("b4:That's") - 0.15);
  const kRead = keyPhrase(world, "That's the *read*", { x: 960, y: 760, size: 88 }); fx.in(tl, kRead, cue("b4:That's") - 0.05); fx.out(tl, kRead, cue('b5') - 0.1);
  fx.pulse(tl, p10, cue('b4:showed') - 0.05, { scale: 1.06 });
  lobe.lookTo(tl, cue('b4'), -1, -0.7); lobe.squint(tl, cue('b4:read') - 0.1, 0.5, 0.35);

  // ------------------------------------------------------------ b5 / b6: the arithmetic, both ways
  tl.to(p10, { x: '+=16', duration: 0.06, yoyo: true, repeat: 3, ease: 'sine.inOut' }, cue('b5:wrong') - 0.05);
  ctx.sfx('brake', cue('b5:wrong') - 0.05, { gain: 0.35 });
  const wrong = stamp(world, 'Wrong', { x: 1220, y: 560, size: 84, color: C.coral, rotate: -10 }); fx.stamp(tl, wrong, cue('b5:wrong') - 0.05);
  const clear1 = cue('b5:If') - 0.3;
  fx.out(tl, wrong, clear1 - 0.1);
  tl.to(p10, { autoAlpha: 0, scale: 0.6, duration: 0.25, ease: 'power2.in' }, clear1 - 0.05);
  tl.to(lobe, { x: 1740, y: 880, scale: 0.48, duration: 0.5, ease: 'power3.inOut' }, clear1 - 0.2);
  const X = { ball: 230, v1: 400, plus: 560, bat: 715, v2: 960, eq: 1150, tot: 1335, mark: 1530 };
  const row = (y, vals, cols, cues, okColor) => {
    const parts = {};
    parts.ball = wrapSVG(world, ballSVG(104), X.ball, y);
    parts.v1 = label(world, vals[0], { x: X.v1, y: y + 6, size: 120, cls: 't-display', color: cols[0] });
    parts.plus = label(world, '+', { x: X.plus, y: y + 4, size: 100, cls: 't-display', color: C.mute });
    parts.bat = wrapSVG(world, batSVG(220), X.bat, y); gsap.set(parts.bat, { rotation: -12 });
    parts.v2 = label(world, vals[1], { x: X.v2, y: y + 6, size: 120, cls: 't-display', color: cols[1] });
    parts.eq = label(world, '=', { x: X.eq, y: y + 4, size: 100, cls: 't-display', color: C.mute });
    parts.tot = label(world, vals[2], { x: X.tot, y: y + 6, size: 120, cls: 't-display', color: cols[2] });
    parts.mark = mark(world, okColor === C.mint ? 'v' : 'x', X.mark, y, 108, okColor);
    fx.in(tl, parts.ball, cues[0] - 0.15); fx.in(tl, parts.v1, cues[1] - 0.1); ctx.sfx('pop', cues[1] - 0.05, { gain: 0.45, pitch: 2 });
    fx.in(tl, parts.plus, cues[2] - 0.25, { dur: 0.25 }); fx.in(tl, parts.bat, cues[2] - 0.15); fx.in(tl, parts.v2, cues[3] - 0.1); ctx.sfx('pop', cues[3] - 0.05, { gain: 0.45, pitch: 4 });
    fx.in(tl, parts.eq, cues[4] - 0.15, { dur: 0.25 }); fx.in(tl, parts.tot, cues[5] - 0.1); ctx.sfx('pop', cues[5] - 0.05, { gain: 0.45, pitch: 6 });
    fx.stamp(tl, parts.mark, cues[5] + 0.12); ctx.sfx(okColor === C.mint ? 'ding' : 'thud', cues[5] + 0.27, { gain: 0.5 });
    return parts;
  };
  const r1 = row(330, ['10¢', '$1.10', '$1.20'], [C.coral, C.paper, C.coral], [cue('b5:ball'), cue('b5:ten'), cue('b5:bat'), cue('b5:dollar'), cue('b5:together'), cue('b5:twenty')], C.coral);
  const lIf = label(world, 'If the ball were 10¢', { x: X.ball - 60, y: 200, size: 48, color: C.cyan }); gsap.set(lIf, { xPercent: 0 }); fx.in(tl, lIf, cue('b5:If') - 0.1);
  const r2 = row(640, ['5¢', '$1.05', '$1.10'], [C.sun, C.paper, C.paper], [cue('b6:ball'), cue('b6:five'), cue('b6:bat'), cue('b6:five#2'), cue('b6:Together'), cue('b6:ten')], C.mint);
  tl.to(Object.values(r1).concat([lIf]), { opacity: 0.32, duration: 0.4 }, cue('b6') - 0.1);
  const goal = label(world, '$1.10', { x: X.tot, y: 480, size: 52, cls: 't-display', color: C.mute });
  lobe.lookTo(tl, cue('b5:If') - 0.1, -1, -0.8); lobe.lookTo(tl, cue('b5:together'), -0.7, -0.8); lobe.surprise(tl, cue('b5:twenty') + 0.1, 0.4);
  lobe.lookTo(tl, cue('b6'), -1, -0.3); lobe.lookTo(tl, cue('b6:Together'), -0.7, -0.4);
  gsap.set(goal, { autoAlpha: 0 });
  const clear2 = cue('b7:been') - 0.15;
  Object.values(r1).concat(Object.values(r2), [lIf]).forEach((n, i) => tl.to(n, { autoAlpha: 0, y: '-=16', duration: 0.22, ease: 'power2.in' }, clear2 + (i % 8) * 0.015));

  // ------------------------------------------------------------ b7: 59 studies, 70,000+ people, the warning it walks past
  tl.to(lobe, { x: 1740, y: 880, scale: 0.48, duration: 0.01 }, clear2);
  const sheets = []; const R = ctx.rng('sheets');
  const sAt = cue('b7:fifty-nine') - 0.25;
  for (let i = 0; i < 59; i++) {
    const c = i % 10, r = Math.floor(i / 10);
    const x = 170 + c * 66, y = 250 + r * 76;
    const sh = el('div', '', { width: '48px', height: '62px', background: C.paper, borderRadius: '6px', boxShadow: '3px 5px 0 rgba(2,4,14,.35), inset 2px 2px 0 #fff' });
    sh.append(...[0, 1, 2].map((k) => el('div', 'abs', { left: '9px', top: 12 + k * 12 + 'px', width: k === 2 ? '18px' : '30px', height: '5px', background: '#CFC9BC', borderRadius: '2px' })));
    const dot = el('div', 'abs', { left: '22px', top: '34px', width: '26px', height: '26px', borderRadius: '50%', background: C.coral, opacity: 0 }); sh.appendChild(dot); sh.dot = dot;
    world.appendChild(sh); place(sh, x, y, { rotation: (R() - 0.5) * 6 });
    fx.in(tl, sh, sAt + i * 0.011 + r * 0.02, { dur: 0.28, y: 12 });
    sheets.push(sh);
  }
  ctx.sfx('tick', sAt, { gain: 0.35 }); ctx.sfx('tick', sAt + 0.25, { gain: 0.3, pitch: 2 }); ctx.sfx('tick', sAt + 0.5, { gain: 0.3, pitch: 4 });
  const n59 = el('div', 't-display', { fontSize: '120px', color: C.sun, whiteSpace: 'nowrap' }, '59 <span style="font-size:.5em;color:' + C.paper + '">STUDIES</span>');
  world.appendChild(n59); place(n59, 467, 760); fx.in(tl, n59, cue('b7:studies') - 0.2);
  const crowd = []; const cAt = cue('b7:seventy') - 0.3;
  for (let r = 0; r < 6; r++) for (let c = 0; c < 13; c++) {
    const f = figure(world, { x: 1000 + c * 46 + (r % 2) * 23, y: 260 + r * 66, size: 50, color: (r + c) % 3 ? C.paper : '#CFC9BC' });
    gsap.set(f, { autoAlpha: 0 }); fx.in(tl, f, cAt + (r * 13 + c) * 0.007, { dur: 0.25, y: 10 }); crowd.push(f);
  }
  ctx.sfx('rise', cAt - 0.1, { gain: 0.3 });
  const cnt = el('div', 't-display', { fontSize: '120px', color: C.sun, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }); world.appendChild(cnt); place(cnt, 1300, 760);
  const cst = { v: 0 }; const showCnt = () => { const v = Math.round(cst.v / 1000) * 1000; cnt.innerHTML = v.toLocaleString('en-US') + (cst.v >= 69999 ? '+' : '') + ' <span style="font-size:.5em;color:' + C.paper + '">PEOPLE</span>'; };
  showCnt(); gsap.set(cnt, { autoAlpha: 0 });
  tl.to(cnt, { autoAlpha: 1, duration: 0.2 }, cue('b7:more') - 0.1);
  tl.fromTo(cst, { v: 0 }, { v: 70000, duration: 1.2, ease: 'power2.out', onUpdate: showCnt, immediateRender: false }, cue('b7:more'));
  lobe.lookTo(tl, sAt, -1, -0.7); lobe.lookTo(tl, cAt, -0.6, -0.8);
  // ten cents kept showing up
  const tAt = cue('b7:Ten') - 0.15;
  sheets.forEach((s, i) => tl.to(s.dot, { opacity: 1, duration: 0.15 }, tAt + (i % 10) * 0.025 + Math.floor(i / 10) * 0.06));
  ctx.sfx('pop', tAt, { gain: 0.35, pitch: 1 }); ctx.sfx('pop', tAt + 0.2, { gain: 0.3, pitch: 4 });
  const k10 = keyPhrase(world, '_10¢_ kept showing up', { x: 960, y: 900, size: 80 }); fx.in(tl, k10, tAt); fx.out(tl, k10, cue('b7:warnings') - 0.3);
  const clear3 = cue('b7:warnings') - 0.35;
  [n59, cnt].forEach((n) => fx.out(tl, n, clear3)); sheets.forEach((s, i) => tl.to(s, { autoAlpha: 0, duration: 0.2 }, clear3 + (i % 10) * 0.01)); crowd.forEach((f, i) => tl.to(f, { autoAlpha: 0, duration: 0.2 }, clear3 + (i % 13) * 0.01));
  // the warning sign and the 10¢ that walks right past
  const sign = warnSign(world, 900, 470);
  fx.in(tl, sign, cue('b7:slow') - 0.35, { from: 0.5 }); ctx.sfx('thud', cue('b7:slow') - 0.25, { gain: 0.45 });
  const walker = predCard(world, '10¢', { x: -260, y: 600, w: 260, h: 230, rotate: 0, kick: '' });
  const wA = cue('b7:often') - 0.5, wB = ctx.beat('b7').e + 0.35;
  tl.fromTo(walker, { x: -260 }, { x: 2200, duration: wB - wA, ease: 'sine.inOut', immediateRender: false }, wA);
  ctx.onFrame((t) => { const p = clamp((t - wA) / (wB - wA)); const bob = p > 0 && p < 1 ? Math.abs(Math.sin(t * 9)) : 0; walker.style.marginTop = (-bob * 26).toFixed(1) + 'px'; });
  tl.to(sign, { rotation: -5, duration: 0.15, yoyo: true, repeat: 1, ease: 'power2.out' }, wA + (wB - wA) * 0.45);
  ctx.sfx('swish', wA + (wB - wA) * 0.4, { gain: 0.4 });
  for (let k = 0; k < 5; k++) ctx.sfx('tick', wA + 0.25 + k * 0.35, { gain: 0.25, pitch: k % 2 ? 3 : 0 });
  const kStop = keyPhrase(world, "Didn't *stop* it", { x: 900, y: 900, size: 84 }); fx.in(tl, kStop, cue("b7:didn't") - 0.15); fx.out(tl, kStop, cue('m1') - 0.35);
  lobe.lookTo(tl, cue('b7:slow') - 0.2, -0.9, -0.5); lobe.lookTo(tl, wA + 0.6, -1, 0, 0.2);
  tl.to(lobe.state, { dx: 0.4, duration: wB - wA - 0.8, ease: 'sine.inOut', onUpdate: lobe.apply }, wA + 0.8);
  fx.out(tl, sign, cue('m1') - 0.4);

  // ------------------------------------------------------------ m1: read five, same rules, fast
  const h5 = headline(world, 'Read *5*', { x: 700, y: 450, size: 220, width: 900 });
  fx.words(tl, h5, cue('m1') - 0.15, { stagger: 0.14 }); fx.out(tl, h5, cue('m1:Same') - 0.3);
  ctx.sfx('pop', cue('m1:five') - 0.05, { pitch: 5, gain: 0.5 });
  tl.to(lobe, { x: 1460, y: 540, scale: 1, duration: 0.7, ease: 'power3.inOut' }, cue('m1') - 0.35);
  lobe.lookTo(tl, cue('m1'), -0.9, -0.2);
  const watch2 = stopwatch(world, 700, 420, 330);
  fx.in(tl, watch2, cue('m1:Same') - 0.15); watch2.run(tl, cue('m1:Same'), 2.0, 300);
  ctx.sfx('tick', cue('m1:Fast') - 0.05, { gain: 0.5 });
  const kSame = keyPhrase(world, 'Same rules. *Fast.*', { x: 700, y: 760, size: 92 }); fx.in(tl, kSame, cue('m1:Same') - 0.05); fx.out(tl, kSame, cue('m2') - 0.35);
  fx.out(tl, watch2, cue('m2') - 0.4);
  tl.to(lobe, { ...CORNER, duration: 0.7, ease: 'power3.inOut' }, cue('m2') - 0.6);

  // ------------------------------------------------------------ m2: the ark, the question, the think hold
  const sea = svgLayer(world);
  const seaGrad = (id, col) => svg('linearGradient', { id, gradientUnits: 'userSpaceOnUse', x1: 160, y1: 0, x2: 1480, y2: 0 }, [[0, 0], [0.16, 1], [0.84, 1], [1, 0]].map(([o, a]) => svg('stop', { offset: o, 'stop-color': col, 'stop-opacity': a })));
  sea.appendChild(svg('defs', {}, [seaGrad('seaB', '#24438C'), seaGrad('seaF', '#2F5BB0'), seaGrad('seaC', '#5C8AD8')]));
  const waveBack = svg('path', { fill: 'url(#seaB)' }), waveFront = svg('path', { fill: 'url(#seaF)' }), crest = svg('path', { fill: 'none', stroke: 'url(#seaC)', 'stroke-width': 6, 'stroke-linecap': 'round' });
  const arkW = wrapSVG(world, arkSVG(), 820, 430);
  sea.append(waveBack); world.insertBefore(sea, arkW);
  const seaF = svgLayer(world); seaF.append(waveFront, crest);
  const wavePath = (y0, amp, k, ph, x0 = 160, x1 = 1480, bottom = 780) => { let d = `M${x0} ${bottom} L${x0} ${y0}`; for (let x = x0; x <= x1; x += 20) d += ` L${x} ${(y0 + amp * Math.sin(x * k + ph)).toFixed(1)}`; return d + ` L${x1} ${bottom} Z`; };
  const crestPath = (y0, amp, k, ph, x0 = 160, x1 = 1480) => { let d = ''; for (let x = x0; x <= x1; x += 20) d += (x === x0 ? 'M' : ' L') + `${x} ${(y0 + amp * Math.sin(x * k + ph)).toFixed(1)}`; return d; };
  const seaIn = cue('m2') - 0.45, seaOut = cue('m4') - 0.35;
  ctx.onFrame((t) => {
    if (t < seaIn - 0.1 || t > seaOut + 0.6) return;
    waveBack.setAttribute('d', wavePath(572, 12, 0.011, t * 1.3));
    waveFront.setAttribute('d', wavePath(606, 14, 0.009, -t * 1.6 + 1, 160, 1480, 740));
    crest.setAttribute('d', crestPath(606, 14, 0.009, -t * 1.6 + 1));
    arkW.firstChild.style.transform = `translateY(${(Math.sin(t * 1.3) * 7).toFixed(2)}px) rotate(${(Math.sin(t * 1.3 + 0.8) * 1.2).toFixed(2)}deg)`;
  });
  gsap.set([sea, seaF], { autoAlpha: 0 });
  tl.fromTo([sea, seaF], { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power3.out', immediateRender: false }, seaIn);
  tl.fromTo(arkW, { autoAlpha: 0, x: 420 }, { autoAlpha: 1, x: 820, duration: 0.8, ease: 'power3.out', immediateRender: false }, seaIn + 0.1); gsap.set(arkW, { autoAlpha: 0 });
  ctx.sfx('whoosh', seaIn, { gain: 0.45 });
  const kQ = keyPhrase(world, 'Moses took *how* *many?*', { x: 820, y: 880, size: 84 });
  fx.in(tl, kQ, cue('m2:animals') - 0.15);
  lobe.lookTo(tl, cue('m2'), -1, -0.5); lobe.lookTo(tl, cue('m2:Moses'), -0.7, 0.4);
  const m2e = ctx.beat('m2').e, m3s = cue('m3');
  const ring5 = thinkRing(world, { x: 1365, y: 880, r: 36, width: 10 }); gsap.set(ring5, { autoAlpha: 0 });
  tl.to(ring5, { autoAlpha: 1, duration: 0.2 }, m2e); ring5.run(tl, m2e + 0.1, m3s - m2e - 0.35); tl.to(ring5, { autoAlpha: 0, duration: 0.2 }, m3s - 0.2);
  lobe.lookTo(tl, m2e + 0.2, 0, 0.1, 0.4); tl.to(lobe.state, { lid: 0.35, duration: 0.3, onUpdate: lobe.apply }, m2e + 0.4); tl.to(lobe.state, { lid: 0, duration: 0.15, onUpdate: lobe.apply }, m3s - 0.15);

  // ------------------------------------------------------------ m3: "Two?" ... it was Noah
  const p2 = predCard(world, '2', { x: 1420, y: 330, w: 300, h: 270, rotate: 6 });
  fx.stamp(tl, p2, cue('m3:Two') - 0.12); ctx.sfx('thud', cue('m3:Two') + 0.05, { gain: 0.55 });
  reads.mark(tl, cue('m3'), 5); ctx.sfx('ding', cue('m3') + 0.1, { gain: 0.4 });
  lobe.surprise(tl, cue('m3'), 0.6); lobe.lookTo(tl, cue('m3'), -0.6, -0.9);
  // the struck word: built inside the key phrase's MOSES span
  const mw = kQ.words[0]; mw.innerHTML = '';
  Object.assign(mw.style, { position: 'relative' });
  const mText = el('span', '', { display: 'inline-block' }, 'Moses'); mw.appendChild(mText);
  const strike = el('div', 'abs', { left: '-6%', top: '44%', width: '112%', height: '0.13em', background: C.coral, borderRadius: '0.06em', transformOrigin: '0% 50%', boxShadow: '0 3px 0 #070B1C' }); mw.appendChild(strike);
  gsap.set(strike, { scaleX: 0 });
  const noah = el('div', 'abs', { left: '50%', top: '-0.95em', color: C.sun, whiteSpace: 'nowrap' }, 'Noah'); mw.appendChild(noah);
  gsap.set(noah, { xPercent: -50, autoAlpha: 0 });
  tl.to(mText, { color: C.coral, duration: 0.2 }, cue('m3:Moses') - 0.1);
  tl.to(strike, { scaleX: 1, duration: 0.3, ease: 'power2.out' }, cue('m3:Moses') - 0.05); ctx.sfx('swish', cue('m3:Moses'), { gain: 0.45 });
  tl.fromTo(noah, { autoAlpha: 0, y: -30, scale: 0.6 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.35, ease: 'back.out(2)', immediateRender: false }, cue('m3:Noah') - 0.12);
  ctx.sfx('ding', cue('m3:Noah'), { gain: 0.45 });
  lobe.lookTo(tl, cue("m3:wasn't"), -0.6, 0.6);

  // ------------------------------------------------------------ m4: about half, even people who knew
  const clear4 = cue('m4') - 0.35;
  [kQ, p2].forEach((n) => fx.out(tl, n, clear4));
  tl.to([arkW, sea, seaF], { autoAlpha: 0, y: '+=60', duration: 0.35, ease: 'power2.in' }, clear4);
  const barW = 1100, barX = 960 - barW / 2, barY = 330;
  const bar = el('div', '', { width: barW + 'px', height: '96px', borderRadius: '48px', background: 'rgba(244,241,234,.12)', boxShadow: 'inset 3px 3px 0 rgba(255,255,255,.08)' });
  const fill = el('div', 'abs', { left: 0, top: 0, width: barW + 'px', height: '96px', borderRadius: '48px 0 0 48px', background: C.coral, transformOrigin: '0% 50%', boxShadow: 'inset 3px 3px 0 #FF8F85' }); bar.appendChild(fill);
  const midTick = el('div', 'abs', { left: barW / 2 - 3 + 'px', top: '-18px', width: '6px', height: '132px', background: C.paper, borderRadius: '3px', opacity: 0.7 }); bar.appendChild(midTick);
  world.appendChild(bar); place(bar, 960, barY);
  gsap.set(fill, { scaleX: 0 });
  fx.in(tl, bar, cue('m4:studies') - 0.2, { from: 0.9 });
  const lMiss = label(world, 'Wrong name not noticed', { x: 960, y: barY - 100, size: 52, color: C.cyan }); fx.in(tl, lMiss, cue('m4:questions') - 0.2);
  tl.to(fill, { scaleX: 0.5, duration: 0.8, ease: 'power3.out' }, cue('m4:half') - 0.25); ctx.sfx('rise', cue('m4:half') - 0.3, { gain: 0.3 });
  const kHalf = keyPhrase(world, 'About *half*', { x: 960, y: 500, size: 92 }); fx.in(tl, kHalf, cue('m4:half') - 0.1);
  const knower = figure(world, { x: 760, y: 800, size: 200, color: C.paper });
  fx.in(tl, knower, cue('m4:Even') - 0.15); ctx.sfx('pop', cue('m4:Even') - 0.1, { gain: 0.4 });
  const thought = svgLayer(world);
  [[870, 760, 12], [920, 735, 17]].forEach(([x, y, r], i) => { const c = svg('circle', { cx: x, cy: y, r, fill: C.ink3 }); thought.appendChild(c); });
  gsap.set(thought, { autoAlpha: 0 }); tl.to(thought, { autoAlpha: 1, duration: 0.2 }, cue('m4:knew') - 0.2);
  const tBub = chip(world, '<span style="color:' + C.sun + '">Noah</span> ✓', { x: 1110, y: 715, size: 76 });
  fx.in(tl, tBub, cue('m4:knew') - 0.1); ctx.sfx('pop', cue('m4:knew'), { gain: 0.4, pitch: 3 });
  const said = chip(world, '“2”', { x: 540, y: 720, size: 76, color: C.coral });
  fx.in(tl, said, cue('m4:Noah') + 0.1); ctx.sfx('pop', cue('m4:Noah') + 0.15, { gain: 0.4, pitch: -2 });
  lobe.lookTo(tl, cue('m4'), -1, -0.9); lobe.lookTo(tl, cue('m4:Even'), -1, -0.2);
  const clear5 = cue('m5') - 0.3;
  [bar, lMiss, kHalf, knower, tBub, said, thought].forEach((n) => fx.out(tl, n, clear5));

  // ------------------------------------------------------------ m5: the fit check
  const frame = el('div', '', { width: '330px', height: '230px', borderRadius: '34px', background: 'rgba(255,90,78,.10)', boxShadow: `inset 0 0 0 10px ${C.coral}` });
  world.appendChild(frame); place(frame, 700, 470);
  const fLab = label(world, 'Quick check', { x: 700, y: 310, size: 48, color: C.cyan });
  fx.in(tl, frame, cue('m5') - 0.15); fx.in(tl, fLab, cue('m5') - 0.05);
  ctx.sfx('swish', cue('m5') - 0.15, { gain: 0.4 });
  const WORDS = ['How many', 'Animals', 'Each kind', 'Moses', 'Ark'];
  const wStart = cue('m5:check') - 0.3, wGap = 0.42;
  WORDS.forEach((w, i) => {
    const c = chip(world, w, { x: -150, y: 470, size: 58 });
    const at = wStart + i * wGap;
    tl.fromTo(c, { x: -200, autoAlpha: 0 }, { x: 700, autoAlpha: 1, duration: 0.55, ease: 'power2.in', immediateRender: false }, at);
    tl.to(c, { x: 1020, autoAlpha: 0, scale: 0.6, duration: 0.3, ease: 'power2.out' }, at + 0.55);
    gsap.set(c, { autoAlpha: 0 });
    ctx.sfx('tick', at + 0.5, { gain: 0.25, pitch: i });
  });
  // gauge
  const G = { x: 1340, y: 560, r: 230 };
  const gauge = svgLayer(world);
  const arc = (a0, a1, r) => { const p = (a) => [G.x + r * Math.cos(a), G.y - r * Math.sin(a)]; const [x0, y0] = p(a0), [x1, y1] = p(a1); return `M${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`; };
  const gBase = svg('g', {});
  gBase.append(svg('path', { d: arc(Math.PI, 0, G.r), stroke: 'rgba(244,241,234,.12)', 'stroke-width': 54, fill: 'none' }),
    svg('path', { d: arc(Math.PI, Math.PI * 0.55, G.r), stroke: C.coral, 'stroke-width': 54, fill: 'none' }),
    svg('path', { d: arc(Math.PI * 0.5, 0, G.r), stroke: C.sun, 'stroke-width': 54, fill: 'none' }));
  const needle = svg('g', {}, [svg('path', { d: `M${G.x - 14} ${G.y} L${G.x} ${G.y - G.r + 40} L${G.x + 14} ${G.y} Z`, fill: C.paper }), svg('circle', { cx: G.x, cy: G.y, r: 26, fill: C.paper }), svg('circle', { cx: G.x, cy: G.y, r: 11, fill: C.ink })]);
  gauge.append(gBase, needle);
  const gLab = label(world, 'Fit', { x: G.x, y: G.y + 70, size: 52, color: C.cyan, cls: 't-display' });
  const nd = { a: -80 }; const setNd = () => needle.setAttribute('transform', `rotate(${nd.a.toFixed(2)} ${G.x} ${G.y})`); setNd();
  gsap.set(gauge, { autoAlpha: 0 }); tl.fromTo(gauge, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: 'back.out(1.6)', immediateRender: false }, cue('m5:checks') - 0.2);
  fx.in(tl, gLab, cue('m5:checks') - 0.1);
  tl.to(nd, { a: 52, duration: 0.9, ease: 'back.out(1.4)', onUpdate: setNd }, cue('m5:roughly') - 0.1); ctx.sfx('rise', cue('m5:roughly') - 0.15, { gain: 0.3 });
  const kFits = keyPhrase(world, 'Roughly *fits*', { x: 1000, y: 880, size: 88 }); fx.in(tl, kFits, cue('m5:fits') - 0.15); fx.out(tl, kFits, cue('m6') - 0.2);
  const grab2 = chip(world, '2', { x: 700, y: 470, size: 110, color: C.coral, bg: C.paper, rim: '#fff' });
  tl.fromTo(grab2, { autoAlpha: 0, scale: 0.4, y: 470 }, { autoAlpha: 1, scale: 1, y: 680, duration: 0.45, ease: 'back.out(1.8)', immediateRender: false }, cue('m5:grabs') - 0.1); gsap.set(grab2, { autoAlpha: 0 });
  ctx.sfx('pop', cue('m5:grabs'), { gain: 0.45, pitch: 3 });
  lobe.lookTo(tl, cue('m5'), -1, -0.6); lobe.lookTo(tl, cue('m5:checks'), -0.6, -0.8); lobe.lookTo(tl, cue('m5:grabs'), -1, -0.3);

  // ------------------------------------------------------------ m6: the overlap (Bible, flood, beard), then a name that doesn't fit
  const m6 = cue('m6');
  [frame, fLab, grab2, gLab].forEach((n) => fx.out(tl, n, m6 - 0.3));
  // gauge shrinks to the top centre and stays as the "fit meter"
  const GS = 0.36, GT = { x: 960, y: 205 };
  tl.to(gauge, { x: GT.x - G.x * GS, y: GT.y - G.y * GS, scale: GS, transformOrigin: '0 0', duration: 0.6, ease: 'power3.inOut' }, m6 - 0.3);
  gsap.set(gauge, { transformOrigin: '0 0' });
  const VY = 560, VR = 270;
  const venn = svgLayer(world); world.insertBefore(venn, gauge);
  const cNoah = svg('circle', { cx: 1140, cy: VY, r: VR, fill: 'rgba(255,210,63,.13)' });
  const cMoses = svg('circle', { cx: 780, cy: VY, r: VR, fill: 'rgba(244,241,234,.10)' });
  const cOdd = svg('circle', { cx: 470, cy: VY, r: VR, fill: 'rgba(61,220,255,.10)' });
  venn.append(cNoah, cMoses, cOdd);
  const nNoah = label(world, 'Noah', { x: 1290, y: VY, size: 92, cls: 't-display', color: C.sun });
  const nMoses = label(world, 'Moses', { x: 630, y: VY, size: 92, cls: 't-display', color: C.paper }); gsap.set(nMoses, { autoAlpha: 0 });
  [cNoah, cMoses, cOdd].forEach((c) => gsap.set(c, { autoAlpha: 0 }));
  tl.fromTo(cNoah, { autoAlpha: 0, scale: 0.6, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(1.5)', immediateRender: false }, m6 - 0.15); fx.in(tl, nNoah, m6 - 0.05);
  tl.fromTo(cMoses, { autoAlpha: 0, x: -300 }, { autoAlpha: 1, x: 0, duration: 0.5, ease: 'power3.out', immediateRender: false }, cue('m6:fits') - 0.25);
  tl.fromTo(nMoses, { autoAlpha: 0, x: 330 }, { autoAlpha: 1, x: 630, duration: 0.5, ease: 'power3.out', immediateRender: false }, cue('m6:fits') - 0.25);
  ctx.sfx('swish', cue('m6:fits') - 0.25, { gain: 0.4 });
  const close = label(world, 'Close enough', { x: 960 + 110, y: 180, size: 52, color: C.sun, cls: 't-display' }); gsap.set(close, { xPercent: 0 });
  fx.in(tl, close, cue('m6:enough') - 0.15); ctx.sfx('ding', cue('m6:enough'), { gain: 0.35 });
  const icons = [[iconBook, 'm6:Bible', 410], [iconWaves, 'm6:flood', 565], [iconBeard, 'm6:beard', 720]].map(([fn, c, y], i) => {
    const w = wrapSVG(world, fn(130), 960, y);
    fx.in(tl, w, cue(c) - 0.15); ctx.sfx('pop', cue(c) - 0.1, { gain: 0.45, pitch: i * 2 });
    return w;
  });
  lobe.lookTo(tl, m6, -1, -0.5); lobe.lookTo(tl, cue('m6:Bible'), -0.9, -0.8); lobe.lookTo(tl, cue('m6:beard'), -0.9, -0.3);
  // swap in a name that doesn't fit
  const sw = cue('m6:Swap') - 0.15;
  tl.to(cMoses, { x: -340, autoAlpha: 0, duration: 0.45, ease: 'power3.in' }, sw); tl.to(nMoses, { x: 290, autoAlpha: 0, duration: 0.45, ease: 'power3.in' }, sw);
  ctx.sfx('whoosh', sw, { gain: 0.45 });
  tl.fromTo(cOdd, { autoAlpha: 0, x: -200 }, { autoAlpha: 1, x: 0, duration: 0.5, ease: 'power3.out', immediateRender: false }, sw + 0.35);
  const odd = figure(world, { x: 430, y: 500, size: 150, color: C.cyan });
  const oddL = label(world, "A name that\ndoesn't fit", { x: 430, y: 660, size: 48, color: C.cyan, width: 380 });
  fx.in(tl, odd, sw + 0.5); fx.in(tl, oddL, sw + 0.6);
  // the meter drops, the trick is caught
  tl.to(nd, { a: -62, duration: 0.6, ease: 'back.out(1.6)', onUpdate: setNd }, cue('m6:fit') - 0.05); ctx.sfx('drop', cue('m6:fit'), { gain: 0.45 });
  tl.to(close, { autoAlpha: 0, duration: 0.2 }, cue('m6:fit') - 0.05);
  const caught = el('div', 't-display', { width: '130px', height: '130px', borderRadius: '50%', background: C.coral, color: C.ink, fontSize: '104px', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '10px', boxShadow: '0 10px 0 #C93A31, 0 24px 40px rgba(2,4,14,.45)' }, '!');
  world.appendChild(caught); place(caught, 640, 360);
  fx.stamp(tl, caught, cue('m6:stops') - 0.15); ctx.sfx('thud', cue('m6:stops'), { gain: 0.55 });
  const kStops = keyPhrase(world, 'Trick *stops*', { x: 960, y: 905, size: 80 }); fx.in(tl, kStops, cue('m6:stops') - 0.1); fx.out(tl, kStops, cue('m7') - 0.25);
  lobe.lookTo(tl, sw + 0.4, -1, -0.4); lobe.surprise(tl, cue('m6:stops'), 0.5);

  // ------------------------------------------------------------ m7: the swap of a hard question for an easy one
  const m7 = cue('m7');
  [venn, nNoah, odd, oddL, caught, gauge, ...icons].forEach((n) => fx.out(tl, n, m7 - 0.3));
  const idea = label(world, 'One leading idea', { x: 960, y: 200, size: 52, color: C.cyan }); fx.in(tl, idea, cue('m7:leading') - 0.15); fx.out(tl, idea, cue('m7:brain') - 0.3);
  const bat2 = wrapSVG(world, batSVG(480), 760, 460); gsap.set(bat2, { rotation: -18 });
  const ball2 = wrapSVG(world, ballSVG(140), 1180, 500);
  fx.in(tl, bat2, cue('m7:bat') - 0.15); fx.in(tl, ball2, cue('m7:ball') - 0.12);
  ctx.sfx('pop', cue('m7:bat') - 0.1, { gain: 0.4 }); ctx.sfx('pop', cue('m7:ball') - 0.08, { gain: 0.4, pitch: 4 });
  const kSameW = keyPhrase(world, 'Same *trick*', { x: 960, y: 780, size: 88 }); fx.in(tl, kSameW, cue('m7:same') - 0.15); fx.out(tl, kSameW, cue('m7:brain') - 0.25);
  tl.to(bat2, { rotation: -26, duration: 0.2, yoyo: true, repeat: 1, ease: 'power2.out' }, cue('m7:fool') - 0.05);
  tl.to(ball2, { y: '-=26', duration: 0.2, yoyo: true, repeat: 1, ease: 'power2.out' }, cue('m7:fool') + 0.1);
  [bat2, ball2].forEach((n) => fx.out(tl, n, cue('m7:brain') - 0.3));
  lobe.lookTo(tl, cue('m7:bat') - 0.1, -1, -0.6);
  // hard card (heavy), easy card (light)
  const hard = card(world, { x: 960, y: 470, w: 720, h: 460, fill: C.ink3, rim: 'rgba(120,140,255,.35)' });
  hard.append(el('div', 't-mono', { position: 'absolute', left: '44px', top: '36px', fontSize: '32px', fontWeight: 700, letterSpacing: '.16em', color: C.cyan }, 'HARD QUESTION'),
    el('div', 't-display', { position: 'absolute', left: '44px', top: '110px', fontSize: '60px', color: C.paper, lineHeight: 1.18, whiteSpace: 'nowrap' }, 'Bat + ball = $1.10<br>Bat = ball + $1.00<br><span style="color:' + C.sun + '">Ball = ?</span>'));
  const hardIn = cue('m7:brain') - 0.2;
  tl.fromTo(hard, { autoAlpha: 0, y: 380 }, { autoAlpha: 1, y: 470, duration: 0.45, ease: 'power3.out', immediateRender: false }, hardIn); gsap.set(hard, { autoAlpha: 0 });
  ctx.sfx('thud', hardIn + 0.35, { gain: 0.5 });
  const swAt = cue('m7:swaps') - 0.15;
  tl.to(hard, { y: 1250, rotation: 6, duration: 0.6, ease: 'power3.in' }, swAt); tl.set(hard, { autoAlpha: 0 }, swAt + 0.6);
  const easy = card(world, { x: 960, y: 470, w: 640, h: 520, fill: C.paper });
  const eK = el('div', 't-mono', { position: 'absolute', left: '44px', top: '36px', fontSize: '32px', fontWeight: 700, letterSpacing: '.16em', color: '#1C9CC4' }, 'EASY QUESTION');
  const eL = ['$1.10', '$1.00 more', '10¢'].map((t, i) => el('div', 't-display', { position: 'absolute', left: 0, top: 110 + i * 120 + 'px', width: '640px', textAlign: 'center', fontSize: i === 2 ? '120px' : '84px', color: i === 2 ? C.coral : INK, lineHeight: 1 }, t));
  easy.append(eK, ...eL);
  tl.fromTo(easy, { autoAlpha: 0, y: -260, rotation: -8 }, { autoAlpha: 1, y: 470, rotation: -2, duration: 0.8, ease: 'back.out(1.2)', immediateRender: false }, swAt + 0.25); gsap.set(easy, { autoAlpha: 0 });
  ctx.sfx('whoosh', swAt, { gain: 0.45 }); ctx.sfx('swish', swAt + 0.35, { gain: 0.4 });
  ctx.onFrame((t) => { const k = clamp((t - swAt - 1.05) / 0.4); easy.style.marginTop = (Math.sin(t * 2.2) * 8 * k).toFixed(2) + 'px'; });
  const kHard = keyPhrase(world, 'Hard *→* easy', { x: 960, y: 880, size: 84 });
  fx.in(tl, kHard, cue('m7:hard') - 0.1); fx.out(tl, kHard, cue('m7:dollar') - 0.25);
  [['m7:dollar', 0], ['m7:dollar#2', 1], ['m7:ten#2', 2]].forEach(([c, i]) => { fx.in(tl, eL[i], cue(c) - 0.1, { dur: 0.3 }); ctx.sfx('pop', cue(c) - 0.05, { gain: 0.45, pitch: i * 3 }); });
  gsap.set(eL, { autoAlpha: 0 });
  const done = stamp(world, 'Done', { x: 1330, y: 640, size: 96, color: C.coral, rotate: -10 }); fx.stamp(tl, done, cue('m7:Done') - 0.1); ctx.sfx('thud', cue('m7:Done') + 0.08, { gain: 0.55 });
  lobe.lookTo(tl, hardIn, -1, -0.6); lobe.lookTo(tl, swAt + 0.3, -1, -0.9); lobe.lookTo(tl, cue('m7:dollar'), -1, -0.6); lobe.lookTo(tl, cue('m7:Done'), -0.8, -0.4);

  // ------------------------------------------------------------ m8: it arrives feeling right; that feeling is the read
  const m8 = cue('m8');
  [easy, done].forEach((n) => fx.out(tl, n, m8 - 0.3));
  const glow = el('div', '', { width: '1000px', height: '1000px', borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(255,210,63,.55), rgba(255,210,63,.22) 45%, rgba(255,210,63,0) 100%)' });
  world.appendChild(glow); place(glow, 820, 450); gsap.set(glow, { autoAlpha: 0, scale: 0.5 });
  const pFin = predCard(world, '10¢', { x: 820, y: 450, w: 420, h: 360, rotate: -3 });
  fx.in(tl, pFin, m8 - 0.1); ctx.sfx('swish', m8 - 0.1, { gain: 0.4 });
  const guess = chip(world, 'A guess?', { x: 1240, y: 300, size: 64, color: C.mute, bg: 'rgba(28,37,80,.9)' });
  fx.in(tl, guess, cue('m8:guess') - 0.2);
  tl.to(guess, { y: '+=420', rotation: 18, autoAlpha: 0, duration: 0.5, ease: 'power2.in' }, cue('m8:It') - 0.1); ctx.sfx('drop', cue('m8:It'), { gain: 0.4 });
  tl.to(glow, { autoAlpha: 1, scale: 1, duration: 0.9, ease: 'power2.out' }, cue('m8:feeling') - 0.15); ctx.sfx('shimmer', cue('m8:feeling') - 0.1, { gain: 0.4 });
  const kRight = keyPhrase(world, 'Feels *right*', { x: 820, y: 800, size: 92 }); fx.in(tl, kRight, cue('m8:right') - 0.15);
  ctx.onFrame((t) => { if (t > cue('m8:feeling') + 0.8) glow.style.opacity = (0.85 + 0.15 * Math.sin(t * 2.4)).toFixed(3); });
  tl.to(lobe, { x: 1500, y: 520, scale: 0.95, duration: 0.8, ease: 'power3.inOut' }, cue('m8:That') - 0.5);
  lobe.lookTo(tl, m8, -1, -0.5); lobe.lookTo(tl, cue('m8:That'), -1, -0.2);
  tl.to(lobe.state, { lid: 0.45, duration: 0.25, onUpdate: lobe.apply }, cue('m8:reading') - 0.4);
  const beam = svgLayer(world); world.insertBefore(beam, lobe);
  const beamRings = [0, 1, 2].map(() => { const c = svg('circle', { cx: 820, cy: 450, r: 230, fill: 'none', stroke: C.sun, 'stroke-width': 7, opacity: 0 }); beam.appendChild(c); return c; });
  beamRings.forEach((c, i) => tl.fromTo(c, { attr: { r: 230 }, opacity: 0.8 }, { attr: { r: 330 }, opacity: 0, duration: 0.9, ease: 'power2.out', immediateRender: false }, cue('m8:feeling#2') + i * 0.45));
  const dash = svg('path', { d: 'M1370 500 Q1180 430 1040 450', stroke: C.sun, 'stroke-width': 8, fill: 'none', 'stroke-dasharray': '4 22', 'stroke-linecap': 'round', opacity: 0.85 }); beam.appendChild(dash);
  gsap.set(dash, { autoAlpha: 0 }); tl.to(dash, { autoAlpha: 0.85, duration: 0.3 }, cue('m8:feeling#2') - 0.1);
  ctx.onFrame((t) => dash.setAttribute('stroke-dashoffset', (t * 60).toFixed(1)));
  const kReading = keyPhrase(world, "What I'm *reading*", { x: 820, y: 800, size: 92 });
  tl.to(kRight, { autoAlpha: 0, duration: 0.2 }, cue('m8:That') - 0.15); fx.in(tl, kReading, cue('m8:reading') - 0.5);
  ctx.sfx('rise', cue('m8:That') - 0.2, { gain: 0.3 });
  cam.drift(tl, m8, ctx.dur - m8, 0.025);
}
