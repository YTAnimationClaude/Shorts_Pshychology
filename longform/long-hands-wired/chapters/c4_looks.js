// Chapter 4 (Test 3 / 5 palms, Test 4 / 5 foot): it is about how the movement LOOKS.
// m1 two hands from above (left palm down, right flips palm up), index fingers point forward.
// m2 -> palm1: still panel, one sun metronome dot (1.6 Hz rising to 2.2 Hz on "Go a little faster"), "Easiest way?".
// m3-m4: the hands wag as mirror images about a dashed line; forearm muscle bands; "LOOKS MIRRORED" / "DIFFERENT MUSCLES".
// m5: an eye and a mirrored shape -> "How it looks"; Lobe; one shape flipped over the line; "+ muscles"; "Some of both".
// m6: a seated face-less figure (side view), right foot circling clockwise, right hand drawing a 6 in the air.
// foot1: still panel, only a foot icon with a clockwise arrow and the 6 being drawn every 1.5 s.
// m7: the arrow flips to counter-clockwise (coral), the 6 falls apart; "Same side, same way". m8: three chips.
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, label, keyPhrase, headline, tag, Lobe, fx, svgLayer, arrow, canvas2d } from '/engine/js/kit.js';
import { stillPanel, progressBar, drawHandTop, makeMetro } from './lib/c45_parts.js';

const TAU = Math.PI * 2;
const HL = 700, HR = 1220, HY = 520, HS = 0.95;        // the two hands (left palm down, right palm up)
const MX = 960;                                         // mirror line

