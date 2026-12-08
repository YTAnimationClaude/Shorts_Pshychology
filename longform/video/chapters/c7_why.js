// Chapter 7: why memory works this way. The mechanism payoff of the whole video:
// not a video camera -> pieces -> rebuilt with best guesses -> the "sleep" web -> memory is for the future
// -> same network -> one small study -> recombining the past into tomorrow -> and into a yesterday that never happened.
import { W, H, C, el, svg, clamp, lerp, prog, ease } from '/engine/js/core.js';
import { background, place, headline, label, keyPhrase, tag, card, Lobe, fx, svgLayer, stamp, bigNumber, figure, rings } from '/engine/js/kit.js';

const WORDS = ['Bed', 'Rest', 'Awake', 'Tired', 'Dream', 'Wake', 'Snooze', 'Blanket', 'Doze', 'Slumber', 'Snore', 'Nap', 'Peace', 'Yawn', 'Drowsy'];
const SH = { sun: '#D9A514', sunL: '#FFE38A', coral: '#C93A31', coralL: '#FF8F85', cyan: '#1C9CC4', cyanL: '#A3EFFF', paper: '#CFC9BC' };
const io = ease.inOut;
const TAU = Math.PI * 2;
let UID = 0;

// ---------------------------------------------------------------- local helpers
// Soft light pre-rendered as a radial gradient (no blur filters).
function glow(parent, { x, y, r, rgb = '255,210,63', a = 0.5 }) {
  const n = el('div', '', { width: 2 * r + 'px', height: 2 * r + 'px', borderRadius: '50%',
    background: `radial-gradient(closest-side, rgba(${rgb},${a}) 0%, rgba(${rgb},${(a * 0.5).toFixed(3)}) 35%, rgba(${rgb},${(a * 0.14).toFixed(3)}) 68%, rgba(${rgb},0) 100%)` });
  parent.appendChild(n); place(n, x, y); return n;
}

