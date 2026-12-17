// The stuck ring finger: palms together, fingertips touching, middle fingers folded knuckle to knuckle; thumbs, index
// fingers and pinkies pull apart easily, the ring fingers barely budge. Format "try-it". No references on screen.
// Storyboard (stage x 70–1010, y 290–1200; captions ~1300):
//  1 hook    frame 0: "YOUR RING FINGER IS TRAPPED. / YOU CAN'T FREE IT." + two flat hands seen from above, fingertips
//            meeting in the middle, middle fingers folded (fat knuckles touching), ring fingers lit yellow; on
//            "trapped" and "free" the ring tips strain and shudder but never part.
//  2 palms   headline out, "STEP 1"; the middle fingers straighten, ring back to skin: all five pairs touch.
//  3 fold    "STEP 2"; the middle fingers fold to knuckles (cyan while they move), rings at the knuckles.
//  4 thumbs  "STEP 3"; the thumbs pull apart and come back; mint check on "Easy".
//  5 others  index fingers part on "Index", pinkies on "Pinkies"; mint check on "Easy".
//  6 ring    ring fingers light yellow; on "apart" they strain (shudder, never part); a progress ring runs over the hold.
//  7 stuck   coral "STUCK" beside the ring pair, rings; second strain.
//  8 wiring  hands shrink out; "IT'S NOT WEAKNESS. / IT'S WIRING." (captions off).
//  9 muscle  the back of one hand, fingers up, forearm below; the shared lifting muscle (coral) in the forearm, four
//            tendons draw up to the fingers; on "own" the index and pinky get their own extra muscle (mint), the ring
//            finger lights yellow with nothing extra.
// 10 share   the shared muscle and its tendons glow coral; cyan bands draw between the middle, ring and pinky tendons;
//            label "TENDON BANDS".
// 11 pin     the middle finger folds down to a knuckle, its band drags the ring finger's tendon sideways; on "pin" the
//            ring finger shudders, coral rings.
// 12 brain   hand out; Lobe (left) and a "HAND MAP" panel: four finger areas as separate circles.
// 13 map     on "overlapping" the circles slide together and overlap; they glow together.
// 14 least   the ring circle turns yellow, the others dim; rings.
// 15 line    panel and Lobe out; "YOUR FINGERS FEEL SEPARATE. / YOUR BRAIN MOVES THEM AS A TEAM." (captions off),
//            the hands come back in the frame-0 pose; near the end the hook headline returns: last frame = frame 0.
import { background, headline, label, kicker, fx, canvas, Lobe, panel, ring, C, svg } from '/engine/js/kit.js';

export const tail = 0.6;
export const thumbAt = 0;
export const thumb = { line: 'IT WILL *NOT*\n*BUDGE*' };
export const captionPos = { y: 1300, yQuiet: 1285 };

