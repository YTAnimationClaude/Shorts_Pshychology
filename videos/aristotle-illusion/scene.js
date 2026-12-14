// Aristotle's illusion: cross your middle finger over your index finger, touch your nose in the gap, feel two noses.
// Format "try-it".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook        frame 0: headline "YOUR BRAIN CAN FEEL / A SECOND NOSE"; a flat nose, a see-through sun "second nose"
//                beside it, and a hand from below with the middle finger crossed over the index, the nose tip in the gap.
//  2 cross       nose leaves; the hand moves to the centre, straightens ("INDEX", "MIDDLE"), then the middle finger
//                crosses over. "CROSS YOUR FINGERS".
//  3 touch       the nose comes back; the hand rises until the nose tip sits in the gap; rings on the contact.
//  4 rub/feel    the hand rubs up and down slowly. "RUB SLOWLY" + "EYES CLOSED HELPS". Captions quiet.
//  5 ask         two sun "felt" noses slide out to each side, the real one dims. "TWO NOSES?"
//  6 check       the fingers uncross; the felt noses slide back into one. "ONE NOSE AGAIN".
//  7 name        the pose shrinks under kicker "IT'S CALLED" + "ARISTOTLE'S ILLUSION" + "OVER 2,000 YEARS OLD";
//                the fingers cross again (captions off).
//  8 map         Lobe (your brain) up top, two panels: "BRAIN'S MAP" (fingers straight) and "YOUR HAND" (crossed, a sun
//                ball = the nose tip in the gap). "THE TOUCH MAP".
//  9 sides       the two outer sides light up in both panels: on the real hand they face each other around the ball.
// 10 never       on the map they face away: coral arrows outward. "THEY FACE AWAY". Lobe squints.
// 11 two         two sun balls pop beside the map's outer sides. "ONE TIP, TWO NOSES". Lobe widens.
// 12 line        Lobe big; "YOUR FINGERS MOVED. / THE MAP DIDN'T." (captions off).
// 13 loop        back to frame 0.
import { background, headline, label, kicker, fx, canvas, arrow, Lobe, panel, C, svg, clamp } from '/engine/js/kit.js';