// Flat icons, 120 x 120 viewBox, light from top-left (shade copy offset bottom-right).
function icon(kind, size = 120) {
  const s = svg('svg', { width: size, height: size, viewBox: '0 0 120 120' }); s.style.overflow = 'visible';
  const add = (t, a) => { const n = svg(t, a); s.appendChild(n); return n; };
  const shadow = (rx = 36) => add('ellipse', { cx: 63, cy: 114, rx, ry: 5, fill: 'rgba(3,5,16,.38)' });
  const two = (t, a, fill, shade, d = 5) => { add(t, { ...a, fill: shade, transform: `translate(${d} ${d})` }); return add(t, { ...a, fill }); };
  const hi = (d, color, w = 5) => add('path', { d, fill: 'none', stroke: color, 'stroke-width': w, 'stroke-linecap': 'round', opacity: 0.85 });
  if (kind === 'pin') {
    shadow(26); two('path', { d: 'M60 8 C84 8 100 26 100 48 C100 74 60 108 60 108 C60 108 20 74 20 48 C20 26 36 8 60 8Z' }, C.cyan, SH.cyan);
    add('circle', { cx: 60, cy: 47, r: 15, fill: C.ink2 }); hi('M33 38 C36 26 46 18 58 17', SH.cyanL);
  } else if (kind === 'face') {
    shadow(38); two('path', { d: 'M18 110 C18 80 36 66 60 66 C84 66 102 80 102 110 Z' }, C.paper, SH.paper);
    two('circle', { cx: 60, cy: 37, r: 23 }, C.paper, SH.paper);
  } else if (kind === 'heart') {
    shadow(30); two('path', { d: 'M60 104 C26 80 12 62 12 42 C12 26 24 14 39 14 C49 14 56 20 60 28 C64 20 71 14 81 14 C96 14 108 26 108 42 C108 62 94 80 60 104Z' }, C.sun, SH.sun);
    hi('M24 42 C24 32 30 25 38 24', SH.sunL);
  } else if (kind === 'gist') {
    add('path', { d: 'M24 72 C17 44 44 21 70 29 C96 37 105 68 85 85 C64 101 30 93 28 72 C26 54 50 45 64 53 C78 61 73 78 58 76', fill: 'none', stroke: C.paper, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    add('path', { d: 'M26 106 C46 98 70 112 94 101', fill: 'none', stroke: C.mute, 'stroke-width': 7, 'stroke-linecap': 'round' });
  } else if (kind === 'umbrella') {
    shadow(30); add('rect', { x: 56, y: 48, width: 8, height: 62, rx: 4, fill: SH.paper });
    two('path', { d: 'M10 58 C12 26 34 10 60 10 C86 10 108 26 110 58 Z' }, C.sun, SH.sun);
    add('path', { d: 'M42 58 C44 32 51 16 60 10 C69 16 76 32 78 58 Z', fill: C.paper });
  } else if (kind === 'cake') {
    shadow(42); two('rect', { x: 18, y: 62, width: 84, height: 46, rx: 12 }, C.paper, SH.paper);
    add('path', { d: 'M18 74 C18 66 24 62 30 62 L90 62 C96 62 102 66 102 74 C96 82 90 70 82 78 C74 86 68 70 60 78 C52 86 46 70 38 78 C30 86 24 72 18 74Z', fill: C.cyan });
    add('rect', { x: 55, y: 30, width: 10, height: 32, rx: 4, fill: SH.paper });
    add('path', { d: 'M60 8 C68 18 70 24 60 30 C50 24 52 18 60 8Z', fill: C.sun });
  } else if (kind === 'q') {
    const t = add('text', { x: 60, y: 98, 'text-anchor': 'middle', 'font-family': 'Bricolage', 'font-weight': 800, 'font-size': 110, fill: C.mute });
    t.textContent = '?';
  }
  return s;
}

// A memory piece: rounded tile with a flat icon and a label.
function tile(parent, kind, text, { x, y, w = 290, h = 260 }) {
  const c = card(parent, { x, y, w, h, fill: C.ink3, rim: 'rgba(170,185,255,.30)', radius: 30 });
  const ic = icon(kind, 132); Object.assign(ic.style, { position: 'absolute', left: (w - 132) / 2 + 'px', top: '24px' }); c.appendChild(ic);
  const lb = el('div', 't-display', { position: 'absolute', left: 0, width: w + 'px', top: h - 80 + 'px', textAlign: 'center', fontSize: '54px', color: C.paper }, text);
  c.appendChild(lb); c.ic = ic; c.lb = lb; return c;
}

// The camcorder ("memory as a video camera"). 600 x 440, reels and tape driven per frame.
function camcorder(parent) {
  const id = 'cam' + UID++;
  const wrap = el('div', '', { width: '600px', height: '440px' }); parent.appendChild(wrap);
  const s = svg('svg', { width: 600, height: 440, viewBox: '0 0 600 440' }); s.style.overflow = 'visible'; wrap.appendChild(s);
  const A = (t, a, p = s) => { const n = svg(t, a); p.appendChild(n); return n; };
  A('ellipse', { cx: 310, cy: 336, rx: 250, ry: 16, fill: 'rgba(3,5,16,.42)' });
  const reels = [195, 335].map((cx) => {
    A('circle', { cx: cx + 6, cy: 94, r: 62, fill: SH.cyan });
    A('circle', { cx, cy: 88, r: 62, fill: C.cyan });
    A('path', { d: `M${cx - 40} ${70} C${cx - 30} ${46} ${cx - 10} ${36} ${cx + 8} ${36}`, fill: 'none', stroke: SH.cyanL, 'stroke-width': 6, 'stroke-linecap': 'round', opacity: 0.8 });
    const g = A('g', {});
    for (let k = 0; k < 3; k++) A('rect', { x: cx - 7, y: 88 - 50, width: 14, height: 34, rx: 7, fill: C.ink2, transform: `rotate(${k * 120} ${cx} 88)` }, g);
    A('circle', { cx, cy: 88, r: 16, fill: C.ink2 }, g);
    g.cx = cx; return g;
  });
  A('rect', { x: 34, y: 160, width: 70, height: 76, rx: 16, fill: C.ink3 });
  A('rect', { x: 100, y: 148, width: 340, height: 180, rx: 32, fill: SH.paper });
  A('rect', { x: 90, y: 138, width: 340, height: 180, rx: 32, fill: C.paper });
  A('path', { d: 'M110 176 C112 160 122 152 138 150', fill: 'none', stroke: '#FFFFFF', 'stroke-width': 6, 'stroke-linecap': 'round', opacity: 0.7 });
  A('rect', { x: 190, y: 246, width: 200, height: 16, rx: 8, fill: SH.paper });
  A('rect', { x: 190, y: 276, width: 130, height: 16, rx: 8, fill: SH.paper });
  A('path', { d: 'M430 180 L548 144 L548 312 L430 276 Z', fill: C.ink3 });
  A('ellipse', { cx: 550, cy: 228, rx: 18, ry: 86, fill: C.ink2 });
  A('ellipse', { cx: 550, cy: 228, rx: 9, ry: 58, fill: C.cyan, opacity: 0.85 });
  const rec = A('circle', { cx: 140, cy: 186, r: 15, fill: C.coral });
  // tape strip
  A('rect', { x: 48, y: 362, width: 520, height: 78, rx: 14, fill: C.ink2 });
  A('rect', { x: 40, y: 354, width: 520, height: 78, rx: 14, fill: C.ink3 });
  A('clipPath', { id }).appendChild(svg('rect', { x: 48, y: 362, width: 504, height: 62, rx: 8 }));
  const clipG = A('g', { 'clip-path': `url(#${id})` });
  const frames = A('g', {}, clipG);
  for (let i = -1; i < 9; i++) {
    A('rect', { x: 48 + i * 70 + 7, y: 370, width: 56, height: 46, rx: 6, fill: 'rgba(61,220,255,.42)' }, frames);
    A('circle', { cx: 48 + i * 70 + 35, cy: 393, r: 8, fill: 'rgba(244,241,234,.55)' }, frames);
  }
  return { wrap, reels, frames, rec };
}

// Side-view brain silhouette (flat, ink tones) with a network of nodes and links; 520 x 420.
const BRAIN_D = 'M96 262 C46 246 30 176 70 134 C78 76 140 34 210 44 C262 14 352 20 392 64 C452 70 498 124 486 186 C506 236 474 290 420 292 C404 324 356 338 318 322 C300 336 270 338 250 326 L258 362 C260 374 242 378 238 366 L224 318 C184 326 140 318 122 296 C100 298 86 282 96 262 Z';
const NODES = [[130, 170], [200, 98], [300, 82], [400, 122], [444, 202], [232, 180], [330, 176], [168, 254], [290, 264], [392, 258]];
const LINKS = [[0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [1, 5], [2, 6], [5, 6], [6, 3], [6, 4], [0, 7], [5, 7], [5, 8], [7, 8], [8, 6], [8, 9], [9, 4], [6, 9]];
function brain(parent, x, y) {
  const id = 'br' + UID++;
  const s = svg('svg', { width: 520, height: 420, viewBox: '0 0 520 420' }); s.style.overflow = 'visible';
  const A = (t, a, p = s) => { const n = svg(t, a); p.appendChild(n); return n; };
  const defs = A('defs', {});
  const gr = A('radialGradient', { id: id + 'h' }, defs);
  [['0', 0.7], ['0.45', 0.22], ['1', 0]].forEach(([o, a]) => A('stop', { offset: o, 'stop-color': C.cyan, 'stop-opacity': a }, gr));
  A('clipPath', { id: id + 'c' }, defs).appendChild(svg('path', { d: BRAIN_D }));
  A('ellipse', { cx: 270, cy: 386, rx: 180, ry: 12, fill: 'rgba(3,5,16,.42)' });
  A('path', { d: BRAIN_D, fill: '#10173A', transform: 'translate(10 12)' });
  A('path', { d: BRAIN_D, fill: C.ink3 });
  const folds = A('g', { fill: 'none', stroke: C.line, 'stroke-width': 8, 'stroke-linecap': 'round', opacity: 0.85 });
  ['M118 140 C148 122 170 156 202 136', 'M236 72 C252 104 290 92 302 124', 'M336 58 C344 92 384 88 404 114', 'M100 214 C142 204 164 236 206 222',
    'M256 214 C288 196 318 228 352 208', 'M398 192 C428 182 448 214 474 204', 'M168 290 C200 280 230 300 262 288', 'M330 280 C362 268 392 290 424 272'].forEach((d) => A('path', { d }, folds));
  A('path', { d: 'M86 150 C96 96 146 58 206 56', fill: 'none', stroke: 'rgba(170,185,255,.28)', 'stroke-width': 7, 'stroke-linecap': 'round' });
  // scan bar, clipped to the brain
  const clipG = A('g', { 'clip-path': `url(#${id}c)` });
  const scan = A('rect', { x: -80, y: 0, width: 70, height: 420, fill: 'rgba(61,220,255,.22)' }, clipG);
  const linkG = A('g', {}), haloG = A('g', {}), nodeG = A('g', {});
  const links = LINKS.map(([a, b]) => {
    const [x1, y1] = NODES[a], [x2, y2] = NODES[b];
    A('line', { x1, y1, x2, y2, stroke: '#34407A', 'stroke-width': 5, 'stroke-linecap': 'round' }, linkG);
    return A('line', { x1, y1, x2, y2, stroke: C.cyan, 'stroke-width': 6, 'stroke-linecap': 'round', opacity: 0 }, linkG);
  });
  const nodes = NODES.map(([cx, cy]) => {
    const h = A('circle', { cx, cy, r: 48, fill: `url(#${id}h)`, opacity: 0 }, haloG);
    A('circle', { cx, cy, r: 11, fill: '#3A467F' }, nodeG);
    const lit = A('circle', { cx, cy, r: 13, fill: C.cyan, opacity: 0 }, nodeG);
    A('circle', { cx: cx - 4, cy: cy - 4, r: 4, fill: SH.cyanL, opacity: 0 }, nodeG);
    return { h, lit };
  });
  parent.appendChild(s); place(s, x, y);
  return { s, nodes, links, haloG, scan };
}

// Thought bubble (300 x 360 box, bubble centre at the box's (150, 150)).
function bubble(parent, x, y, normal, R) {
  const id = 'bb' + UID++;
  const s = svg('svg', { width: 300, height: 360, viewBox: '-150 -150 300 360' }); s.style.overflow = 'visible';
  const A = (t, a, p = s) => { const n = svg(t, a); p.appendChild(n); return n; };
  const dashed = normal ? {} : { stroke: C.mute, 'stroke-width': 5, 'stroke-dasharray': '16 13' };
  A('ellipse', { cx: 8, cy: 10, rx: 128, ry: 104, fill: 'rgba(3,5,16,.35)' });
  A('ellipse', { cx: 0, cy: 0, rx: 128, ry: 104, fill: normal ? C.ink3 : 'rgba(28,37,80,.55)', ...dashed });
  A('circle', { cx: 34, cy: 146, r: 17, fill: normal ? C.ink3 : 'rgba(28,37,80,.55)', ...(normal ? {} : { stroke: C.mute, 'stroke-width': 4, 'stroke-dasharray': '8 7' }) });
  A('circle', { cx: 16, cy: 186, r: 10, fill: normal ? C.ink3 : 'rgba(28,37,80,.55)', ...(normal ? {} : { stroke: C.mute, 'stroke-width': 4 }) });
  const parts = [];
  if (normal) {
    A('clipPath', { id }).appendChild(svg('ellipse', { cx: 0, cy: 0, rx: 128, ry: 104 }));
    const g = A('g', { 'clip-path': `url(#${id})` });
    parts.push(A('circle', { cx: 52, cy: -42, r: 24, fill: C.sun }, g));
    parts.push(A('ellipse', { cx: -62, cy: 96, rx: 130, ry: 72, fill: SH.cyan }, g));
    parts.push(A('ellipse', { cx: 78, cy: 106, rx: 140, ry: 76, fill: C.cyan }, g));
    const house = A('g', {}, g);
    A('rect', { x: -52, y: -6, width: 62, height: 46, rx: 4, fill: SH.paper, transform: 'translate(4 4)' }, house);
    A('rect', { x: -52, y: -6, width: 62, height: 46, rx: 4, fill: C.paper }, house);
    A('path', { d: 'M-60 -4 L-21 -36 L18 -4 Z', fill: SH.sun }, house);
    A('rect', { x: -28, y: 14, width: 16, height: 26, rx: 3, fill: C.ink3 }, house);
    parts.push(house);
  } else {
    // fragments: a sliver of hill, a piece of sun, a broken roof line; faint and far apart
    const f = [];
    f.push(A('path', { d: 'M-20 0 C10 -20 40 -20 60 0 Z', fill: SH.cyan, opacity: 0.5 }));
    f.push(A('path', { d: 'M0 0 A22 22 0 0 1 22 22 L0 22 Z', fill: C.sun, opacity: 0.45 }));
    f.push(A('path', { d: 'M0 0 L24 -20', stroke: C.paper, 'stroke-width': 6, 'stroke-linecap': 'round', opacity: 0.4 }));
    f.forEach((n) => { n.bx = (R() - 0.5) * 150; n.by = (R() - 0.5) * 110; n.ph = R() * 6.28; n.setAttribute('transform', `translate(${n.bx.toFixed(1)} ${n.by.toFixed(1)})`); });
    parts.push(...f);
  }
  parent.appendChild(s); place(s, x, y + 30);
  s.parts = parts; return s;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur;
  background(ctx);
  const world = ctx.layer('world', 10), ui = ctx.layer('ui', 20);
  world.style.transformOrigin = '960px 540px';
  const back = el('div', 'layer'), mid = el('div', 'layer'), front = el('div', 'layer');
  world.append(back, mid, front);
  for (const l of [world, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, END - 0.3);
  // camera: a slow drift over the whole chapter, plus a slow push into the big idea (v9) that holds to the end
  const pushA = cue('v9') - 0.2, pushB = cue('v9:yet') + 0.4;
  ctx.onFrame((t) => { const s = 1 + 0.02 * (t / END) + 0.045 * io(prog(t, pushA, pushB)); world.style.transform = `scale(${s.toFixed(5)})`; });

  // Lobe lives on the front layer the whole chapter
  const lobe = Lobe(front, { x: 860, y: 560, size: 360 }); lobe.idle(ctx);
  fx.in(tl, lobe, 0.05, { from: 0.6, dur: 0.45 });
  const CORNER = { x: 1718, y: 832, scale: 0.42 };
  const blinkAt = [3.9, 9.3, 12.9, 19.8, 23.4, 28.2, 37.9, 44.6, 48.2, 51.6, 54.7, 59.0, 64.6, 70.7];
  blinkAt.forEach((b) => lobe.blink(tl, b));

  // ================================================================ v1: broken?
  const kick = tag(ui, 'The mechanism'); fx.fadeIn(tl, kick, 0.2, 0.4); fx.fadeOut(tl, kick, cue('v3') - 0.4);
  const broken = stamp(mid, 'Broken?', { x: 1350, y: 400, size: 130, color: C.coral, rotate: -8 });
  const strike = el('div', '', { position: 'absolute', left: '-4%', top: '43%', width: '108%', height: '16px', background: C.paper, borderRadius: '8px', transformOrigin: '0 50%', boxShadow: '0 4px 0 rgba(4,7,20,.45)' });
  broken.appendChild(strike); gsap.set(strike, { scaleX: 0 });
  const tBroken = cue('v1:broken');
  fx.stamp(tl, broken, tBroken - 0.12); ctx.sfx('thud', tBroken + 0.08, { gain: 0.6 });
  lobe.lookTo(tl, tBroken - 0.25, 0.9, -0.55); lobe.surprise(tl, tBroken + 0.06, 0.35);
  const tObv = cue("v1:That's");
  tl.to(lobe.state, { dx: 0.15, dy: 0.75, lid: 0.42, duration: 0.45, onUpdate: lobe.apply }, tObv);
  fx.pulse(tl, broken, tObv + 0.5, { scale: 1.06 });
  tl.to(lobe.state, { dx: 0.9, dy: -0.55, lid: 0, duration: 0.3, onUpdate: lobe.apply }, cue('v1:probably') - 0.1);
  tl.to(strike, { scaleX: 1, duration: 0.3, ease: 'power3.out' }, cue('v1:wrong') - 0.12); ctx.sfx('swish', cue('v1:wrong') - 0.12, { gain: 0.5 });
  tl.to(broken, { rotation: -15, y: '-=16', duration: 0.18, ease: 'power2.out' }, cue('v1:one') - 0.05);
  tl.to(broken, { rotation: 26, y: '+=470', x: '+=110', autoAlpha: 0, duration: 0.6, ease: 'power2.in' }, cue('v1:one') + 0.13);
  ctx.sfx('drop', cue('v1:one') + 0.15, { gain: 0.45 });
  tl.to(lobe.state, { dx: -0.2, dy: 0, duration: 0.3, onUpdate: lobe.apply }, cue('v1:one') + 0.25);
  tl.to(lobe, { ...CORNER, duration: 0.85, ease: 'power3.inOut' }, cue('v1.end') - 0.05);

  // ================================================================ v2: 63% think memory is a video camera
  const cam = camcorder(mid); place(cam.wrap, 600, 470);
  fx.in(tl, cam.wrap, cue('v2') - 0.12, { dur: 0.45 }); ctx.sfx('pop', cue('v2') - 0.08, { gain: 0.6 });
  const tStop = cue("v3:doesn't") + 0.25;
  const run = (t) => (t < tStop ? t : tStop + 0.3 * (1 - Math.exp(-(t - tStop) / 0.3)));
  ctx.onFrame((t) => {
    const r = run(t);
    cam.reels.forEach((g, k) => g.setAttribute('transform', `rotate(${((r * 150 + k * 40) % 360).toFixed(2)} ${g.cx} 88)`));
    cam.frames.setAttribute('transform', `translate(${(-((r * 90) % 70)).toFixed(2)} 0)`);
    cam.rec.setAttribute('opacity', t < tStop ? (Math.floor(t * 1.25) % 2 ? 0.25 : 1) : 0.18);
  });
  const survey = label(mid, 'One US survey', { x: 1330, y: 210, size: 48, color: C.cyan, cls: 't-mono' });
  fx.in(tl, survey, cue('v2:American') - 0.15);
  const n63 = bigNumber(mid, { x: 1330, y: 415, size: 300, to: 63, suffix: '%' });
  fx.in(tl, n63, cue('v2:sixty-three') - 0.25); n63.count(tl, cue('v2:sixty-three') - 0.15, 0.9);
  ctx.sfx('rise', cue('v2:sixty-three') - 0.2, { gain: 0.3 }); ctx.sfx('ding', cue('v2:percent'), { gain: 0.4 });
  const agreed = label(mid, 'agreed: memory works\nlike a video camera', { x: 1330, y: 640, size: 52, width: 820, color: C.paper });
  fx.in(tl, agreed, cue('v2:agreed') - 0.12);
  const camRingS = svgLayer(mid); const camRing = rings(camRingS, [[600, 450]], { color: C.sun, width: 8 });
  fx.rings(tl, camRing, cue('v2:video') - 0.05, { r1: 230, r2: 360, dur: 0.8 });
  fx.pulse(tl, cam.wrap, cue('v2:video') - 0.05, { scale: 1.05 });
  lobe.lookTo(tl, cue('v2') + 0.1, -1, -0.2); lobe.lookTo(tl, cue('v2:sixty-three'), -0.6, -0.8); lobe.lookTo(tl, cue('v2:video') - 0.1, -1, -0.3);

  // ================================================================ v3: no recording, just pieces
  const t3 = cue('v3');
  for (const n of [survey, n63, agreed]) fx.out(tl, n, t3 - 0.3);
  tl.to(cam.wrap, { x: 960, y: 450, duration: 0.7, ease: 'power3.inOut' }, t3 - 0.25);
  const noS = svgLayer(mid);
  const noC = svg('circle', { cx: 960, cy: 450, r: 250, fill: 'none', stroke: C.coral, 'stroke-width': 26 });
  const noL = svg('line', { x1: 783, y1: 273, x2: 1137, y2: 627, stroke: C.coral, 'stroke-width': 26, 'stroke-linecap': 'round' });
  noS.append(noC, noL); gsap.set(noS, { autoAlpha: 0 });
  const tNo = cue("v3:doesn't") - 0.05;
  tl.set(noS, { autoAlpha: 1 }, tNo); fx.draw(tl, noC, tNo, 0.24); fx.draw(tl, noL, tNo + 0.16, 0.16);
  ctx.sfx('brake', tNo + 0.2, { gain: 0.45 }); ctx.sfx('thud', tNo + 0.3, { gain: 0.5 });
  lobe.lookTo(tl, t3, -1, -0.5); lobe.squint(tl, tNo + 0.2, 0.7, 0.3);

  // the camcorder cracks into four shards, which become the four pieces
  const Q = [[-150, -110], [150, -110], [-150, 110], [150, 110]];
  const INSET = ['0 50% 50% 0', '0 0 50% 50%', '50% 50% 0 0', '50% 0 0 50%'];
  const shards = Q.map((q, i) => { const c = camcorder(mid); c.wrap.style.clipPath = `inset(${INSET[i]})`; place(c.wrap, 960, 450); gsap.set(c.wrap, { autoAlpha: 0 }); return c.wrap; });
  const tKeeps = cue('v3:keeps') - 0.08;
  tl.to(noS, { autoAlpha: 0, duration: 0.18 }, tKeeps - 0.2);
  tl.set(cam.wrap, { autoAlpha: 0 }, tKeeps); tl.set(shards, { autoAlpha: 1 }, tKeeps);
  shards.forEach((s, i) => tl.to(s, { x: 960 + Q[i][0] * 0.1, y: 450 + Q[i][1] * 0.1, rotation: [-4, 3, 3, -5][i], duration: 0.25, ease: 'back.out(3)' }, tKeeps + 0.02));
  ctx.sfx('drop', tKeeps + 0.02, { gain: 0.55 });
  const tPieces = cue('v3:pieces') - 0.05;
  shards.forEach((s, i) => tl.to(s, { x: 960 + Q[i][0] * 0.13, y: 250 + Q[i][1] * 0.13, scale: 0.5, rotation: [-8, 6, 7, -9][i], duration: 0.6, ease: 'power3.inOut' }, tPieces + i * 0.04));
  const keeps = keyPhrase(ui, 'It keeps *pieces*', { x: 960, y: 880, size: 84 });
  fx.in(tl, keeps, tPieces);

  // the board (scene card) sits behind the tiles, so it is created first
  const BX = 960, BY = 470, SW = 290, SHh = 260, GAP = 20, BW = 3 * SW + 4 * GAP, BH = 2 * SHh + 3 * GAP;
  const board = card(mid, { x: BX, y: BY, w: BW, h: BH, fill: C.ink2, rim: 'rgba(170,185,255,.22)', radius: 42 });
  const slotXY = (c, r) => [BX - (SW + GAP) + c * (SW + GAP), BY - (SHh + GAP) / 2 + r * (SHh + GAP)];
  const gapSlots = [];
  for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) {
    const isGap = (c === 2 && r === 0) || (c === 0 && r === 1);
    const sl = el('div', '', { position: 'absolute', left: GAP + c * (SW + GAP) + 'px', top: GAP + r * (SHh + GAP) + 'px', width: SW + 'px', height: SHh + 'px', borderRadius: '30px',
      background: 'rgba(5,8,24,.55)', boxShadow: 'inset 0 8px 18px rgba(0,0,0,.35)', border: isGap ? `5px dashed ${C.line}` : 'none' });
    board.appendChild(sl); if (isGap) gapSlots.push(sl);
  }
  gsap.set(board, { autoAlpha: 0 });

  const TILES = [['pin', 'A place', 'v3:place', [0, 0], 2], ['face', 'A face', 'v3:face', [1, 0], 0], ['heart', 'A feeling', 'v3:feeling', [1, 1], 1], ['gist', 'The gist', 'v3:gist', [2, 1], 3]];
  const tiles = TILES.map(([kind, text, cueRef, , sh], k) => {
    const x = 960 + (k - 1.5) * 350, y = 610;
    const tt = tile(mid, kind, text, { x, y }); gsap.set(tt, { rotation: [-3, 2, -2, 3][k] });
    const at = cue(cueRef);
    const q = Q[sh];
    tl.to(shards[sh], { x: x - q[0] * 0.9, y: y - q[1] * 0.9, scale: 0.9, rotation: 0, autoAlpha: 0, duration: 0.34, ease: 'power2.in' }, at - 0.34);
    fx.in(tl, tt, at - 0.12, { from: 0.8 }); ctx.sfx('pop', at - 0.1, { pitch: k * 2, gain: 0.55 });
    return tt;
  });
  lobe.lookTo(tl, cue('v3:place') - 0.2, -0.9, -0.1); lobe.lookTo(tl, cue('v3:feeling') - 0.2, -0.5, -0.1); lobe.lookTo(tl, cue('v3:gist') - 0.2, -0.3, -0.1);
  fx.out(tl, keeps, cue('v4') - 0.2);

  // ================================================================ v4: rebuilt, not replayed
  const t4 = cue('v4');
  tl.fromTo(board, { autoAlpha: 0, scale: 0.92 }, { autoAlpha: 1, scale: 1, duration: 0.45, ease: 'back.out(1.4)', immediateRender: false }, t4 - 0.05);
  ctx.sfx('swish', t4 - 0.05, { gain: 0.45 });
  lobe.lookTo(tl, t4, -1, -0.4);
  const tReb = cue('v4:rebuilds') - 0.2;
  tiles.forEach((tt, k) => {
    const [sx, sy] = slotXY(...TILES[k][3]); const at = tReb + k * 0.13;
    tl.to(tt, { x: sx, y: sy, rotation: 0, duration: 0.55, ease: 'power3.inOut' }, at);
    tl.to(tt.lb, { autoAlpha: 0, duration: 0.2 }, at);
    tl.to(tt.ic, { y: 40, scale: 1.25, duration: 0.4, ease: 'back.out(2)' }, at + 0.3);
    ctx.sfx('tick', at + 0.5, { gain: 0.45, pitch: k });
  });
  const rebuilt = keyPhrase(ui, 'Rebuilt, not *replayed*', { x: 960, y: 880, size: 84 });
  fx.in(tl, rebuilt, cue('v4:rebuilds') + 0.1);
  const tGaps = cue('v4:gaps');
  gapSlots.forEach((g) => { tl.to(g, { borderColor: C.coral, duration: 0.2 }, tGaps - 0.15); fx.pulse(tl, g, tGaps - 0.1, { scale: 1.05 }); });
  const guesses = [[2, 0], [0, 1]].map(([c, r], i) => {
    const [gx, gy] = slotXY(c, r);
    const g = el('div', '', { width: SW + 'px', height: SHh + 'px', borderRadius: '30px', background: 'rgba(255,90,78,.13)', border: `6px dashed ${C.coral}`, boxShadow: '0 20px 40px rgba(2,4,14,.4)' });
    g.append(el('div', 't-display', { position: 'absolute', left: 0, top: '22px', width: '100%', textAlign: 'center', fontSize: '124px', color: C.coral }, '?'),
      el('div', 't-display', { position: 'absolute', left: 0, top: '170px', width: '100%', textAlign: 'center', fontSize: '52px', color: C.coral }, 'Best guess'));
    mid.appendChild(g); place(g, gx, gy);
    const at = cue('v4:best') - 0.15 + i * 0.16; fx.in(tl, g, at, { from: 1.25, y: 0 }); ctx.sfx('thud', at + 0.1, { gain: 0.4, pitch: i * 2 });
    return g;
  });
  lobe.lookTo(tl, cue('v4:best') - 0.2, -0.7, -0.6); lobe.surprise(tl, cue('v4:guess'), 0.5);
  const t5 = cue('v5');
  [board, ...tiles, ...guesses].forEach((n) => fx.out(tl, n, t5 - 0.35, { y: 0 }));
  fx.out(tl, rebuilt, t5 - 0.3);

  // ================================================================ v5: the "sleep" web
  const web = el('div', 'layer'); mid.appendChild(web);
  const CX = 960, CY = 505;
  const hGlow = glow(web, { x: CX, y: CY, r: 430, rgb: '255,90,78', a: 0.5 }); gsap.set(hGlow, { autoAlpha: 0 });
  const lineS = svgLayer(web), pulseS = svgLayer(web), wordsL = el('div', 'layer'); web.appendChild(wordsL);
  pulseS.appendChild(svg('defs', {}, [svg('radialGradient', { id: 'c7pulse' }, [svg('stop', { offset: '0', 'stop-color': C.sun, 'stop-opacity': 0.75 }), svg('stop', { offset: '1', 'stop-color': C.sun, 'stop-opacity': 0 })])]));
  const hole = el('div', 't-display', { fontSize: '110px', color: 'rgba(255,90,78,0)', padding: '10px 54px 0', border: `7px dashed ${C.coral}`, borderRadius: '30px', whiteSpace: 'nowrap', background: 'rgba(10,15,36,.55)' }, 'Sleep');
  web.appendChild(hole); place(hole, CX, CY);
  const tWeb = cue('v5'), tPoint = cue('v5:pointed') - 0.35, tPulse = cue('v5:so') - 0.12, tLit = cue('v5:lit') - 0.05;
  const webWords = WORDS.map((w, i) => {
    const a = -Math.PI / 2 + i * TAU / 15;
    const x = CX + 700 * Math.cos(a), y = CY + 318 * Math.sin(a);
    const n = label(wordsL, w, { x, y, size: 58, cls: 't-display', color: C.paper });
    fx.in(tl, n, tWeb + 0.45 + i * 0.06, { dur: 0.3, y: 14 });
    const ex = CX + 238 * Math.cos(a), ey = CY + 96 * Math.sin(a);
    const ux = ex - x, uy = ey - y, L = Math.hypot(ux, uy);
    const hw = w.length * 16 + 22, hh = 40;
    const k = Math.min(hw / Math.max(1e-3, Math.abs(ux / L)), hh / Math.max(1e-3, Math.abs(uy / L)));
    const sx = x + ux / L * k, sy = y + uy / L * k;
    const ln = svg('line', { x1: sx, y1: sy, x2: ex, y2: ey, stroke: 'rgba(244,241,234,.26)', 'stroke-width': 4, 'stroke-linecap': 'round' }); lineS.appendChild(ln);
    fx.draw(tl, ln, tPoint + i * 0.045, 0.4);
    const pulses = [0, 1].map((wave) => {
      const g = svg('g', { opacity: 0 }, [svg('circle', { r: 26, fill: 'url(#c7pulse)' }), svg('circle', { r: 8, fill: C.sun })]); pulseS.appendChild(g);
      const s0 = tPulse + wave * 0.5 + (i % 5) * 0.05 + Math.floor(i / 5) * 0.03;
      tl.to(n, { color: C.sun, duration: 0.12 }, s0 - 0.05); tl.to(n, { color: C.paper, duration: 0.35 }, s0 + 0.2);
      return { g, s0 };
    });
    return { n, sx, sy, ex, ey, pulses };
  });
  ctx.onFrame((t) => {
    for (const w of webWords) for (const p of w.pulses) {
      const u = (t - p.s0) / 0.6;
      if (u <= 0 || u >= 1) { p.g.setAttribute('opacity', 0); continue; }
      const e = ease.inCubic(u) * 0.35 + u * 0.65;
      p.g.setAttribute('transform', `translate(${lerp(w.sx, w.ex, e).toFixed(1)} ${lerp(w.sy, w.ey, e).toFixed(1)})`);
      p.g.setAttribute('opacity', Math.sin(Math.PI * u).toFixed(3));
    }
  });
  fx.in(tl, hole, cue('v5:sleep') - 0.15); ctx.sfx('pop', cue('v5:sleep') - 0.1, { gain: 0.5 });
  ctx.sfx('tick', tPoint + 0.1, { gain: 0.3 }); ctx.sfx('rise', tPulse - 0.2, { gain: 0.35 });
  tl.to(hole, { color: C.coral, duration: 0.3 }, tLit); fx.pulse(tl, hole, tLit, { scale: 1.12, dur: 0.4 });
  tl.fromTo(hGlow, { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 0.6, ease: 'power2.out', immediateRender: false }, tLit);
  const holeRingS = svgLayer(web); const holeRings = rings(holeRingS, [[CX, CY], [CX, CY]], { color: C.coral, width: 7 });
  fx.rings(tl, holeRings, tLit, { r1: 150, r2: 330, dur: 0.8, stagger: 0.2 });
  ctx.sfx('shimmer', tLit, { gain: 0.5 });
  lobe.lookTo(tl, tWeb, -1, -0.6); lobe.surprise(tl, tLit + 0.05, 0.6);
  const tLater = cue('v5:Later') - 0.1;
  tl.to([wordsL, lineS], { opacity: 0.25, duration: 0.5 }, tLater);
  tl.to(hGlow, { opacity: 0.55, duration: 0.5 }, tLater);
  // "Heard it?" / "Thought it?" flipping above the hole
  const flip = card(web, { x: CX, y: 300, w: 560, h: 140, fill: C.ink3, radius: 30 });
  const fA = el('div', 't-display', { position: 'absolute', left: 0, top: '33px', width: '560px', textAlign: 'center', fontSize: '84px', color: C.cyan }, 'Heard it?');
  const fB = el('div', 't-display', { position: 'absolute', left: 0, top: '33px', width: '560px', textAlign: 'center', fontSize: '84px', color: C.sun }, 'Thought it?');
  flip.append(fA, fB); gsap.set(fB, { autoAlpha: 0 });
  fx.in(tl, flip, cue('v5:tell') - 0.25); ctx.sfx('swish', cue('v5:tell') - 0.25, { gain: 0.4 });
  const flipTo = (at, toB) => {
    tl.to(flip, { scaleY: 0, duration: 0.09, ease: 'power2.in' }, at);
    tl.set(fA, { autoAlpha: toB ? 0 : 1 }, at + 0.09); tl.set(fB, { autoAlpha: toB ? 1 : 0 }, at + 0.09);
    tl.to(flip, { scaleY: 1, duration: 0.14, ease: 'back.out(2.2)' }, at + 0.09);
    ctx.sfx('tick', at + 0.08, { gain: 0.4, pitch: toB ? 3 : 0 });
  };
  flipTo(cue('v5:did') - 0.6, true); flipTo(cue('v5:hear') - 0.15, false); flipTo(cue('v5:think') - 0.15, true); flipTo(cue('v5:it#2') + 0.3, false);
  lobe.lookTo(tl, cue('v5:tell') - 0.1, -1, -1); lobe.squint(tl, cue('v5:couldn\'t'), 2.2, 0.35);
  const t6 = cue('v6');
  fx.out(tl, web, t6 - 0.35, { y: 0, to: 0.97 });

  // ================================================================ v6: memory is for the future
  tl.to(lobe, { x: 960, y: 522, scale: 0.6, duration: 0.8, ease: 'power3.inOut' }, t6 - 0.25);
  lobe.lookTo(tl, t6 + 0.2, 0, -0.9);
  const spot = glow(mid, { x: 400, y: 560, r: 460, a: 0.42 }); gsap.set(spot, { autoAlpha: 0 });
  const why = headline(mid, 'Why build memory *like* *that?*', { x: 960, y: 210, size: 104, width: 1700 });
  fx.words(tl, why, cue('v6:why') - 0.15, { stagger: 0.09 });
  const axisS = svgLayer(mid);
  const axis = svg('line', { x1: 200, y1: 640, x2: 1720, y2: 640, stroke: C.line, 'stroke-width': 9, 'stroke-linecap': 'round' });
  const axisLit = svg('line', { x1: 960, y1: 640, x2: 1700, y2: 640, stroke: C.sun, 'stroke-width': 9, 'stroke-linecap': 'round' });
  const head = svg('path', { d: 'M1690 616 L1728 640 L1690 664', fill: 'none', stroke: C.sun, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0 });
  axisS.append(axis, axisLit, head);
  const dots = [400, 960, 1520].map((x) => { const d = svg('circle', { cx: x, cy: 640, r: 0, fill: C.paper }); axisS.appendChild(d); return d; });
  const tAxis = cue('v6:One') - 0.25;
  fx.draw(tl, axis, tAxis, 0.6); gsap.set(axisLit, { opacity: 0 });
  dots.forEach((d, i) => tl.to(d, { attr: { r: 15 }, duration: 0.3, ease: 'back.out(3)' }, tAxis + 0.2 + i * 0.12));
  const lbl = [['Past', 400, C.sun], ['Now', 960, C.paper], ['Future', 1520, C.mute]].map(([t, x, c], i) => {
    const n = label(mid, t, { x, y: 738, size: 66, cls: 't-display', color: c }); fx.in(tl, n, tAxis + 0.25 + i * 0.12); return n;
  });
  // small memory cards on the past side, empty dashed cards on the future side
  const pastCards = [['pin', -60, 512, -9], ['heart', 60, 500, 7], ['face', 0, 470, -2]].map(([k, dx, y, r], i) => {
    const c = card(mid, { x: 400 + dx, y, w: 170, h: 124, fill: C.ink3, radius: 22, rotate: r });
    const ic = icon(k, 84); Object.assign(ic.style, { position: 'absolute', left: '43px', top: '16px' }); c.appendChild(ic);
    fx.in(tl, c, tAxis + 0.35 + i * 0.1); return c;
  });
  const futCards = [[-60, 512, 8], [60, 500, -6], [0, 470, 3]].map(([dx, y, r], i) => {
    const c = el('div', '', { width: '170px', height: '124px', borderRadius: '22px', border: `5px dashed ${C.mute}`, background: 'rgba(28,37,80,.6)' });
    c.appendChild(el('div', 't-display', { position: 'absolute', left: 0, top: '14px', width: '100%', textAlign: 'center', fontSize: '84px', color: C.mute }, '?'));
    mid.appendChild(c); place(c, 1520 + dx, y, { rotation: r }); fx.in(tl, c, tAxis + 0.45 + i * 0.1); return c;
  });
  fx.fadeIn(tl, spot, tAxis + 0.2, 0.5);
  lobe.lookTo(tl, tAxis + 0.3, -1, 0.1);
  const tSlide = cue("v6:isn't") - 0.1;
  tl.to(spot, { x: 1520, duration: 1.0, ease: 'power3.inOut' }, tSlide);
  tl.to(pastCards, { opacity: 0.35, duration: 0.6 }, tSlide + 0.1);
  tl.to(lbl[0], { color: C.mute, duration: 0.4 }, tSlide + 0.2); tl.to(lbl[2], { color: C.sun, scale: 1.12, duration: 0.4 }, tSlide + 0.6);
  futCards.forEach((c, i) => { tl.to(c, { borderColor: C.sun, duration: 0.3 }, tSlide + 0.6 + i * 0.06); tl.to(c.firstChild, { color: C.sun, duration: 0.3 }, tSlide + 0.6 + i * 0.06); });
  tl.set(axisLit, { opacity: 1 }, tSlide + 0.15); fx.draw(tl, axisLit, tSlide + 0.15, 0.85); tl.to(head, { opacity: 1, duration: 0.15 }, tSlide + 0.95);
  ctx.sfx('whoosh', tSlide, { gain: 0.5 });
  lobe.lookTo(tl, tSlide + 0.1, 1, 0.1, 0.5);
  const t7 = cue('v7');
  [why, axisS, ...lbl, ...pastCards, ...futCards, spot].forEach((n) => fx.out(tl, n, t7 - 0.38, { y: 0 }));

  // ================================================================ v7: the same network
  tl.to(lobe, { ...CORNER, duration: 0.8, ease: 'power3.inOut' }, t7 - 0.35);
  const brains = [brain(mid, 540, 410), brain(mid, 1380, 410)];
  brains.forEach((b, i) => { fx.in(tl, b.s, t7 - 0.1 + i * 0.15, { from: 0.85 }); ctx.sfx('pop', t7 + i * 0.15, { gain: 0.45, pitch: i * 2 }); });
  const lRem = label(mid, 'Remembering', { x: 540, y: 690, size: 62, cls: 't-display', color: C.paper });
  const lImg = label(mid, 'Imagining the future', { x: 1380, y: 690, size: 62, cls: 't-display', color: C.paper });
  fx.in(tl, lImg, cue('v7:future') - 0.15); fx.in(tl, lRem, cue('v7:brain') - 0.2);
  lobe.lookTo(tl, cue('v7:future') - 0.2, -0.6, -0.5);
  // scan sweep, identical in both; nodes light as the bar passes, links when both ends are lit
  const tScan = cue('v7:scans') - 0.15, scanDur = 0.95;
  const litAt = NODES.map(([nx]) => tScan + clamp((nx - 40) / 440) * scanDur);
  ctx.sfx('wipe', tScan, { gain: 0.4 });
  for (const b of brains) {
    tl.fromTo(b.scan, { attr: { x: -80 } }, { attr: { x: 530 }, duration: scanDur + 0.15, ease: 'none', immediateRender: false }, tScan);
    b.nodes.forEach((n, i) => {
      tl.to(n.lit, { opacity: 1, duration: 0.15 }, litAt[i]); tl.to(n.lit.nextSibling, { opacity: 0.9, duration: 0.15 }, litAt[i]);
      tl.fromTo(n.h, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power2.out', immediateRender: false }, litAt[i]);
    });
    b.links.forEach((ln, j) => tl.to(ln, { opacity: 0.9, duration: 0.25 }, Math.max(litAt[LINKS[j][0]], litAt[LINKS[j][1]]) + 0.05));
  }
  const tLitEnd = tScan + scanDur + 0.4;
  ctx.onFrame((t) => { const k = t < tLitEnd ? 1 : 0.78 + 0.22 * Math.cos((t - tLitEnd) * 3.2); for (const b of brains) b.haloG.style.opacity = k.toFixed(3); });
  const approx = svgLayer(mid);
  const wv = [392, 432].map((y) => { const p = svg('path', { d: `M918 ${y} q 21 -16 42 0 t 42 0`, fill: 'none', stroke: C.sun, 'stroke-width': 12, 'stroke-linecap': 'round' }); approx.appendChild(p); return p; });
  wv.forEach((p, i) => fx.draw(tl, p, cue('v7:same') - 0.15 + i * 0.1, 0.3));
  const same = keyPhrase(ui, 'Much of the *same* network', { x: 960, y: 880, size: 84 });
  fx.in(tl, same, cue('v7:much') - 0.12); ctx.sfx('ding', cue('v7:same'), { gain: 0.4 });
  lobe.lookTo(tl, cue('v7:same') - 0.1, -0.2, -0.6); lobe.lookTo(tl, cue('v7:remember') - 0.15, -1, -0.6);
  brains.forEach((b) => fx.pulse(tl, b.s, cue('v7:remember') - 0.1, { scale: 1.04, dur: 0.4 }));
  const t8 = cue('v8');
  [...brains.map((b) => b.s), lRem, lImg, approx].forEach((n) => fx.out(tl, n, t8 - 0.36, { y: 0 }));
  fx.out(tl, same, t8 - 0.3);

  // ================================================================ v8: one small study, five patients
  const study = label(mid, 'One small study', { x: 960, y: 150, size: 50, color: C.cyan, cls: 't-mono' });
  fx.in(tl, study, cue('v8:small') - 0.2);
  const PX = (i) => 960 + (i - 2) * 300;
  const tPat = cue('v8:study') + 0.15;
  const pawns = [0, 1, 2, 3, 4].map((i) => { const p = figure(mid, { x: PX(i), y: 730, size: 180, color: C.paper }); fx.in(tl, p, tPat + i * 0.07); ctx.sfx('pop', tPat + i * 0.07, { gain: 0.3, pitch: i }); return p; });
  const five = label(mid, '5 patients', { x: 960, y: 884, size: 54, cls: 't-body', color: C.paper });
  fx.in(tl, five, cue('v8:patients') - 0.1);
  const memS = svgLayer(mid); const memDots = [];
  pawns.forEach((p, i) => [[-34, 604], [0, 588], [34, 604]].forEach(([dx, y], k) => {
    const d = svg('circle', { cx: PX(i) + dx, cy: y, r: 10, fill: C.sun, opacity: 0 }); memS.appendChild(d); memDots.push(d);
    tl.to(d, { opacity: 0.9, duration: 0.2 }, tPat + 0.15 + i * 0.07 + k * 0.04);
    tl.to(d, { attr: { cy: y - 70 }, opacity: 0, duration: 0.8, ease: 'power1.in' }, cue('v8:lost') - 0.05 + i * 0.07 + k * 0.05);
  }));
  ctx.sfx('wipe', cue('v8:lost'), { gain: 0.35 });
  lobe.lookTo(tl, tPat, -1, -0.2); lobe.lookTo(tl, cue('v8:lost'), -0.8, -0.7);
  const NI = 3, R8 = ctx.rng('frags');
  const tBub = cue('v8:struggled') - 0.3;
  const bubbles = [0, 1, 2, 3, 4].map((i) => { const b = bubble(mid, PX(i), 405, i === NI, R8); fx.in(tl, b, tBub + i * 0.09, { from: 0.6, y: 30 }); return b; });
  ctx.sfx('pop', tBub, { gain: 0.4 }); ctx.sfx('pop', tBub + 0.27, { gain: 0.35, pitch: 3 });
  const nb = bubbles[NI];
  nb.parts.forEach((p, k) => { gsap.set(p, { opacity: 0 }); tl.to(p, { opacity: 1, duration: 0.25 }, cue('v8:scenes') - 0.45 + k * 0.1); });
  ctx.sfx('ding', cue('v8:scenes') - 0.2, { gain: 0.35 });
  ctx.onFrame((t) => {
    bubbles.forEach((b, i) => { if (i === NI) return; b.parts.forEach((p) => {
      const dx = p.bx + 10 * Math.sin(t * 0.7 + p.ph), dy = p.by + 8 * Math.cos(t * 0.6 + p.ph);
      p.setAttribute('transform', `translate(${dx.toFixed(1)} ${dy.toFixed(1)}) rotate(${(12 * Math.sin(t * 0.5 + p.ph)).toFixed(1)})`);
    }); });
  });
  lobe.lookTo(tl, tBub, -0.9, -0.9); lobe.squint(tl, cue('v8:imagine') + 0.1, 0.8, 0.35);
  const t9 = cue('v9');
  [study, ...pawns, five, memS, ...bubbles].forEach((n) => fx.out(tl, n, t9 - 0.36, { y: 0 }));

  // ================================================================ v9 + v10: take the past apart, recombine it
  // the machine's light sits on the back layer
  const rays = svgLayer(back); const rayG = svg('g', {}); rays.appendChild(rayG);
  for (let k = 0; k < 14; k++) rayG.appendChild(svg('path', { d: 'M0 0 L-46 -760 L46 -760 Z', fill: 'rgba(255,210,63,.07)', transform: `rotate(${k * 360 / 14})` }));
  gsap.set(rays, { autoAlpha: 0 });
  const futGlow = glow(back, { x: 1500, y: 470, r: 520, a: 0.55 }); gsap.set(futGlow, { autoAlpha: 0 });
  const coreGlow = glow(back, { x: 960, y: 470, r: 420, a: 0.72 }); gsap.set(coreGlow, { autoAlpha: 0 });
  const coreGlowC = glow(back, { x: 960, y: 470, r: 420, rgb: '255,90,78', a: 0.66 }); gsap.set(coreGlowC, { autoAlpha: 0 });
  const orbitS = svgLayer(back);
  const orbitRing = svg('ellipse', { cx: 960, cy: 470, rx: 215, ry: 132, fill: 'none', stroke: C.sun, 'stroke-width': 4, 'stroke-dasharray': '10 16', opacity: 0 }); orbitS.appendChild(orbitRing);
  const coreDisc = svg('g', { opacity: 0 }, [svg('circle', { cx: 960, cy: 470, r: 34, fill: SH.sunL }), svg('circle', { cx: 960, cy: 470, r: 22, fill: '#FFFFFF', opacity: 0.85 })]); orbitS.appendChild(coreDisc);
  const motes = Array.from({ length: 18 }, (_, k) => { const m = svg('circle', { r: 4 + (k % 3) * 2, fill: C.sun, opacity: 0 }); orbitS.appendChild(m); return m; });

  const hPast = label(mid, 'Past', { x: 300, y: 118, size: 48, color: C.cyan, cls: 't-mono' });
  const hFut = label(mid, 'Future', { x: 1500, y: 118, size: 48, color: C.cyan, cls: 't-mono' });
  hPast.style.textTransform = 'uppercase'; hFut.style.textTransform = 'uppercase'; hPast.style.letterSpacing = '.18em'; hFut.style.letterSpacing = '.18em';
  fx.in(tl, hPast, t9 - 0.05); fx.in(tl, hFut, t9 + 0.1);

  // three past scenes; each holds one piece (drawn on the piece layer above)
  const PCX = 300, PCW = 280, PCH = 170;
  const PAST = [{ kind: 'umbrella', y: 260 }, { kind: 'face', y: 470 }, { kind: 'cake', y: 680 }];
  const pastC = PAST.map((p, i) => {
    const c = card(mid, { x: PCX, y: p.y, w: PCW, h: PCH, fill: C.ink3, radius: 26, rim: 'rgba(170,185,255,.28)' }); c.style.overflow = 'hidden';
    const bg = svg('svg', { width: PCW, height: PCH, viewBox: `0 0 ${PCW} ${PCH}` }); bg.style.position = 'absolute'; c.appendChild(bg);
    const B = (t, a) => bg.appendChild(svg(t, a));
    if (i === 0) { B('rect', { x: 0, y: 96, width: PCW, height: 34, fill: SH.cyan }); B('path', { d: `M0 126 C70 116 160 134 ${PCW} 120 L${PCW} ${PCH} L0 ${PCH} Z`, fill: SH.sunL, opacity: 0.85 }); B('circle', { cx: 222, cy: 46, r: 22, fill: C.sun }); }
    if (i === 1) { B('rect', { x: 0, y: 130, width: PCW, height: 40, fill: C.line }); B('rect', { x: 206, y: 84, width: 12, height: 50, rx: 4, fill: SH.paper }); B('circle', { cx: 218, cy: 74, r: 34, fill: SH.cyan }); B('circle', { cx: 212, cy: 68, r: 34, fill: C.cyan }); }
    if (i === 2) { B('rect', { x: 0, y: 128, width: PCW, height: 42, fill: SH.paper, opacity: 0.9 }); B('line', { x1: 214, y1: 70, x2: 220, y2: 128, stroke: C.paper, 'stroke-width': 3 }); B('circle', { cx: 214, cy: 52, r: 24, fill: C.sun }); B('circle', { cx: 168, cy: 64, r: 18, fill: C.cyan }); B('line', { x1: 168, y1: 82, x2: 180, y2: 128, stroke: C.paper, 'stroke-width': 3 }); }
    const holeN = el('div', '', { position: 'absolute', left: '22px', top: '28px', width: '116px', height: '124px', borderRadius: '20px', border: `4px dashed ${C.mute}`, background: 'rgba(5,8,24,.45)' });
    c.appendChild(holeN); gsap.set(holeN, { autoAlpha: 0 });
    fx.in(tl, c, t9 - 0.1 + i * 0.1); c.holeN = holeN; return c;
  });
  const home = (i) => [PCX - PCW / 2 + 80, PAST[i].y + 6];

  // the future card
  const FX = 1500, FY = 470, FW = 440, FH = 400;
  const frame = el('div', '', { width: FW + 'px', height: FH + 'px', borderRadius: '36px', border: `6px dashed ${C.sun}` }); mid.appendChild(frame); place(frame, FX, FY); gsap.set(frame, { autoAlpha: 0 });
  const fut = card(mid, { x: FX, y: FY, w: FW, h: FH, fill: C.ink3, radius: 36, rim: 'rgba(255,227,138,.55)' }); fut.style.overflow = 'hidden';
  const fbg = svg('svg', { width: FW, height: FH, viewBox: `0 0 ${FW} ${FH}` }); fbg.style.position = 'absolute'; fut.appendChild(fbg);
  const FB = (t, a) => fbg.appendChild(svg(t, a));
  FB('rect', { x: 0, y: 236, width: FW, height: 50, fill: SH.cyan }); FB('path', { d: `M0 280 C120 266 300 292 ${FW} 274 L${FW} ${FH} L0 ${FH} Z`, fill: SH.sunL, opacity: 0.9 });
  FB('circle', { cx: 392, cy: 128, r: 25, fill: C.sun });
  FB('path', { d: `M-10 40 Q ${FW / 2} 92 ${FW + 10} 40`, fill: 'none', stroke: C.paper, 'stroke-width': 3, opacity: 0.8 });
  for (let k = 0; k < 9; k++) { const x = 18 + k * 48, yy = 40 + 52 * (1 - Math.pow((x - FW / 2) / (FW / 2 + 10), 2)) * 0.98 - 4; FB('path', { d: `M${x - 16} ${yy} L${x + 16} ${yy} L${x} ${yy + 34} Z`, fill: [C.sun, C.cyan, C.paper][k % 3] }); }
  gsap.set(fut, { autoAlpha: 0 });
  const party = label(mid, "Tomorrow's party", { x: FX, y: 712, size: 54, cls: 't-display', color: C.sun });
  const FT = [[FX - 118, FY + 24, 1.35], [FX + 116, FY + 50, 1.25], [FX + 4, FY + 112, 1.15]]; // umbrella, friend, cake

  // the "yesterday" card (coral, dashed)
  const YX = 560, YY = 470, YW = 360, YH = 300;
  const yest = el('div', '', { width: YW + 'px', height: YH + 'px', borderRadius: '32px', background: '#2A1D3C', border: `6px dashed ${C.coral}`, boxShadow: '0 34px 60px rgba(2,4,14,.5), 0 6px 0 rgba(2,4,14,.35)', overflow: 'hidden' });
  const ybg = svg('svg', { width: YW - 12, height: YH - 12, viewBox: `0 0 ${YW - 12} ${YH - 12}` }); ybg.style.position = 'absolute'; yest.appendChild(ybg);
  ybg.appendChild(svg('path', { d: `M0 206 C90 194 220 214 ${YW} 200 L${YW} ${YH} L0 ${YH} Z`, fill: 'rgba(255,143,133,.35)' }));
  ybg.appendChild(svg('circle', { cx: 290, cy: 62, r: 26, fill: 'rgba(255,143,133,.55)' }));
  mid.appendChild(yest); place(yest, 960, 470); gsap.set(yest, { autoAlpha: 0 });
  const YT = [[-96, 18, 1.1], [92, 10, 1.1], [0, 70, 1.0]]; // umbrella, friend, cake offsets from the card centre
  const yCopies = PAST.map((p, i) => { const ic = icon(p.kind, 110); const [dx, dy, s] = YT[i]; Object.assign(ic.style, { position: 'absolute', left: YW / 2 - 6 + dx - 55 + 'px', top: YH / 2 - 6 + dy - 55 + 'px', transform: `scale(${s})` }); yest.appendChild(ic); gsap.set(ic, { autoAlpha: 0 }); return ic; });

  // pieces (two sets: A makes tomorrow, B makes the false yesterday); positions are a pure function of t
  const pieceL = el('div', 'layer'); mid.appendChild(pieceL);
  const mkPiece = (kind) => { const d = el('div', 'abs', { width: '110px', height: '110px', transformOrigin: '55px 55px' }); d.appendChild(icon(kind, 110)); pieceL.appendChild(d); return d; };
  const OCX = 960, OCY = 470, ORX = 215, ORY = 132;
  const orbit = (i, T0) => (t) => { const a = i * TAU / 3 + 4.0 * (t - T0) - 1.2; return [OCX + ORX * Math.cos(a), OCY + ORY * Math.sin(a), 1.12 + 0.14 * Math.sin(a), 10 * Math.cos(a)]; };
  const at = (x, y, s = 1, r = 0) => () => [x, y, s, r];
  const track = (K) => (t) => {
    if (t <= K[0].t) return K[0].f(t);
    for (let k = 0; k < K.length - 1; k++) {
      const A = K[k], B = K[k + 1];
      if (t < B.t) { if (A.hold) return A.f(t); const p = io((t - A.t) / (B.t - A.t)); const a = A.f(A.t), b = B.f(B.t); return a.map((v, j) => lerp(v, b[j], p)); }
    }
    return K[K.length - 1].f(t);
  };
  const tTake = cue('v9:take') - 0.15, tRec = cue('v9:can#2') - 0.1, tLand = cue('v9:to') - 0.2;
  const tB = cue('v10:sometimes') - 0.25, tB2 = cue('v10:it') - 0.6, tB3 = cue('v10:recombines') - 0.35, tSwap = tB3 + 0.55;
  const tFly = cue('v10:a') - 0.05;
  const setA = PAST.map((p, i) => {
    const n = mkPiece(p.kind); const [hx, hy] = home(i); const lift = at(hx + 50, hy - 30, 1.12, [-8, 6, -5][i]);
    const tr = track([
      { t: tTake + i * 0.1, f: at(hx, hy) }, { t: tTake + 0.5 + i * 0.1, f: lift, hold: true },
      { t: tRec + i * 0.07, f: lift }, { t: tRec + 0.55 + i * 0.07, f: orbit(i, tRec), hold: true },
      { t: tLand + i * 0.1, f: orbit(i, tRec) }, { t: tLand + 0.6 + i * 0.1, f: at(...FT[i]) },
    ]);
    return { n, tr, in0: t9 - 0.1 + i * 0.1 };
  });
  const setB = PAST.map((p, i) => {
    const n = mkPiece(p.kind); const [hx, hy] = home(i); const lift = at(hx + 50, hy - 30, 1.12, [6, -7, 5][i]);
    const tr = track([
      { t: tB + i * 0.08, f: at(hx, hy) }, { t: tB + 0.45 + i * 0.08, f: lift, hold: true },
      { t: tB2 + i * 0.06, f: lift }, { t: tB2 + 0.5 + i * 0.06, f: orbit(i, tB2), hold: true },
      { t: tB3 + i * 0.05, f: orbit(i, tB2) }, { t: tB3 + 0.45 + i * 0.05, f: at(960 + YT[i][0], 470 + YT[i][1], YT[i][2]) },
    ]);
    return { n, tr, in0: cue('v9:yet') + 0.1 + i * 0.1 };
  });
  const tDim = cue('v10') + 0.2;
  ctx.onFrame((t) => {
    for (const P of setA) {
      const [x, y, s, r] = P.tr(t); const pin = prog(t, P.in0, P.in0 + 0.38);
      const k = pin < 1 ? 0.6 + 0.4 * ease.outBack(pin) : 1;
      P.n.style.transform = `translate(${(x - 55).toFixed(1)}px, ${(y - 55).toFixed(1)}px) scale(${(s * k).toFixed(4)}) rotate(${r.toFixed(2)}deg)`;
      P.n.style.opacity = (pin * (1 - 0.6 * prog(t, tDim, tDim + 0.5))).toFixed(3);
    }
    for (const P of setB) {
      const [x, y, s, r] = P.tr(t); const pin = prog(t, P.in0, P.in0 + 0.38);
      const k = pin < 1 ? 0.6 + 0.4 * ease.outBack(pin) : 1;
      P.n.style.transform = `translate(${(x - 55).toFixed(1)}px, ${(y - 55).toFixed(1)}px) scale(${(s * k).toFixed(4)}) rotate(${r.toFixed(2)}deg)`;
      P.n.style.opacity = (pin * (1 - prog(t, tSwap, tSwap + 0.12))).toFixed(3);
    }
    // machine light: ring, motes, rays
    const runA = clamp(prog(t, tRec - 0.1, tRec + 0.4)) * (1 - prog(t, tLand + 0.4, tLand + 0.9));
    const runB = clamp(prog(t, tB2 - 0.1, tB2 + 0.4)) * (1 - prog(t, tSwap - 0.1, tSwap + 0.3));
    const run = Math.max(runA, runB);
    orbitRing.setAttribute('opacity', (0.55 * run).toFixed(3));
    orbitRing.setAttribute('stroke-dashoffset', (-t * 60).toFixed(1));
    orbitRing.setAttribute('stroke', runB > runA ? C.coral : C.sun);
    coreDisc.setAttribute('opacity', (run * (0.85 + 0.15 * Math.sin(t * 9))).toFixed(3));
    coreDisc.firstChild.setAttribute('fill', runB > runA ? SH.coralL : SH.sunL);
    coreDisc.setAttribute('transform', `translate(960 470) scale(${(0.6 + 0.4 * run).toFixed(3)}) translate(-960 -470)`);
    motes.forEach((m, k) => {
      const a = k * TAU / 18 + t * (1.4 + (k % 4) * 0.25), rr = 1.25 + 0.25 * ((k * 7) % 5) / 5;
      m.setAttribute('cx', (OCX + ORX * rr * Math.cos(a)).toFixed(1)); m.setAttribute('cy', (OCY + ORY * rr * Math.sin(a)).toFixed(1));
      m.setAttribute('opacity', (run * (0.35 + 0.35 * Math.sin(a * 2 + k))).toFixed(3)); m.setAttribute('fill', runB > runA ? SH.coralL : SH.sunL);
    });
    rayG.setAttribute('transform', `translate(${FX} ${FY}) rotate(${(t * 6).toFixed(2)})`);
  });

  // v9 timeline
  lobe.lookTo(tl, t9, -1, -0.5);
  tl.to(lobe, { x: 1666, y: 818, duration: 1.2, ease: 'power3.inOut' }, t9 - 0.3);
  pastC.forEach((c, i) => tl.to(c.holeN, { autoAlpha: 1, duration: 0.2 }, tTake + 0.15 + i * 0.1));
  ctx.sfx('swish', tTake, { gain: 0.45 }); ctx.sfx('rise', tRec - 0.4, { gain: 0.45 });
  tl.to(coreGlow, { autoAlpha: 1, duration: 0.5 }, tRec - 0.1); tl.to(coreGlow, { autoAlpha: 0, duration: 0.6 }, tLand + 0.5);
  fx.fadeIn(tl, frame, tRec + 0.1, 0.35);
  lobe.lookTo(tl, tRec, -0.3, -0.6);
  tl.fromTo(fut, { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'back.out(1.6)', immediateRender: false }, tLand + 0.05);
  tl.to(frame, { autoAlpha: 0, duration: 0.3 }, tLand + 0.2);
  tl.fromTo(futGlow, { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 1.2, ease: 'power2.out', immediateRender: false }, tLand + 0.2);
  tl.to(rays, { autoAlpha: 1, duration: 1.0 }, tLand + 0.3);
  ctx.sfx('shimmer', tLand + 0.6, { gain: 0.6 }); ctx.sfx('thud', tLand + 0.62, { gain: 0.35 });
  fx.in(tl, party, tLand + 0.75);
  const tomorrow = keyPhrase(ui, 'Rehearsing *tomorrow*', { x: 960, y: 880, size: 88 });
  fx.in(tl, tomorrow, cue('v9:rehearse') - 0.1);
  lobe.lookTo(tl, tLand + 0.2, 0.2, -0.9); lobe.surprise(tl, tLand + 0.65, 0.7);
  pastC.forEach((c, i) => tl.to(c.holeN, { autoAlpha: 0, duration: 0.25 }, setB[i].in0 + 0.1));

  // v10: once more, and it lands on the past side
  fx.out(tl, tomorrow, cue('v10') - 0.15);
  tl.to([fut, party], { opacity: 0.4, duration: 0.5 }, tDim); tl.to([futGlow, rays], { opacity: 0.35, duration: 0.6 }, tDim);
  lobe.lookTo(tl, tB - 0.1, -1, -0.4);
  pastC.forEach((c, i) => tl.to(c.holeN, { autoAlpha: 1, duration: 0.2 }, tB + 0.1 + i * 0.08));
  ctx.sfx('swish', tB, { gain: 0.4 });
  tl.to(coreGlowC, { autoAlpha: 1, duration: 0.4 }, tB2 - 0.1); tl.to(coreGlowC, { autoAlpha: 0, duration: 0.5 }, tSwap + 0.1);
  lobe.lookTo(tl, tB2, -0.4, -0.6);
  tl.fromTo(yest, { autoAlpha: 0, scale: 0.75 }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(1.6)', immediateRender: false }, tB3 + 0.05);
  yCopies.forEach((c) => tl.to(c, { autoAlpha: 1, duration: 0.1 }, tSwap - 0.02));
  ctx.sfx('pop', tB3 + 0.4, { gain: 0.45 });
  tl.to(yest, { x: YX, y: YY, rotation: -5, duration: 0.7, ease: 'power3.inOut' }, tFly);
  ctx.sfx('whoosh', tFly, { gain: 0.5 }); ctx.sfx('thud', tFly + 0.62, { gain: 0.5 });
  tl.to(pastC, { opacity: 0.45, duration: 0.5 }, tFly + 0.4);
  const yKey = keyPhrase(ui, 'A yesterday that _never_ happened', { x: 960, y: 880, size: 80 });
  fx.in(tl, yKey, cue('v10:yesterday') - 0.05);
  tl.to(lobe, { x: 1010, y: 650, scale: 0.55, duration: 0.8, ease: 'power3.inOut' }, tFly + 0.3);
  lobe.lookTo(tl, tFly + 0.3, -1, -0.3, 0.4);
  lobe.surprise(tl, cue('v10:never') - 0.05, 0.9);
  lobe.squint(tl, cue('v10:either'), 0.9, 0.3);
}
