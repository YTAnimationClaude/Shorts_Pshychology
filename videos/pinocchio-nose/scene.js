// The Pinocchio illusion: blindfolded volunteers hold their nose; a buzzer on the arm at the elbow makes the muscle
// report a stretch, the arm feels like it swings away, and for some the nose feels like it grows.
// Format "experiment".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook   frame 0: headline "YOUR BRAIN WILL GROW / YOUR NOSE TO COVER A LIE"; a flat faceless profile, blindfolded,
//           holding the tip of its nose; a coral buzzer at the elbow; the felt arm (see-through sun) swung out and a
//           long sun "felt" nose reaching to it.
//  2 scene  felt arm and nose fold back into the real ones, buzzer off. "THE EXPERIMENT", "BLINDFOLDED" label,
//           rings on the nose tip on "tip".
//  3 buzz   the buzzer pops back at the elbow and starts to jitter; "BUZZ" label; rings.
//  4 fool   a coral glow on the upper arm, a coral label "I'M STRETCHING!" from the muscle. "A FAKE *STRETCH*".
//  5 arm    the felt (sun) forearm swings away from the face. Sun label "FELT ARM". "THE ARM SAYS *AWAY*".
//  6 but    rings on the real fingers on the nose. "THE FINGERS SAY *NOSE*".
//  7 give   a dashed coral line between the felt hand and the nose tip, "?" (captions off: "SOMETHING HAS TO GIVE").
//  8 some   the felt nose stretches out to the felt hand. "THE NOSE *STRETCHES*". Ding.
//  9 grow   "longer and longer": arm and nose push out twice more.
// 10 name   kicker "IT'S CALLED" + "THE PINOCCHIO ILLUSION" (captions off).
// 11 why    pose shrinks to the left; Lobe (your brain) on the right; two reports pop under it: "ARM: MOVING AWAY",
//           "FINGERS: ON THE NOSE". "THE BODY *MAP*".
// 12 clash  the reports shake and turn coral, Lobe squints. "*CONFLICT*".
// 13 cost   the nose pulses with rings, Lobe widens. "A *LONGER* NOSE".
// 14 line   pose back to full size; "THE LIE CAME FROM YOUR *ARM*." / "YOUR *NOSE* PAID FOR IT." (captions off),
//           rings on the buzzer.
// 15 loop   back to frame 0.
import { background, headline, label, kicker, fx, canvas, Lobe, C, svg, clamp } from '/engine/js/kit.js';