// the "6" in the air, normalized (y down): a stem from the top right curving down the left, then the loop
// counter-clockwise on screen (left -> bottom -> right -> top -> left). broken 0..1 = the 6 falling apart.
function sixPt(u, broken = 0) {
  u = clamp(u);
  if (u < 0.35) {
    const v = u / 0.35, a = (1 - v) * (1 - v), b = 2 * v * (1 - v), c = v * v;
    return [a * 0.3 + b * -0.55 + c * -0.5, a * -1.05 + b * -0.75 + c * 0.45];
  }
  const v = (u - 0.35) / 0.65, ang = Math.PI - TAU * v * (1 - 0.3 * broken);
  const r = 0.5 * (1 + broken * 0.35 * Math.sin(v * 7.0 + 0.6)), cy = 0.45 + broken * 0.12 * v;
  return [r * Math.cos(ang) + broken * 0.22 * Math.sin(v * 11 + 1.1), cy + r * Math.sin(ang) * (1 - 0.35 * broken)];
}
function drawSix(g, cx, cy, sc, u, color, alpha, broken = 0, width = 12) {
  if (u <= 0 || alpha <= 0) return;
  g.save(); g.globalAlpha *= alpha; g.strokeStyle = color; g.lineWidth = width; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath();
  const n = Math.max(2, Math.ceil(80 * u));
  for (let i = 0; i <= n; i++) { const [x, y] = sixPt((u * i) / n, broken); i ? g.lineTo(cx + x * sc, cy + y * sc) : g.moveTo(cx + x * sc, cy + y * sc); }
  g.stroke(); g.restore();
}
// circular arrow around (cx, cy): 280 degrees, rotated by rot, head at the leading end (dir +1 clockwise on screen)
function circArrow(g, cx, cy, r, rot, dir, color, alpha, width = 10) {
  if (alpha <= 0) return;
  g.save(); g.globalAlpha *= alpha; g.strokeStyle = color; g.fillStyle = color; g.lineWidth = width; g.lineCap = 'round';
  const span = (280 * Math.PI) / 180, a0 = rot, a1 = rot + dir * span;
  g.beginPath(); g.arc(cx, cy, r, a0, a1, dir < 0); g.stroke();
  const hx = cx + r * Math.cos(a1), hy = cy + r * Math.sin(a1), tx = -Math.sin(a1) * dir, ty = Math.cos(a1) * dir, nx = Math.cos(a1), ny = Math.sin(a1), L = width * 2.8;
  g.beginPath(); g.moveTo(hx + tx * L, hy + ty * L); g.lineTo(hx - tx * L * 0.4 + nx * L * 0.8, hy - ty * L * 0.4 + ny * L * 0.8); g.lineTo(hx - tx * L * 0.4 - nx * L * 0.8, hy - ty * L * 0.4 - ny * L * 0.8); g.closePath(); g.fill();
  g.restore();
}
// a thick limb segment with a shade edge (flat, bottom-right shade)
function limb(g, x1, y1, x2, y2, w, base = C.paper, shade = '#CFC9BC') {
  g.lineCap = 'round';
  g.strokeStyle = shade; g.lineWidth = w; g.beginPath(); g.moveTo(x1 + 5, y1 + 6); g.lineTo(x2 + 5, y2 + 6); g.stroke();
  g.strokeStyle = base; g.lineWidth = w - 4; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
}
function footShape(g, ax, ay, rot, s = 1) {
  // side view, toes to the right: heel bump behind the ankle, flat sole, rounded toes
  const path = () => { g.beginPath(); g.moveTo(-26, -34); g.quadraticCurveTo(-52, 10, -36, 34); g.quadraticCurveTo(-30, 44, -14, 44); g.lineTo(118, 44);
    g.quadraticCurveTo(150, 44, 146, 20); g.quadraticCurveTo(140, 2, 104, -4); g.quadraticCurveTo(60, -10, 28, -34); g.closePath(); };
  g.save(); g.translate(ax, ay); g.rotate(rot); g.scale(s, s);
  g.save(); g.translate(5, 6); path(); g.fillStyle = '#CFC9BC'; g.fill(); g.restore();
  path(); g.fillStyle = C.paper; g.fill();
  g.restore();
}
export default function build(ctx) {
  const { tl, cue } = ctx;
  const B = (id) => ctx.beat(id);
  background(ctx);
  const world = ctx.layer('world', 10), calm = ctx.layer('calm', 25), stim = ctx.layer('stim', 30), ui = ctx.layer('ui', 40);
  for (const l of [world, stim, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);

  // ------------------------------------------------------------ anchors
  const PAN1 = cue('m2:and') - 0.3, PAL_E = B('palm1').e;
  const F1 = B('foot1'), PAN2 = F1.s - 0.6;
  const M3 = cue('m3'), M5 = cue('m5'), M6 = cue('m6'), M7 = cue('m7'), M8 = cue('m8');

  // ------------------------------------------------------------ tags (hidden during the holds)
  const t3 = tag(ui, 'Test 3 / 5'); fx.fadeIn(tl, t3, 0.2, 0.4); fx.fadeOut(tl, t3, PAN1, 0.3);
  const t3b = tag(ui, 'Test 3 / 5'); fx.fadeIn(tl, t3b, PAL_E + 0.5, 0.4); fx.fadeOut(tl, t3b, M6 - 0.3, 0.3);
  const t4 = tag(ui, 'Test 4 / 5'); fx.fadeIn(tl, t4, M6 + 0.1, 0.4); fx.fadeOut(tl, t4, PAN2, 0.3);
  const t4b = tag(ui, 'Test 4 / 5'); fx.fadeIn(tl, t4b, F1.e + 0.3, 0.4); fx.fadeOut(tl, t4b, M8 - 0.3, 0.3);

  // ------------------------------------------------------------ the hands (one canvas on the world layer)
  const H = { a: 0, flip: 0, len: 0.3, wag: 0, band: 0, pr: 1 };
  const hc = canvas2d(world);
  const WAG_F = 1.2, wagT0 = cue('m3:mirror') - 0.1;
  ctx.onFrame((t) => {
    const g = hc.g; g.clearRect(0, 0, 1920, 1080);
    if (H.a <= 0.001) return;
    const th = H.wag * Math.sin(TAU * WAG_F * (t - wagT0));          // mirror pattern: left tilts +th, right -th
    const vel = Math.cos(TAU * WAG_F * (t - wagT0));
    const inward = clamp(vel * 1.6 + 0.0) * H.band, outward = clamp(-vel * 1.6) * H.band;
    // left hand (palm down, thumb toward the middle); right hand flips from palm down to palm up
    drawHandTop(g, { x: HL, y: HY, s: HS, sx: 1, palmUp: false, ang: th, len: H.len, alpha: H.a, band: H.band > 0 ? [outward, inward] : null });
    const p = H.flip, sxr = -Math.cos(Math.PI * p);
    drawHandTop(g, { x: HR, y: HY, s: HS * H.pr, sx: Math.abs(sxr) < 0.02 ? 0.02 : sxr, palmUp: p > 0.5, ang: -th, len: H.len, alpha: H.a, band: H.band > 0 ? [inward, outward] : null });
  });
  tl.to(H, { a: 1, duration: 0.35, ease: 'power2.out' }, 0.15);
  ctx.sfx('pop', 0.15, { gain: 0.4 });
  const back = keyPhrase(world, 'Back to your *fingers*', { x: 960, y: 140, size: 76 });
  fx.in(tl, back, cue('m1:Back') - 0.1); fx.out(tl, back, cue('m1:turn') - 0.3);
  // flip the right hand on "palm up"
  tl.to(H, { flip: 1, duration: 0.5, ease: 'power2.inOut' }, cue('m1:up') - 0.3); ctx.sfx('swish', cue('m1:up') - 0.3, { gain: 0.45 });
  const lUp = label(world, 'PALM UP', { x: HR, y: 862, size: 52, color: C.cyan, cls: 't-mono' });
  const lDn = label(world, 'PALM DOWN', { x: HL, y: 862, size: 52, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lUp, cue('m1:up') - 0.05); fx.in(tl, lDn, cue('m1:down') - 0.15);
  // point both index fingers forward
  tl.to(H, { len: 1, duration: 0.45, ease: 'back.out(1.6)' }, cue('m1:Point') - 0.1); ctx.sfx('pop', cue('m1:Point'), { gain: 0.4, pitch: 3 });
  const fwd = keyPhrase(world, 'Point *forward*', { x: 960, y: 140, size: 76 });
  fx.in(tl, fwd, cue('m1:forward') - 0.25); fx.out(tl, fwd, cue('m2:wag') - 0.25);

  // m2: "wag them side to side": double arrows across each finger
  const wa = svgLayer(world);
  const dbl = (cx) => {
    const g = svg('g'); const y = 160, w = 110;
    g.append(svg('line', { x1: cx - w, y1: y, x2: cx + w, y2: y, stroke: C.cyan, 'stroke-width': 9, 'stroke-linecap': 'round' }));
    for (const s of [-1, 1]) g.append(svg('path', { d: `M${cx + s * (w - 26)} ${y - 24} L${cx + s * w} ${y} L${cx + s * (w - 26)} ${y + 24}`, fill: 'none', stroke: C.cyan, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
    wa.appendChild(g); return g;
  };
  const tipL = HL + 52 * HS, tipR = HR + 52 * HS;
  const dA = dbl(tipL), dB = dbl(tipR);
  fx.in(tl, dA, cue('m2:wag') - 0.1); fx.in(tl, dB, cue('m2:wag') - 0.02);
  tl.to([dA, dB], { x: 18, duration: 0.25, ease: 'sine.inOut', yoyo: true, repeat: 3 }, cue('m2:side') - 0.05);
  ctx.sfx('swish', cue('m2:wag') - 0.1, { gain: 0.35 });
  fx.out(tl, dA, PAN1); fx.out(tl, dB, PAN1);
  tl.to(H, { a: 0, duration: 0.4, ease: 'none' }, PAN1);
  fx.fadeOut(tl, lUp, PAN1, 0.3); fx.fadeOut(tl, lDn, PAN1, 0.3);

  // ------------------------------------------------------------ m2 -> palm1: still panel + metronome dot
  stillPanel(ctx, calm, PAN1, PAL_E + 0.05, { fadeIn: 0.5, fadeOut: 0.5 });
  const MS = PAN1 + 0.55;
  const metro = makeMetro({ S: MS, E: PAL_E - 0.1, f0: 1.6, f1: 2.2, R: cue('m2:Go'), D: 2.0 });
  const mc = canvas2d(stim);
  const MA = { a: 0 };
  ctx.onFrame((t) => {
    const g = mc.g; g.clearRect(0, 0, 1920, 1080);
    if (MA.a <= 0.001) return;
    g.save(); g.globalAlpha = MA.a;
    g.fillStyle = 'rgba(244,241,234,.12)'; g.beginPath(); g.roundRect(560, 467, 800, 6, 3); g.fill();
    for (const ex of [560, 1360]) { g.beginPath(); g.roundRect(ex - 3, 452, 6, 36, 3); g.fill(); }
    const x = 960 - 400 * Math.cos(metro.phase(t));
    g.fillStyle = 'rgba(3,5,16,.35)'; g.beginPath(); g.ellipse(x + 6, 478, 40, 40, 0, 0, TAU); g.fill();
    g.fillStyle = C.sun; g.beginPath(); g.arc(x, 470, 40, 0, TAU); g.fill();
    g.restore();
  });
  tl.to(MA, { a: 1, duration: 0.3, ease: 'none' }, MS - 0.3); tl.to(MA, { a: 0, duration: 0.35, ease: 'none' }, PAL_E + 0.05);
  for (const tt of metro.ticks) ctx.sfx('tick', tt, { gain: 0.35, pitch: 2 });
  const easy = label(stim, 'Easiest way?', { x: 960, y: 200, size: 56, color: C.paper, cls: 't-mono' });
  fx.fadeIn(tl, easy, cue('m2:easiest') - 0.3, 0.3); fx.fadeOut(tl, easy, PAL_E, 0.3);
  progressBar(ctx, stim, B('palm1').s, PAL_E);

  // ------------------------------------------------------------ m3-m4: the mirror pattern, different muscles
  tl.to(H, { a: 1, duration: 0.4, ease: 'none' }, PAL_E + 0.1);
  const lUp2 = label(world, 'PALM UP', { x: HR, y: 862, size: 52, color: C.cyan, cls: 't-mono' });
  const lDn2 = label(world, 'PALM DOWN', { x: HL, y: 862, size: 52, color: C.cyan, cls: 't-mono' });
  fx.fadeIn(tl, lUp2, PAL_E + 0.2, 0.3); fx.fadeIn(tl, lDn2, PAL_E + 0.2, 0.3);
  const which = keyPhrase(world, 'Which *way*?', { x: 960, y: 140, size: 80 });
  fx.in(tl, which, cue('m3:Which') - 0.1); fx.out(tl, which, cue('m3:mirror') - 0.3);
  const mirQ = keyPhrase(world, 'Mirror *images*?', { x: 960, y: 140, size: 80 });
  fx.in(tl, mirQ, cue('m3:mirror') - 0.1); fx.out(tl, mirQ, cue('m4:study') - 0.3);
  const ml = svgLayer(world);
  const mline = svg('line', { x1: MX, y1: 250, x2: MX, y2: 790, stroke: 'rgba(244,241,234,.55)', 'stroke-width': 6, 'stroke-dasharray': '18 14', 'stroke-linecap': 'round' });
  ml.appendChild(mline); gsap.set(mline, { opacity: 0 });
  tl.to(mline, { opacity: 1, duration: 0.4 }, cue('m3:mirror') - 0.15);
  tl.to(H, { wag: 0.3, duration: 0.5, ease: 'power2.out' }, wagT0);
  ctx.sfx('whoosh', cue('m3:mirror') - 0.15, { gain: 0.3 });
  const study = label(world, 'ONE STUDY', { x: 960, y: 140, size: 52, color: C.cyan, cls: 't-mono' });
  fx.in(tl, study, cue('m4:study') - 0.1); fx.out(tl, study, cue('m4:looks') - 0.3);
  // "with one palm up": the palm-up hand and its label pulse
  tl.to(H, { pr: 1.08, duration: 0.18, ease: 'power2.out', yoyo: true, repeat: 1 }, cue('m4:palm') - 0.05);
  fx.pulse(tl, lUp2, cue('m4:palm') - 0.05, { scale: 1.15 });
  const looks = label(world, 'LOOKS MIRRORED', { x: 960, y: 140, size: 52, color: C.sun, cls: 't-mono' });
  fx.in(tl, looks, cue('m4:looks') - 0.1); fx.out(tl, looks, cue('m4:still') - 0.35);
  // "uses different muscles": the forearm bands light (on the left hand the thumb side, on the right the little-finger side)
  fx.out(tl, lUp2, cue('m4:different') - 0.35); fx.out(tl, lDn2, cue('m4:different') - 0.35);
  tl.to(H, { band: 1, duration: 0.4 }, cue('m4:different') - 0.1);
  const diff = label(world, 'DIFFERENT MUSCLES', { x: 960, y: 862, size: 52, color: C.coral, cls: 't-mono' });
  fx.in(tl, diff, cue('m4:different') - 0.1); fx.out(tl, diff, cue('m4:still') - 0.35);
  ctx.sfx('pop', cue('m4:different') - 0.1, { gain: 0.4 });
  const still = keyPhrase(world, 'They *still* fell into it', { x: 960, y: 868, size: 80 });
  fx.in(tl, still, cue('m4:still') - 0.15); fx.out(tl, still, M5 - 0.3);
  tl.to(H, { a: 0, duration: 0.3, ease: 'none' }, M5 - 0.3); tl.to(mline, { opacity: 0, duration: 0.3 }, M5 - 0.3);

  // ------------------------------------------------------------ m5: how it looks
  const s5 = svgLayer(world);
  const eye = svg('g', {}, [
    svg('ellipse', { cx: 8, cy: 14, rx: 132, ry: 70, fill: 'rgba(3,5,16,.35)' }),
    svg('path', { d: 'M-130 0 Q0 -110 130 0 Q0 110 -130 0 Z', fill: C.paper }),
    svg('circle', { cx: 0, cy: 0, r: 50, fill: C.sun }),
    svg('circle', { cx: 0, cy: 0, r: 22, fill: C.ink }),
    svg('circle', { cx: 12, cy: -14, r: 8, fill: C.paper }),
  ]);
  const eyeW = svg('g', { transform: 'translate(560 440)' }, [eye]); s5.appendChild(eyeW);
  gsap.set(eye, { transformOrigin: '0 0' });
  fx.in(tl, eye, cue('m5:authors') - 0.1); ctx.sfx('pop', cue('m5:authors') - 0.1, { gain: 0.4 });
  const sight = svg('path', { d: 'M720 440 L1010 440', stroke: 'rgba(244,241,234,.6)', 'stroke-width': 6, 'stroke-dasharray': '14 12', 'stroke-linecap': 'round', fill: 'none' });
  s5.appendChild(sight); gsap.set(sight, { opacity: 0 });
  tl.to(sight, { opacity: 1, duration: 0.3 }, cue('m5:how') - 0.1);
  // the mirrored shape: one curved arrow and its mirror copy (scaleX -1 about the dashed line)
  const SX = 1270;
  const mshape = svg('g'); s5.appendChild(mshape);
  const mdash = svg('line', { x1: SX, y1: 250, x2: SX, y2: 630, stroke: 'rgba(244,241,234,.5)', 'stroke-width': 5, 'stroke-dasharray': '14 12' }); mshape.appendChild(mdash);
  const leftA = svg('g'); const rightA = svg('g'); mshape.append(leftA, rightA);
  const aL = arrow(leftA, SX - 50, 290, SX - 50, 590, { color: C.sun, width: 13, bend: 0.36 });
  const aR = arrow(rightA, SX - 50, 290, SX - 50, 590, { color: C.sun, width: 13, bend: 0.36 });
  gsap.set(rightA, { svgOrigin: `${SX} 440`, scaleX: -1 });
  gsap.set(mshape, { autoAlpha: 0 });
  tl.to(mshape, { autoAlpha: 1, duration: 0.25 }, cue('m5:movement') - 0.1);
  fx.draw(tl, aL.path, cue('m5:movement') - 0.1, 0.45); fx.draw(tl, aR.path, cue('m5:movement') - 0.1, 0.45);
  const kLooks = keyPhrase(world, 'How it *looks*', { x: 960, y: 820, size: 96 });
  fx.in(tl, kLooks, cue('m5:looks') - 0.15); fx.out(tl, kLooks, cue('m5:plans') - 0.3);
  ctx.sfx('ding', cue('m5:looks'), { gain: 0.35 });
  // "your brain": the eye gives way to Lobe
  fx.out(tl, eye, cue('m5:brain') - 0.3); tl.to(sight, { opacity: 0, duration: 0.2 }, cue('m5:brain') - 0.3);
  const lobe = Lobe(world, { x: 560, y: 450, size: 260 }); lobe.idle(ctx, { amp: 7 }); lobe.look(0.9, -0.1);
  fx.in(tl, lobe, cue('m5:brain') - 0.15); ctx.sfx('pop', cue('m5:brain') - 0.15, { gain: 0.4, pitch: 2 });
  lobe.blink(tl, cue('m5:shape') + 0.2);
  // "one shape, mirrored": the copy folds onto the original (one shape), then flips back out
  tl.to(rightA, { scaleX: 1, duration: 0.4, ease: 'power3.inOut' }, cue('m5:one') - 0.15);
  tl.to([aL.path, aL.head, aR.path, aR.head], { attr: { stroke: C.coral }, duration: 0.2 }, cue('m5:one') - 0.15);
  tl.to(rightA, { scaleX: -1, duration: 0.5, ease: 'back.out(1.6)' }, cue('m5:mirrored') - 0.1);
  tl.to([aL.path, aL.head, aR.path, aR.head], { attr: { stroke: C.sun }, duration: 0.25 }, cue('m5:mirrored') + 0.2);
  ctx.sfx('swish', cue('m5:mirrored') - 0.1, { gain: 0.4 });
  const kOne = keyPhrase(world, '*One* shape, mirrored', { x: 960, y: 820, size: 96 });
  fx.in(tl, kOne, cue('m5:plans') - 0.1); fx.out(tl, kOne, cue('m5:probably') - 0.3);
  // "+ muscles"
  const chip = el('div', 't-mono', { fontSize: '52px', color: C.cyan, border: `5px solid ${C.cyan}`, borderRadius: '40px', padding: '6px 34px', whiteSpace: 'nowrap' }, '+ muscles');
  world.appendChild(chip); gsap.set(chip, { position: 'absolute', x: SX, y: 680, xPercent: -50, yPercent: -50 });
  fx.in(tl, chip, cue('m5:muscles') - 0.15); ctx.sfx('pop', cue('m5:muscles') - 0.1, { gain: 0.4, pitch: 5 });
  lobe.lookTo(tl, cue('m5:muscles'), 0.9, 0.5);
  const kBoth = keyPhrase(world, 'Some of *both*', { x: 960, y: 820, size: 96 });
  fx.in(tl, kBoth, cue('m5:probably') - 0.1);
  lobe.lookTo(tl, cue('m5:both'), 0.2, 0.6);
  for (const n of [lobe, mshape, chip, kBoth]) fx.out(tl, n, M6 - 0.3);

  // ------------------------------------------------------------ m6: hand and foot (a seated figure, side view)
  const notOnly = headline(world, 'Not only\nyour *hands*', { x: 960, y: 480, size: 150, width: 1200 });
  fx.words(tl, notOnly, cue('m6:isn\'t') - 0.15, { stagger: 0.08 }); fx.out(tl, notOnly, cue('m6:Sit') - 0.3);
  const F = { a: 0, lift: 0, circ: 0, arm: 0, six: 0, arrow: 0 };
  const fc = canvas2d(world);
  const tCirc = cue('m6:circle') - 0.1, tSix = cue('m6:six') - 0.1, P6 = 1.5, WF = TAU / 1.5;
  const FOOT_C = [1085, 772];
  ctx.onFrame((t) => {
    const g = fc.g; g.clearRect(0, 0, 1920, 1080);
    if (F.a <= 0.001) return;
    g.save(); g.globalAlpha = F.a;
    // floor + chair
    g.fillStyle = 'rgba(244,241,234,.10)'; g.beginPath(); g.roundRect(480, 900, 900, 8, 4); g.fill();
    g.fillStyle = 'rgba(3,5,16,.35)'; g.beginPath(); g.ellipse(760, 904, 220, 14, 0, 0, TAU); g.fill();
    g.fillStyle = C.line; g.beginPath(); g.roundRect(600, 380, 30, 270, 14); g.fill();
    g.beginPath(); g.roundRect(600, 630, 280, 32, 14); g.fill();
    g.beginPath(); g.roundRect(612, 650, 24, 250, 10); g.fill(); g.beginPath(); g.roundRect(840, 650, 24, 250, 10); g.fill();
    // leg: thigh + shin + foot (the foot circles clockwise on screen once "circle" is said)
    const ca = WF * (t - tCirc), rest = [990, 880], lifted = [FOOT_C[0] - 30, FOOT_C[1]];
    const ax = rest[0] + (lifted[0] - rest[0]) * F.lift + F.circ * 34 * Math.cos(ca);
    const ay = rest[1] + (lifted[1] - rest[1]) * F.lift + F.circ * 34 * Math.sin(ca);
    limb(g, 770, 620, 960, 622, 78);
    limb(g, 960, 622, ax, ay, 64);
    footShape(g, ax, ay, -0.25 * F.lift + F.circ * 0.12 * Math.sin(ca), 1);
    // torso + head (face-less)
    g.fillStyle = '#CFC9BC'; g.beginPath(); g.roundRect(668, 382, 150, 262, 60); g.fill();
    g.fillStyle = C.paper; g.beginPath(); g.roundRect(662, 376, 146, 258, 60); g.fill();
    g.fillStyle = '#CFC9BC'; g.beginPath(); g.arc(744, 306, 58, 0, TAU); g.fill();
    g.fillStyle = C.paper; g.beginPath(); g.arc(738, 300, 58, 0, TAU); g.fill();
    // the arm: resting on the lap, then up drawing a 6 in the air
    const k = t - tSix, cyc = k >= 0 ? Math.floor(k / P6) : -1, u = k >= 0 ? clamp(((k % P6) / P6) / 0.8) : 0;
    const [sxp, syp] = sixPt(F.six > 0 ? u : 0);
    const hx0 = 880, hy0 = 600, hx1 = 1160 + sxp * 80, hy1 = 330 + syp * 80;
    const hx = hx0 + (hx1 - hx0) * F.arm, hy = hy0 + (hy1 - hy0) * F.arm;
    const sx = 760, sy = 420, mx = (sx + hx) / 2, my = (sy + hy) / 2, dx = hx - sx, dy = hy - sy, n = Math.hypot(dx, dy) || 1;
    const ex = mx - (dy / n) * -40, ey = my + (dx / n) * 40;
    if (F.six > 0 && cyc >= 0) drawSix(g, 1160, 330, 80, u, C.sun, F.six * (1 - clamp(((k % P6) - P6 * 0.85) / (P6 * 0.15))), 0, 10);
    limb(g, sx, sy, ex, ey, 46); limb(g, ex, ey, hx, hy, 42);
    g.fillStyle = '#CFC9BC'; g.beginPath(); g.arc(hx + 4, hy + 4, 27, 0, TAU); g.fill();
    g.fillStyle = C.paper; g.beginPath(); g.arc(hx, hy, 27, 0, TAU); g.fill();
    // clockwise arrow around the foot
    circArrow(g, FOOT_C[0] + 20, FOOT_C[1], 104, WF * (t - tCirc), 1, C.sun, F.arrow, 10);
    g.restore();
  });
  tl.to(F, { a: 1, duration: 0.35, ease: 'power2.out' }, cue('m6:Sit') - 0.15); ctx.sfx('pop', cue('m6:Sit') - 0.1, { gain: 0.35 });
  tl.to(F, { lift: 1, duration: 0.6, ease: 'power3.inOut' }, cue('m6:lift') - 0.1);
  tl.to(F, { circ: 1, arrow: 1, duration: 0.5 }, tCirc);
  ctx.sfx('whoosh', tCirc, { gain: 0.3 });
  const lFoot = label(world, 'RIGHT FOOT', { x: 1440, y: 780, size: 52, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lFoot, cue('m6:right') - 0.1);
  const kCw = keyPhrase(world, '*Clockwise*', { x: 1440, y: 650, size: 80 });
  fx.in(tl, kCw, cue('m6:clockwise') - 0.1); fx.out(tl, kCw, cue('m6:Now') - 0.3);
  tl.to(F, { arm: 1, duration: 0.6, ease: 'power3.inOut' }, cue('m6:hand') - 0.45);
  tl.to(F, { six: 1, duration: 0.2 }, tSix);
  const lHand = label(world, 'RIGHT HAND', { x: 1440, y: 330, size: 52, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lHand, cue('m6:hand') - 0.1);
  const kSix = keyPhrase(world, 'Draw a *6*', { x: 1440, y: 200, size: 80 });
  fx.in(tl, kSix, cue('m6:six') - 0.15);
  for (const n of [lFoot, lHand, kSix]) fx.out(tl, n, PAN2);
  tl.to(F, { a: 0, duration: 0.4, ease: 'none' }, PAN2);

  // ------------------------------------------------------------ foot1 (still panel) and m7 (the result)
  stillPanel(ctx, calm, PAN2, F1.e, { fadeIn: 0.55, fadeOut: 0.5 });
  const IC = { a: 0, flip: 0, broken: 0 };
  const ic = canvas2d(stim);
  const FT = [700, 500], SIXC = [1230, 470], tFlip = cue('m7:turns') - 0.1;
  const tSixP = F1.s - 0.2;
  ctx.onFrame((t) => {
    const g = ic.g; g.clearRect(0, 0, 1920, 1080);
    if (IC.a <= 0.001) return;
    g.save(); g.globalAlpha = IC.a;
    // foot icon: shin + foot, side view
    limb(g, FT[0] - 40, FT[1] - 190, FT[0] - 30, FT[1] - 10, 62);
    footShape(g, FT[0] - 30, FT[1] - 10, 0, 1.05);
    // the arrow: clockwise until "turns", then counter-clockwise (coral)
    const W1 = TAU / 1.6, rot = t < tFlip ? W1 * (t - tSixP) : W1 * (tFlip - tSixP) - W1 * (t - tFlip);
    const col = IC.flip > 0.5 ? C.coral : C.sun;
    circArrow(g, FT[0], FT[1] - 40, 175, rot, t < tFlip ? 1 : -1, col, 1, 12);
    // the 6, drawn once every 1.5 s (sun), falling apart in m7 (coral)
    const k = t - tSixP;
    if (k >= 0) {
      const u = clamp(((k % 1.5) / 1.5) / 0.8), fade = 1 - clamp(((k % 1.5) - 1.5 * 0.86) / (1.5 * 0.14));
      g.globalAlpha = IC.a * 0.14; drawSix(g, SIXC[0], SIXC[1], 150, 1, C.paper, 1, 0, 12);
      g.globalAlpha = IC.a;
      drawSix(g, SIXC[0], SIXC[1], 150, u, IC.broken > 0.5 ? C.coral : C.sun, fade, IC.broken, 14);
      // the pen tip
      const [px, py] = sixPt(u, IC.broken);
      g.globalAlpha = IC.a * fade; g.fillStyle = C.paper; g.beginPath(); g.arc(SIXC[0] + px * 150, SIXC[1] + py * 150, 13, 0, TAU); g.fill();
    }
    g.restore();
  });
  tl.to(IC, { a: 1, duration: 0.4, ease: 'none' }, PAN2 + 0.2);
  tl.to(IC, { flip: 1, duration: 0.01 }, tFlip); ctx.sfx('swish', tFlip, { gain: 0.4 });
  tl.to(IC, { broken: 1, duration: 0.6, ease: 'power2.inOut' }, cue('m7:falls') - 0.2); ctx.sfx('drop', cue('m7:falls'), { gain: 0.4 });
  tl.to(IC, { a: 0, duration: 0.3, ease: 'none' }, M8 - 0.3);
  const many = label(stim, 'FOR MANY PEOPLE', { x: 960, y: 140, size: 52, color: C.cyan, cls: 't-mono' });
  fx.in(tl, many, cue('m7:many') - 0.1); fx.out(tl, many, M8 - 0.3);
  const lF2 = label(stim, 'RIGHT FOOT', { x: FT[0], y: 750, size: 52, color: C.cyan, cls: 't-mono' });
  const lH2 = label(stim, 'RIGHT HAND', { x: SIXC[0], y: 750, size: 52, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lF2, cue('m7:foot#2') - 0.4); fx.in(tl, lH2, cue('m7:hand') - 0.1);
  const same = keyPhrase(stim, 'Same side, *same* *way*', { x: 960, y: 868, size: 86 });
  fx.in(tl, same, cue('m7:same') - 0.15); ctx.sfx('ding', cue('m7:same'), { gain: 0.35 });
  for (const n of [lF2, lH2, same]) fx.out(tl, n, M8 - 0.3);

  // ------------------------------------------------------------ m8: shapes, directions, timing?
  const chips = [['SHAPES', 520, 'm8:Shapes'], ['DIRECTIONS', 960, 'm8:Directions'], ['TIMING?', 1400, 'm8:timing']].map(([txt, x, at], i) => {
    const c = el('div', 't-display', { fontSize: '76px', color: C.paper, border: `6px solid ${C.line}`, borderRadius: '30px', padding: '18px 36px 10px', whiteSpace: 'nowrap', background: C.ink3 });
    c.textContent = txt; world.appendChild(c); gsap.set(c, { position: 'absolute', x, y: 420, xPercent: -50, yPercent: -50 });
    fx.in(tl, c, cue(at) - 0.15); ctx.sfx('pop', cue(at) - 0.1, { gain: 0.45, pitch: i * 3 });
    tl.to(c, { color: C.sun, borderColor: C.sun, duration: 0.15 }, cue(at) - 0.1);
    return c;
  });
  tl.to(chips[0], { color: C.paper, borderColor: C.line, duration: 0.2 }, cue('m8:Directions') - 0.1);
  tl.to(chips[1], { color: C.paper, borderColor: C.line, duration: 0.2 }, cue('m8:timing') - 0.1);
  for (const [x, at] of [[520, 'm8:leak'], [960, 'm8:leak#2']]) { const lk = label(world, 'LEAK', { x, y: 545, size: 52, color: C.coral, cls: 't-mono' }); fx.in(tl, lk, cue(at) - 0.1); }
  const lobe8 = Lobe(world, { x: 1400, y: 740, size: 220 }); lobe8.idle(ctx, { amp: 6 }); lobe8.look(0, -0.9);
  fx.in(tl, lobe8, cue('m8:So') - 0.1); lobe8.squint(tl, cue('m8:Can'), 0.8, 0.35);
  const own = keyPhrase(world, 'Its *own* beat?', { x: 760, y: 760, size: 88 });
  fx.in(tl, own, cue('m8:own') - 0.2);
}
