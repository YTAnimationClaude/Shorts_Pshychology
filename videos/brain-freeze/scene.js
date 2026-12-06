// Brain freeze: cold on the roof of the mouth, pain in the forehead (referred pain along the trigeminal nerve).
// Format "why-you". The head is a faceless flat profile (the channel draws no faces). No references on screen.
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook      frame 0: "ONE BIG BITE OF ICE CREAM" + a flat profile head facing right, an ice cream cone at its
//              mouth, frost sparkles. On "bite" the cone lunges in, a bite goes out of the scoop, the palate turns
//              cyan. "THEN YOUR FOREHEAD SCREAMS": a coral pain burst on the forehead, the head shakes.
//  2 stab      the burst throbs on "sharp" / "stabbing"; rings on "brow".
//  3 why       "SO WHY YOUR FOREHEAD, OF ALL PLACES?" (captions off); the cone leaves; Lobe pops in inside the head
//              (it is "your brain") and squints at the forehead.
//  4 name      kicker "IT'S CALLED" + "BRAIN FREEZE" (captions off), frost shimmer.
//  5 nofore    the burst fades; dashed ring on the forehead + "NO COLD HERE".
//  6 cold      rings at the palate + "COLD HERE" (cyan).
//  7 nerve     a nerve draws from the palate to a hub by the ear, then up to Lobe; cyan signals travel it;
//              kicker "THE TRIGEMINAL NERVE".
//  8 face      a second branch draws from the hub to the forehead (and one to the cheek); rings on "forehead".
//  9 mixup     kicker "ONE LEADING IDEA"; a cyan signal (mouth) and a pale one (forehead) meet on the shared trunk,
//              which glows; Lobe squints; on "wrong address" a coral arrow from Lobe to the forehead, burst returns.
// 10 referred  kicker "IT'S CALLED" + "REFERRED PAIN" (captions off).
// 11 else      a yellow arrow from the mouth round to the forehead; "COLD HERE" / "FELT HERE".
// 12 study     head out; kicker "IN ONE STUDY", 145 counts up; two rows of 8 figures, FAST EATERS (2 coral) and
//              SLOW EATERS (1 coral); "2X" on "twice"; Lobe watches from the bottom left.
// 13 loop      head back, palate cyan on "cold", burst on "blame"; on "All from just" the whole cone and the
//              headline return: the last frame equals frame 0.
import { background, headline, label, kicker, fx, canvas, Lobe, figure, bigNumber, arrow, place, C, svg, clamp } from '/engine/js/kit.js';