export const tail = 0.4;
export const thumbAt = 0;
export const thumb = { line: 'WHY IS YOUR\nNOSE *GROWING?*' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const PAPER2 = '#D9D3C4';
const HEAD = [420, 640], HR = 118;
const S = [440, 900];                 // shoulder
const E = [640, 1000];                // elbow (pivot of the felt forearm)
const V0 = [-28, -265];               // elbow -> fist
const TIP = [-4, -48];                // fist -> nose tip
const B1 = [520, 586], B2 = [534, 690];   // nose base (top, bottom), hidden under the head
const A0 = 50;                        // felt arm angle at frame 0 (degrees)

const lerp = (a, b, k) => a + (b - a) * k;
const BASE = { x: 540, y: 770, s: 1.1 };   // the pose's resting transform (pivot 540, 800)
const map = ([x, y], g = BASE) => [g.x + (x - 540) * g.s, g.y + (y - 800) * g.s];
const rot = ([x, y], deg) => { const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return [x * c - y * s, x * s + y * c]; };
const tipAt = (deg) => { const v = rot([V0[0] + TIP[0], V0[1] + TIP[1]], deg); return [E[0] + v[0], E[1] + v[1]]; };
const fistAt = (deg) => { const v = rot(V0, deg); return [E[0] + v[0], E[1] + v[1]]; };
const noseD = ([tx, ty]) => `M${B1[0]} ${B1[1]} L${(tx - 8).toFixed(1)} ${(ty - 10).toFixed(1)} Q${(tx + 14).toFixed(1)} ${(ty + 2).toFixed(1)} ${(tx - 2).toFixed(1)} ${(ty + 16).toFixed(1)} L${B2[0]} ${B2[1]} Z`;

// forearm + fist + pinching fingers, drawn from the elbow (0, 0) along V0
function forearm(color, shade) {
  const g = svg('g', {});
  const [fx_, fy] = V0;
  g.appendChild(svg('line', { x1: 0, y1: 0, x2: fx_, y2: fy + 20, stroke: color, 'stroke-width': 64, 'stroke-linecap': 'round' }));
  g.appendChild(svg('circle', { cx: fx_, cy: fy, r: 44, fill: color }));
  g.appendChild(svg('rect', { x: fx_ - 40, y: fy - 70, width: 26, height: 62, rx: 13, fill: shade }));   // thumb, under the nose
  g.appendChild(svg('rect', { x: fx_ + 8, y: fy - 74, width: 28, height: 66, rx: 14, fill: color }));    // index, in front
  return g;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { glowA: C.violet, glowB: C.coral });
  const L = ctx.layer('main', 10);
  const stage = canvas(ctx.layer('stage', 8));
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------------- times
  const tScene = cue('scene'), tBuzz = cue('buzz'), tFool = cue('fool'), tArm = cue('arm'), tBut = cue('but');
  const tGive = cue('give'), tSome = cue('some'), tGrow = cue('grow'), tName = cue('name'), tWhy = cue('why');
  const tClash = cue('clash'), tCost = cue('cost'), tLine = cue('line'), tLoop = cue('loop');
  const tBack = ctx.dur - 0.05;

  const head = (text, at, o = {}) => { const h = headline(L, text, { y: 360, size: 84, ...o }); h.style.visibility = 'hidden'; fx.words(tl, h, at, o.stagger ? { stagger: o.stagger } : {}); return h; };

  // ---------------------------------------------------------------- the pose
  const pose = svg('g', {});
  stage.appendChild(pose);
  const pg = { ...BASE };
  // torso, neck, upper arm
  pose.appendChild(svg('ellipse', { cx: 430, cy: 1192, rx: 200, ry: 14, fill: 'rgba(3,5,16,.45)' }));
  pose.appendChild(svg('path', { d: 'M250 1190 C250 1000 300 880 420 862 C520 850 582 920 600 1010 C614 1080 614 1150 612 1190 Z', fill: C.paper }));
  pose.appendChild(svg('rect', { x: 384, y: 730, width: 74, height: 150, rx: 30, fill: C.paper }));
  const upper = svg('line', { x1: S[0], y1: S[1], x2: E[0], y2: E[1], stroke: PAPER2, 'stroke-width': 80, 'stroke-linecap': 'round' });
  pose.appendChild(upper);
  const glow = svg('line', { x1: S[0] + 40, y1: S[1] + 20, x2: E[0] - 40, y2: E[1] - 20, stroke: C.coral, 'stroke-width': 46, 'stroke-linecap': 'round', opacity: 0 });
  pose.appendChild(glow);
  // noses: felt (sun) behind the real one, both behind the head
  const feltNose = svg('path', { d: noseD(tipAt(0)), fill: C.sun });
  const realNose = svg('path', { d: noseD(tipAt(0)), fill: C.paper });
  pose.append(feltNose, realNose);
  // head + blindfold
  pose.appendChild(svg('circle', { cx: HEAD[0], cy: HEAD[1], r: HR, fill: C.paper }));
  const clip = svg('clipPath', { id: 'headclip' }, [svg('circle', { cx: HEAD[0], cy: HEAD[1], r: HR })]);
  pose.appendChild(clip);
  const band = svg('rect', { x: 290, y: 596, width: 260, height: 46, fill: C.ink3, 'clip-path': 'url(#headclip)' });
  pose.appendChild(band);
  pose.appendChild(svg('path', { d: 'M306 606 C270 612 252 640 246 676 L266 680 C274 652 288 636 308 630 Z', fill: C.ink3 }));
  pose.appendChild(svg('path', { d: 'M306 614 C282 628 276 660 284 694 L304 690 C298 664 302 644 312 634 Z', fill: C.ink3 }));
  // real forearm, then the felt forearm on top (see-through sun)
  const realArm = forearm(C.paper, PAPER2);
  realArm.setAttribute('transform', `translate(${E[0]} ${E[1]})`);
  pose.appendChild(realArm);
  const feltArm = forearm(C.sun, '#E0B52E');
  pose.appendChild(feltArm);
  // the buzzer at the elbow, on the tendon side
  const buzzer = svg('g', {});
  const BZ = [600, 968];
  buzzer.appendChild(svg('rect', { x: -44, y: -28, width: 88, height: 56, rx: 18, fill: C.coral }));
  buzzer.appendChild(svg('circle', { cx: 0, cy: 0, r: 11, fill: C.ink }));
  const arcs = svg('g', { fill: 'none', stroke: C.paper, 'stroke-width': 6, 'stroke-linecap': 'round' }, [
    svg('path', { d: 'M-62 -18 Q-74 0 -62 18' }), svg('path', { d: 'M-80 -28 Q-96 0 -80 28' }),
    svg('path', { d: 'M62 -18 Q74 0 62 18' }), svg('path', { d: 'M80 -28 Q96 0 80 28' }),
  ]);
  buzzer.appendChild(arcs);
  const bzWrap = svg('g', { transform: `translate(${BZ[0]} ${BZ[1]}) rotate(27)` }, [buzzer]);
  pose.appendChild(bzWrap);

  // state: ga = felt arm angle, go = felt arm opacity, gn = 0 nose at the real tip .. 1 nose at the felt fist,
  // gno = felt nose opacity, bz = buzz amount, bo = buzzer opacity
  const st = { ga: A0, go: 0.88, gn: 1, gno: 1, bz: 1, bo: 1, real: 1 };
  ctx.onFrame((t) => {
    pose.setAttribute('transform', `translate(${pg.x.toFixed(1)} ${pg.y.toFixed(1)}) scale(${pg.s.toFixed(4)}) translate(-540 -800)`);
    feltArm.setAttribute('transform', `translate(${E[0]} ${E[1]}) rotate(${st.ga.toFixed(2)})`);
    feltArm.setAttribute('opacity', st.go.toFixed(3));
    const t0 = tipAt(0), t1 = tipAt(st.ga);
    feltNose.setAttribute('d', noseD([lerp(t0[0], t1[0], st.gn), lerp(t0[1], t1[1], st.gn)]));
    feltNose.setAttribute('opacity', st.gno.toFixed(3));
    const j = st.bz * 3.2 * Math.sin(2 * Math.PI * 23 * t);
    buzzer.setAttribute('transform', `translate(${j.toFixed(2)} ${(j * 0.4).toFixed(2)})`);
    arcs.setAttribute('opacity', (st.bz * 0.9).toFixed(3));
    bzWrap.setAttribute('opacity', st.bo.toFixed(3));
  });

  // ---------------------------------------------------------------- frame 0: hook
  const h0 = headline(L, 'YOUR BRAIN WILL GROW\nYOUR NOSE TO COVER A *LIE*', { y: 360, size: 80 });
  fx.pulse(tl, h0.words[h0.words.length - 1], cue('hook:lie') - 0.05, { scale: 1.2 });
  fx.pulse(tl, h0.words[5], cue('hook:nose') - 0.05, { scale: 1.12 });
  ctx.sfx('pop', cue('hook:lie') - 0.05, { gain: 0.45 });

  // ---------------------------------------------------------------- scene: the volunteer holds the nose
  fx.out(tl, h0, tScene - 0.2);
  tl.to(st, { ga: 0, gn: 0, duration: 0.55, ease: ctx.EASE.move }, tScene - 0.2);
  tl.to(st, { go: 0, gno: 0, bz: 0, bo: 0, duration: 0.3 }, tScene + 0.2);
  ctx.sfx('swish', tScene - 0.2, { gain: 0.5 });
  const k1 = kicker(L, 'THE EXPERIMENT', { y: 330 });
  fx.in(tl, k1, tScene + 0.05);
  const h1 = head('EYES *COVERED*', cue('scene:blindfolded') - 0.1, { y: 420, size: 80 });
  const lBand = label(L, 'BLINDFOLD', { x: 200, y: 520, size: 44, color: C.cyan, cls: 't-display' });
  fx.in(tl, lBand, cue('scene:blindfolded') + 0.1);
  const tipRings = [0, 1].map(() => { const c = svg('circle', { cx: map(tipAt(0))[0], cy: map(tipAt(0))[1], r: 20, fill: 'none', stroke: C.sun, 'stroke-width': 7, opacity: 0 }); over.appendChild(c); return c; });
  fx.rings(tl, tipRings, cue('scene:tip') - 0.05, { r1: 40, r2: 130 });
  ctx.sfx('pop', cue('scene:tip') - 0.05, { gain: 0.45 });

  // ---------------------------------------------------------------- buzz
  for (const n of [k1, h1, lBand]) fx.out(tl, n, tBuzz - 0.15);
  const h2 = head('A *BUZZER*', cue('buzz:buzzed') - 0.15, { size: 96 });
  tl.fromTo(st, { bo: 0 }, { bo: 1, duration: 0.3, immediateRender: false }, cue('buzz:buzzed') - 0.1);
  tl.to(st, { bz: 1, duration: 0.2 }, cue('buzz:buzzed') + 0.15);
  ctx.sfx('pop', cue('buzz:buzzed') - 0.1, { gain: 0.5 });
  ctx.sfx('shimmer', cue('buzz:buzzed') + 0.15, { gain: 0.3 });
  const lElbow = label(L, 'ELBOW', { x: 830, y: 1140, size: 46, color: C.cyan, cls: 't-display' });
  fx.in(tl, lElbow, cue('buzz:elbow') - 0.1);
  const bzRings = [0, 1].map(() => { const c = svg('circle', { cx: map(BZ)[0], cy: map(BZ)[1], r: 20, fill: 'none', stroke: C.sun, 'stroke-width': 7, opacity: 0 }); over.appendChild(c); return c; });
  fx.rings(tl, bzRings, cue('buzz:elbow') - 0.05, { r1: 60, r2: 150 });

  // ---------------------------------------------------------------- fool: the muscle reports a stretch
  fx.out(tl, h2, tFool - 0.15); fx.out(tl, lElbow, tFool - 0.15);
  const h3 = head('A FAKE *STRETCH*', cue('fool:fools') - 0.1, { size: 92 });
  tl.to(glow, { opacity: 0.85, duration: 0.3 }, cue('fool:muscle') - 0.1);
  tl.to(glow, { opacity: 0.45, duration: 0.25, yoyo: true, repeat: 3 }, cue('fool:muscle') + 0.25);
  const lie = label(L, '"I\'M STRETCHING!"', { x: 800, y: 1150, size: 50, color: C.coral, cls: 't-display' });
  fx.in(tl, lie, cue('fool:stretching') - 0.15);
  ctx.sfx('pop', cue('fool:stretching') - 0.15, { gain: 0.45 });
  tl.to(glow, { opacity: 0, duration: 0.3 }, tArm + 0.3);

  // ---------------------------------------------------------------- arm: the felt arm swings away
  fx.out(tl, h3, tArm - 0.15); fx.out(tl, lie, tArm + 0.2);
  const h4 = head('THE ARM SAYS *AWAY*', tArm - 0.05);
  tl.set(st, { ga: 0, gn: 0, gno: 0 }, tArm - 0.1);
  tl.to(st, { go: 0.88, duration: 0.2 }, cue('arm:swinging') - 0.15);
  tl.to(st, { ga: A0, duration: 0.9, ease: ctx.EASE.move }, cue('arm:swinging') - 0.05);
  ctx.sfx('whoosh', cue('arm:swinging') - 0.05, { gain: 0.45 });
  const lFelt = label(L, 'WHAT IT FEELS', { x: 860, y: 1010, size: 44, color: C.sun, cls: 't-display' });
  fx.in(tl, lFelt, cue('arm:away') - 0.05);

  // ---------------------------------------------------------------- but: the fingers still on the nose
  fx.out(tl, h4, tBut - 0.15);
  const h5 = head('THE FINGERS SAY *NOSE*', tBut - 0.05, { size: 80 });
  fx.rings(tl, tipRings, cue('but:still') - 0.05, { r1: 40, r2: 130 });
  ctx.sfx('pop', cue('but:still') - 0.05, { gain: 0.45 });

  // ---------------------------------------------------------------- give: the gap
  fx.out(tl, h5, tGive - 0.15); fx.out(tl, lFelt, tGive - 0.15);
  const h6 = head('SOMETHING HAS\nTO *GIVE*', tGive - 0.05, { size: 92 });
  const [gx1, gy1] = map(tipAt(0)), [gx2, gy2] = map(tipAt(A0));
  const gap = svg('line', { x1: gx1 + 14, y1: gy1, x2: gx2 - 10, y2: gy2, stroke: C.coral, 'stroke-width': 8, 'stroke-dasharray': '4 18', 'stroke-linecap': 'round', opacity: 0 });
  stage.appendChild(gap);
  const q = label(L, '?', { x: (gx1 + gx2) / 2 + 10, y: (gy1 + gy2) / 2 - 70, size: 110, color: C.coral, cls: 't-display' });
  tl.to(gap, { opacity: 1, duration: 0.25 }, tGive);
  fx.in(tl, q, cue('give:give') - 0.1);
  ctx.sfx('pop', cue('give:give') - 0.1, { gain: 0.45 });

  // ---------------------------------------------------------------- some: the nose stretches
  fx.out(tl, h6, tSome - 0.15); fx.out(tl, q, tSome - 0.1);
  tl.to(gap, { opacity: 0, duration: 0.2 }, cue('some:nose') - 0.1);
  const h7 = head('THE NOSE *STRETCHES*', tSome - 0.05, { size: 80 });
  tl.set(st, { gno: 1 }, cue('some:nose') - 0.2);
  tl.to(st, { gn: 1, duration: 0.7, ease: ctx.EASE.move }, cue('some:nose') - 0.15);
  ctx.sfx('rise', cue('some:nose') - 0.4, { gain: 0.4 });
  ctx.sfx('ding', cue('some:nose') + 0.45, { gain: 0.5 });

  // ---------------------------------------------------------------- grow: longer and longer
  tl.to(st, { ga: 62, duration: 0.5, ease: ctx.EASE.move }, cue('grow:longer') - 0.1);
  tl.to(st, { ga: 72, duration: 0.5, ease: ctx.EASE.move }, cue('grow:longer#2') - 0.1);
  ctx.sfx('swish', cue('grow:longer') - 0.1, { gain: 0.4 });
  ctx.sfx('swish', cue('grow:longer#2') - 0.1, { gain: 0.45, pitch: 2 });

  // ---------------------------------------------------------------- name
  fx.out(tl, h7, tName - 0.2);
  const k2 = kicker(L, "IT'S CALLED", { y: 300 });
  const h8 = headline(L, 'THE *PINOCCHIO* ILLUSION', { y: 385, size: 80, width: 980 });
  h8.style.visibility = 'hidden';
  fx.in(tl, k2, tName - 0.05);
  fx.words(tl, h8, cue('name:Pinocchio') - 0.15, { stagger: 0.1 });
  ctx.sfx('thud', cue('name:Pinocchio') - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------------- why: the body map, built from reports
  fx.out(tl, k2, tWhy - 0.2); fx.out(tl, h8, tWhy - 0.2);
  tl.to(pg, { x: 330, y: 790, s: 0.62, duration: 0.6, ease: ctx.EASE.move }, tWhy - 0.2);
  ctx.sfx('whoosh', tWhy - 0.2, { gain: 0.5 });
  const h9 = head('THE BODY *MAP*', cue('why:builds') - 0.1, { size: 92 });
  const lobe = Lobe(L, { x: 790, y: 640, size: 210 });
  lobe.idle(ctx, { amp: 3 });
  fx.in(tl, lobe, tWhy + 0.1, { from: 0.5 });
  lobe.look(-0.8, 0.4);
  const r1 = headline(L, 'ARM: *MOVING* *AWAY*', { x: 770, y: 880, size: 52, width: 470 });
  const r2 = headline(L, 'FINGERS: ~ON~ ~THE~ ~NOSE~', { x: 770, y: 990, size: 52, width: 470 });
  fx.in(tl, r1, cue('why:reports') - 0.2);
  fx.in(tl, r2, cue('why:reports') + 0.1);
  ctx.sfx('pop', cue('why:reports') - 0.2, { gain: 0.45 });
  ctx.sfx('pop', cue('why:reports') + 0.1, { gain: 0.4 });
  lobe.lookTo(tl, cue('why:reports'), -0.2, 1);

  // ---------------------------------------------------------------- clash
  fx.out(tl, h9, tClash - 0.15);
  const h10 = head('*CONFLICT*', cue('clash:clash') - 0.15, { size: 110 });
  tl.to([r1, r2], { x: '+=14', duration: 0.05, yoyo: true, repeat: 5, ease: 'none' }, cue('clash:clash') - 0.05);
  ctx.sfx('thud', cue('clash:clash') - 0.05, { gain: 0.5 });
  lobe.squint(tl, cue('clash:clash'), 0.6);
  lobe.lookTo(tl, cue('clash:story') - 0.1, -1, 0.3);

  // ---------------------------------------------------------------- cost: a longer nose
  fx.out(tl, h10, tCost - 0.15);
  const h11 = head('A *LONGER* NOSE', tCost - 0.05, { size: 92 });
  const [sx, sy] = map(tipAt(80), { x: 330, y: 790, s: 0.62 });
  const noseRings = [0, 1].map(() => { const c = svg('circle', { cx: sx, cy: sy, r: 20, fill: 'none', stroke: C.sun, 'stroke-width': 7, opacity: 0 }); over.appendChild(c); return c; });
  tl.to(st, { ga: 80, duration: 0.5, ease: ctx.EASE.move }, cue('cost:longer') - 0.15);
  fx.rings(tl, noseRings, cue('cost:nose') - 0.05, { r1: 40, r2: 120 });
  ctx.sfx('ding', cue('cost:longer') - 0.05, { gain: 0.45 });
  lobe.surprise(tl, cue('cost:longer') - 0.05, 0.5);

  // ---------------------------------------------------------------- line: the lie came from the arm
  fx.out(tl, h11, tLine - 0.22);
  for (const n of [r1, r2, lobe]) fx.out(tl, n, tLine - 0.22);
  tl.to(pg, { ...BASE, duration: 0.55, ease: ctx.EASE.move }, tLine - 0.2);
  tl.to(st, { ga: 62, duration: 0.55, ease: ctx.EASE.move }, tLine - 0.2);
  ctx.sfx('swish', tLine - 0.2, { gain: 0.55 });
  const h12 = headline(L, 'THE LIE CAME FROM YOUR *ARM*.\nYOUR *NOSE* PAID FOR IT.', { y: 360, size: 74, width: 960 });
  h12.style.visibility = 'hidden';
  gsap.set(h12, { autoAlpha: 1 }); gsap.set(h12.words, { autoAlpha: 0, y: 40, scale: 0.8 });
  const wA = h12.words.slice(0, 6), wB = h12.words.slice(6);
  tl.to(wA, { autoAlpha: 1, y: 0, scale: 1, duration: 0.34, ease: ctx.EASE.in, stagger: 0.07 }, tLine - 0.05);
  tl.to(wB, { autoAlpha: 1, y: 0, scale: 1, duration: 0.34, ease: ctx.EASE.in, stagger: 0.07 }, tLoop - 0.05);
  fx.rings(tl, bzRings, cue('line:arm') - 0.05, { r1: 60, r2: 150 });
  ctx.sfx('thud', cue('line:arm') - 0.05, { gain: 0.8 });
  ctx.sfx('pop', cue('loop:nose') - 0.05, { gain: 0.4 });

  // ---------------------------------------------------------------- loop back to frame 0
  tl.to(st, { ga: A0, duration: 0.4, ease: ctx.EASE.move }, tLoop + 0.1);
  fx.out(tl, h12, tBack);
  tl.to(h0, { autoAlpha: 1, scale: 1, y: 360, duration: 0.3 }, tBack + 0.05);
  ctx.sfx('whoosh', tBack, { gain: 0.5 });
}
