// The Kohnstamm phenomenon: push the back of your hand out against a door frame, then your arm floats up. Format "try-it".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook        frame 0: headline "YOUR BRAIN WILL PROBABLY / LIFT YOUR ARM WITHOUT YOU"; a flat faceless person,
//                right arm floating up at 62 degrees, a dashed sun arc showing the path it rose along.
//  2 setup       headline out; the arm drops to the side; a doorway (two posts + lintel) pops in around the person.
//  3 press       the right hand moves out until its back touches the right post; rings on the contact; "BACK OF HAND".
//  4 go/c1/c2/c4 the push: "PUSH OUT, HARD" -> "DON'T STOP" -> 3 2 1. A countdown ring with seconds above the
//                doorway; the post glows, a "PUSH" arrow pulses outside it, the arm trembles. Captions quiet.
//  5 step        the doorway slides away; "LET IT HANG"; the arm relaxes to the side.
//  6 hang/ask    silent: the arm starts to rise on its own. "RISING?" + rings on the hand.
//  7 name        kicker "IT'S CALLED" + "THE KOHNSTAMM PHENOMENON" (captions off).
//  8 cmd         person moves right and shrinks; Lobe (your brain) on the left sends "PUSH" pulses down a line to
//                the arm: "STILL SENDING: PUSH". Lobe looks at the arm.
//  9 why         the pulses turn coral; "NOT ONE YOU STARTED"; Lobe squints.
// 10 feel        the arm goes see-through (ghost) and rises a little more: "IT DOESN'T FEEL YOURS".
// 11 line        Lobe big in the middle, "NOT EVERY MOVE / IS ONE YOU CHOSE" (captions off).
// 12 loop        back to frame 0: person centred, arm up, arc, hook headline.
import { background, headline, label, kicker, fx, canvas, arrow, ring, Lobe, place, C, svg, clamp } from '/engine/js/kit.js';

