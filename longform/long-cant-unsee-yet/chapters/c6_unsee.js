// Chapter 6: the ending. z1 eye + ear + memory feed Lobe ("builds it"); z2 a friend in the dark, a word in a noisy room;
// z3 a good guess is kept: "You can't unsee it"; z3b blobs, whistles, knocks unchanged, the new part was in you.
// z4: still panel, picture A two-tone returns centred (580, 140) by a 0.6 s fade; zhold: nothing moves.
// z5 "ELEPHANT" beside it; z6 the colour postcard from the break as a small inset; z7 a sun arrow toward the trunk;
// z8 only the picture, and "WHAT IS THIS?" back at the very end (echo of frame 0).
import { C, el, svg } from '/engine/js/core.js';
import { background, headline, label, keyPhrase, Lobe, fx, stamp, stageColors, stageProgress, figure, svgLayer, arrow } from '/engine/js/kit.js';
import { drawTwoTone, drawColour } from './lib/twotone.js';
import { SWS } from './lib/sws_tracks.js';

const SHADE = '#CFC9BC';

function picCard(parent, x, y, { rotate = 0 } = {}) {
  const wrap = el('div', 'abs', { left: x - 6 + 'px', top: y - 6 + 'px', width: '772px', height: '772px', background: SHADE, borderRadius: '12px',
    boxShadow: '0 34px 60px rgba(2,4,14,.5), 0 6px 0 rgba(2,4,14,.35)' });
  const cv = document.createElement('canvas'); cv.width = 760; cv.height = 760;
  Object.assign(cv.style, { position: 'absolute', left: '6px', top: '6px', display: 'block', borderRadius: '6px' });
  wrap.appendChild(cv); parent.appendChild(wrap);
  gsap.set(wrap, { transformOrigin: '50% 50%', rotation: rotate });
  return { wrap, g: cv.getContext('2d') };
}
function iconSvg(parent, x, y, size, children) {
  const s = svg('svg', { width: size, height: size, viewBox: '0 0 200 200' }); s.style.overflow = 'visible';
  for (const c of children) s.appendChild(c);
  const w = el('div', 'abs', { width: size + 'px', height: size + 'px' }); w.appendChild(s); parent.appendChild(w);
  gsap.set(w, { x: x - size / 2, y: y - size / 2, transformOrigin: '50% 50%' });
  return w;
}
function tile(parent, x, y, s = 260) {
  const n = el('div', 'abs', { width: s + 'px', height: s + 'px', borderRadius: '30px', background: C.ink3, boxShadow: '0 30px 50px rgba(2,4,14,.5), inset 3px 3px 0 rgba(120,140,255,.35)' });
  parent.appendChild(n); gsap.set(n, { x: x - s / 2, y: y - s / 2, transformOrigin: '50% 50%' }); return n;
}
const eyeIcon = () => [
  svg('path', { d: 'M14 100 C50 46 150 46 186 100 C150 154 50 154 14 100 Z', fill: C.paper }),
  svg('circle', { cx: 100, cy: 100, r: 38, fill: C.cyan }),
  svg('circle', { cx: 100, cy: 100, r: 19, fill: C.ink }),
  svg('circle', { cx: 110, cy: 90, r: 7, fill: C.paper }),
  svg('path', { d: 'M40 132 C70 150 130 150 160 132', fill: 'none', stroke: 'rgba(2,4,14,.22)', 'stroke-width': 8, 'stroke-linecap': 'round' }),
];
const earIcon = () => [svg('g', { transform: 'translate(-6 8) scale(0.88)' }, [
  svg('path', { d: 'M96 26 C50 26 34 64 38 98 C41 124 62 134 66 154 C70 176 92 182 106 172 C116 165 114 148 122 138 C142 114 156 94 152 68 C147 42 126 26 96 26 Z', fill: C.paper }),
  svg('path', { d: 'M74 92 C70 66 88 52 106 56 C124 60 130 80 120 96 C112 108 98 106 96 120', fill: 'none', stroke: SHADE, 'stroke-width': 11, 'stroke-linecap': 'round' }),
  ...[0, 1, 2].map((i) => svg('path', { d: `M${168 + i * 16} ${70 - i * 12} C${186 + i * 20} ${92} ${186 + i * 20} ${118} ${168 + i * 16} ${140 + i * 12}`, fill: 'none', stroke: C.sun, 'stroke-width': 9, 'stroke-linecap': 'round', opacity: 1 - i * 0.25 })),
])];
const shelfIcon = () => {
  const books = [[22, 40, 26, C.cyan], [50, 52, 22, C.coral], [74, 30, 30, C.sun], [106, 46, 22, C.cyan], [130, 58, 20, C.paper]];
  return [
    ...books.map(([x, top, w, c]) => svg('rect', { x, y: top, width: w, height: 112 - top, rx: 4, fill: c })),
    svg('rect', { x: 154, y: 72, width: 34, height: 40, rx: 4, fill: SHADE }),
    svg('rect', { x: 8, y: 112, width: 184, height: 14, rx: 4, fill: SHADE }),
    svg('rect', { x: 26, y: 132, width: 40, height: 44, rx: 5, fill: C.mute }),
    svg('rect', { x: 72, y: 140, width: 56, height: 36, rx: 5, fill: C.paper, opacity: 0.85 }),
    svg('rect', { x: 134, y: 132, width: 40, height: 44, rx: 5, fill: C.mute }),
    svg('rect', { x: 8, y: 176, width: 184, height: 14, rx: 4, fill: SHADE }),
  ];
};
const knockIcon = () => [
  svg('rect', { x: 18, y: 150, width: 164, height: 22, rx: 6, fill: SHADE }),
  svg('rect', { x: 18, y: 168, width: 164, height: 10, rx: 4, fill: 'rgba(2,4,14,.35)' }),
  svg('path', { d: 'M62 146 C58 118 66 96 92 94 L132 94 C148 94 154 108 150 122 L144 146 Z', fill: C.paper }),
  svg('path', { d: 'M70 146 L76 128 M92 146 L96 126 M114 146 L116 126', stroke: SHADE, 'stroke-width': 6, 'stroke-linecap': 'round' }),
  svg('path', { d: 'M30 140 C22 134 18 124 20 114 M170 140 C178 134 182 124 180 114', stroke: C.sun, 'stroke-width': 7, 'stroke-linecap': 'round', fill: 'none' }),
  svg('path', { d: 'M10 128 C4 118 4 104 10 94 M190 128 C196 118 196 104 190 94', stroke: C.sun, 'stroke-width': 6, 'stroke-linecap': 'round', fill: 'none', opacity: 0.6 }),
];
const lockIcon = () => [
  svg('path', { d: 'M62 92 L62 66 C62 40 80 26 100 26 C120 26 138 40 138 66 L138 92', fill: 'none', stroke: SHADE, 'stroke-width': 18, 'stroke-linecap': 'round' }),
  svg('rect', { x: 40, y: 88, width: 120, height: 96, rx: 16, fill: C.coral }),
  svg('rect', { x: 40, y: 160, width: 120, height: 24, rx: 10, fill: '#C93A31' }),
  svg('circle', { cx: 100, cy: 128, r: 14, fill: C.ink }), svg('rect', { x: 94, y: 128, width: 12, height: 30, rx: 5, fill: C.ink }),
];

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const calm = ctx.layer('calm', 5), pic = ctx.layer('pic', 8), world = ctx.layer('world', 10), ui = ctx.layer('ui', 20);
  for (const l of [calm, pic, world, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const Z2 = cue('z2'), Z3 = cue('z3'), Z3B = cue('z3b'), Z4 = cue('z4'), Z6 = cue('z6'), Z7 = cue('z7'), Z8 = cue('z8');

  // ------------------------------------------------------------ z1: eyes, ears and memory feed Lobe
  const lobe = Lobe(world, { x: 1240, y: 520, size: 320 }); lobe.idle(ctx, { amp: 8 }); lobe.look(-0.6, 0);
  fx.in(tl, lobe, cue('z1:So') - 0.25); ctx.sfx('pop', cue('z1:So') - 0.2, { gain: 0.4 });
  lobe.blink(tl, cue('z1:shares'));
  const eye = iconSvg(world, 470, 250, 190, eyeIcon()), ear = iconSvg(world, 470, 520, 190, earIcon()), shelf = iconSvg(world, 470, 800, 200, shelfIcon());
  fx.in(tl, eye, cue('z1:see') - 0.15); ctx.sfx('pop', cue('z1:see') - 0.1, { gain: 0.4, pitch: 2 });
  fx.in(tl, ear, cue('z1:hear') - 0.15); ctx.sfx('pop', cue('z1:hear') - 0.1, { gain: 0.4, pitch: 4 });
  lobe.lookTo(tl, cue('z1:see') - 0.1, -0.9, -0.5); lobe.lookTo(tl, cue('z1:hear') - 0.1, -0.95, 0);
  const rec = stamp(world, 'Not a recording', { x: 1240, y: 170, size: 72, color: C.coral, rotate: -5 });
  fx.stamp(tl, rec, cue('z1:recording') - 0.1); ctx.sfx('thud', cue('z1:recording') + 0.08, { gain: 0.45 });
  fx.out(tl, rec, cue('z1:builds') - 0.35);
  lobe.lookTo(tl, cue('z1:Your') - 0.1, 0, 0);
  const builds = keyPhrase(world, '*Builds* it', { x: 1240, y: 830, size: 96 });
  fx.in(tl, builds, cue('z1:builds') - 0.15); ctx.sfx('pop', cue('z1:builds') - 0.1, { gain: 0.4, pitch: 3 });
  const arr = svgLayer(world);
  const a1 = arrow(arr, 590, 260, 1050, 440, { color: C.cyan, width: 9, bend: 0.12 });
  const a2 = arrow(arr, 590, 520, 1050, 530, { color: C.cyan, width: 9, bend: 0.05 });
  const a3 = arrow(arr, 600, 790, 1060, 630, { color: C.coral, width: 9, bend: -0.12 });
  for (const a of [a1, a2, a3]) gsap.set(a, { autoAlpha: 0 });
  const drawA = (a, at) => { tl.set(a, { autoAlpha: 1 }, at); fx.draw(tl, a.path, at, 0.45); fx.fadeIn(tl, a.head, at + 0.35, 0.12); };
  drawA(a1, cue('z1:eyes') - 0.2); drawA(a2, cue('z1:ears') - 0.15);
  ctx.sfx('swish', cue('z1:eyes') - 0.2, { gain: 0.35 });
  fx.in(tl, shelf, cue('z1:everything') - 0.2); ctx.sfx('pop', cue('z1:everything') - 0.15, { gain: 0.4 });
  lobe.lookTo(tl, cue('z1:everything'), -0.9, 0.6);
  drawA(a3, cue('z1:already') - 0.15);
  lobe.lookTo(tl, cue('z1:knows'), 0, 0); lobe.blink(tl, cue('z1:knows') + 0.3);
  for (const n of [eye, ear, shelf, arr, builds]) fx.out(tl, n, Z2 - 0.3);

  // ------------------------------------------------------------ z2: fast — a friend in the dark, a word in a noisy room
  tl.to(lobe, { x: 960, y: 250, scale: 0.62, duration: 0.7, ease: 'power3.inOut' }, Z2 - 0.25);
  const fast = headline(world, '*Fast*', { x: 960, y: 610, size: 220, width: 900 });
  fx.in(tl, fast, cue('z2:fast') - 0.15); ctx.sfx('whoosh', cue('z2:fast') - 0.2, { gain: 0.4 });
  tl.to(fast, { x: '+=40', duration: 0.5, ease: 'power2.out' }, cue('z2:fast'));
  fx.out(tl, fast, cue('z2:recognize') - 0.35);
  lobe.surprise(tl, cue('z2:fast'), 0.5);
  // dark street card
  const CW = 640, CH = 380, CY = 640;
  const dark = el('div', 'abs', { width: CW + 'px', height: CH + 'px', borderRadius: '30px', overflow: 'hidden', background: 'radial-gradient(420px 300px at 30% 20%, #1A2148 0%, #070B1C 70%)', boxShadow: '0 30px 50px rgba(2,4,14,.5), inset 3px 3px 0 rgba(120,140,255,.3)' });
  world.appendChild(dark); gsap.set(dark, { x: 600 - CW / 2, y: CY - CH / 2 });
  dark.append(
    el('div', 'abs', { left: '150px', top: '60px', width: '14px', height: '320px', background: '#2A3468' }),
    el('div', 'abs', { left: '120px', top: '50px', width: '74px', height: '20px', borderRadius: '10px', background: '#3A4580' }),
    el('div', 'abs', { left: '40px', top: '70px', width: '240px', height: '310px', background: 'linear-gradient(rgba(255,210,63,.20), rgba(255,210,63,0))', clipPath: 'polygon(40% 0, 60% 0, 100% 100%, 0 100%)' }),
    el('div', 'abs', { left: 0, top: '340px', width: CW + 'px', height: '40px', background: '#0D1230' }));
  const fr = figure(dark, { x: 430, y: 250, size: 170, color: '#4A5486' });
  const frRing = el('div', 'abs', { width: '210px', height: '210px', borderRadius: '50%', border: `7px solid ${C.sun}` });
  dark.appendChild(frRing); gsap.set(frRing, { x: 430 - 105, y: 245 - 105, autoAlpha: 0 });
  const lDark = label(world, 'IN THE DARK', { x: 600, y: 885, size: 48, color: C.cyan, cls: 't-mono' });
  fx.in(tl, dark, cue('z2:friend') - 0.45); fx.in(tl, lDark, cue('z2:friend') - 0.35); ctx.sfx('swish', cue('z2:friend') - 0.45, { gain: 0.35 });
  tl.to(frRing, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'back.out(2)' }, cue('z2:dark') - 0.1);
  tl.to(fr.querySelectorAll('path, circle'), { attr: { fill: C.paper }, duration: 0.35 }, cue('z2:dark') - 0.1);
  ctx.sfx('ding', cue('z2:dark'), { gain: 0.35 });
  lobe.lookTo(tl, cue('z2:friend') - 0.2, -0.7, 0.8);
  // noisy room card: many muddled bubbles, one clear
  const noisy = el('div', 'abs', { width: CW + 'px', height: CH + 'px', borderRadius: '30px', overflow: 'hidden', background: C.ink3, boxShadow: '0 30px 50px rgba(2,4,14,.5), inset 3px 3px 0 rgba(120,140,255,.35)' });
  world.appendChild(noisy); gsap.set(noisy, { x: 1320 - CW / 2, y: CY - CH / 2 });
  const R = ctx.rng('noise');
  const nsv = svg('svg', { width: CW, height: CH, viewBox: `0 0 ${CW} ${CH}` }); noisy.appendChild(nsv);
  const spots = [[90, 80], [250, 60], [520, 90], [110, 250], [560, 260], [400, 300], [210, 320], [470, 190]];
  for (const [x, y] of spots) {
    nsv.appendChild(svg('rect', { x: x - 70, y: y - 34, width: 140, height: 68, rx: 30, fill: 'rgba(141,148,184,.28)' }));
    for (let k = 0; k < 3; k++) nsv.appendChild(svg('path', { d: `M${x - 50} ${y - 10 + k * 10} q 12 ${-8 + R() * 16} 24 0 t 24 0 t 24 0 t 24 0`, fill: 'none', stroke: 'rgba(141,148,184,.5)', 'stroke-width': 4 }));
  }
  const clear = svg('g', {}, [
    svg('rect', { x: 220, y: 130, width: 200, height: 100, rx: 40, fill: C.paper }),
    svg('path', { d: 'M260 226 L250 262 L292 228 Z', fill: C.paper }),
    svg('rect', { x: 262, y: 168, width: 116, height: 24, rx: 12, fill: C.sun }),
  ]);
  nsv.appendChild(clear); gsap.set(clear, { transformOrigin: '320px 180px', scale: 0, opacity: 0 });
  const lNoise = label(world, 'NOISY ROOM', { x: 1320, y: 885, size: 48, color: C.cyan, cls: 't-mono' });
  fx.in(tl, noisy, cue('z2:and') - 0.3); fx.in(tl, lNoise, cue('z2:and') - 0.2); ctx.sfx('swish', cue('z2:and') - 0.3, { gain: 0.35 });
  tl.to(clear, { scale: 1, opacity: 1, duration: 0.35, ease: 'back.out(2)' }, cue('z2:word') - 0.1); ctx.sfx('pop', cue('z2:word'), { gain: 0.4 });
  lobe.lookTo(tl, cue('z2:word') - 0.2, 0.7, 0.8);
  for (const n of [dark, noisy, lDark, lNoise]) fx.out(tl, n, Z3 - 0.3);

  // ------------------------------------------------------------ z3: a good guess is kept
  tl.to(lobe, { x: 620, y: 500, scale: 1, duration: 0.7, ease: 'power3.inOut' }, Z3 - 0.25);
  lobe.lookTo(tl, Z3 + 0.3, 0.9, -0.1);
  const guess = el('div', 't-display abs', { fontSize: '96px', color: C.ink, background: C.sun, borderRadius: '28px', padding: '24px 48px 12px', whiteSpace: 'nowrap', boxShadow: '0 20px 34px rgba(2,4,14,.45), inset 4px 4px 0 #FFE38A' }, 'Guess');
  world.appendChild(guess); gsap.set(guess, { x: 1180, y: 420, xPercent: -50, yPercent: -50 });
  fx.in(tl, guess, cue('z3:good') - 0.15); ctx.sfx('pop', cue('z3:good') - 0.1, { gain: 0.45 });
  const lock = iconSvg(world, 1420, 420, 150, lockIcon());
  fx.in(tl, lock, cue('z3:back') - 0.15); ctx.sfx('thud', cue('z3:back'), { gain: 0.45 });
  lobe.squint(tl, cue('z3:back'), 0.5, 0.35);
  fx.out(tl, guess, cue("z3:That's") - 0.25); fx.out(tl, lock, cue("z3:That's") - 0.25);
  const unsee = headline(world, "You can't\n*unsee* it", { x: 1270, y: 470, size: 170, width: 900 });
  fx.words(tl, unsee, cue("z3:can't") - 0.25, { stagger: 0.1 }); ctx.sfx('pop', cue('z3:unsee') - 0.1, { gain: 0.5, pitch: 3 });
  lobe.surprise(tl, cue('z3:unsee'), 0.8);
  fx.out(tl, unsee, Z3B - 0.15);

  // ------------------------------------------------------------ z3b: not a flaw; same blobs, whistles, knocks; the new part was in you
  const flaw = stamp(world, 'Flaw', { x: 1270, y: 360, size: 130, color: C.coral, rotate: -6 });
  fx.stamp(tl, flaw, cue('z3b:not') - 0.05); ctx.sfx('thud', cue('z3b:not') + 0.12, { gain: 0.45 });
  const strike = el('div', 'abs', { width: '420px', height: '16px', borderRadius: '8px', background: C.paper, transformOrigin: '0 50%' });
  world.appendChild(strike); gsap.set(strike, { x: 1270 - 210, y: 352, rotation: -6, scaleX: 0, autoAlpha: 0 });
  tl.to(strike, { autoAlpha: 1, scaleX: 1, duration: 0.25, ease: 'power2.out' }, cue('z3b:flaw') + 0.05); ctx.sfx('swish', cue('z3b:flaw'), { gain: 0.35 });
  const how = headline(world, 'How *seeing*\nworks', { x: 1270, y: 640, size: 120, width: 900 });
  fx.words(tl, how, cue('z3b:how') - 0.2, { stagger: 0.1 });
  lobe.lookTo(tl, cue('z3b:flaw'), 0.9, -0.4); lobe.lookTo(tl, cue('z3b:how'), 0.9, 0.3);
  const T3 = cue('z3b:The') - 0.3;
  for (const n of [flaw, strike, how]) fx.out(tl, n, T3);
  tl.to(lobe, { x: 960, y: 770, scale: 0.72, duration: 0.7, ease: 'power3.inOut' }, T3);
  lobe.lookTo(tl, T3 + 0.4, 0, -0.9);
  const TX = [560, 960, 1360], TY = 300;
  // blobs: picture B two-tone, small
  const tb = tile(world, TX[0], TY);
  const Bc = picCard(tb, 130 - 380, 130 - 380); drawTwoTone(Bc.g, 'B', { x: 0, y: 0, size: 760 }); gsap.set(Bc.wrap, { scale: 0.27 });
  // whistles: the three tone lines
  const tw = tile(world, TX[1], TY);
  const cv = document.createElement('canvas'); cv.width = 260; cv.height = 260; cv.className = 'abs'; tw.appendChild(cv);
  { const g = cv.getContext('2d'); const cols = [C.sun, C.coral, C.cyan]; const fy = (f) => 230 - (f - 150) / (3400 - 150) * 200;
    g.lineCap = 'round';
    for (let k = 0; k < 3; k++) for (let i = 1; i < SWS.t.length; i++) {
      const a = SWS.a[k][i]; if (a < 0.03) continue;
      g.strokeStyle = cols[k]; g.lineWidth = 2 + 8 * a;
      g.beginPath(); g.moveTo(25 + (i - 1) / (SWS.t.length - 1) * 210, fy(SWS.f[k][i - 1])); g.lineTo(25 + i / (SWS.t.length - 1) * 210, fy(SWS.f[k][i])); g.stroke();
    } }
  // knocks
  const tk = tile(world, TX[2], TY); iconSvg(tk, 130, 130, 200, knockIcon());
  const sames = [];
  [[tb, 'z3b:blobs', 'z3b:change'], [tw, 'z3b:whistles', 'z3b:change#2'], [tk, 'z3b:knocks', 'z3b:change#3']].forEach(([t, w, ch], i) => {
    fx.in(tl, t, cue(w) - 0.15); ctx.sfx('pop', cue(w) - 0.1, { gain: 0.4, pitch: i * 2 });
    const s = label(world, 'SAME', { x: TX[i], y: TY + 185, size: 52, color: C.cyan, cls: 't-mono' });
    fx.in(tl, s, cue(ch) - 0.1); sames.push(s);
    lobe.lookTo(tl, cue(w) - 0.1, (i - 1) * 0.8, -0.9);
  });
  const TA = cue('z3b:Every') - 0.15;
  sames.forEach((s) => fx.out(tl, s, TA - 0.1));
  const arr2 = svgLayer(world);
  const b1 = arrow(arr2, 600, 450, 850, 700, { color: C.sun, width: 9, bend: 0.1 });
  const b2 = arrow(arr2, 960, 450, 960, 620, { color: C.sun, width: 9, bend: 0 });
  const b3 = arrow(arr2, 1320, 450, 1070, 700, { color: C.sun, width: 9, bend: -0.1 });
  [b1, b2, b3].forEach((a, i) => { gsap.set(a, { autoAlpha: 0 }); tl.set(a, { autoAlpha: 1 }, TA + i * 0.1); fx.draw(tl, a.path, TA + i * 0.1, 0.4); fx.fadeIn(tl, a.head, TA + i * 0.1 + 0.3, 0.1); });
  ctx.sfx('swish', TA, { gain: 0.35 });
  lobe.lookTo(tl, TA + 0.3, 0, 0);
  const inYou = keyPhrase(world, 'In *you*', { x: 1420, y: 790, size: 110 });
  fx.in(tl, inYou, cue('z3b:you') - 0.2); ctx.sfx('ding', cue('z3b:you'), { gain: 0.4 });
  lobe.surprise(tl, cue('z3b:you'), 0.4);
  for (const n of [tb, tw, tk, arr2, inYou, lobe]) fx.out(tl, n, Z4 - 0.35);

  // ------------------------------------------------------------ z4: still panel; picture A returns, centred
  const PIN = Z4 - 0.3;
  const sc = stageColors(stageProgress(ctx, ctx.T0 + PIN));
  const still = el('div', 'layer', { background: `radial-gradient(1500px 1000px at 50% 42%, ${sc.ink3} 0%, ${sc.ink2} 40%, ${sc.ink} 80%)` });
  still.appendChild(el('div', 'layer', { background: `radial-gradient(95% 95% at 50% 46%, transparent 52%, color-mix(in srgb, ${sc.ink0} 78%, transparent) 100%)` }));
  calm.appendChild(still); gsap.set(still, { autoAlpha: 0 });
  tl.to(still, { autoAlpha: 1, duration: 0.7, ease: 'none' }, PIN);
  const A = picCard(pic, 580, 140); drawTwoTone(A.g, 'A', { x: 0, y: 0, size: 760 });
  gsap.set(A.wrap, { autoAlpha: 0 });
  tl.to(A.wrap, { autoAlpha: 1, duration: 0.6, ease: 'none' }, cue('z4:first') - 0.1);

  // ------------------------------------------------------------ z5: ELEPHANT beside it
  const RX = 1590;
  const lEl = label(ui, 'ELEPHANT', { x: RX, y: 400, size: 72, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lEl, cue('z5:elephant') - 0.12); ctx.sfx('ding', cue('z5:elephant'), { gain: 0.4 });
  const lTr = label(ui, 'trunk down', { x: RX, y: 500, size: 52, color: C.paper, cls: 't-body' });
  const lFa = label(ui, 'facing left', { x: RX, y: 570, size: 52, color: C.paper, cls: 't-body' });
  fx.in(tl, lTr, cue('z5:Trunk') - 0.1); fx.in(tl, lFa, cue('z5:facing') - 0.1);
  for (const n of [lEl, lTr, lFa]) fx.out(tl, n, Z6 - 0.3);

  // ------------------------------------------------------------ z6: you did see it — the colour postcard from the break
  const did = headline(ui, 'You *did*\nsee it', { x: RX, y: 450, size: 110, width: 460 });
  fx.words(tl, did, cue('z6:did') - 0.2, { stagger: 0.1 }); fx.out(tl, did, cue('z6:During') - 0.2);
  const brk = label(ui, 'THE BREAK', { x: RX, y: 470, size: 56, color: C.cyan, cls: 't-mono' });
  fx.in(tl, brk, cue('z6:break') - 0.15); fx.out(tl, brk, cue('z6:color') - 0.4);
  const ins = picCard(ui, RX - 380, 430 - 380, { rotate: -2 }); drawColour(ins.g, 'A', { x: 0, y: 0, size: 760 });
  gsap.set(ins.wrap, { scale: 0.38 });
  fx.in(tl, ins.wrap, cue('z6:color') - 0.2, { from: 0.85, y: 20 }); ctx.sfx('swish', cue('z6:color') - 0.2, { gain: 0.35 });
  const one = keyPhrase(ui, 'One *look*', { x: RX, y: 690, size: 84 });
  fx.in(tl, one, cue('z6:One') - 0.12);
  const mon = label(ui, 'can last months', { x: RX, y: 800, size: 52, color: C.paper, cls: 't-body' });
  fx.in(tl, mon, cue('z6:last') - 0.12);
  for (const n of [ins.wrap, one, mon]) fx.out(tl, n, Z7 - 0.3);

  // ------------------------------------------------------------ z7: a sun arrow toward the trunk (from the left, outside the picture)
  const aL = svgLayer(ui);
  const ta = arrow(aL, 190, 760, 548, 560, { color: C.sun, width: 12, bend: -0.2 });
  gsap.set(ta, { autoAlpha: 0 });
  const TT = cue('z7:trunk') - 0.25;
  tl.set(ta, { autoAlpha: 1 }, TT); fx.draw(tl, ta.path, TT, 0.4); fx.fadeIn(tl, ta.head, TT + 0.3, 0.1);
  ctx.sfx('swish', TT, { gain: 0.35 });
  const lTrunk = label(ui, 'TRUNK', { x: 290, y: 470, size: 56, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lTrunk, TT + 0.1);
  fx.fadeOut(tl, aL, Z8 - 0.35, 0.25); fx.out(tl, lTrunk, Z8 - 0.35);

  // ------------------------------------------------------------ z8: only the picture; the frame-0 question returns at the very end
  const wh = headline(ui, 'What is\n*this*?', { x: 335, y: 520, size: 120, width: 460, align: 'left' });
  fx.words(tl, wh, cue("z8:can't") - 0.1, { stagger: 0.1 }); ctx.sfx('pop', cue("z8:can't"), { gain: 0.4 });
}
