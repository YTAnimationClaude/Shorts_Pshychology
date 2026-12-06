// Why your recorded voice sounds wrong (air + bone conduction of your own voice). Format "why-you".
// The head is a faceless flat profile (the channel draws no faces). No references on screen.
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook    frame 0: "IS THAT *YOU?*" + a phone with an unplayed voice message. On "play" the waveform
//            starts to fill yellow and bounce (it plays).
//  2 cringe  the phone slides left; Lobe pops in on the right and squints at it; a coral "?" pops.
//  3 why     "SO WHY?" (captions off); Lobe looks up.
//  4 two     a big flat profile head; sound arcs leave the mouth; kicker "TWO WAYS"; Lobe moves bottom-left.
//  5 air     a dashed cyan loop from the mouth, out through the air and round into the ear; dots travel on it;
//            label AIR, kicker "WHAT EVERYONE ELSE HEARS".
//  6 bone    a coral path inside the head, mouth to ear; the skull pulses; label BONE; rings at the ear.
//  7 bass    panel of 8 sound bars LOW..HIGH under a small head icon, kicker "IN YOUR HEAD"; the low bars grow.
//  8 mic     the icon becomes a microphone, kicker "ON THE RECORDING"; on "gone" the low bars drop (ghost outlines).
//  9 study   kicker "IN ONE STUDY"; a phone plays; three figures, a coral "?" pops over each on "recognize".
// 10 line    "HOW YOU *REALLY* SOUND" (captions off); on "outside" back to frame 0 (phone + "IS THAT YOU?").
import { background, headline, label, kicker, fx, canvas, Lobe, place, figure, panel, C, svg, clamp } from '/engine/js/kit.js';