export const tail = 0.3;
export const thumbAt = 0;
export const thumb = { line: 'YOUR ARM WILL\n*FLOAT* *UP*' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const PX = 540, PY = 1180;          // person's feet (centre) at frame 0
const SHX = 140, SHY = -300;        // shoulder offset (local)
const ARM = 262;                    // shoulder to hand centre
const UP = 62;                      // frame-0 arm angle (degrees out from hanging)
const PRESS = 11.9;                 // angle at which the back of the hand touches the post
const POST_L = 254, POST_R = 770, POST_W = 56, LINTEL = 590;
const PAPER2 = '#D9D3C4';
const DOOR = '#3A4577';            // door frame, lighter than the stage so it reads on a phone

const smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const ramp = (t, t0, t1) => smooth((t - t0) / (t1 - t0));
const lerp = (a, b, k) => a + (b - a) * k;

function makePerson(parent) {
  const g = svg('g', {});
  g.appendChild(svg('ellipse', { cx: 0, cy: 0, rx: 150, ry: 16, fill: 'rgba(3,5,16,.45)' }));
  const armL = svg('g', {}, [
    svg('rect', { x: -27, y: -14, width: 54, height: ARM, rx: 27, fill: PAPER2 }),
    svg('circle', { cx: 0, cy: ARM, r: 36, fill: PAPER2 }),
  ]);
  const armRInner = svg('g', {}, [
    svg('rect', { x: -27, y: -14, width: 54, height: ARM, rx: 27, fill: C.paper }),
    svg('circle', { cx: 0, cy: ARM, r: 36, fill: C.paper }),
  ]);
  const armR = svg('g', {}, [armRInner]);
  g.appendChild(armL);
  g.appendChild(svg('path', { d: 'M-118 -336 C-146 -336 -158 -318 -156 -290 L-112 0 L112 0 L156 -290 C158 -318 146 -336 118 -336 Z', fill: C.paper }));
  g.appendChild(svg('circle', { cx: 0, cy: -410, r: 64, fill: C.paper }));
  g.appendChild(armR);
  parent.appendChild(g);
  g.armL = armL; g.armR = armR; g.armRInner = armRInner;
  return g;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: C.coral });
  const L = ctx.layer('main', 10);
  const stage = canvas(ctx.layer('stage', 8));
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------------- times
  const tSetup = cue('setup'), tPress = cue('press:back');
  const tPush = cue('go:push') - 0.05, tThree = cue('c4:Three'), tTwo = cue('c4:two'), tOne = cue('c4:one');
  const tStep = cue('step'), tHang = cue('step:hang'), tRise0 = cue('hang') + 0.15, tAsk = cue('ask');
  const tName = cue('name'), tCmd = cue('cmd'), tWhy = cue('why'), tFeel = cue('feel'), tLine = cue('line'), tLoop = cue('loop');
  const tBack = tLoop - 0.1;                       // everything returns to frame 0 from here

  // ---------------------------------------------------------------- doorway (behind the person)
  const door = svg('g', {});
  const postL = svg('rect', { x: POST_L, y: LINTEL, width: POST_W, height: PY - LINTEL, rx: 10, fill: DOOR });
  const postR = svg('rect', { x: POST_R, y: LINTEL, width: POST_W, height: PY - LINTEL, rx: 10, fill: DOOR });
  const lintel = svg('rect', { x: POST_L, y: LINTEL, width: POST_R + POST_W - POST_L, height: 56, rx: 10, fill: DOOR });
  const glow = svg('rect', { x: POST_R, y: LINTEL + 40, width: POST_W, height: PY - LINTEL - 40, rx: 10, fill: C.sun, opacity: 0 });
  const floor = svg('rect', { x: 150, y: PY - 4, width: 780, height: 8, rx: 4, fill: 'rgba(244,241,234,.16)' });
  door.append(floor, postL, postR, lintel, glow);
  stage.appendChild(door);
  gsap.set(door, { autoAlpha: 0 });

  // ---------------------------------------------------------------- the person
  const person = makePerson(stage);
  const st = { px: PX, py: PY, s: 1 };            // tweened position / scale
  const armAt = (t) => {
    if (t < tSetup + 0.1) return UP;
    if (t < tPress - 0.1) return lerp(UP, 3, ramp(t, tSetup + 0.1, tSetup + 0.7));
    if (t < tStep) return lerp(3, PRESS, ramp(t, tPress - 0.1, tPress + 0.3));
    if (t < tRise0) return lerp(PRESS, 3, ramp(t, tHang - 0.2, tHang + 0.3));
    if (t < tFeel) return lerp(3, UP - 6, ramp(t, tRise0, cue('ask.end') + 0.2));
    if (t < tBack) return lerp(UP - 6, UP + 6, ramp(t, tFeel, tFeel + 1.6));
    return lerp(UP + 6, UP, ramp(t, tBack, tBack + 0.5));
  };
  const ghostAt = (t) => (t < tFeel ? 0 : t < tBack ? ramp(t, cue('feel:feel') - 0.1, cue('feel:feel') + 0.4) : 1 - ramp(t, tBack, tBack + 0.4));
  ctx.onFrame((t) => {
    let a = armAt(t);
    const pushing = t > tPush && t < tOne + 0.25;
    if (pushing) a += 0.35 * Math.sin(t * 31) + 0.2 * Math.sin(t * 17);
    person.setAttribute('transform', `translate(${st.px.toFixed(1)} ${st.py.toFixed(1)}) scale(${st.s.toFixed(4)})`);
    person.armR.setAttribute('transform', `translate(${SHX} ${SHY}) rotate(${(-a).toFixed(2)})`);
    person.armL.setAttribute('transform', `translate(${-SHX} ${SHY}) rotate(4)`);
    person.armRInner.setAttribute('opacity', (1 - 0.55 * ghostAt(t)).toFixed(3));
  });
  // where the right hand is, in stage px
  const handPos = (deg, s = 1, px = PX, py = PY) => {
    const r = deg * Math.PI / 180;
    return [px + s * (SHX + ARM * Math.sin(r)), py + s * (SHY + ARM * Math.cos(r))];
  };

  // ---------------------------------------------------------------- frame 0: hook
  const h0 = headline(L, 'YOUR BRAIN WILL PROBABLY\nLIFT YOUR ARM *WITHOUT* *YOU*', { y: 400, size: 76 });
  const SH0 = [PX + SHX, PY + SHY], AR = 340;
  const arcPt = (deg) => { const r = deg * Math.PI / 180; return [SH0[0] + AR * Math.sin(r), SH0[1] + AR * Math.cos(r)]; };
  const a0 = arcPt(16), a1 = arcPt(54);
  const arcPath = svg('path', { d: `M${a0[0].toFixed(1)} ${a0[1].toFixed(1)} A${AR} ${AR} 0 0 0 ${a1[0].toFixed(1)} ${a1[1].toFixed(1)}`, fill: 'none', stroke: C.sun, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-dasharray': '20 16' });
  const ang = 54 * Math.PI / 180, tx = Math.cos(ang), ty = -Math.sin(ang);     // tangent at the end (direction of travel)
  const hx = a1[0], hy = a1[1], HL = 34;
  const rot = (x, y, d) => [x * Math.cos(d) - y * Math.sin(d), x * Math.sin(d) + y * Math.cos(d)];
  const w1 = rot(-tx * HL, -ty * HL, 0.5), w2 = rot(-tx * HL, -ty * HL, -0.5);
  const arcHead = svg('path', { d: `M${(hx + w1[0]).toFixed(1)} ${(hy + w1[1]).toFixed(1)} L${hx.toFixed(1)} ${hy.toFixed(1)} L${(hx + w2[0]).toFixed(1)} ${(hy + w2[1]).toFixed(1)}`, fill: 'none', stroke: C.sun, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  const arcG = svg('g', {}, [arcPath, arcHead]);
  stage.appendChild(arcG);
  const hand0 = handPos(UP);
  const handRings = [0, 1].map(() => { const c = svg('circle', { cx: hand0[0], cy: hand0[1], r: 20, fill: 'none', stroke: C.sun, 'stroke-width': 7, opacity: 0 }); over.appendChild(c); return c; });
  fx.rings(tl, handRings, cue('hook:arm') - 0.05, { r1: 50, r2: 140 });
  ctx.sfx('pop', cue('hook:arm') - 0.05, { gain: 0.4 });
  fx.pulse(tl, h0.words[h0.words.length - 2], cue('hook:without') - 0.05, { scale: 1.15 });
  fx.pulse(tl, h0.words[h0.words.length - 1], cue('hook:without') + 0.05, { scale: 1.15 });

  // ---------------------------------------------------------------- setup: the doorway
  fx.out(tl, h0, tSetup - 0.15);
  tl.to(arcG, { autoAlpha: 0, duration: 0.2 }, tSetup - 0.15);
  ctx.sfx('swish', tSetup - 0.1, { gain: 0.5 });
  const h1 = headline(L, 'STAND IN A *DOORWAY*', { y: 400, size: 84 });
  gsap.set(h1, { autoAlpha: 0 });
  fx.words(tl, h1, tSetup);
  tl.fromTo(door, { autoAlpha: 0, scale: 0.92, transformOrigin: '540px 1180px' }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: ctx.EASE.in, immediateRender: false }, cue('setup:doorway') - 0.1);
  ctx.sfx('pop', cue('setup:doorway') - 0.1, { gain: 0.5 });
  const downL = label(L, 'ARMS DOWN', { x: 540, y: 520, size: 46, color: C.cyan, cls: 't-display' });
  fx.in(tl, downL, cue('setup:straight') - 0.1);

  // ---------------------------------------------------------------- press: back of the hand on the frame
  fx.out(tl, h1, cue('press') - 0.15); fx.out(tl, downL, cue('press') - 0.15);
  const h2 = headline(L, 'BACK OF HAND\nON THE *FRAME*', { y: 420, size: 80 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.words(tl, h2, cue('press') - 0.05);
  const hp = handPos(PRESS);
  const pressRings = [0, 1].map(() => { const c = svg('circle', { cx: POST_R, cy: hp[1], r: 20, fill: 'none', stroke: C.sun, 'stroke-width': 7, opacity: 0 }); over.appendChild(c); return c; });
  fx.rings(tl, pressRings, cue('press:frame') - 0.05, { r1: 40, r2: 120 });
  ctx.sfx('pop', cue('press:frame') - 0.05, { gain: 0.5 });

  // ---------------------------------------------------------------- the push: timer, glow, arrow
  fx.out(tl, h2, tPush - 0.2);
  const h3 = headline(L, 'PUSH *OUT*, HARD', { y: 330, size: 84 });
  const h4 = headline(L, "DON'T *STOP*", { y: 330, size: 84 });
  gsap.set([h3, h4], { autoAlpha: 0 });
  fx.words(tl, h3, tPush);
  ctx.sfx('thud', tPush, { gain: 0.7 });
  const RX = 540, RY = 478, RR = 66;
  const timer = ring(over, RX, RY, RR, { width: 12 });
  const num = label(L, '0', { x: RX, y: RY + 4, size: 70, color: C.paper, cls: 't-display' });
  const timerG = [timer, num];
  gsap.set(timerG, { autoAlpha: 0 });
  tl.to(timerG, { autoAlpha: 1, duration: 0.25 }, tPush);
  const pushArrow = arrow(over, 850, hp[1] - 6, 975, hp[1] - 6, { color: C.coral, width: 10, bend: 0 });
  const pushL = label(L, 'PUSH', { x: 912, y: hp[1] - 66, size: 44, color: C.coral, cls: 't-display' });
  gsap.set([pushArrow, pushL], { autoAlpha: 0 });
  tl.to([pushArrow, pushL], { autoAlpha: 1, duration: 0.2 }, tPush + 0.1);
  ctx.onFrame((t) => {
    const on = t > tPush && t < tStep;
    timer.set((t - tPush) / (tOne - tPush));
    let n;
    if (t < tThree) n = Math.ceil(tThree - t) + 3; else if (t < tTwo) n = 3; else if (t < tOne) n = 2; else n = 1;
    if (t >= tOne + 0.15) n = 0;
    num.textContent = String(n);
    glow.setAttribute('opacity', on ? (0.18 + 0.1 * Math.sin(t * 6)).toFixed(3) : 0);
    pushArrow.setAttribute('transform', on ? `translate(${(6 * Math.sin(t * 6)).toFixed(1)} 0)` : '');
  });
  fx.pulse(tl, h3, cue('c1:wall') - 0.05, { scale: 1.08 });
  ctx.sfx('pop', cue('c1:wall') - 0.05, { gain: 0.35 });
  fx.out(tl, h3, cue('c2') - 0.15);
  fx.words(tl, h4, cue('c2') - 0.05);
  fx.pulse(tl, h4, cue('c2:harder') - 0.05, { scale: 1.1 });
  ctx.sfx('pop', cue('c2:harder') - 0.05, { gain: 0.35 });
  for (const w of ['Three', 'two', 'one']) { fx.pulse(tl, num, cue('c4:' + w) - 0.03, { scale: 1.25 }); ctx.sfx('tick', cue('c4:' + w) - 0.03, { gain: 0.5 }); }
  fx.out(tl, h4, cue('c4') - 0.15);
  const h5 = headline(L, 'ALMOST...', { y: 330, size: 84, color: C.mute });
  gsap.set(h5, { autoAlpha: 0 });
  fx.words(tl, h5, cue('c4') - 0.05);

  // ---------------------------------------------------------------- step out, let it hang
  for (const n of [h5, num, pushL]) fx.out(tl, n, tStep - 0.1);
  tl.to([timer, pushArrow], { autoAlpha: 0, duration: 0.2 }, tStep - 0.1);
  tl.to(postL, { x: -120, duration: 0.45, ease: 'power2.in' }, tStep);
  tl.to(postR, { x: 120, duration: 0.45, ease: 'power2.in' }, tStep);
  tl.to(door, { autoAlpha: 0, duration: 0.35 }, tStep + 0.1);
  ctx.sfx('whoosh', tStep, { gain: 0.5 });
  const h6 = headline(L, 'LET IT *HANG*', { y: 400, size: 96 });
  gsap.set(h6, { autoAlpha: 0 });
  fx.words(tl, h6, tHang - 0.15);

  // ---------------------------------------------------------------- hang / ask: it rises
  ctx.sfx('rise', tRise0 + 0.2, { gain: 0.35 });
  fx.out(tl, h6, tAsk - 0.15);
  const h7 = headline(L, '*RISING?*', { y: 400, size: 120 });
  gsap.set(h7, { autoAlpha: 0 });
  fx.words(tl, h7, tAsk - 0.05);
  ctx.sfx('ding', tAsk, { gain: 0.5 });
  const askRings = [0, 1].map(() => { const c = svg('circle', { cx: 0, cy: 0, r: 20, fill: 'none', stroke: C.sun, 'stroke-width': 7, opacity: 0 }); over.appendChild(c); return c; });
  const ringAt = (t) => { const p = handPos(armAt(t)); for (const c of askRings) { c.setAttribute('cx', p[0].toFixed(1)); c.setAttribute('cy', p[1].toFixed(1)); } };
  ctx.onFrame((t) => { if (t > tAsk - 0.5 && t < tName) ringAt(t); });
  fx.rings(tl, askRings, tAsk, { r1: 50, r2: 140 });
  fx.rings(tl, askRings, cue('ask:someone') - 0.05, { r1: 50, r2: 140 });
  const notYou = label(L, 'NOT YOU?', { x: 300, y: 820, size: 54, color: C.cyan, cls: 't-display' });
  fx.in(tl, notYou, cue('ask:someone') - 0.05);

  // ---------------------------------------------------------------- name
  fx.out(tl, h7, tName - 0.2); fx.out(tl, notYou, tName - 0.2);
  ctx.sfx('whoosh', tName - 0.2, { gain: 0.5 });
  const k1 = kicker(L, "IT'S CALLED", { y: 330 });
  const h8 = headline(L, 'THE KOHNSTAMM\n*PHENOMENON*', { y: 480, size: 96 });
  gsap.set(h8, { autoAlpha: 0 });
  fx.in(tl, k1, tName);
  fx.words(tl, h8, cue('name:Kohnstamm') - 0.1, { stagger: 0.12 });
  ctx.sfx('thud', cue('name:phenomenon') - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------------- cmd: the brain keeps sending "push"
  fx.out(tl, k1, tCmd - 0.2); fx.out(tl, h8, tCmd - 0.2);
  const MX = 660, MS = 0.82;
  tl.to(st, { px: MX, s: MS, duration: 0.55, ease: ctx.EASE.move }, tCmd - 0.2);
  ctx.sfx('swish', tCmd - 0.2, { gain: 0.5 });
  const lobe = Lobe(L, { x: 270, y: 640, size: 220 });
  lobe.idle(ctx, { amp: 4 });
  fx.in(tl, lobe, tCmd + 0.1, { from: 0.5 });
  lobe.look(1, 0.6);
  const h9 = headline(L, 'STILL SENDING:\n*PUSH*', { y: 400, size: 88 });
  gsap.set(h9, { autoAlpha: 0 });
  fx.words(tl, h9, cue('cmd:sending') - 0.15, { stagger: 0.1 });
  // the signal line: from Lobe to the right shoulder of the moved person
  const sh = [MX + MS * SHX, PY + MS * SHY];
  const A56 = (UP - 6) * Math.PI / 180;
  const P0 = [370, 690], P1 = [770, 600], P2 = [sh[0] + MS * 0.45 * ARM * Math.sin(A56), sh[1] + MS * 0.45 * ARM * Math.cos(A56)];
  const wire = svg('path', { d: `M${P0[0]} ${P0[1]} Q${P1[0]} ${P1[1]} ${P2[0]} ${P2[1]}`, fill: 'none', stroke: 'rgba(244,241,234,.28)', 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-dasharray': '4 18' });
  over.appendChild(wire);
  gsap.set(wire, { autoAlpha: 0 });
  tl.to(wire, { autoAlpha: 1, duration: 0.3 }, cue('cmd:brain') - 0.1);
  const qpt = (k) => [(1 - k) ** 2 * P0[0] + 2 * (1 - k) * k * P1[0] + k * k * P2[0], (1 - k) ** 2 * P0[1] + 2 * (1 - k) * k * P1[1] + k * k * P2[1]];
  const pulses = [0, 1, 2, 3].map(() => { const c = svg('circle', { cx: 0, cy: 0, r: 15, fill: C.sun, opacity: 0 }); over.appendChild(c); return c; });
  const tSig0 = cue('cmd:sending') - 0.1, tSig1 = tLine - 0.2;
  const tCoral = cue('why:leftover') - 0.1;
  ctx.onFrame((t) => {
    const on = t > tSig0 && t < tSig1;
    pulses.forEach((c, i) => {
      if (!on) { c.setAttribute('opacity', 0); return; }
      const k = ((t - tSig0) * 0.75 + i / pulses.length) % 1;
      const p = qpt(k);
      c.setAttribute('cx', p[0].toFixed(1)); c.setAttribute('cy', p[1].toFixed(1));
      c.setAttribute('opacity', (Math.min(1, k * 6, (1 - k) * 6) * clamp((t - tSig0) * 4)).toFixed(3));
      c.setAttribute('fill', t > tCoral ? C.coral : C.sun);
    });
  });
  ctx.sfx('shimmer', tSig0 + 0.1, { gain: 0.35 });
  lobe.blink(tl, cue('cmd:stopped') + 0.1);

  // ---------------------------------------------------------------- why: not one you started
  fx.out(tl, h9, tWhy - 0.15);
  const h10 = headline(L, 'NOT ONE\n_YOU_ STARTED', { y: 400, size: 88 });
  gsap.set(h10, { autoAlpha: 0 });
  fx.words(tl, h10, tWhy - 0.05, { stagger: 0.09 });
  ctx.sfx('drop', cue('why:started') - 0.1, { gain: 0.5 });
  lobe.squint(tl, cue('why:isn\'t') - 0.05, 0.7);

  // ---------------------------------------------------------------- feel: it doesn't feel like yours
  fx.out(tl, h10, tFeel - 0.15);
  const h11 = headline(L, "IT DOESN'T\nFEEL *YOURS*", { y: 400, size: 88 });
  gsap.set(h11, { autoAlpha: 0 });
  fx.words(tl, h11, tFeel - 0.05, { stagger: 0.09 });
  ctx.sfx('shimmer', cue('feel:feel') - 0.1, { gain: 0.45 });
  lobe.lookTo(tl, tFeel, 1, 1);
  lobe.surprise(tl, cue('feel:yours') - 0.05, 0.5);
  const ghostRings = [0, 1].map(() => { const c = svg('circle', { cx: 0, cy: 0, r: 20, fill: 'none', stroke: C.cyan, 'stroke-width': 7, opacity: 0 }); over.appendChild(c); return c; });
  ctx.onFrame((t) => { if (t > tFeel && t < tLine) { const p = handPos(armAt(t), MS, MX, PY); for (const c of ghostRings) { c.setAttribute('cx', p[0].toFixed(1)); c.setAttribute('cy', p[1].toFixed(1)); } } });
  fx.rings(tl, ghostRings, cue('feel:yours') - 0.05, { r1: 40, r2: 120 });

  // ---------------------------------------------------------------- line
  fx.out(tl, h11, tLine - 0.22);
  tl.to(wire, { autoAlpha: 0, duration: 0.2 }, tLine - 0.22);
  tl.to(person, { autoAlpha: 0, duration: 0.25 }, tLine - 0.22);
  tl.to(lobe, { x: 540, y: 640, scale: 1.45, duration: 0.55, ease: ctx.EASE.move }, tLine - 0.2);
  lobe.lookTo(tl, tLine, 0, 0.6, 0.3);
  ctx.sfx('swish', tLine - 0.2, { gain: 0.6 });
  const h12 = headline(L, 'NOT EVERY MOVE\nIS ONE *YOU* *CHOSE*', { y: 1000, size: 92 });
  gsap.set(h12, { autoAlpha: 0 });
  fx.words(tl, h12, tLine - 0.05, { stagger: 0.08 });
  ctx.sfx('thud', cue('line:chose') - 0.05, { gain: 0.9 });
  lobe.blink(tl, cue('line:chose') + 0.3);

  // ---------------------------------------------------------------- loop back to frame 0
  fx.out(tl, h12, tBack); fx.out(tl, lobe, tBack);
  tl.set(st, { px: PX, s: 1 }, tBack);
  tl.fromTo(person, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, immediateRender: false }, tBack + 0.05);
  tl.fromTo(arcG, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, immediateRender: false }, tBack + 0.3);
  tl.to(h0, { autoAlpha: 1, scale: 1, y: 400, duration: 0.3 }, tBack + 0.25);
  ctx.sfx('whoosh', tBack, { gain: 0.6 });
  void END;
}