export const tail = 0.35;
export const thumbAt = 0;
export const thumb = { line: 'WHY YOUR FOREHEAD\n*SCREAMS*' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const HEADC = '#3E4B8C', HAIR = '#5468FF', EARC = '#33407A', NERVE = '#8D94B8';
const HX = 430, HY = 790, HS = 1.5;
const A = (lx, ly) => [HX + lx * HS, HY + ly * HS];       // head-local -> stage px

// local head coords (facing right): ear (-25, 20), mouth (170, 96), forehead (120, -100), hub (25, 5)
const HEAD_D = 'M-150 -40 C-150 -200 20 -240 110 -150 C150 -110 160 -60 160 -20 L195 40 L165 62 L170 96 L160 128 C150 172 112 190 70 190 L40 200 L40 290 L-110 290 L-100 150 C-150 100 -155 40 -150 -40 Z';
const P_PALATE = 'M44 86 Q100 60 166 80';
const P_IN = 'M100 74 C70 60 45 30 25 5';                  // palate -> hub
const P_UP = 'M25 5 C20 -20 0 -40 -28 -58';                // hub -> brain (the shared trunk)
const P_FORE = 'M25 5 C60 -20 95 -60 120 -100';            // hub -> forehead
const P_CHEEK = 'M25 5 C70 12 105 22 136 30';              // hub -> cheek
const FORE = [120, -100], PAL = [104, 72], HUB = [25, 5];
const CONE = { x: 806, y: 922, rot: -18 };

function box(parent, w, h, x, y, vb = null) {
  const s = svg('svg', { width: w, height: h, viewBox: vb || `${-w / 2} ${-h / 2} ${w} ${h}` });
  s.style.overflow = 'visible';
  parent.appendChild(s); place(s, x, y);
  return s;
}
function star(n, r1, r2) {
  const p = [];
  for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2, r = i % 2 ? r2 : r1; p.push(`${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`); }
  return 'M' + p.join(' L') + ' Z';
}
function ringAt(root, x, y, color = C.sun) {
  const c = svg('circle', { cx: x, cy: y, r: 20, fill: 'none', stroke: color, 'stroke-width': 7, opacity: 0 });
  root.appendChild(c); return c;
}
function ringPulse(tl, c, at, { r1 = 30, r2 = 110, dur = 0.55 } = {}) {
  tl.fromTo(c, { attr: { r: r1 }, opacity: 0.95 }, { attr: { r: r2 }, opacity: 0, duration: dur, ease: 'power2.out', immediateRender: false }, at);
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const M = ctx.layer('mid', 15);
  const over = canvas(ctx.layer('overlay', 20));
  const T = ctx.layer('text', 25);

  // ---------------------------------------------------------- the head (frame 0)
  const head = box(L, 700 * HS, 760 * HS, HX, HY, '-350 -380 700 760');
  head.appendChild(svg('path', { d: HEAD_D, fill: HEADC }));
  head.appendChild(svg('path', { d: 'M-130 -70 C-120 -190 30 -220 110 -150 C40 -170 -60 -170 -130 -70 Z', fill: HAIR }));
  head.appendChild(svg('ellipse', { cx: -25, cy: 20, rx: 26, ry: 40, fill: EARC }));
  head.appendChild(svg('path', { d: 'M40 92 Q100 70 168 82 L168 104 Q100 118 40 100 Z', fill: C.ink }));        // mouth cavity
  const palate = svg('path', { d: P_PALATE, fill: 'none', stroke: C.cyan, 'stroke-width': 12, 'stroke-linecap': 'round', opacity: 0 });
  head.appendChild(palate);
  const frostIn = svg('g', { opacity: 0 });
  for (const [x, y, r] of [[70, 98, 9], [112, 94, 11], [148, 96, 8]]) frostIn.appendChild(svg('path', { d: star(4, r * 1.6, r * 0.45), fill: C.cyan, transform: `translate(${x} ${y})` }));
  head.appendChild(frostIn);
  // nerves (hidden until drawn)
  const mkNerve = (d, w = 9, color = NERVE) => { const p = svg('path', { d, fill: 'none', stroke: color, 'stroke-width': w, 'stroke-linecap': 'round', opacity: 0 }); head.appendChild(p); return p; };
  const nIn = mkNerve(P_IN), nUp = mkNerve(P_UP), nFore = mkNerve(P_FORE), nCheek = mkNerve(P_CHEEK, 7);
  const trunkGlow = mkNerve(P_UP, 14, C.sun);
  const hub = svg('circle', { cx: HUB[0], cy: HUB[1], r: 14, fill: C.paper, opacity: 0 }); head.appendChild(hub);
  const foreNode = svg('circle', { cx: FORE[0], cy: FORE[1], r: 10, fill: C.paper, opacity: 0 }); head.appendChild(foreNode);
  // motion paths for the signals (never shown)
  const pathMouth = svg('path', { d: 'M100 74 C70 60 45 30 25 5 C20 -20 0 -40 -28 -58', fill: 'none', stroke: 'none' });
  const pathFore = svg('path', { d: 'M120 -100 C95 -60 60 -20 25 5 C20 -20 0 -40 -28 -58', fill: 'none', stroke: 'none' });
  head.append(pathMouth, pathFore);
  const dots = [0, 1, 2].map(() => { const c = svg('circle', { r: 12, fill: C.cyan, opacity: 0 }); head.appendChild(c); return c; });
  const dotA = svg('circle', { r: 13, fill: C.cyan, opacity: 0 }), dotB = svg('circle', { r: 13, fill: C.paper, opacity: 0 });
  head.append(dotA, dotB);
  // the pain burst on the forehead
  const burst = svg('g', { opacity: 0 });
  burst.appendChild(svg('path', { d: star(10, 72, 40), fill: C.coral }));
  burst.appendChild(svg('path', { d: star(10, 36, 20), fill: C.sun }));
  head.appendChild(burst);
  gsap.set(burst, { svgOrigin: '0 0', x: FORE[0] + 10, y: FORE[1] - 6, scale: 0.4 });
  const stabs = svg('g', { opacity: 0 });
  for (let i = 0; i < 6; i++) {
    const a = -Math.PI / 2 + (i - 2.5) * 0.42;
    stabs.appendChild(svg('line', { x1: Math.cos(a) * 104, y1: Math.sin(a) * 104, x2: Math.cos(a) * 140, y2: Math.sin(a) * 140, stroke: C.coral, 'stroke-width': 9, 'stroke-linecap': 'round' }));
  }
  head.appendChild(stabs);
  gsap.set(stabs, { svgOrigin: '0 0', x: FORE[0] + 10, y: FORE[1] - 6, rotation: 30 });

  // ---------------------------------------------------------- the cone (frame 0)
  const cone = box(L, 620, 360, CONE.x, CONE.y);
  gsap.set(cone, { rotation: CONE.rot, scale: 0.86 });
  cone.appendChild(svg('path', { d: 'M38 -60 L250 -6 Q262 0 250 6 L38 60 Z', fill: C.sun }));
  for (let i = 0; i < 5; i++) {
    cone.appendChild(svg('path', { d: `M${60 + i * 40} -56 L${110 + i * 40} 50`, stroke: C.ink, 'stroke-width': 5, opacity: 0.22 }));
    cone.appendChild(svg('path', { d: `M${60 + i * 40} 56 L${110 + i * 40} -50`, stroke: C.ink, 'stroke-width': 5, opacity: 0.22 }));
  }
  cone.appendChild(svg('defs', {}, [svg('mask', { id: 'bf-bite', maskUnits: 'userSpaceOnUse', x: -200, y: -200, width: 400, height: 400 }, [
    svg('rect', { x: -200, y: -200, width: 400, height: 400, fill: '#fff' }),
  ])]));
  const biteMask = cone.querySelector('#bf-bite');
  const bites = [[-70, -26, 34], [-62, 22, 30], [-84, -2, 26]].map(([x, y, r]) => { const c = svg('circle', { cx: x, cy: y, r: 0, fill: '#000' }); biteMask.appendChild(c); return { c, r }; });
  const scoop = svg('g', { mask: 'url(#bf-bite)' }, [
    svg('circle', { cx: 0, cy: 0, r: 84, fill: C.paper }),
    svg('path', { d: 'M34 50 Q44 82 30 90 Q20 96 18 70 Z M-10 70 Q-6 102 -22 104 Q-36 104 -30 74 Z', fill: C.paper }),
    svg('path', { d: 'M-48 -52 C-30 -70 0 -76 22 -70', fill: 'none', stroke: '#FFFFFF', 'stroke-width': 10, 'stroke-linecap': 'round', opacity: 0.8 }),
  ]);
  cone.appendChild(scoop);
  const frost = [[-110, -86, 14], [96, -96, 12], [-30, -128, 10], [130, -40, 9], [-128, 40, 10]].map(([x, y, r], i) => {
    const s = svg('path', { d: star(4, r * 1.7, r * 0.4), fill: C.cyan, transform: `translate(${x} ${y})` }); cone.appendChild(s); return { s, i };
  });
  const cyc = Math.max(1, Math.round(END / 1.6));
  ctx.onFrame((t) => {
    for (const f of frost) f.s.setAttribute('opacity', (0.35 + 0.65 * Math.abs(Math.sin(Math.PI * ((t / END) * cyc + f.i / 5)))).toFixed(3));
  });

  const h1 = headline(T, 'ONE BIG BITE\nOF *ICE* *CREAM*', { y: 250, size: 96 });

  // ---------------------------------------------------------- 1 hook: the bite, then the scream
  const tBite = cue('hook:bite') - 0.12;
  tl.to(cone, { x: CONE.x - 62, y: CONE.y + 4, duration: 0.22, ease: 'power2.in' }, tBite);
  bites.forEach((b, i) => tl.to(b.c, { attr: { r: b.r }, duration: 0.12, ease: 'power2.out' }, tBite + 0.2 + i * 0.03));
  tl.to(cone, { x: CONE.x, y: CONE.y, duration: 0.35, ease: ctx.EASE.soft }, tBite + 0.3);
  ctx.sfx('pop', tBite + 0.2, { gain: 0.8, pitch: -2 });
  tl.to(palate, { opacity: 1, duration: 0.25 }, tBite + 0.25);
  tl.to(frostIn, { opacity: 1, duration: 0.25 }, tBite + 0.25);
  ctx.sfx('shimmer', tBite + 0.25, { gain: 0.45 });

  const tThen = cue('hook:Then') - 0.1, tScream = cue('hook:screams') - 0.08;
  const h1b = headline(T, 'THEN YOUR\n_FOREHEAD_ SCREAMS', { y: 250, size: 96 });
  gsap.set(h1b, { autoAlpha: 0 });
  fx.out(tl, h1, tThen - 0.05);
  fx.words(tl, h1b, tThen, { stagger: 0.09 });
  tl.fromTo(burst, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(2.2)', immediateRender: false }, tScream);
  tl.fromTo(stabs, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.2, immediateRender: false }, tScream);
  tl.to(stabs, { opacity: 0, duration: 0.25 }, tScream + 0.6);
  tl.to(head, { x: HX - 12, duration: 0.05, yoyo: true, repeat: 5, ease: 'sine.inOut' }, tScream);
  tl.set(head, { x: HX }, tScream + 0.31);
  ctx.sfx('thud', tScream, { gain: 1 });

  // ---------------------------------------------------------- 2 stab
  fx.pulse(tl, burst, cue('stab:sharp') - 0.08, { scale: 1.2 });
  tl.fromTo(stabs, { opacity: 1, rotation: 0 }, { opacity: 0, rotation: 0, duration: 0.45, immediateRender: false }, cue('stab:stabbing') - 0.08);
  fx.pulse(tl, burst, cue('stab:stabbing') - 0.08, { scale: 1.25 });
  ctx.sfx('pop', cue('stab:stabbing') - 0.08, { gain: 0.6, pitch: 3 });
  const foreR = ringAt(over, ...A(FORE[0] + 10, FORE[1] - 6), C.sun);
  ringPulse(tl, foreR, cue('stab:brow') - 0.1, { r1: 70, r2: 170 });
  ctx.sfx('tick', cue('stab:brow') - 0.1, { gain: 0.6 });

  // ---------------------------------------------------------- 3 why: Lobe in the head
  const tWhy = cue('why');
  fx.out(tl, h1b, tWhy - 0.2);
  const h2 = headline(T, 'SO WHY YOUR *FOREHEAD*,\nOF ALL PLACES?', { y: 250, size: 86 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.words(tl, h2, tWhy - 0.06, { stagger: 0.07 });
  tl.to(cone, { x: CONE.x + 260, autoAlpha: 0, duration: 0.4, ease: 'power2.in' }, tWhy - 0.1);
  ctx.sfx('whoosh', tWhy - 0.1, { gain: 0.6 });
  const LP = A(-30, -118);
  const lobe = Lobe(M, { x: LP[0], y: LP[1], size: 175, shadow: false });
  lobe.idle(ctx, { amp: 3, speed: 1.4 });
  gsap.set(lobe, { autoAlpha: 0 });
  fx.in(tl, lobe, tWhy + 0.35, { from: 0.4, y: 0 });
  ctx.sfx('pop', tWhy + 0.35, { gain: 0.6 });
  lobe.lookTo(tl, tWhy + 0.5, 1, 0.2, 0.2);
  lobe.squint(tl, cue('why:places') - 0.1, 0.6);

  // ---------------------------------------------------------- 4 name
  const tName = cue('name');
  fx.out(tl, h2, tName - 0.2);
  const k1 = kicker(T, "IT'S CALLED", { y: 196 });
  const h3 = headline(T, '~BRAIN~ ~FREEZE~', { y: 292, size: 124 });
  gsap.set([k1, h3], { autoAlpha: 0 });
  fx.in(tl, k1, cue('name:called') - 0.12);
  fx.words(tl, h3, cue('name:brain') - 0.1, { stagger: 0.14 });
  ctx.sfx('shimmer', cue('name:brain') - 0.1, { gain: 0.6 });
  ctx.sfx('thud', cue('name:freeze') - 0.05, { gain: 0.6 });
  lobe.blink(tl, cue('name:freeze') + 0.2);

  // ---------------------------------------------------------- 5 nofore: no cold on the forehead
  const tNo = cue('nofore:never') - 0.12;
  tl.to(burst, { opacity: 0, scale: 0.6, duration: 0.25 }, cue('nofore') - 0.1);
  const [fx0, fy0] = A(FORE[0], FORE[1]);
  const dashF = svg('circle', { cx: fx0, cy: fy0, r: 88, fill: 'none', stroke: C.paper, 'stroke-width': 6, 'stroke-dasharray': '16 12' });
  over.appendChild(dashF);
  gsap.set(dashF, { opacity: 0 });
  tl.to(dashF, { opacity: 1, duration: 0.25 }, tNo);
  const lNo = label(T, 'NO COLD\nHERE', { x: 870, y: 540, size: 58, color: C.paper, cls: 't-display' });
  fx.in(tl, lNo, tNo + 0.08);
  ctx.sfx('pop', tNo, { gain: 0.5 });
  lobe.lookTo(tl, tNo, 1, -0.2, 0.2);

  // ---------------------------------------------------------- 6 cold: the roof of the mouth
  const tCold = cue('cold:roof') - 0.12;
  for (const n of [k1, h3]) fx.out(tl, n, cue('cold') - 0.15);
  const [px0, py0] = A(PAL[0], PAL[1] + 8);
  const palR = ringAt(over, px0, py0, C.cyan);
  ringPulse(tl, palR, tCold, { r1: 40, r2: 150 });
  ringPulse(tl, ringAt(over, px0, py0, C.cyan), cue('cold:mouth') - 0.1, { r1: 40, r2: 150 });
  tl.to(palate, { attr: { 'stroke-width': 20 }, duration: 0.16, yoyo: true, repeat: 1 }, tCold);
  const lCold = label(T, 'COLD HERE', { x: 870, y: 1040, size: 58, color: C.cyan, cls: 't-display' });
  fx.in(tl, lCold, cue('cold:mouth') - 0.12);
  ctx.sfx('ding', tCold, { gain: 0.5 });
  lobe.lookTo(tl, tCold, 0.9, 1, 0.25);

  // ---------------------------------------------------------- 7 nerve: palate -> hub -> brain
  const tNerve = cue('nerve');
  for (const n of [lNo, lCold]) fx.out(tl, n, tNerve - 0.15);
  tl.to(dashF, { opacity: 0, duration: 0.2 }, tNerve - 0.15);
  const tN1 = cue('nerve:reports') - 0.12, tN2 = cue('nerve:brain') - 0.12;
  tl.set(nIn, { opacity: 1 }, tN1); fx.draw(tl, nIn, tN1, 0.5);
  tl.fromTo(hub, { opacity: 0, attr: { r: 4 } }, { opacity: 1, attr: { r: 14 }, duration: 0.25, ease: 'back.out(2)', immediateRender: false }, tN1 + 0.45);
  tl.set(nUp, { opacity: 1 }, tN2); fx.draw(tl, nUp, tN2, 0.4);
  ctx.sfx('swish', tN1, { gain: 0.5 });
  ctx.sfx('pop', tN1 + 0.45, { gain: 0.45 });
  const k2 = kicker(T, 'THE TRIGEMINAL NERVE', { y: 250, color: C.sun });
  gsap.set(k2, { autoAlpha: 0 });
  fx.in(tl, k2, cue('nerve:trigeminal') - 0.12);
  ctx.sfx('ding', cue('nerve:trigeminal') - 0.1, { gain: 0.5 });
  lobe.lookTo(tl, tN1, 0.6, 1, 0.25);
  lobe.lookTo(tl, cue('nerve:trigeminal'), 0.2, 0.6, 0.25);
  // cyan signals ride the nerve (palate -> brain)
  const sigT0 = tN2 + 0.2, sigT1 = cue('face') - 0.1;
  const lenM = pathMouth.getTotalLength(), lenF = pathFore.getTotalLength();
  ctx.onFrame((t) => {
    dots.forEach((d, i) => {
      const u = (t - sigT0 - i * 0.4) / 0.9;
      const on = t >= sigT0 && t <= sigT1 + 0.9 && u >= 0 && u <= 1 && (t - i * 0.4) <= sigT1;
      if (!on) { d.setAttribute('opacity', 0); return; }
      const p = pathMouth.getPointAtLength(u * lenM);
      d.setAttribute('cx', p.x.toFixed(1)); d.setAttribute('cy', p.y.toFixed(1));
      d.setAttribute('opacity', (Math.min(1, u * 8, (1 - u) * 8)).toFixed(3));
    });
  });

  // ---------------------------------------------------------- 8 face: hub -> forehead and cheek
  const tF = cue('face:face') - 0.12, tFore = cue('face:forehead') - 0.12;
  tl.set(nCheek, { opacity: 1 }, tF); fx.draw(tl, nCheek, tF, 0.4);
  tl.set(nFore, { opacity: 1 }, cue('face:feeling') - 0.12); fx.draw(tl, nFore, cue('face:feeling') - 0.12, 0.5);
  tl.fromTo(foreNode, { opacity: 0 }, { opacity: 1, duration: 0.2, immediateRender: false }, tFore);
  ringPulse(tl, ringAt(over, fx0, fy0, C.sun), tFore, { r1: 30, r2: 130 });
  ctx.sfx('swish', cue('face:feeling') - 0.12, { gain: 0.45, pitch: 2 });
  ctx.sfx('pop', tFore, { gain: 0.5 });
  fx.pulse(tl, k2, cue('face:same') - 0.1, { scale: 1.1 });
  lobe.lookTo(tl, tF, 1, 0.3, 0.25);
  lobe.lookTo(tl, tFore, 1, -0.3, 0.2);

  // ---------------------------------------------------------- 9 mixup: one shared line, wrong address
  const tMix = cue('mixup');
  fx.out(tl, k2, tMix - 0.15);
  const k3 = kicker(T, 'ONE LEADING IDEA', { y: 250 });
  gsap.set(k3, { autoAlpha: 0 });
  fx.in(tl, k3, cue('mixup:leading') - 0.15);
  const tBoth = cue('mixup:both') - 0.1, tShare = cue('mixup:share') - 0.05;
  ctx.onFrame((t) => {
    for (const [d, path, len] of [[dotA, pathMouth, lenM], [dotB, pathFore, lenF]]) {
      const u = clamp((t - tBoth) / Math.max(0.6, tShare + 0.5 - tBoth));
      const on = t >= tBoth && t < tShare + 0.8;
      const p = path.getPointAtLength(u * len);
      d.setAttribute('cx', p.x.toFixed(1)); d.setAttribute('cy', p.y.toFixed(1));
      d.setAttribute('opacity', on ? Math.min(1, (t - tBoth) * 6, (tShare + 0.8 - t) * 5).toFixed(3) : 0);
    }
  });
  ctx.sfx('swish', tBoth, { gain: 0.45 });
  tl.fromTo(trunkGlow, { opacity: 0 }, { opacity: 1, duration: 0.2, yoyo: true, repeat: 3, immediateRender: false }, tShare);
  tl.set(trunkGlow, { opacity: 0 }, tShare + 0.85);
  ctx.sfx('rise', tShare, { gain: 0.45 });
  lobe.lookTo(tl, tBoth, 0.4, 0.9, 0.2);
  lobe.squint(tl, cue('mixup:guesses') - 0.1, 0.5, 0.5);
  const tWrong = cue('mixup:wrong') - 0.1;
  const wrongA = arrow(over, LP[0] + 70, LP[1] - 20, fx0 - 26, fy0 - 40, { color: C.coral, bend: -0.35, width: 10 });
  gsap.set(wrongA, { autoAlpha: 0 });
  tl.set(wrongA, { autoAlpha: 1 }, tWrong); fx.draw(tl, wrongA.path, tWrong, 0.3);
  gsap.set(wrongA.head, { opacity: 0 }); tl.to(wrongA.head, { opacity: 1, duration: 0.1 }, tWrong + 0.25);
  tl.fromTo(burst, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(2.2)', immediateRender: false }, cue('mixup:address') - 0.1);
  ctx.sfx('thud', cue('mixup:address') - 0.1, { gain: 0.9 });
  lobe.lookTo(tl, tWrong, 1, -0.6, 0.2);

  // ---------------------------------------------------------- 10 referred pain
  const tRef = cue('referred');
  fx.out(tl, k3, tRef - 0.2);
  const k4 = kicker(T, "IT'S CALLED", { y: 196 });
  const h4 = headline(T, '_REFERRED_ PAIN', { y: 292, size: 124 });
  gsap.set([k4, h4], { autoAlpha: 0 });
  fx.in(tl, k4, cue('referred:called') - 0.12);
  fx.words(tl, h4, cue('referred:referred') - 0.1, { stagger: 0.14 });
  ctx.sfx('thud', cue('referred:pain') - 0.05, { gain: 0.6 });
  tl.to(wrongA, { autoAlpha: 0, duration: 0.25 }, tRef + 0.1);
  lobe.blink(tl, cue('referred:pain') + 0.2);

  // ---------------------------------------------------------- 11 else: cold here, felt there
  const tElse = cue('else');
  const [mx0, my0] = A(205, 102), [ex0, ey0] = A(186, -100);
  const elseA = arrow(over, mx0, my0, ex0, ey0, { color: C.sun, bend: 0.5, width: 10 });
  gsap.set(elseA, { autoAlpha: 0 }); gsap.set(elseA.head, { opacity: 0 });
  tl.set(elseA, { autoAlpha: 1 }, cue('else:hurt') - 0.1); fx.draw(tl, elseA.path, cue('else:hurt') - 0.1, 0.5);
  tl.to(elseA.head, { opacity: 1, duration: 0.1 }, cue('else:hurt') + 0.35);
  ctx.sfx('swish', cue('else:hurt') - 0.1, { gain: 0.5 });
  const lCold2 = label(T, 'COLD HERE', { x: 870, y: 1040, size: 58, color: C.cyan, cls: 't-display' });
  const lFelt = label(T, 'FELT HERE', { x: 870, y: 500, size: 58, color: C.coral, cls: 't-display' });
  fx.in(tl, lCold2, cue('else:shows') - 0.12);
  fx.in(tl, lFelt, cue('else:somewhere') - 0.1);
  ctx.sfx('pop', cue('else:somewhere') - 0.1, { gain: 0.5 });
  fx.pulse(tl, burst, cue('else:else') - 0.1, { scale: 1.18 });

  // ---------------------------------------------------------- 12 study: fast vs slow eaters
  const tS = cue('study');
  for (const n of [k4, h4, lCold2, lFelt]) fx.out(tl, n, tS - 0.2);
  tl.to(elseA, { autoAlpha: 0, duration: 0.2 }, tS - 0.2);
  tl.to(head, { autoAlpha: 0, scale: 0.92, duration: 0.25, ease: 'power2.in' }, tS - 0.2);
  tl.to(lobe, { x: 170, y: 1130, scale: 1.1, duration: 0.6, ease: ctx.EASE.move }, tS - 0.2);
  ctx.sfx('whoosh', tS - 0.2, { gain: 0.6 });
  const k5 = kicker(T, 'IN ONE STUDY', { y: 330 });
  gsap.set(k5, { autoAlpha: 0 });
  fx.in(tl, k5, cue('study:study') - 0.15);
  const big = bigNumber(T, { to: 145, suffix: ' STUDENTS', y: 450, size: 150 });
  gsap.set(big, { autoAlpha: 0 });
  fx.in(tl, big, cue('study:145') - 0.3);
  big.count(tl, cue('study:145') - 0.25, 0.7);
  const ROW = [{ y: 720, ly: 625, name: 'FAST EATERS', hit: [2, 5], at: 'study:fast' }, { y: 960, ly: 865, name: 'SLOW EATERS', hit: [4], at: 'study:slow' }];
  const studyNodes = [k5, big];
  ROW.forEach((r, ri) => {
    const lab = label(T, r.name, { x: 540, y: r.ly, size: 44, color: C.mute, cls: 't-display' });
    studyNodes.push(lab);
    const tR = ri === 0 ? cue(r.at) - 0.15 : cue('study:slow') - 0.15;
    fx.in(tl, lab, tR);
    for (let i = 0; i < 8; i++) {
      const x = 184 + i * 102;
      const f = figure(L, { x, y: r.y, size: 98, color: '#3A4680' });
      studyNodes.push(f);
      fx.in(tl, f, tR + 0.05 + i * 0.03, { dur: 0.3 });
      if (r.hit.includes(i)) {
        const hf = figure(L, { x, y: r.y, size: 98, color: C.coral });
        studyNodes.push(hf); gsap.set(hf, { autoAlpha: 0 });
        const tHit = ri === 0 ? cue('study:freeze') - 0.1 : cue('study:ones') - 0.15;
        tl.to(hf, { autoAlpha: 1, duration: 0.18 }, tHit + r.hit.indexOf(i) * 0.1);
      }
    }
    ctx.sfx('pop', tR + 0.05, { gain: 0.45 });
  });
  ctx.sfx('tick', cue('study:freeze') - 0.1, { gain: 0.6 });
  const two = headline(T, '*2X*', { x: 640, y: 1140, size: 170 });
  gsap.set(two, { autoAlpha: 0 });
  fx.in(tl, two, cue('study:twice') - 0.12, { from: 0.4 });
  studyNodes.push(two);
  ctx.sfx('thud', cue('study:twice') - 0.08, { gain: 0.8 });
  lobe.lookTo(tl, tS + 0.3, 0.6, -1, 0.25);
  lobe.lookTo(tl, cue('study:fast'), 0.8, -0.7, 0.25);
  lobe.lookTo(tl, cue('study:slow'), 0.8, -0.3, 0.25);
  lobe.lookTo(tl, cue('study:twice'), 1, 0, 0.2);
  lobe.surprise(tl, cue('study:twice'), 0.6);

  // ---------------------------------------------------------- 13 loop back to frame 0
  const tL = cue('loop');
  for (const n of studyNodes) fx.out(tl, n, tL - 0.2);
  fx.out(tl, lobe, tL - 0.2);
  ctx.sfx('whoosh', tL - 0.15, { gain: 0.6 });
  // the head comes back clean: no nerves, no burst, palate dark
  for (const n of [nIn, nUp, nFore, nCheek, hub, foreNode]) tl.set(n, { opacity: 0 }, tL - 0.05);
  tl.set(burst, { opacity: 0, scale: 0.4 }, tL - 0.05);
  tl.set([palate, frostIn], { opacity: 0 }, tL - 0.05);
  tl.fromTo(head, { autoAlpha: 0, scale: 0.92 }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'power3.out', immediateRender: false }, tL);
  tl.to([palate, frostIn], { opacity: 1, duration: 0.25 }, cue('loop:cold') - 0.12);
  ringPulse(tl, ringAt(over, px0, py0, C.cyan), cue('loop:cold') - 0.12, { r1: 40, r2: 150 });
  ctx.sfx('shimmer', cue('loop:cold') - 0.12, { gain: 0.45 });
  tl.fromTo(burst, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(2.2)', immediateRender: false }, cue('loop:blame') - 0.1);
  ctx.sfx('thud', cue('loop:blame') - 0.08, { gain: 0.8 });
  const tAll = cue('loop:All') - 0.1;
  tl.to(burst, { opacity: 0, scale: 0.6, duration: 0.3 }, tAll);
  tl.to([palate, frostIn], { opacity: 0, duration: 0.3 }, tAll);
  bites.forEach((b) => tl.set(b.c, { attr: { r: 0 } }, tAll - 0.05));
  tl.set(cone, { x: CONE.x + 200, y: CONE.y, rotation: CONE.rot, scale: 0.86 }, tAll - 0.05);
  tl.to(cone, { x: CONE.x, autoAlpha: 1, duration: 0.5, ease: 'power3.out' }, tAll);
  ctx.sfx('swish', tAll, { gain: 0.5 });
  tl.fromTo(h1, { autoAlpha: 0, scale: 0.92 }, { autoAlpha: 1, scale: 1, y: 250, duration: 0.35, ease: 'power3.out', immediateRender: false }, Math.min(tAll + 0.25, END - 0.45));
}