const SKIN = '#4A58A8', SHADE = '#1C2550', FOLD = '#36428A';
const HX = 540, HY = 800, HS = 1.12;           // hands group placement
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smooth = (v) => { v = clamp01(v); return v * v * (3 - 2 * v); };

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const stage = canvas(ctx.layer('main', 10));
  const M = ctx.layer('mid', 15);
  const over = canvas(ctx.layer('overlay', 20));
  const T = ctx.layer('text', 25);

  stage.appendChild(svg('defs', {}, [
    svg('linearGradient', { id: 'wristfade', x1: 0, y1: 0, x2: 0, y2: 1 }, [
      svg('stop', { offset: 0, 'stop-color': SKIN, 'stop-opacity': 1 }),
      svg('stop', { offset: 0.35, 'stop-color': SKIN, 'stop-opacity': 1 }),
      svg('stop', { offset: 0.8, 'stop-color': SKIN, 'stop-opacity': 0 }),
    ]),
  ]));

  const ringAt = (x, y, color = C.sun) => { const c = svg('circle', { cx: x, cy: y, r: 20, fill: 'none', stroke: color, 'stroke-width': 7, opacity: 0 }); over.appendChild(c); return c; };
  const ringPulse = (c, at, { r1 = 30, r2 = 110, dur = 0.55 } = {}) => tl.fromTo(c, { attr: { r: r1 }, opacity: 0.95 }, { attr: { r: r2 }, opacity: 0, duration: dur, ease: 'power2.out', immediateRender: false }, at);
  const pulseAt = (x, y, at, color = C.sun, o = {}) => ringPulse(ringAt(x, y, color), at, o);
  const checkAt = (x, y, at) => {
    const p = svg('path', { d: `M${x - 40} ${y} l28 30 l56 -66`, fill: 'none', stroke: C.mint, 'stroke-width': 14, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0 });
    over.appendChild(p); tl.set(p, { opacity: 1 }, at); fx.draw(tl, p, at, 0.3); return p;
  };

  // ============================================================ the two hands, seen from above (local coords)
  const H = svg('g', {}); stage.appendChild(H);
  const fingers = {};                                   // fingers[name] = [left, right]
  for (const side of [-1, 1]) {
    H.appendChild(svg('path', { d: `M${side * 235} 110 L${side * 390} 110 L${side * 425} 600 L${side * 255} 600 Z`, fill: 'url(#wristfade)' }));
    H.appendChild(svg('rect', { x: side < 0 ? -405 : 205, y: -150, width: 200, height: 300, rx: 72, fill: SKIN }));
  }
  const DEF = {
    thumb: { x1: 270, y1: -135, x2: 18, y2: -236, px: 95, py: -262, w: 46 },
    index: { x1: 235, y1: -100, x2: 22, y2: -100, px: 95, py: -100, w: 44 },
    middle: { x1: 240, y1: -32, x2: 22, y2: -32, px: 95, py: -32, w: 44 },
    ring: { x1: 235, y1: 36, x2: 22, y2: 36, px: 95, py: 36, w: 44 },
    pinky: { x1: 225, y1: 102, x2: 22, y2: 102, px: 95, py: 102, w: 40 },
  };
  for (const [name, d] of Object.entries(DEF)) {
    fingers[name] = [-1, 1].map((side) => {
      const g = svg('g', {});
      const a = { x1: side * d.x1, y1: d.y1, x2: side * d.x2, y2: d.y2 };
      const sh = svg('line', { ...a, y1: d.y1 + 5, y2: d.y2 + 5, stroke: SHADE, 'stroke-width': d.w + 8, 'stroke-linecap': 'round' });
      const top = svg('line', { ...a, stroke: SKIN, 'stroke-width': d.w, 'stroke-linecap': 'round' });
      g.append(sh, top); H.appendChild(g);
      return { g, sh, top, side, d };
    });
  }
  gsap.set(H, { svgOrigin: '0 0', x: HX, y: HY, scale: HS });
  const S = (lx, ly) => [HX + HS * lx, HY + HS * ly];   // local -> stage

  // middle fingers folded = short fat knuckles meeting in the middle
  const MID = fingers.middle;
  const foldState = (f) => ({ x2: f.side * 34, sw: 64, color: FOLD });
  const setMiddle = (at, folded, dur = 0.35) => {
    for (const f of MID) {
      const s = folded ? foldState(f) : { x2: f.side * 22, sw: 44, color: SKIN };
      tl.to(f.top, { attr: { x2: s.x2, 'stroke-width': s.sw, stroke: s.color }, duration: dur, ease: 'power2.inOut' }, at);
      tl.to(f.sh, { attr: { x2: s.x2, 'stroke-width': s.sw + 8 }, duration: dur, ease: 'power2.inOut' }, at);
    }
  };
  for (const f of MID) {                                 // frame 0: folded
    const s = foldState(f);
    gsap.set(f.top, { attr: { x2: s.x2, 'stroke-width': s.sw, stroke: s.color } });
    gsap.set(f.sh, { attr: { x2: s.x2, 'stroke-width': s.sw + 8 } });
  }
  const RING = fingers.ring;
  gsap.set(RING.map((f) => f.top), { attr: { stroke: C.sun } });

  // pull a pair apart and back (tips retract outward)
  const pullApart = (name, at, hold = 0.35) => {
    for (const f of fingers[name]) {
      const d = f.d;
      for (const n of [f.top, f.sh]) {
        const dy = n === f.sh ? 5 : 0;
        tl.to(n, { attr: { x2: f.side * d.px, y2: d.py + dy }, duration: 0.25, ease: 'back.out(1.6)' }, at);
        tl.to(n, { attr: { x2: f.side * d.x2, y2: d.y2 + dy }, duration: 0.3, ease: 'power2.inOut' }, at + 0.25 + hold);
      }
    }
  };

  // ring strain: tips shudder in place, never part (owned by onFrame only)
  const strain = [];                                      // [t0, t1]
  ctx.onFrame((t) => {
    let a = 0;
    for (const [t0, t1] of strain) if (t >= t0 && t <= t1) a = Math.max(a, Math.min(1, (t - t0) * 8, (t1 - t) * 8));
    const j = a * 7 * Math.abs(Math.sin(t * 47));
    const k = a * 4 * Math.sin(t * 61);
    for (const f of RING) {
      const x2 = (f.side * (22 + j)).toFixed(1), y2 = (36 + k).toFixed(1);
      f.top.setAttribute('x2', x2); f.top.setAttribute('y2', y2);
      f.sh.setAttribute('x2', x2); f.sh.setAttribute('y2', (41 + k).toFixed(1));
    }
  });
  const RP = S(0, 36);                                    // where the ring tips meet (stage)

  const h1 = headline(T, 'YOUR *RING* *FINGER* IS TRAPPED.\nYOU CAN\'T FREE IT.', { y: 330, size: 78 });

  // ------------------------------------------------------------ 1 hook
  const tTr = cue('hook:trapped') - 0.1;
  strain.push([tTr, tTr + 0.7]);
  pulseAt(...RP, tTr, C.coral, { r1: 30, r2: 130 });
  ctx.sfx('thud', tTr, { gain: 0.5 });
  const tFr = cue('hook:free') - 0.1;
  strain.push([tFr, tFr + 0.7]);
  ctx.sfx('tick', tFr, { gain: 0.45 });

  // ------------------------------------------------------------ 2 palms: all five pairs touching
  const tP = cue('palms');
  fx.out(tl, h1, tP - 0.2);
  const step = (n) => headline(T, `STEP *${n}*`, { y: 360, size: 96, color: C.cyan });
  const s1 = step(1), s2 = step(2), s3 = step(3);
  gsap.set([s1, s2, s3], { autoAlpha: 0 });
  fx.in(tl, s1, tP + 0.05);
  tl.to(RING.map((f) => f.top), { attr: { stroke: SKIN }, duration: 0.25 }, tP);
  setMiddle(tP + 0.1, false, 0.4);
  ctx.sfx('swish', tP + 0.1, { gain: 0.45 });
  const tTips = cue('palms:fingertips') - 0.1;
  fx.pulse(tl, H, tTips, { scale: HS * 1.04 });
  for (const n of ['thumb', 'index', 'middle', 'ring', 'pinky']) {
    const d = DEF[n]; pulseAt(...S(0, d.y2), tTips + 0.04 * Object.keys(DEF).indexOf(n), C.sun, { r1: 18, r2: 60, dur: 0.45 });
  }
  ctx.sfx('tick', tTips, { gain: 0.45 });

  // ------------------------------------------------------------ 3 fold: middle fingers down, knuckle to knuckle
  const tF = cue('fold');
  fx.out(tl, s1, tF - 0.15); fx.in(tl, s2, tF);
  const tMid = cue('fold:middle') - 0.1;
  tl.to(MID.map((f) => f.top), { attr: { stroke: C.cyan }, duration: 0.15 }, tMid - 0.2);
  setMiddle(tMid, true, 0.45);
  tl.to(MID.map((f) => f.top), { attr: { stroke: FOLD }, duration: 0.3 }, cue('fold.end'));
  ctx.sfx('swish', tMid, { gain: 0.5 });
  const tKn = cue('fold:knuckle') - 0.08;
  pulseAt(...S(0, -32), tKn, C.cyan, { r1: 30, r2: 120 });
  ctx.sfx('pop', tKn, { gain: 0.55 });

  // ------------------------------------------------------------ 4 thumbs
  const tT = cue('thumbs');
  fx.out(tl, s2, tT - 0.15); fx.in(tl, s3, tT);
  const tPull = cue('thumbs:pull') - 0.08;
  pullApart('thumb', tPull, 0.5);
  ctx.sfx('pop', tPull, { gain: 0.5 });
  const c1 = checkAt(...S(0, -330), cue('thumbs:Easy') - 0.08);
  ctx.sfx('ding', cue('thumbs:Easy') - 0.08, { gain: 0.5 });

  // ------------------------------------------------------------ 5 index fingers, pinkies
  const tO = cue('others');
  tl.to(c1, { opacity: 0, duration: 0.2 }, tO - 0.1);
  const tIx = cue('others:Index') - 0.08;
  pullApart('index', tIx, 0.3);
  ctx.sfx('pop', tIx, { gain: 0.5 });
  const tPk = cue('others:Pinkies') - 0.08;
  pullApart('pinky', tPk, 0.3);
  ctx.sfx('pop', tPk, { gain: 0.5, pitch: 2 });
  const tEz = cue('others:Easy') - 0.08;
  const c2 = checkAt(...S(330, 0).map((v, i) => (i === 0 ? 975 : v - 160)), tEz);
  ctx.sfx('ding', tEz, { gain: 0.5 });

  // ------------------------------------------------------------ 6 ring fingers: the test
  const tR = cue('ring');
  fx.out(tl, s3, tR - 0.15);
  tl.to(c2, { opacity: 0, duration: 0.2 }, tR - 0.1);
  const tRg = cue('ring:ring') - 0.1;
  tl.to(RING.map((f) => f.top), { attr: { stroke: C.sun }, duration: 0.15 }, tRg);
  pulseAt(...RP, tRg, C.sun, { r1: 30, r2: 130 });
  pulseAt(...RP, tRg + 0.2, C.sun, { r1: 30, r2: 130 });
  ctx.sfx('ding', tRg, { gain: 0.6 });
  const tAp = cue('ring:apart') - 0.05, tTry1 = cue('try.end');
  strain.push([tAp, tTry1]);
  const prog = ring(over, 540, 430, 62, { color: C.sun, width: 12 });
  gsap.set(prog, { autoAlpha: 0 });
  const tTry0 = cue('try');
  tl.to(prog, { autoAlpha: 1, duration: 0.2 }, tTry0 - 0.1);
  ctx.onFrame((t) => prog.set(clamp01((t - tTry0) / Math.max(0.5, tTry1 - tTry0))));
  tl.to(prog, { autoAlpha: 0, duration: 0.2 }, tTry1);
  ctx.sfx('tick', tTry0 + 0.6, { gain: 0.3 }); ctx.sfx('tick', tTry0 + 1.4, { gain: 0.3 });

  // ------------------------------------------------------------ 7 stuck
  const tSt = cue('stuck:Stuck') - 0.08;
  const lStuck = headline(T, '_STUCK_', { y: 430, size: 120 });
  gsap.set(lStuck, { autoAlpha: 0 });
  fx.in(tl, lStuck, tSt);
  pulseAt(...RP, tSt, C.coral, { r1: 30, r2: 150 });
  ctx.sfx('thud', tSt, { gain: 0.7 });
  const tBg = cue('stuck:budge') - 0.1;
  strain.push([tBg, tBg + 0.8]);
  pulseAt(...RP, tBg, C.coral, { r1: 30, r2: 130 });

  // ------------------------------------------------------------ 8 wiring
  const tW = cue('wiring');
  fx.out(tl, lStuck, tW - 0.15);
  tl.to(H, { autoAlpha: 0, scale: HS * 0.85, duration: 0.3, ease: 'power2.in' }, tW - 0.1);
  const hW = headline(T, "IT'S NOT WEAKNESS.\nIT'S *WIRING*.", { y: 720, size: 104 });
  gsap.set(hW, { autoAlpha: 0 });
  fx.words(tl, hW, tW + 0.05, { stagger: 0.1 });
  ctx.sfx('whoosh', tW, { gain: 0.45 });

  // ============================================================ 9–11 the back of one hand
  const A = svg('g', {}); stage.appendChild(A);
  A.appendChild(svg('path', { d: 'M400 900 L680 900 L700 1260 L380 1260 Z', fill: 'url(#wristfade)' }));
  A.appendChild(svg('rect', { x: 330, y: 620, width: 420, height: 320, rx: 70, fill: SKIN }));
  A.appendChild(svg('line', { x1: 360, y1: 860, x2: 250, y2: 690, stroke: SKIN, 'stroke-width': 72, 'stroke-linecap': 'round' }));
  const FX = { index: [385, 400], middle: [495, 345], ring: [605, 375], pinky: [705, 455] };   // [x, tip y]
  const handF = {};
  for (const [n, [x, tip]] of Object.entries(FX)) {
    const l = svg('line', { x1: x, y1: 700, x2: x, y2: tip, stroke: SKIN, 'stroke-width': 80, 'stroke-linecap': 'round' });
    A.appendChild(l); handF[n] = l;
  }
  const muscle = svg('ellipse', { cx: 540, cy: 1085, rx: 78, ry: 118, fill: C.coral, opacity: 0 });
  A.appendChild(muscle);
  const extras = [[430, 363, 455], [650, 727, 535]].map(([mx, tx, ty]) => {
    const e = svg('ellipse', { cx: mx, cy: 1105, rx: 26, ry: 70, fill: C.mint, opacity: 0 });
    const p = svg('path', { d: `M${mx} 1040 L${tx} 770 L${tx} ${ty}`, fill: 'none', stroke: C.mint, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0 });
    A.append(e, p); return { e, p };
  });
  // tendons: muscle -> joint point (x, 770) -> finger tip; the middle and ring tendons are recomputed while the middle folds
  const tendons = {};
  for (const [n, [x, tip]] of Object.entries(FX)) {
    const p = svg('path', { d: `M540 975 L${x} 770 L${x} ${tip + 55}`, fill: 'none', stroke: C.paper, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0 });
    A.appendChild(p); tendons[n] = p;
  }
  const band1 = svg('line', { x1: 495, y1: 790, x2: 605, y2: 790, stroke: C.cyan, 'stroke-width': 12, 'stroke-linecap': 'round', opacity: 0 });
  const band2 = svg('line', { x1: 605, y1: 790, x2: 705, y2: 790, stroke: C.cyan, 'stroke-width': 12, 'stroke-linecap': 'round', opacity: 0 });
  A.append(band1, band2);
  gsap.set(A, { autoAlpha: 0 });

  // 9 muscle
  const tMu = cue('muscle');
  fx.out(tl, hW, tMu - 0.15);
  tl.fromTo(A, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: 'power3.out', immediateRender: false }, tMu - 0.05);
  ctx.sfx('whoosh', tMu - 0.05, { gain: 0.45 });
  const tLift = cue('muscle:lifting') - 0.1;
  tl.fromTo(muscle, { opacity: 0, attr: { ry: 40 } }, { opacity: 0.9, attr: { ry: 118 }, duration: 0.35, ease: 'back.out(1.6)', immediateRender: false }, tLift);
  for (const [i, n] of Object.keys(FX).entries()) { tl.set(tendons[n], { opacity: 0.85 }, tLift + 0.1); fx.draw(tl, tendons[n], tLift + 0.1 + i * 0.05, 0.45); }
  ctx.sfx('pop', tLift, { gain: 0.5 });
  const tOwn = cue('muscle:own') - 0.1;
  for (const x of extras) { tl.to(x.e, { opacity: 0.95, duration: 0.25 }, tOwn - 0.25); tl.set(x.p, { opacity: 1 }, tOwn - 0.2); fx.draw(tl, x.p, tOwn - 0.2, 0.35); }
  tl.to(handF.ring, { attr: { stroke: C.sun }, duration: 0.15 }, tOwn);
  pulseAt(605, 520, tOwn, C.sun, { r1: 40, r2: 140 });
  const qRing = headline(T, '_?_', { x: 605, y: 290, size: 110 });
  gsap.set(qRing, { autoAlpha: 0 });
  fx.in(tl, qRing, tOwn + 0.05);
  ctx.sfx('ding', tOwn, { gain: 0.55 });

  // 10 share
  const tSh = cue('share');
  fx.out(tl, qRing, tSh - 0.1);
  tl.to(extras.flatMap((x) => [x.e, x.p]), { opacity: 0.25, duration: 0.3 }, tSh);
  const tShares = cue('share:shares') - 0.1;
  tl.to(Object.values(tendons), { attr: { stroke: C.coral }, duration: 0.25 }, tShares);
  fx.pulse(tl, muscle, tShares, { scale: 1.12 });
  ctx.sfx('shimmer', tShares, { gain: 0.45 });
  const tBand = cue('share:bands') - 0.1;
  for (const [i, b] of [band1, band2].entries()) { tl.set(b, { opacity: 1 }, tBand + i * 0.12); fx.draw(tl, b, tBand + i * 0.12, 0.3); }
  const lBands = label(T, 'TENDON\nBANDS', { x: 890, y: 790, size: 48, color: C.cyan, cls: 't-display' });
  gsap.set(lBands, { autoAlpha: 0 });
  fx.in(tl, lBands, tBand + 0.1);
  ctx.sfx('tick', tBand, { gain: 0.5 });

  // 11 pin: the middle finger folds, the band drags the ring tendon
  const tFold2 = cue('pin:Fold') - 0.1;
  tl.to(handF.middle, { attr: { y2: 640, stroke: FOLD }, duration: 0.5, ease: 'power2.inOut' }, tFold2);
  tl.to(handF.middle, { attr: { 'stroke-width': 96 }, duration: 0.5, ease: 'power2.inOut' }, tFold2);
  ctx.sfx('swish', tFold2, { gain: 0.5 });
  const tPin = cue('pin:pin') - 0.1;
  ctx.onFrame((t) => {
    const u = smooth((t - tFold2) / 0.6);
    const my = 770 + 60 * u, rx = 605 - 34 * u, ry = 770 + 40 * u;
    const mTip = 345 + (640 - 345) * smooth((t - tFold2) / 0.5);
    tendons.middle.setAttribute('d', `M540 975 L495 ${my.toFixed(1)} L495 ${Math.max(mTip + 55, my - 10).toFixed(1)}`);
    tendons.ring.setAttribute('d', `M540 975 L${rx.toFixed(1)} ${ry.toFixed(1)} L605 ${375 + 55}`);
    band1.setAttribute('y1', (my + 20).toFixed(1)); band1.setAttribute('x2', rx.toFixed(1)); band1.setAttribute('y2', (ry + 20).toFixed(1));
    band2.setAttribute('x1', rx.toFixed(1)); band2.setAttribute('y1', (ry + 20).toFixed(1));
    // the ring finger shudders on "pin" and stays put
    const a = t >= tPin && t <= tPin + 0.7 ? Math.min(1, (t - tPin) * 8, (tPin + 0.7 - t) * 8) : 0;
    handF.ring.setAttribute('x1', (605 + a * 6 * Math.sin(t * 53)).toFixed(1));
    handF.ring.setAttribute('x2', (605 + a * 6 * Math.sin(t * 53)).toFixed(1));
  });
  pulseAt(605, 520, tPin, C.coral, { r1: 40, r2: 150 });
  pulseAt(580, 800, tPin + 0.12, C.coral, { r1: 30, r2: 110 });
  ctx.sfx('thud', tPin, { gain: 0.65 });

  // ============================================================ 12–14 the brain's hand map
  const tB = cue('brain');
  fx.out(tl, lBands, tB - 0.15);
  tl.to(A, { autoAlpha: 0, y: -30, duration: 0.3, ease: 'power2.in' }, tB - 0.15);
  const lobe = Lobe(M, { x: 185, y: 470, size: 165, shadow: false });
  lobe.idle(ctx, { amp: 4, speed: 1.4 });
  gsap.set(lobe, { autoAlpha: 0 });
  fx.in(tl, lobe, tB, { from: 0.4, y: 0 });
  lobe.lookTo(tl, tB + 0.2, 1, 0.7, 0.25);
  ctx.sfx('pop', tB, { gain: 0.6 });
  const pnl = panel(M, { x: 600, y: 830, w: 760, h: 520 });
  gsap.set(pnl, { autoAlpha: 0 });
  fx.in(tl, pnl, tB + 0.1);
  const kMap = kicker(T, "YOUR BRAIN'S HAND MAP", { x: 600, y: 618 });
  gsap.set(kMap, { autoAlpha: 0 });
  fx.in(tl, kMap, tB + 0.2);
  const names = ['INDEX', 'MIDDLE', 'RING', 'PINKY'];
  const SEP = [375, 525, 675, 825], OVL = [480, 565, 650, 735];
  const circ = SEP.map((x) => { const c = svg('circle', { cx: x, cy: 820, r: 62, fill: C.cyan, 'fill-opacity': 0.3, stroke: C.cyan, 'stroke-width': 6, opacity: 0 }); over.appendChild(c); return c; });
  const labs = SEP.map((x, i) => { const l = label(T, names[i], { x, y: 950, size: 34, color: C.paper, cls: 't-display' }); gsap.set(l, { autoAlpha: 0 }); return l; });
  const tSteer = cue('brain:steer') - 0.1;
  circ.forEach((c, i) => tl.fromTo(c, { opacity: 0, attr: { r: 20 } }, { opacity: 1, attr: { r: 62 }, duration: 0.3, ease: 'back.out(2)', immediateRender: false }, tSteer + i * 0.12));
  labs.forEach((l, i) => fx.in(tl, l, tSteer + i * 0.12 + 0.05));
  circ.forEach((_, i) => ctx.sfx('tick', tSteer + i * 0.12, { gain: 0.35, pitch: i }));
  // 13 map: overlapping groups
  const tOv = cue('map:overlapping') - 0.15;
  circ.forEach((c, i) => tl.to(c, { attr: { cx: OVL[i], r: 98 }, duration: 0.5, ease: 'power3.inOut' }, tOv));
  labs.forEach((l) => fx.out(tl, l, tOv - 0.05));
  ctx.sfx('swish', tOv, { gain: 0.5 });
  const tGl = cue('map:groups') - 0.05;
  tl.to(circ, { attr: { 'fill-opacity': 0.55 }, duration: 0.15, yoyo: true, repeat: 1 }, tGl);
  pulseAt(607, 820, tGl, C.cyan, { r1: 120, r2: 260, dur: 0.6 });
  ctx.sfx('shimmer', tGl, { gain: 0.45 });
  lobe.lookTo(tl, tOv, 1, 0.9, 0.25);
  // 14 least independent
  const tLe = cue('least:least') - 0.1;
  tl.to(circ[2], { attr: { fill: C.sun, stroke: C.sun, 'fill-opacity': 0.6 }, duration: 0.2 }, tLe);
  tl.to([circ[0], circ[1], circ[3]], { attr: { 'fill-opacity': 0.12 }, opacity: 0.6, duration: 0.25 }, tLe);
  const lRing = label(T, 'RING', { x: OVL[2], y: 975, size: 52, color: C.sun, cls: 't-display' });
  gsap.set(lRing, { autoAlpha: 0 });
  fx.in(tl, lRing, tLe);
  pulseAt(OVL[2], 820, tLe, C.sun, { r1: 60, r2: 180 });
  ctx.sfx('ding', tLe, { gain: 0.55 });
  lobe.surprise(tl, tLe + 0.05, 0.5);

  // ============================================================ 15 line + loop back to frame 0
  const tL = cue('line');
  fx.out(tl, kMap, tL - 0.2); fx.out(tl, pnl, tL - 0.2); fx.out(tl, lobe, tL - 0.15);
  fx.out(tl, lRing, tL - 0.2);
  tl.to(circ, { opacity: 0, duration: 0.2 }, tL - 0.2);
  tl.fromTo(H, { autoAlpha: 0, scale: HS * 0.85 }, { autoAlpha: 1, scale: HS, duration: 0.4, ease: 'back.out(1.4)', immediateRender: false }, tL);
  ctx.sfx('whoosh', tL - 0.1, { gain: 0.45 });
  const hL = headline(T, 'YOUR FINGERS FEEL SEPARATE.\nYOUR BRAIN MOVES THEM\nAS A *TEAM*.', { y: 340, size: 70 });
  gsap.set(hL, { autoAlpha: 0 });
  fx.words(tl, hL, tL - 0.05, { stagger: 0.06 });
  const tTeam = cue('line:team') - 0.1;
  pulseAt(...S(0, 0), tTeam, C.sun, { r1: 120, r2: 300, dur: 0.6 });
  ctx.sfx('tick', tTeam, { gain: 0.45 });
  const tBack = Math.min(cue("line:team") + 0.3, END - 0.5);
  fx.out(tl, hL, tBack - 0.2);
  tl.fromTo(h1, { autoAlpha: 0, scale: 0.92, y: 330 }, { autoAlpha: 1, scale: 1, y: 330, duration: 0.3, ease: 'power3.out', immediateRender: false }, tBack);
}