export const tail = 0.3;
export const thumbAt = 0;
export const thumb = { line: 'YOU WILL FEEL\n*TWO* *NOSES*' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const PAPER2 = '#D9D3C4';
const SUN2 = '#E0B52E';
const FL = 300;                 // finger length
const FW = 84;                  // finger width
const IX = -100, MX = -12;      // index / middle finger bases (local)
const GAP = [-81, -285];        // gap between the crossed fingertips (local, k = 1)
const N0 = [470, 720];          // nose tip, frame 0
const HS0 = 0.85;               // hand scale, frame 0
const P0 = { hx: N0[0] - GAP[0] * HS0, hy: N0[1] + 50 - GAP[1] * HS0, hs: HS0 };   // the gap sits just under the nose tip
const GHOST = 230;              // offset of a felt nose

const smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const ramp = (t, t0, t1) => smooth((t - t0) / (t1 - t0));
const lerp = (a, b, k) => a + (b - a) * k;

// a flat nose, front view, tip centre at (0, 0)
function nose(main, shade, hole) {
  const g = svg('g', {});
  g.appendChild(svg('path', { d: 'M-26 -262 C-28 -170 -42 -110 -64 -62 C-100 -32 -116 10 -100 38 C-88 60 -58 62 -42 50 C-24 62 24 62 42 50 C58 62 88 60 100 38 C116 10 100 -32 64 -62 C42 -110 28 -170 26 -262 Z', fill: main }));
  g.appendChild(svg('path', { d: 'M-26 -262 C-28 -170 -42 -110 -64 -62 C-100 -32 -116 10 -100 38 C-92 52 -78 58 -66 56 C-84 20 -70 -30 -40 -62 C-22 -110 -14 -170 -12 -262 Z', fill: shade }));
  for (const sx of [-1, 1]) g.appendChild(svg('ellipse', { cx: sx * 40, cy: 36, rx: 22, ry: 10, fill: hole, transform: `rotate(${sx * 14} ${sx * 40} 36)` }));
  g.appendChild(svg('ellipse', { cx: 6, cy: -10, rx: 22, ry: 14, fill: '#FFFFFF', opacity: 0.3 }));
  return g;
}

// a flat right hand seen from the back, fingers up; index and middle out, the rest folded.
// .set(k): 0 straight, 1 middle crossed over index. .stripes: the two outer sides (index left, middle right).
function hand() {
  const g = svg('g', {});
  const finger = (bx, outerRight, shadow) => {
    const f = svg('g', {});
    if (shadow) f.appendChild(svg('rect', { x: -FW / 2 + 12, y: -FL + 6, width: FW, height: FL + 60, rx: FW / 2, fill: 'rgba(3,5,16,.38)' }));
    f.appendChild(svg('rect', { x: -FW / 2, y: -FL, width: FW, height: FL + 60, rx: FW / 2, fill: C.paper }));
    f.appendChild(svg('rect', { x: -25, y: -FL + 14, width: 50, height: 62, rx: 22, fill: PAPER2 }));
    for (const yy of [-FL * 0.62, -FL * 0.3]) f.appendChild(svg('path', { d: `M-22 ${yy} H22`, stroke: PAPER2, 'stroke-width': 7, 'stroke-linecap': 'round' }));
    const stripe = svg('rect', { x: outerRight ? FW / 2 - 15 : -FW / 2 + 3, y: -FL + 40, width: 12, height: FL - 70, rx: 6, fill: C.sun, opacity: 0 });
    f.appendChild(stripe);
    f.stripe = stripe; f.bx = bx;
    return f;
  };
  g.appendChild(svg('rect', { x: -218, y: 40, width: 74, height: 200, rx: 37, fill: PAPER2, transform: 'rotate(10 -180 240)' }));
  const index = finger(IX, false, false);
  const middle = finger(MX, true, true);
  g.appendChild(index);
  g.appendChild(svg('circle', { cx: 78, cy: -4, r: 46, fill: PAPER2 }));
  g.appendChild(svg('circle', { cx: 154, cy: 12, r: 40, fill: PAPER2 }));
  g.appendChild(middle);
  g.appendChild(svg('rect', { x: -165, y: -12, width: 370, height: 242, rx: 92, fill: C.paper }));
  g.appendChild(svg('path', { d: 'M-60 40 C-20 52 40 52 90 40', fill: 'none', stroke: PAPER2, 'stroke-width': 8, 'stroke-linecap': 'round' }));
  g.set = (k) => {
    index.setAttribute('transform', `translate(${IX} 0) rotate(${(20 * k).toFixed(2)})`);
    middle.setAttribute('transform', `translate(${MX} 0) rotate(${(-30 * k).toFixed(2)})`);
  };
  g.stripes = [index.stripe, middle.stripe];
  g.set(0);
  return g;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { glowA: C.violet, glowB: C.coral });
  const L = ctx.layer('main', 10);
  const stage = canvas(ctx.layer('stage', 8));
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------------- times
  const tCross = cue('cross'), tOver = cue('cross:index'), tTouch = cue('touch'), tGap = cue('touch:gap');
  const tRub = cue('rub'), tFeel = cue('feel'), tAsk = cue('ask'), tTwoN = cue('ask:Two');
  const tCheck = cue('check'), tName = cue('name'), tMap = cue('map'), tSides = cue('sides'), tNever = cue('never');
  const tTwo = cue('two'), tLine = cue('line'), tLoop = cue('loop');
  const tBack = tLoop - 0.1;

  const head = (text, at, o = {}) => { const h = headline(L, text, { y: 360, size: 84, ...o }); h.style.visibility = 'hidden'; fx.words(tl, h, at, o.stagger ? { stagger: o.stagger } : {}); return h; };

  // ---------------------------------------------------------------- the pose: nose (+ felt noses) and hand
  const pose = svg('g', {});
  stage.appendChild(pose);
  const pg = { x: 540, y: 960, s: 1 };                          // whole-pose transform (pivot 540, 960)
  const noseG = svg('g', {});
  const ghostL = nose(C.sun, SUN2, C.ink2), ghostR = nose(C.sun, SUN2, C.ink2);
  const realN = nose(C.paper, PAPER2, C.ink2);
  noseG.append(ghostL, ghostR, realN);
  pose.appendChild(noseG);
  const H = hand();
  pose.appendChild(H);
  const st = { ...P0 };
  const gs = { lx: 0, lo: 0, rx: GHOST, ro: 0.9, n: 1 };

  const kAt = (t) => {
    if (t < tCross - 0.05) return 1;
    if (t < tOver - 0.1) return 1 - ramp(t, tCross - 0.05, tCross + 0.35);
    if (t < tCheck) return ramp(t, tOver - 0.1, tOver + 0.5);
    if (t < tName) return 1 - ramp(t, cue('check:Uncross') - 0.05, cue('check:Uncross') + 0.45);
    if (t < tMap + 0.4) return ramp(t, tName + 0.1, tName + 0.6);
    return 1;
  };
  const rubEnv = (t) => ramp(t, tRub - 0.1, tRub + 0.3) * (1 - ramp(t, tAsk - 0.3, tAsk + 0.1));
  ctx.onFrame((t) => {
    pose.setAttribute('transform', `translate(${pg.x.toFixed(1)} ${pg.y.toFixed(1)}) scale(${pg.s.toFixed(4)}) translate(-540 -960)`);
    const dy = 16 * Math.sin(2 * Math.PI * 1.1 * (t - tRub)) * rubEnv(t);
    H.setAttribute('transform', `translate(${st.hx.toFixed(1)} ${(st.hy + dy).toFixed(1)}) scale(${st.hs.toFixed(4)})`);
    H.set(kAt(t));
    realN.setAttribute('transform', `translate(${N0[0]} ${N0[1]})`);
    realN.setAttribute('opacity', gs.n.toFixed(3));
    ghostL.setAttribute('transform', `translate(${(N0[0] + gs.lx).toFixed(1)} ${N0[1]})`);
    ghostL.setAttribute('opacity', gs.lo.toFixed(3));
    ghostR.setAttribute('transform', `translate(${(N0[0] + gs.rx).toFixed(1)} ${N0[1]})`);
    ghostR.setAttribute('opacity', gs.ro.toFixed(3));
  });

  // ---------------------------------------------------------------- frame 0: hook
  const h0 = headline(L, 'YOUR BRAIN CAN FEEL\nA *SECOND* *NOSE*', { y: 360, size: 88 });
  const w0 = h0.words.slice(-2);
  fx.pulse(tl, w0[0], cue('hook:second') - 0.05, { scale: 1.15 });
  fx.pulse(tl, w0[1], cue('hook:nose') - 0.05, { scale: 1.15 });
  tl.to(gs, { ro: 1, duration: 0.15, yoyo: true, repeat: 1 }, cue('hook:second') - 0.05);
  ctx.sfx('pop', cue('hook:second') - 0.05, { gain: 0.45 });

  // ---------------------------------------------------------------- cross
  fx.out(tl, h0, tCross - 0.2);
  tl.to(noseG, { autoAlpha: 0, duration: 0.22 }, tCross - 0.2);
  tl.set(gs, { rx: 0, ro: 0 }, tCross + 0.1);
  tl.to(st, { hx: 520, hy: 980, hs: 1, duration: 0.55, ease: ctx.EASE.move }, tCross - 0.15);
  ctx.sfx('swish', tCross - 0.15, { gain: 0.5 });
  const h1 = head('CROSS YOUR *FINGERS*', tCross);
  const lIdx = label(L, 'INDEX', { x: 400, y: 600, size: 46, color: C.cyan, cls: 't-display' });
  const lMid = label(L, 'MIDDLE', { x: 560, y: 545, size: 46, color: C.cyan, cls: 't-display' });
  fx.in(tl, lMid, cue('cross:middle') - 0.1);
  fx.in(tl, lIdx, cue('cross:over') - 0.05);
  fx.out(tl, lMid, tOver - 0.12); fx.out(tl, lIdx, tOver - 0.12);
  ctx.sfx('swish', tOver - 0.1, { gain: 0.4 });
  const crossRings = [0, 1].map(() => { const c = svg('circle', { cx: 520 - 56, cy: 980 - 94, r: 20, fill: 'none', stroke: C.sun, 'stroke-width': 7, opacity: 0 }); over.appendChild(c); return c; });
  fx.rings(tl, crossRings, tOver + 0.45, { r1: 30, r2: 110 });
  ctx.sfx('pop', tOver + 0.45, { gain: 0.45 });

  // ---------------------------------------------------------------- touch
  fx.out(tl, h1, tTouch - 0.15);
  const h2 = head('NOSE TIP IN THE *GAP*', tTouch - 0.05);
  tl.fromTo(noseG, { autoAlpha: 0, y: -30 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: ctx.EASE.in, immediateRender: false }, cue('touch:nose') - 0.15);
  ctx.sfx('pop', cue('touch:nose') - 0.15, { gain: 0.5 });
  tl.to(st, { hx: P0.hx, hy: P0.hy, hs: P0.hs, duration: 0.6, ease: ctx.EASE.move }, cue('touch:nose'));
  const gapRings = [0, 1].map(() => { const c = svg('circle', { cx: N0[0], cy: N0[1] + 50, r: 20, fill: 'none', stroke: C.sun, 'stroke-width': 7, opacity: 0 }); over.appendChild(c); return c; });
  fx.rings(tl, gapRings, tGap - 0.05, { r1: 60, r2: 150 });
  ctx.sfx('pop', tGap - 0.05, { gain: 0.45 });

  // ---------------------------------------------------------------- rub / feel
  fx.out(tl, h2, tRub - 0.15);
  const h3 = head('RUB *SLOWLY*', tRub - 0.05, { size: 96 });
  const tip = label(L, 'EYES CLOSED\nHELPS', { x: 800, y: 620, size: 46, color: C.cyan, cls: 't-display', width: 300 });
  fx.in(tl, tip, tFeel + 0.1);
  ctx.sfx('shimmer', tFeel + 0.1, { gain: 0.3 });

  // ---------------------------------------------------------------- ask: two noses
  fx.out(tl, h3, tAsk - 0.15); fx.out(tl, tip, tAsk - 0.15);
  const h4 = head('*TWO* NOSES?', tAsk - 0.05, { size: 110 });
  tl.set(gs, { lx: 0, rx: 0 }, tTwoN - 0.15);
  tl.to(gs, { lx: -GHOST, rx: GHOST, lo: 0.9, ro: 0.9, n: 0.45, duration: 0.55, ease: ctx.EASE.move }, tTwoN - 0.1);
  ctx.sfx('ding', tTwoN - 0.05, { gain: 0.5 });
  fx.pulse(tl, h4, cue('ask:side') - 0.05, { scale: 1.08 });

  // ---------------------------------------------------------------- check: uncross, one nose
  fx.out(tl, h4, tCheck - 0.15);
  const h5 = head('ONE NOSE *AGAIN*', cue('check:Just') - 0.1);
  tl.to(st, { hy: P0.hy + 70, duration: 0.45, ease: ctx.EASE.move }, cue('check:Uncross') - 0.05);
  tl.to(gs, { lx: 0, rx: 0, lo: 0, ro: 0, n: 1, duration: 0.5, ease: ctx.EASE.move }, cue('check:Just') - 0.15);
  ctx.sfx('drop', cue('check:Just') - 0.1, { gain: 0.45 });

  // ---------------------------------------------------------------- name
  fx.out(tl, h5, tName - 0.2);
  tl.to(pg, { y: 1090, s: 0.56, duration: 0.6, ease: ctx.EASE.move }, tName - 0.2);
  tl.to(st, { hy: P0.hy, duration: 0.5, ease: ctx.EASE.move }, tName + 0.1);
  ctx.sfx('whoosh', tName - 0.2, { gain: 0.5 });
  const k1 = kicker(L, "IT'S CALLED", { y: 360 });
  const h6 = headline(L, "ARISTOTLE'S\n*ILLUSION*", { y: 510, size: 108 });
  h6.style.visibility = 'hidden';
  fx.in(tl, k1, tName);
  fx.words(tl, h6, cue('name:Aristotle\'s') - 0.1, { stagger: 0.12 });
  ctx.sfx('thud', cue('name:illusion') - 0.05, { gain: 0.6 });
  const age = label(L, 'OVER 2,000 YEARS OLD', { x: 540, y: 690, size: 50, color: C.cyan, cls: 't-display' });
  fx.in(tl, age, cue('name:over') - 0.1);
  ctx.sfx('pop', cue('name:over') - 0.1, { gain: 0.4 });

  // ---------------------------------------------------------------- map: two panels
  for (const n of [k1, h6, age]) fx.out(tl, n, tMap - 0.2);
  tl.to(pose, { autoAlpha: 0, duration: 0.22 }, tMap - 0.2);
  ctx.sfx('whoosh', tMap - 0.2, { gain: 0.5 });
  const h7 = head('THE TOUCH *MAP*', tMap);
  const lobe = Lobe(L, { x: 540, y: 540, size: 190 });
  lobe.idle(ctx, { amp: 3 });
  fx.in(tl, lobe, tMap + 0.1, { from: 0.5 });
  lobe.look(0, 0.5);
  const DS = 0.62, DY = 977;
  const pans = [panel(L, { x: 300, y: 930, w: 430, h: 500, radius: 36 }), panel(L, { x: 780, y: 930, w: 430, h: 500, radius: 36 })];
  pans.forEach((p) => { p.style.zIndex = 0; });
  const diag = canvas(ctx.layer('diagram', 12));
  const mapH = hand(), realH = hand();
  mapH.setAttribute('transform', `translate(288 ${DY}) scale(${DS})`);
  realH.setAttribute('transform', `translate(768 ${DY}) scale(${DS})`);
  realH.set(1);
  diag.append(mapH, realH);
  const ball = svg('circle', { cx: 768 + GAP[0] * DS, cy: DY + GAP[1] * DS + 14, r: 26, fill: C.sun });
  diag.appendChild(ball);
  const kMap = kicker(L, "BRAIN'S MAP", { x: 300, y: 718 });
  const kReal = kicker(L, 'YOUR HAND', { x: 780, y: 718 });
  const diagAll = [pans[0], pans[1], kMap, kReal];
  gsap.set([mapH, realH, ball], { autoAlpha: 0 });
  fx.in(tl, pans[0], cue('map:map') - 0.15); fx.in(tl, kMap, cue('map:map') - 0.1);
  tl.to(mapH, { autoAlpha: 1, duration: 0.3 }, cue('map:map') - 0.05);
  ctx.sfx('pop', cue('map:map') - 0.15, { gain: 0.5 });
  lobe.lookTo(tl, cue('map:map'), -1, 0.7);
  fx.pulse(tl, kMap, cue('map:usually') - 0.05, { scale: 1.12 });
  fx.in(tl, pans[1], cue('map:usually') + 0.15); fx.in(tl, kReal, cue('map:usually') + 0.2);
  tl.to([realH, ball], { autoAlpha: 1, duration: 0.3 }, cue('map:usually') + 0.25);
  ctx.sfx('pop', cue('map:usually') + 0.15, { gain: 0.45 });

  // ---------------------------------------------------------------- sides: the outer sides light up
  fx.out(tl, h7, tSides - 0.15);
  const h8 = head('OUTER *SIDES*', tSides - 0.05);
  lobe.lookTo(tl, tSides, 1, 0.7);
  tl.to([...realH.stripes], { opacity: 1, duration: 0.25 }, cue('sides:outer') - 0.1);
  tl.to([...mapH.stripes], { opacity: 1, duration: 0.25 }, cue('sides:outer') + 0.05);
  ctx.sfx('shimmer', cue('sides:outer') - 0.1, { gain: 0.4 });
  const ballRings = [0, 1].map(() => { const c = svg('circle', { cx: 768 + GAP[0] * DS, cy: DY + GAP[1] * DS + 14, r: 20, fill: 'none', stroke: C.sun, 'stroke-width': 6, opacity: 0 }); over.appendChild(c); return c; });
  fx.rings(tl, ballRings, cue('sides:face') - 0.05, { r1: 30, r2: 90 });

  // ---------------------------------------------------------------- never: on the map they face away
  fx.out(tl, h8, tNever - 0.15);
  const h9 = head('THEY FACE *AWAY*', tNever - 0.05);
  lobe.lookTo(tl, tNever, -1, 0.7);
  const SY = DY - 175 * DS;
  const xL = 288 + (IX - FW / 2) * DS, xR = 288 + (MX + FW / 2) * DS;
  const arL = arrow(diag, xL - 10, SY, xL - 82, SY, { color: C.coral, width: 9, bend: 0 });
  const arR = arrow(diag, xR + 10, SY, xR + 82, SY, { color: C.coral, width: 9, bend: 0 });
  gsap.set([arL, arR], { autoAlpha: 0 });
  tl.to([arL, arR], { autoAlpha: 1, duration: 0.2 }, cue('never:never') - 0.1);
  ctx.sfx('pop', cue('never:never') - 0.1, { gain: 0.45 });
  lobe.squint(tl, cue('never:both') - 0.1, 0.6);

  // ---------------------------------------------------------------- two: one touch on each side = two things
  fx.out(tl, h9, tTwo - 0.15);
  const h10 = head('ONE TIP, *TWO* NOSES', tTwo - 0.05, { size: 80 });
  tl.to([arL, arR], { autoAlpha: 0, duration: 0.2 }, cue('two:two') - 0.15);
  const BY = DY - 230 * DS;
  const b1 = svg('circle', { cx: xL - 30, cy: BY, r: 26, fill: C.sun }), b2 = svg('circle', { cx: xR + 30, cy: BY, r: 26, fill: C.sun });
  diag.append(b1, b2);
  gsap.set([b1, b2], { autoAlpha: 0 });
  tl.fromTo(b1, { autoAlpha: 0, scale: 0.4, transformOrigin: 'center' }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: ctx.EASE.in, immediateRender: false }, cue('two:one') - 0.1);
  tl.fromTo(b2, { autoAlpha: 0, scale: 0.4, transformOrigin: 'center' }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: ctx.EASE.in, immediateRender: false }, cue('two:side') - 0.1);
  ctx.sfx('ding', cue('two:two') - 0.05, { gain: 0.5 });
  ctx.sfx('pop', cue('two:one') - 0.1, { gain: 0.4 });
  ctx.sfx('pop', cue('two:side') - 0.1, { gain: 0.4 });
  lobe.surprise(tl, cue('two:two') - 0.05, 0.6);

  // ---------------------------------------------------------------- line
  fx.out(tl, h10, tLine - 0.22);
  for (const n of diagAll) fx.out(tl, n, tLine - 0.22);
  tl.to([mapH, realH, ball, b1, b2], { autoAlpha: 0, duration: 0.2 }, tLine - 0.22);
  tl.to(lobe, { y: 640, scale: 1.45, duration: 0.55, ease: ctx.EASE.move }, tLine - 0.2);
  lobe.lookTo(tl, tLine, 0, 0.6, 0.3);
  ctx.sfx('swish', tLine - 0.2, { gain: 0.6 });
  const h11 = headline(L, "YOUR FINGERS MOVED.\nTHE MAP *DIDN'T.*", { y: 1010, size: 86 });
  h11.style.visibility = 'hidden';
  fx.words(tl, h11, tLine - 0.05, { stagger: 0.08 });
  ctx.sfx('thud', cue("line:didn't") - 0.05, { gain: 0.9 });
  lobe.blink(tl, cue("line:didn't") + 0.3);

  // ---------------------------------------------------------------- loop back to frame 0
  tl.set(pg, { x: 540, y: 960, s: 1 }, tMap + 0.5);
  tl.set(st, { hx: P0.hx, hy: P0.hy, hs: P0.hs }, tMap + 0.5);
  tl.set(gs, { lx: 0, lo: 0, rx: GHOST, ro: 0.9, n: 1 }, tMap + 0.5);
  fx.out(tl, h11, tBack); fx.out(tl, lobe, tBack);
  tl.fromTo(pose, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, immediateRender: false }, tBack + 0.05);
  tl.to(h0, { autoAlpha: 1, scale: 1, y: 360, duration: 0.3 }, tBack + 0.25);
  ctx.sfx('whoosh', tBack, { gain: 0.6 });
}