export const tail = 0.35;
export const thumbAt = 0;
export const thumb = { line: 'WHY IT SOUNDS\nLIKE *NOT* YOU' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const BODY = '#3A4680';

// ---------------------------------------------------------------- a phone with one voice message
const BAR_H = [22, 38, 56, 30, 70, 48, 84, 60, 40, 74, 52, 34, 62, 44, 28, 50, 36, 20];
function phone(parent, x, y, s = 1) {
  const p = svg('svg', { width: 500 * s, height: 860 * s, viewBox: '-250 -430 500 860' });
  p.style.overflow = 'visible';
  p.appendChild(svg('rect', { x: -232, y: -412, width: 464, height: 824, rx: 64, fill: BODY }));
  p.appendChild(svg('rect', { x: -208, y: -388, width: 416, height: 776, rx: 46, fill: C.ink2 }));
  p.appendChild(svg('rect', { x: -60, y: -372, width: 120, height: 22, rx: 11, fill: BODY }));
  // header: contact dot + name line
  p.appendChild(svg('circle', { cx: -150, cy: -296, r: 30, fill: C.mute }));
  p.appendChild(svg('rect', { x: -104, y: -306, width: 150, height: 20, rx: 10, fill: C.line }));
  // earlier text messages (placeholders, no words)
  p.appendChild(svg('rect', { x: -40, y: -200, width: 220, height: 64, rx: 26, fill: C.line }));
  p.appendChild(svg('rect', { x: -180, y: -110, width: 260, height: 64, rx: 26, fill: C.ink3 }));
  // the voice message bubble
  p.appendChild(svg('rect', { x: -190, y: 10, width: 380, height: 150, rx: 40, fill: C.ink3 }));
  p.appendChild(svg('circle', { cx: -122, cy: 85, r: 44, fill: C.sun }));
  p.appendChild(svg('path', { d: 'M-136 61 L-98 85 L-136 109 Z', fill: C.ink }));
  const bars = BAR_H.map((h, i) => {
    const bx = -58 + i * 13.4;
    const r = svg('rect', { x: bx, y: 85 - h / 2, width: 8, height: h, rx: 4, fill: C.mute });
    p.appendChild(r);
    return { r, h };
  });
  parent.appendChild(p); place(p, x, y);
  // p.play(t, t0, t1): fills the waveform from t0 to t1 and bounces the played part
  p.show = (prog, t) => {
    bars.forEach(({ r, h }, i) => {
      const on = prog > 0 && i / bars.length <= prog;
      const k = on && prog < 1 ? 0.72 + 0.28 * Math.abs(Math.sin(t * 9 + i * 1.7)) : 1;
      const hh = h * k;
      r.setAttribute('height', hh.toFixed(1)); r.setAttribute('y', (85 - hh / 2).toFixed(1));
      r.setAttribute('fill', on ? C.sun : C.mute);
    });
  };
  p.show(0, 0);
  return p;
}

// ---------------------------------------------------------------- a flat profile head facing right (no face)
// local coords: ear at (-25, 20), mouth at (165, 110)
const HEAD_D = 'M-150 -40 C-150 -200 20 -240 110 -150 C150 -110 160 -60 160 -20 L195 40 L165 62 L170 96 L160 128 C150 172 112 190 70 190 L40 200 L40 290 L-110 290 L-100 150 C-150 100 -155 40 -150 -40 Z';
function head(fill = C.paper) {
  const g = svg('g', {});
  g.appendChild(svg('path', { d: HEAD_D, fill }));
  g.appendChild(svg('path', { d: 'M-130 -70 C-120 -190 30 -220 110 -150 C40 -170 -60 -170 -130 -70 Z', fill: '#5468FF' }));   // hair
  g.appendChild(svg('ellipse', { cx: -25, cy: 20, rx: 26, ry: 40, fill: '#DCD6CA' }));                                  // ear
  return g;
}

// ---------------------------------------------------------------- a microphone icon
function mic(parent, x, y, s = 1) {
  const m = svg('svg', { width: 200 * s, height: 260 * s, viewBox: '-100 -130 200 260' });
  m.style.overflow = 'visible';
  m.appendChild(svg('rect', { x: -42, y: -120, width: 84, height: 150, rx: 42, fill: C.paper }));
  m.appendChild(svg('path', { d: 'M-70 -10 C-70 50 -36 74 0 74 C36 74 70 50 70 -10', fill: 'none', stroke: C.paper, 'stroke-width': 14, 'stroke-linecap': 'round' }));
  m.appendChild(svg('path', { d: 'M0 74V116M-44 118H44', fill: 'none', stroke: C.paper, 'stroke-width': 14, 'stroke-linecap': 'round' }));
  for (const yy of [-80, -50, -20]) m.appendChild(svg('path', { d: `M-26 ${yy}H26`, stroke: C.mute, 'stroke-width': 8, 'stroke-linecap': 'round' }));
  parent.appendChild(m); place(m, x, y);
  return m;
}

function pulseRing(svgRoot, x, y, color = C.sun) {
  const c = svg('circle', { cx: x, cy: y, r: 20, fill: 'none', stroke: color, 'stroke-width': 7, opacity: 0 });
  svgRoot.appendChild(c); return c;
}
function ringPulse(tl, c, at, { r1 = 24, r2 = 90, dur = 0.55 } = {}) {
  tl.fromTo(c, { attr: { r: r1 }, opacity: 0.95 }, { attr: { r: r2 }, opacity: 0, duration: dur, ease: 'power2.out', immediateRender: false }, at);
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));
  const front = ctx.layer('front', 30);

  // ---------------------------------------------------------- 1 hook (frame 0)
  const PX = 540, PY = 770;
  const ph = phone(L, PX, PY, 1);
  const h0 = headline(L, 'IS THAT *YOU?*', { y: 262, size: 110 });
  const tPlay0 = cue('hook:play') - 0.05, tPlay1 = cue('cringe:me.end');
  const tBack = cue('line:outside') - 0.35;
  ctx.onFrame((t) => {
    const p = t >= tBack - 0.3 ? 0 : clamp((t - tPlay0) / (tPlay1 - tPlay0));
    ph.show(p, t);
  });
  ctx.sfx('tick', tPlay0, { gain: 0.7 });
  const wv = [0, 1, 2].map((i) => {
    const a = svg('path', { d: `M${PX + 230 + i * 34} ${PY + 30} q 28 55 0 110`, fill: 'none', stroke: C.sun, 'stroke-width': 9, 'stroke-linecap': 'round', opacity: 0 });
    over.appendChild(a); return a;
  });
  wv.forEach((a, i) => tl.to(a, { opacity: 1, duration: 0.2, yoyo: true, repeat: 3, repeatDelay: 0.15 }, tPlay0 + 0.15 + i * 0.12));

  // ---------------------------------------------------------- 2 cringe
  const tCr = cue('cringe');
  tl.to(ph, { x: 330, y: 760, scale: 0.8, duration: 0.55, ease: ctx.EASE.move }, tCr - 0.25);
  const lobe = Lobe(front, { x: 800, y: 820, size: 240 });
  lobe.idle(ctx);
  fx.in(tl, lobe, tCr, { from: 0.4 });
  ctx.sfx('pop', tCr, { gain: 0.5, pitch: 3 });
  lobe.look(-0.9, 0.2);
  lobe.squint(tl, cue('cringe:not') - 0.1, 0.7);
  tl.to(ph, { rotation: -4, duration: 0.09, ease: 'power1.inOut', yoyo: true, repeat: 3 }, cue('cringe:not') - 0.05);
  ctx.sfx('brake', cue('cringe:not') - 0.05, { gain: 0.5 });
  const qm = label(L, '?', { x: 860, y: 560, size: 150, color: C.coral, cls: 't-display' });
  fx.in(tl, qm, cue('cringe:me') - 0.05);

  // ---------------------------------------------------------- 3 why
  const tWhy = cue('why');
  for (const n of [ph, h0, qm]) fx.out(tl, n, tWhy - 0.22);
  ctx.sfx('whoosh', tWhy - 0.2, { gain: 0.6 });
  tl.to(lobe, { x: 540, y: 1020, scale: 0.85, duration: 0.5, ease: ctx.EASE.move }, tWhy - 0.2);
  const hWhy = headline(L, 'SO *WHY?*', { y: 640, size: 190 });
  gsap.set(hWhy, { autoAlpha: 0 });
  fx.words(tl, hWhy, tWhy, { stagger: 0.14 });
  lobe.lookTo(tl, tWhy + 0.1, 0, -1, 0.25);
  ctx.sfx('thud', cue('why:why') - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- 4 two: the head
  const tTwo = cue('two');
  fx.out(tl, hWhy, tTwo - 0.2);
  tl.to(lobe, { x: 150, y: 1140, scale: 0.62, duration: 0.55, ease: ctx.EASE.move }, tTwo - 0.2);
  lobe.lookTo(tl, tTwo + 0.2, 1, -0.6, 0.25);
  const HX = 500, HY = 760, HS = 1.25;
  const hs = svg('svg', { width: 700 * HS, height: 760 * HS, viewBox: '-350 -380 700 760' });
  hs.style.overflow = 'visible';
  const hd = head();
  hs.appendChild(hd);
  L.appendChild(hs); place(hs, HX, HY);
  const EAR = [HX - 25 * HS, HY + 20 * HS], MOUTH = [HX + 172 * HS, HY + 110 * HS];
  fx.in(tl, hs, tTwo, { from: 0.85 });
  ctx.sfx('pop', tTwo, { gain: 0.6 });
  const talk = [0, 1, 2].map((i) => {
    const a = svg('path', { d: `M${MOUTH[0] + 28 + i * 30} ${MOUTH[1] - 34 - i * 10} q 24 ${34 + i * 10} 0 ${68 + i * 20}`, fill: 'none', stroke: C.paper, 'stroke-width': 8, 'stroke-linecap': 'round', opacity: 0 });
    over.appendChild(a); return a;
  });
  const tTalk = cue('two:talk') - 0.1;
  talk.forEach((a, i) => tl.to(a, { opacity: 0.9, duration: 0.18, yoyo: true, repeat: 5, repeatDelay: 0.12 }, tTalk + i * 0.1));
  const k2 = kicker(L, 'TWO WAYS IN', { y: 330, color: C.sun });
  fx.in(tl, k2, cue('two:two') - 0.1);
  ctx.sfx('ding', cue('two:two') - 0.05, { gain: 0.5 });
  const earR = pulseRing(over, EAR[0], EAR[1]);
  ringPulse(tl, earR, cue('two:ears') - 0.05);

  // ---------------------------------------------------------- 5 air: the loop round through the air
  const tAir = cue('air:air') - 0.25;
  const airD = `M${MOUTH[0] + 20} ${MOUTH[1] + 10} C 990 ${MOUTH[1] + 70} 1000 470 740 405 C 480 345 250 420 262 620 C 270 730 360 ${EAR[1] + 4} ${EAR[0] - 22} ${EAR[1]}`;
  const air = svg('path', { d: airD, fill: 'none', stroke: C.cyan, 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-dasharray': '2 26' });
  const airHead = svg('path', { d: `M${EAR[0] - 60} ${EAR[1] - 26} L${EAR[0] - 24} ${EAR[1]} L${EAR[0] - 62} ${EAR[1] + 24}`, fill: 'none', stroke: C.cyan, 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0 });
  const airG = svg('g', {}, [air, airHead]);
  over.appendChild(airG);
  gsap.set(air, { opacity: 0 });
  tl.to(air, { opacity: 1, duration: 0.3 }, tAir);
  tl.to(airHead, { opacity: 1, duration: 0.2 }, tAir + 0.4);
  const dots = [0, 1, 2, 3].map(() => { const d = svg('circle', { r: 13, cx: 0, cy: 0, fill: C.cyan, opacity: 0 }); over.appendChild(d); return d; });
  let AL = 0;
  const tAirEnd = cue('bone:skull') - 0.4;
  ctx.onFrame((t) => {
    if (!AL) AL = air.getTotalLength();
    const live = t > tAir && t < tAirEnd;
    dots.forEach((d, i) => {
      if (!live) { d.setAttribute('opacity', 0); return; }
      const ph2 = ((t - tAir) * 0.55 + i / dots.length) % 1;
      const pt = air.getPointAtLength(AL * ph2);
      d.setAttribute('cx', pt.x.toFixed(1)); d.setAttribute('cy', pt.y.toFixed(1));
      d.setAttribute('opacity', Math.min(1, (t - tAir) * 3, (tAirEnd - t) * 4).toFixed(2));
    });
  });
  ctx.sfx('swish', tAir, { gain: 0.6 });
  const lAir = label(L, 'AIR', { x: 860, y: 600, size: 64, color: C.cyan, cls: 't-display' });
  fx.in(tl, lAir, tAir + 0.1);
  fx.out(tl, k2, cue('air:everyone') - 0.3);
  const k3 = kicker(L, 'WHAT EVERYONE ELSE HEARS', { y: 330 });
  fx.in(tl, k3, cue('air:everyone') - 0.15);
  ctx.sfx('pop', cue('air:everyone') - 0.15, { gain: 0.4 });
  lobe.lookTo(tl, tAir + 0.2, 1, -1, 0.3);

  // ---------------------------------------------------------- 6 bone: the path inside the skull
  const tBone = cue('bone:skull') - 0.2;
  tl.to(airG, { opacity: 0.25, duration: 0.3 }, tBone - 0.2);
  fx.out(tl, lAir, tBone - 0.2);
  fx.out(tl, k3, tBone - 0.2);
  const k4 = kicker(L, 'THROUGH THE BONE', { y: 330, color: C.coral });
  fx.in(tl, k4, tBone);
  fx.pulse(tl, hs, tBone, { scale: 1.05 });
  ctx.sfx('thud', tBone, { gain: 0.6 });
  const bone = svg('path', { d: `M${MOUTH[0] - 18} ${MOUTH[1] - 4} C ${HX + 120} ${HY + 160} ${HX + 40} ${HY + 120} ${EAR[0] + 30} ${EAR[1] + 22}`, fill: 'none', stroke: C.coral, 'stroke-width': 16, 'stroke-linecap': 'round' });
  over.appendChild(bone);
  const tCarry = cue('bone:carry') - 0.15;
  gsap.set(bone, { opacity: 1 });
  fx.draw(tl, bone, tCarry, 0.7);
  ctx.sfx('rise', tCarry, { gain: 0.5 });
  const lBone = label(L, 'BONE', { x: 800, y: 1110, size: 64, color: C.coral, cls: 't-display' });
  fx.in(tl, lBone, cue('bone:bones') - 0.1);
  const earR2 = pulseRing(over, EAR[0], EAR[1], C.coral), earR3 = pulseRing(over, EAR[0], EAR[1], C.sun);
  const tInner = cue('bone:inner') - 0.1;
  ringPulse(tl, earR2, tInner, { r1: 30, r2: 110 });
  ringPulse(tl, earR3, tInner + 0.25, { r1: 30, r2: 110 });
  ctx.sfx('ding', tInner, { gain: 0.6 });
  lobe.lookTo(tl, tBone + 0.1, 1, -0.3, 0.25);
  lobe.blink(tl, cue('bone:ear') + 0.1);

  // ---------------------------------------------------------- 7 bass: the sound picture in your head
  const tBass = cue('bass');
  for (const n of [hs, airG, bone, lBone, k4]) fx.out(tl, n, tBass - 0.22);
  ctx.sfx('whoosh', tBass - 0.2, { gain: 0.6 });
  const k5 = kicker(L, 'IN YOUR HEAD', { y: 330 });
  fx.in(tl, k5, tBass);
  // a small head icon above the panel
  const ic = svg('svg', { width: 170, height: 180, viewBox: '-180 -250 400 560' });
  ic.style.overflow = 'visible';
  ic.appendChild(head());
  L.appendChild(ic); place(ic, 540, 450);
  fx.in(tl, ic, tBass + 0.05, { from: 0.6 });
  const pnl = panel(L, { x: 540, y: 820, w: 800, h: 480 });
  fx.in(tl, pnl, tBass + 0.1, { from: 0.9 });
  const bsv = svg('svg', { width: 1080, height: 1920, viewBox: '0 0 1080 1920' });
  bsv.classList.add('abs'); bsv.style.left = '0px'; bsv.style.top = '0px'; bsv.style.overflow = 'visible';
  L.appendChild(bsv);
  const BASE = 990, BW = 60, GAP = 30, X0 = 540 - (8 * BW + 7 * GAP) / 2;
  const startH = [150, 150, 150, 150, 150, 150, 150, 150];
  const bars = startH.map((h, i) => {
    const r = svg('rect', { x: X0 + i * (BW + GAP), y: BASE - h, width: BW, height: h, rx: 12, fill: C.paper });
    bsv.appendChild(r); return r;
  });
  const ghosts = [380, 320, 260].map((h, i) => {
    const r = svg('rect', { x: X0 + i * (BW + GAP), y: BASE - h, width: BW, height: h, rx: 12, fill: 'none', stroke: C.sun, 'stroke-width': 5, 'stroke-dasharray': '14 12', opacity: 0 });
    bsv.appendChild(r); return r;
  });
  gsap.set(bsv, { autoAlpha: 0 });
  tl.to(bsv, { autoAlpha: 1, duration: 0.25 }, tBass + 0.2);
  const lLow = label(L, 'LOW', { x: X0 + BW + 15, y: 1030, size: 34, color: C.cyan, cls: 'kicker' });
  const lHigh = label(L, 'HIGH', { x: X0 + 7 * (BW + GAP) - 30 + BW / 2, y: 1030, size: 34, color: C.cyan, cls: 'kicker' });
  fx.in(tl, lLow, tBass + 0.3); fx.in(tl, lHigh, tBass + 0.4);
  const tLow = cue('bass:low') - 0.1;
  [380, 320, 260].forEach((h, i) => {
    tl.to(bars[i], { attr: { height: h, y: BASE - h }, fill: C.sun, duration: 0.45, ease: 'back.out(1.6)' }, tLow + i * 0.08);
  });
  ctx.sfx('rise', tLow - 0.1, { gain: 0.5 });
  fx.pulse(tl, bsv, cue('bass:deeper') - 0.05, { scale: 1.03 });
  ctx.sfx('thud', cue('bass:deeper') - 0.05, { gain: 0.7 });
  lobe.lookTo(tl, tLow, 1, -0.5, 0.25);
  lobe.blink(tl, cue('bass:fuller') + 0.05);

  // ---------------------------------------------------------- 8 mic: the recording only catches the air
  const tMic = cue('mic:microphone') - 0.2;
  fx.out(tl, k5, tMic - 0.15); fx.out(tl, ic, tMic - 0.15);
  const k6 = kicker(L, 'ON THE RECORDING', { y: 330, color: C.sun });
  const mc = mic(L, 540, 455, 0.72);
  fx.in(tl, k6, tMic); fx.in(tl, mc, tMic + 0.05, { from: 0.5 });
  ctx.sfx('pop', tMic + 0.05, { gain: 0.6 });
  const tGone = cue('mic:gone') - 0.12;
  ghosts.forEach((g) => tl.to(g, { opacity: 0.9, duration: 0.15 }, tGone));
  [70, 95, 125].forEach((h, i) => {
    tl.to(bars[i], { attr: { height: h, y: BASE - h }, fill: C.mute, duration: 0.35, ease: 'power3.in' }, tGone + i * 0.05);
  });
  ctx.sfx('drop', tGone, { gain: 0.7 });
  lobe.surprise(tl, tGone + 0.1, 0.6);

  // ---------------------------------------------------------- 9 study: people don't know their own voice
  const tSt = cue('study');
  for (const n of [k6, mc, pnl, bsv, lLow, lHigh]) fx.out(tl, n, tSt - 0.22);
  ctx.sfx('swish', tSt - 0.2, { gain: 0.6 });
  const k7 = kicker(L, 'IN ONE STUDY', { y: 320 });
  fx.in(tl, k7, tSt);
  const ph3 = phone(L, 540, 590, 0.52);
  fx.in(tl, ph3, tSt + 0.05, { from: 0.6 });
  const tP3 = cue('study:recorded') - 0.6, tP3b = cue('line') - 0.1;
  ctx.onFrame((t) => ph3.show(t < tP3 ? 0 : clamp((t - tP3) / (tP3b - tP3)), t));
  const ppl = [270, 540, 810].map((x, i) => {
    const f = figure(L, { x, y: 1030, size: 210 });
    fx.in(tl, f, cue('study:people') - 0.15 + i * 0.1, { from: 0.5 });
    ctx.sfx('pop', cue('study:people') - 0.15 + i * 0.1, { gain: 0.35, pitch: 2 + i });
    return f;
  });
  const qs = [270, 540, 810].map((x, i) => {
    const q = label(L, '?', { x: x + 70, y: 880, size: 110, color: C.coral, cls: 't-display' });
    fx.in(tl, q, cue('study:recognize') - 0.1 + i * 0.12);
    return q;
  });
  ctx.sfx('ding', cue('study:recognize') - 0.1, { gain: 0.5 });
  tl.to(lobe, { x: 860, y: 560, duration: 0.5, ease: ctx.EASE.move }, tSt - 0.2);
  lobe.lookTo(tl, tSt + 0.2, -1, 0.1, 0.25);
  lobe.squint(tl, cue('study:recognize'), 0.6, 0.35);

  // ---------------------------------------------------------- 10 line + loop back to frame 0
  const tLine = cue('line');
  for (const n of [k7, ph3, ...ppl, ...qs]) fx.out(tl, n, tLine - 0.22);
  tl.to(lobe, { x: 540, y: 1030, scale: 0.9, duration: 0.5, ease: ctx.EASE.move }, tLine - 0.2);
  lobe.lookTo(tl, tLine, 0, -0.8, 0.25);
  ctx.sfx('swish', tLine - 0.2, { gain: 0.6 });
  const hL = headline(L, 'HOW YOU\n*REALLY* SOUND', { y: 620, size: 140 });
  gsap.set(hL, { autoAlpha: 0 });
  fx.words(tl, hL, tLine + 0.1, { stagger: 0.12 });
  ctx.sfx('thud', cue('line:sound') - 0.05, { gain: 0.9 });
  lobe.blink(tl, cue('line:sound') + 0.1);
  fx.out(tl, hL, tBack - 0.15);
  fx.out(tl, lobe, tBack - 0.15);
  // the opening phone returns to centre, full size, unplayed, then the opening headline
  tl.set(ph, { x: PX, y: PY, scale: 0.6, rotation: 0 }, tBack - 0.05);
  tl.to(ph, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power3.out' }, tBack);
  ctx.sfx('whoosh', tBack - 0.05, { gain: 0.6 });
  tl.set(h0, { y: 262, scale: 1 }, tBack);
  tl.to(h0, { autoAlpha: 1, duration: 0.3 }, Math.min(tBack + 0.3, END - 0.45));
}
