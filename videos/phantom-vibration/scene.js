// Phantom vibration (Drouin, Kaiser & Miller 2012; Rothberg et al. 2010). Format "why-you".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook    frame 0: "YOUR PHONE DIDN'T BUZZ. YOUR BRAIN *FAKED* IT." (captions off). A jeans pocket close-up,
//            a phone sticking out of it, coral buzz arcs pulsing round the phone, the phone shaking; Lobe bottom
//            right looking at it.
//  2 scene   headline goes; a sun pill "ON YOUR LEG".
//  3 grab    the jeans fade, the phone flies up to the middle and grows; its screen lights: "NO NEW MESSAGES";
//            the buzz stops; coral pill "NOTHING"; Lobe squints.
//  4 real    phone out; ten figures in two rows; nine turn sun one by one; label "FELT A FAKE BUZZ".
//  5 why     headline "SO WHY DOES THIS *HAPPEN?*" (captions off); Lobe looks up.
//  6 detect  a chart panel "BUZZ DETECTOR": a flat leg-signal line.
//  7 noise   the signal draws itself: small noise, a bump labelled "TWITCH", a wiggly patch "FABRIC".
//  8 bar     a dashed sun line high up: "THE BAR", the zone above it faintly lit "= BUZZ".
//  9 cost    chart out; kicker "ONE LEADING IDEA"; a seesaw: "MISSED MESSAGE" (coral, big) vs "FALSE ALARM"
//            (cyan, small); it tips toward the missed message on "more".
// 10 lower   seesaw out, chart back; the bar slides down: pill "LOW".
// 11 pass    one twitch pokes over the low bar: it turns sun, rings, a small phone with buzz arcs pops; Lobe surprised.
// 12 name    chart out; headline "IT'S CALLED *PHANTOM VIBRATION*" (captions off); the phone in the middle,
//            buzzing with ghostly arcs.
// 13 study   kicker "IN ONE HOSPITAL"; three figures, two turn sun; label "FELT IT TOO".
// 14 line    headline "YOUR BRAIN WOULD RATHER *FAKE* A BUZZ THAN MISS ONE" (captions off); Lobe in the middle.
// 15 loop    back to the jeans pocket, the phone buzzing in it, Lobe bottom right; the hook headline returns.
import { background, headline, label, kicker, fx, canvas, Lobe, place, rings, figure, C, svg, clamp } from '/engine/js/kit.js';

export const tail = 0.35;
export const thumbAt = 0;
export const thumb = { line: 'IT NEVER\n*BUZZED*' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const DENIM = '#3B5A9A', DENIM2 = '#4667A8', DENIM3 = '#2F4A82', STITCH = '#E3B65A';
const PH = { x: 450, y: 700, w: 210, h: 380 };          // phone in the pocket (centre)
const LB = { x: 895, y: 1085, size: 190 };

function box(parent, w, h, x, y) {      // an SVG centred on (x, y) with its origin in the middle
  const s = svg('svg', { width: w, height: h, viewBox: `${-w / 2} ${-h / 2} ${w} ${h}` });
  s.style.overflow = 'visible';
  parent.appendChild(s); place(s, x, y);
  return s;
}
const pill = (L, txt, color, x, y, size = 50) => {
  const n = label(L, txt, { x, y, size, color, cls: 't-display' });
  n.style.padding = '8px 30px'; n.style.borderRadius = '60px'; n.style.border = `5px solid ${color}`;
  gsap.set(n, { autoAlpha: 0 }); return n;
};
// a phone drawn round (0, 0), with buzz arcs on both sides of its top half
function phoneArt(g, w, h, { arcs = true } = {}) {
  const shake = svg('g', {}); g.appendChild(shake);
  shake.appendChild(svg('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 34, fill: C.ink, stroke: C.paper, 'stroke-width': 9 }));
  shake.appendChild(svg('rect', { x: -w / 2 + 16, y: -h / 2 + 30, width: w - 32, height: h - 60, rx: 16, fill: C.ink2 }));
  const lit = svg('rect', { x: -w / 2 + 16, y: -h / 2 + 30, width: w - 32, height: h - 60, rx: 16, fill: '#26306A', opacity: 0 });
  shake.appendChild(lit);
  shake.appendChild(svg('rect', { x: -26, y: -h / 2 + 12, width: 52, height: 8, rx: 4, fill: C.line }));
  const arcG = svg('g', {}); g.appendChild(arcG);
  if (arcs) {
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
      const r = 40 + i * 34, cx = s * (w / 2 + 6), cy = -h / 4;
      const a0 = -0.75, a1 = 0.75;
      const p = (a) => [cx + s * r * Math.cos(a), cy + r * Math.sin(a)];
      const [x0, y0] = p(a0), [x1, y1] = p(a1);
      arcG.appendChild(svg('path', { d: `M${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 0 ${s > 0 ? 1 : 0} ${x1.toFixed(1)} ${y1.toFixed(1)}`, fill: 'none', stroke: C.coral, 'stroke-width': 10, 'stroke-linecap': 'round', opacity: 1 - i * 0.25 }));
    }
  }
  return { shake, lit, arcG };
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: C.coral });
  const back = canvas(ctx.layer('back', 5));
  const L = ctx.layer('main', 10);
  const mid = ctx.layer('mid', 11);
  const frontC = canvas(ctx.layer('front', 12));
  const T = ctx.layer('top', 14);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- phase 1: the jeans pocket (frame 0)
  const jeans = svg('g', {}); back.appendChild(jeans);
  jeans.appendChild(svg('rect', { x: 100, y: 480, width: 700, height: 690, rx: 44, fill: DENIM }));
  jeans.appendChild(svg('rect', { x: 100, y: 480, width: 700, height: 86, rx: 30, fill: DENIM3 }));
  jeans.appendChild(svg('line', { x1: 118, y1: 572, x2: 782, y2: 572, stroke: STITCH, 'stroke-width': 4, 'stroke-dasharray': '14 10', opacity: 0.75 }));
  for (const bx of [210, 690]) jeans.appendChild(svg('rect', { x: bx - 16, y: 470, width: 32, height: 110, rx: 8, fill: DENIM2 }));
  jeans.appendChild(svg('line', { x1: 770, y1: 590, x2: 770, y2: 1150, stroke: STITCH, 'stroke-width': 4, 'stroke-dasharray': '14 10', opacity: 0.6 }));

  const phone = box(mid, PH.w, PH.h, PH.x, PH.y);
  const ph = phoneArt(phone, PH.w, PH.h);

  const pocket = svg('g', {}); frontC.appendChild(pocket);
  const PK = 'M210 650 Q450 735 690 650 L690 1100 Q450 1150 210 1100 Z';
  pocket.appendChild(svg('path', { d: PK, fill: DENIM2 }));
  pocket.appendChild(svg('path', { d: 'M222 672 Q450 755 678 672', fill: 'none', stroke: STITCH, 'stroke-width': 4, 'stroke-dasharray': '14 10', opacity: 0.8 }));
  pocket.appendChild(svg('path', { d: 'M232 1080 Q450 1125 668 1080', fill: 'none', stroke: STITCH, 'stroke-width': 4, 'stroke-dasharray': '14 10', opacity: 0.6 }));

  const lobe = Lobe(L, { x: LB.x, y: LB.y, size: LB.size, shadow: false });
  lobe.idle(ctx, { amp: 4, speed: 1.2 });
  lobe.look(-0.9, -0.5);

  const h1 = headline(L, "YOUR PHONE DIDN'T BUZZ.\nYOUR BRAIN *FAKED* IT.", { y: 365, size: 84 });

  // buzz: bursts of shaking + pulsing arcs while "on"; phase measured from 0 at the start and from END at the loop,
  // so the last frame matches the first
  const tNothing = cue('grab:Nothing') - 0.1;
  const tBack = cue('loop') + 0.1;
  const tNm0 = cue('name') - 0.05, tNm1 = cue('study') - 0.22;
  const buzzOn = (t) => (t < tNothing) || (t >= tBack) || (t >= tNm0 && t < tNm1);
  ctx.onFrame((t) => {
    const on = buzzOn(t);
    const ph0 = t >= tBack ? t - END : t;                      // phase (0 at frame 0 and at the last frame)
    const cyc = ((ph0 % 1.1) + 1.1) % 1.1;                    // one burst every 1.1 s
    const burst = cyc < 0.55 ? Math.sin(Math.PI * cyc / 0.55) : 0;
    const dx = on ? 5 * burst * Math.sin(2 * Math.PI * 14 * ph0) : 0;
    ph.shake.setAttribute('transform', `translate(${dx.toFixed(2)} 0)`);
    const pulse = 0.35 + 0.65 * Math.cos(Math.PI * cyc / 1.1) ** 2;
    ph.arcG.setAttribute('opacity', on ? pulse.toFixed(3) : 0);
    ph.arcG.setAttribute('transform', `scale(${on ? (0.94 + 0.08 * burst).toFixed(3) : 1})`);
  });

  // ---------------------------------------------------------- phase 2: you feel it on your leg
  const tS = cue('scene');
  fx.out(tl, h1, tS - 0.15);
  ctx.sfx('swish', tS - 0.12, { gain: 0.45 });
  const pLeg = pill(T, 'ON YOUR LEG', C.sun, 540, 390);
  fx.in(tl, pLeg, cue('scene:leg') - 0.12);
  ctx.sfx('pop', cue('scene:leg') - 0.12, { gain: 0.5 });
  lobe.surprise(tl, cue('scene:feel'), 0.5);

  // ---------------------------------------------------------- phase 3: you grab your phone. Nothing.
  const tG = cue('grab:grab') - 0.1;
  fx.out(tl, pLeg, tG - 0.05);
  tl.to([jeans, pocket], { opacity: 0, duration: 0.3 }, tG);
  tl.to(phone, { x: 540, y: 760, scale: 1.4, duration: 0.55, ease: ctx.EASE.move }, tG);
  ctx.sfx('whoosh', tG, { gain: 0.55 });
  tl.to(lobe, { x: 880, y: 1120, scale: 0.8, duration: 0.5, ease: ctx.EASE.move }, tG);
  lobe.lookTo(tl, tG + 0.2, -1, -0.4, 0.3);
  tl.to(ph.lit, { opacity: 1, duration: 0.2 }, cue('grab:phone') - 0.05);
  const noMsg = label(T, 'NO NEW\nMESSAGES', { x: 540, y: 760, size: 40, color: C.mute, cls: 't-display' });
  gsap.set(noMsg, { autoAlpha: 0 });
  fx.in(tl, noMsg, tNothing);
  const pNo = pill(T, 'NOTHING', C.coral, 540, 390, 58);
  fx.in(tl, pNo, tNothing);
  ctx.sfx('thud', tNothing, { gain: 0.55 });
  lobe.squint(tl, tNothing + 0.1, 0.7);

  // ---------------------------------------------------------- phase 4: nearly 9 in 10 students felt this
  const tR = cue('real');
  fx.out(tl, pNo, tR - 0.15); fx.out(tl, noMsg, tR - 0.15);
  tl.to(phone, { autoAlpha: 0, scale: 1.2, duration: 0.22 }, tR - 0.15);
  tl.set(ph.lit, { opacity: 0 }, tR + 0.2);
  ctx.sfx('swish', tR - 0.12, { gain: 0.45 });
  const people = [], hot = [];
  for (let i = 0; i < 10; i++) {
    const x = 180 + (i % 5) * 180, y = i < 5 ? 640 : 900;
    const f = figure(L, { x, y, size: 150 }); people.push(f);
    const g = figure(L, { x, y, size: 150, color: C.sun }); gsap.set(g, { autoAlpha: 0 }); if (i < 9) hot.push(g);
    people.push(g);
  }
  const base = people.filter((_, i) => i % 2 === 0);
  base.forEach((f, i) => fx.in(tl, f, tR + 0.02 + i * 0.03, { dur: 0.3 }));
  const t9 = cue('real:9') - 0.1;
  hot.forEach((g, i) => tl.to(g, { autoAlpha: 1, duration: 0.12 }, t9 + i * 0.07));
  ctx.sfx('rise', t9 - 0.05, { gain: 0.35 });
  const lFelt = label(T, 'FELT A FAKE BUZZ', { x: 540, y: 1100, size: 52, color: C.sun, cls: 't-display' });
  fx.in(tl, lFelt, cue('real:felt') - 0.1);
  ctx.sfx('ding', cue('real:felt') - 0.1, { gain: 0.5 });
  const lStu = kicker(T, 'STUDENTS', { y: 430 });
  fx.in(tl, lStu, cue('real:students') - 0.1);
  lobe.lookTo(tl, tR + 0.2, -1, -0.6, 0.3);

  // ---------------------------------------------------------- phase 5: so why does this happen?
  const tW = cue('why');
  for (const n of [...people, lFelt, lStu]) fx.out(tl, n, tW - 0.15);
  const h2 = headline(T, 'SO WHY DOES THIS\n*HAPPEN?*', { y: 380, size: 96 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.words(tl, h2, tW - 0.06, { stagger: 0.09 });
  ctx.sfx('pop', tW - 0.05, { gain: 0.6 });
  tl.to(lobe, { x: 540, y: 820, scale: 1.3, duration: 0.55, ease: ctx.EASE.move }, tW - 0.1);
  lobe.lookTo(tl, tW + 0.25, 0, -1, 0.3);

  // ---------------------------------------------------------- phase 6: your brain keeps a buzz detector on your leg
  const tD = cue('detect');
  fx.out(tl, h2, tD - 0.2);
  ctx.sfx('whoosh', tD - 0.18, { gain: 0.6 });
  tl.to(lobe, { x: 905, y: 1150, scale: 0.5, duration: 0.55, ease: ctx.EASE.move }, tD - 0.2);
  lobe.lookTo(tl, tD + 0.3, -1, -0.6, 0.3);
  const X0 = 170, X1 = 910, BASE = 990, HI = 300, LO = 125;
  const chart = svg('g', {}); back.appendChild(chart);
  chart.appendChild(svg('rect', { x: 110, y: 470, width: 860, height: 640, rx: 40, fill: C.ink3 }));
  chart.appendChild(svg('line', { x1: X0, y1: BASE + 40, x2: X1, y2: BASE + 40, stroke: C.line, 'stroke-width': 6, 'stroke-linecap': 'round' }));
  const zone = svg('rect', { x: X0, y: 560, width: X1 - X0, height: BASE - HI - 560, fill: C.sun, opacity: 0 }); chart.appendChild(zone);
  const flat = svg('line', { x1: X0, y1: BASE, x2: X1, y2: BASE, stroke: C.cyan, 'stroke-width': 9, 'stroke-linecap': 'round' }); chart.appendChild(flat);
  // the leg's signal: small noise, a twitch, a patch of fabric rubbing, one bigger twitch (the one that will pass)
  const R = ctx.rng(7); const jit = Array.from({ length: 300 }, () => R() - 0.5);
  const gauss = (u, c, w) => Math.exp(-(((u - c) / w) ** 2));
  const sig = (u, i) => 9 * jit[i] + 6 * Math.sin(u * 61)
    + 82 * gauss(u, 0.2, 0.022)
    + (u > 0.5 && u < 0.7 ? 34 * Math.sin(u * 260) * Math.sin(Math.PI * (u - 0.5) / 0.2) : 0)
    + 168 * gauss(u, 0.84, 0.02);
  const N = 299; let d = '';
  for (let i = 0; i <= N; i++) { const u = i / N; d += (i ? 'L' : 'M') + (X0 + u * (X1 - X0)).toFixed(1) + ' ' + (BASE - Math.max(-25, sig(u, i))).toFixed(1); }
  const trace = svg('path', { d, fill: 'none', stroke: C.cyan, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  chart.appendChild(trace);
  // the big twitch drawn again in sun, for the pass
  let dh = ''; for (let i = 0; i <= N; i++) { const u = i / N; if (u < 0.78 || u > 0.9) continue; dh += (dh ? 'L' : 'M') + (X0 + u * (X1 - X0)).toFixed(1) + ' ' + (BASE - Math.max(-25, sig(u, i))).toFixed(1); }
  const twitchHot = svg('path', { d: dh, fill: 'none', stroke: C.sun, 'stroke-width': 12, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0 });
  chart.appendChild(twitchHot);
  const barG = svg('g', {}); chart.appendChild(barG);
  barG.appendChild(svg('line', { x1: X0 - 20, y1: BASE - HI, x2: X1 + 20, y2: BASE - HI, stroke: C.sun, 'stroke-width': 8, 'stroke-dasharray': '26 16', 'stroke-linecap': 'round' }));
  gsap.set(barG, { opacity: 0 });
  const lDet = label(T, 'BUZZ DETECTOR', { x: 540, y: 520, size: 46, color: C.cyan, cls: 't-display' });
  const lLeg = label(T, 'LEG', { x: 230, y: 1070, size: 36, color: C.mute, cls: 't-display' });
  const chartSet = [chart, lDet, lLeg];
  for (const n of chartSet) gsap.set(n, { autoAlpha: 0 });
  for (const n of chartSet) tl.to(n, { autoAlpha: 1, duration: 0.3 }, tD);
  fx.draw(tl, flat, tD + 0.05, 0.6);
  ctx.sfx('pop', cue('detect:detector') - 0.1, { gain: 0.5 });
  fx.pulse(tl, lDet, cue('detect:detector') - 0.1, { scale: 1.1 });

  // ---------------------------------------------------------- phase 7: legs are noisy: twitches, fabric
  const tNs = cue('noise');
  tl.to(flat, { opacity: 0, duration: 0.15 }, cue('noise:noisy') - 0.12);
  fx.draw(tl, trace, cue('noise:noisy') - 0.15, 1.3);
  ctx.sfx('shimmer', cue('noise:noisy') - 0.1, { gain: 0.35 });
  const ux = (u) => X0 + u * (X1 - X0);
  const lTw = label(T, 'TWITCH', { x: ux(0.2), y: BASE - 140, size: 40, color: C.paper, cls: 't-display' });
  fx.in(tl, lTw, cue('noise:twitch') - 0.1);
  ctx.sfx('tick', cue('noise:twitch') - 0.1, { gain: 0.5 });
  const lFab = label(T, 'FABRIC', { x: ux(0.6), y: BASE - 95, size: 40, color: C.paper, cls: 't-display' });
  fx.in(tl, lFab, cue('noise:Fabric') - 0.1);
  ctx.sfx('tick', cue('noise:Fabric') - 0.1, { gain: 0.5 });
  lobe.squint(tl, tNs + 0.2, 0.5, 0.3);

  // ---------------------------------------------------------- phase 8: a bar for what counts as a buzz
  const tB = cue('bar');
  fx.out(tl, lTw, tB - 0.1); fx.out(tl, lFab, tB - 0.1);
  tl.to(barG, { opacity: 1, duration: 0.25 }, cue('bar:bar') - 0.12);
  const lBar = label(T, 'THE BAR', { x: 280, y: BASE - HI - 42, size: 44, color: C.sun, cls: 't-display' });
  fx.in(tl, lBar, cue('bar:bar') - 0.12);
  ctx.sfx('pop', cue('bar:bar') - 0.12, { gain: 0.55 });
  tl.to(zone, { opacity: 0.1, duration: 0.3 }, cue('bar:counts') - 0.1);
  const lIs = label(T, '= BUZZ', { x: 760, y: BASE - HI - 42, size: 44, color: C.sun, cls: 't-display' });
  fx.in(tl, lIs, cue('bar:buzz') - 0.12);
  ctx.sfx('ding', cue('bar:buzz') - 0.12, { gain: 0.45 });

  // ---------------------------------------------------------- phase 9: missing a message costs more than a false alarm
  const tC = cue('cost');
  const chartAll = [chart, lDet, lLeg, lBar, lIs];
  for (const n of chartAll) tl.to(n, { autoAlpha: 0, duration: 0.22 }, tC - 0.2);
  ctx.sfx('whoosh', tC - 0.18, { gain: 0.6 });
  const k1 = kicker(T, 'ONE LEADING IDEA', { y: 380 });
  fx.in(tl, k1, tC);
  const seesaw = svg('g', {}); back.appendChild(seesaw);
  seesaw.appendChild(svg('path', { d: 'M540 975 L470 1090 L610 1090 Z', fill: C.line }));
  const beam = box(L, 800, 300, 540, 965);
  beam.appendChild(svg('rect', { x: -390, y: -11, width: 780, height: 22, rx: 11, fill: C.paper }));
  beam.appendChild(svg('rect', { x: -370, y: -231, width: 290, height: 220, rx: 26, fill: C.coral }));
  beam.appendChild(svg('rect', { x: 140, y: -131, width: 220, height: 120, rx: 22, fill: C.cyan }));
  const txt = (s, x, y, size, fill) => { const n = svg('text', { x, y, 'text-anchor': 'middle', fill, class: 't-display', 'font-size': size }); n.textContent = s; beam.appendChild(n); return n; };
  txt('MISSED', -225, -138, 54, C.paper); txt('MESSAGE', -225, -80, 54, C.paper);
  txt('FALSE', 250, -82, 40, C.ink); txt('ALARM', 250, -40, 40, C.ink);
  gsap.set([seesaw, beam], { autoAlpha: 0 });
  tl.to(seesaw, { autoAlpha: 1, duration: 0.25 }, tC + 0.05);
  fx.in(tl, beam, cue('cost:missing') - 0.15);
  ctx.sfx('pop', cue('cost:missing') - 0.15, { gain: 0.5 });
  const tMore = cue('cost:more') - 0.1;
  tl.to(beam, { rotation: -11, duration: 0.6, ease: 'back.out(2)' }, tMore);
  ctx.sfx('thud', tMore + 0.05, { gain: 0.55 });
  lobe.lookTo(tl, tC + 0.2, -1, -0.3, 0.3);
  lobe.lookTo(tl, cue('cost:false') - 0.1, -0.2, -0.6, 0.3);

  // ---------------------------------------------------------- phase 10: so your brain sets the bar low
  const tLw = cue('lower');
  fx.out(tl, k1, tLw - 0.18); fx.out(tl, beam, tLw - 0.18);
  tl.to(seesaw, { autoAlpha: 0, duration: 0.2 }, tLw - 0.18);
  ctx.sfx('swish', tLw - 0.15, { gain: 0.5 });
  for (const n of [chart, lDet, lLeg, lBar]) tl.to(n, { autoAlpha: 1, duration: 0.25 }, tLw - 0.05);
  const tDrop = cue('lower:low') - 0.25;
  const dy = HI - LO;
  tl.to(barG, { y: dy, duration: 0.55, ease: 'power3.inOut' }, tDrop);
  tl.to(zone, { attr: { height: BASE - LO - 560 }, duration: 0.55, ease: 'power3.inOut' }, tDrop);
  tl.to(lBar, { y: '+=' + dy, duration: 0.55, ease: 'power3.inOut' }, tDrop);
  ctx.sfx('drop', tDrop, { gain: 0.5 });
  const pLow = pill(T, 'LOW', C.coral, 470, BASE - LO - 50, 46);
  fx.in(tl, pLow, cue('lower:low') + 0.05);

  // ---------------------------------------------------------- phase 11: a tiny twitch clears it, and you feel your phone
  const tP = cue('pass');
  const tCl = cue('pass:clears') - 0.1;
  fx.out(tl, pLow, tP - 0.05);
  tl.to(twitchHot, { opacity: 1, duration: 0.12 }, tCl);
  const pr = rings(over, [[ux(0.84), BASE - 168]], { color: C.sun, width: 7 });
  fx.rings(tl, pr, tCl, { r1: 40, r2: 130, dur: 0.6 });
  ctx.sfx('ding', tCl, { gain: 0.5 });
  const mini = box(T, 120, 200, 850, 690);
  const mp = phoneArt(mini, 92, 168);
  mp.lit.setAttribute('opacity', 1);
  gsap.set(mini, { autoAlpha: 0 });
  const tPh = cue('pass:phone') - 0.15;
  fx.in(tl, mini, tPh);
  ctx.sfx('pop', tPh, { gain: 0.55 });
  ctx.onFrame((t) => {
    const u = t - tPh, on = u > 0 && t < cue('name');
    mp.shake.setAttribute('transform', `translate(${on ? (4 * Math.sin(2 * Math.PI * 14 * u) * (u % 0.8 < 0.45 ? 1 : 0)).toFixed(2) : 0} 0)`);
    mp.arcG.setAttribute('opacity', on ? (0.45 + 0.55 * Math.cos(Math.PI * (u % 0.8) / 0.8) ** 2).toFixed(3) : 1);
  });
  lobe.surprise(tl, tPh, 0.7);

  // ---------------------------------------------------------- phase 12: it's called phantom vibration
  const tN = cue('name');
  for (const n of [chart, lDet, lLeg, lBar]) tl.to(n, { autoAlpha: 0, duration: 0.22 }, tN - 0.2);
  fx.out(tl, mini, tN - 0.2);
  ctx.sfx('whoosh', tN - 0.18, { gain: 0.55 });
  const h3 = headline(T, "IT'S CALLED\n*PHANTOM* *VIBRATION*", { y: 400, size: 92 });
  gsap.set(h3, { autoAlpha: 0 });
  fx.words(tl, h3, tN - 0.05, { stagger: 0.1 });
  ctx.sfx('ding', cue('name:phantom') - 0.1, { gain: 0.5 });
  tl.set(phone, { x: 540, y: 860, scale: 1.05 }, tN - 0.2);
  tl.to(phone, { autoAlpha: 0.55, duration: 0.35 }, tN);

  // ---------------------------------------------------------- phase 13: in one hospital, two thirds of staff
  const tSy = cue('study');
  fx.out(tl, h3, tSy - 0.2);
  tl.to(phone, { autoAlpha: 0, duration: 0.2 }, tSy - 0.2);
  ctx.sfx('swish', tSy - 0.15, { gain: 0.45 });
  const k2 = kicker(T, 'IN ONE HOSPITAL', { y: 380 });
  fx.in(tl, k2, tSy);
  const staff = [], hot2 = [];
  for (let i = 0; i < 3; i++) {
    const x = 270 + i * 270;
    const f = figure(L, { x, y: 790, size: 230 }); staff.push(f);
    fx.in(tl, f, tSy + 0.05 + i * 0.06);
    const g = figure(L, { x, y: 790, size: 230, color: C.sun }); gsap.set(g, { autoAlpha: 0 }); staff.push(g);
    if (i < 2) hot2.push(g);
  }
  const t23 = cue('study:two') - 0.1;
  hot2.forEach((g, i) => tl.to(g, { autoAlpha: 1, duration: 0.14 }, t23 + i * 0.15));
  ctx.sfx('pop', t23, { gain: 0.5 });
  const lToo = label(T, 'FELT IT TOO', { x: 540, y: 1060, size: 54, color: C.sun, cls: 't-display' });
  fx.in(tl, lToo, cue('study:felt') - 0.1);
  ctx.sfx('ding', cue('study:felt') - 0.1, { gain: 0.45 });
  lobe.lookTo(tl, tSy + 0.2, -1, -0.5, 0.3);

  // ---------------------------------------------------------- phase 14: your brain would rather fake a buzz than miss one
  const tLn = cue('line');
  for (const n of [k2, lToo, ...staff]) fx.out(tl, n, tLn - 0.18);
  const h4 = headline(T, 'YOUR BRAIN WOULD RATHER\n*FAKE* A BUZZ THAN MISS ONE', { y: 380, size: 76 });
  gsap.set(h4, { autoAlpha: 0 });
  fx.words(tl, h4, tLn - 0.05, { stagger: 0.07 });
  ctx.sfx('thud', cue('line:fake') - 0.05, { gain: 0.55 });
  tl.to(lobe, { x: 540, y: 840, scale: 1.35, duration: 0.6, ease: ctx.EASE.move }, tLn - 0.15);
  lobe.lookTo(tl, tLn + 0.3, 0, 0, 0.3);
  lobe.blink(tl, cue('line.end') - 0.2);

  // ---------------------------------------------------------- phase 15: loop back to the pocket
  const tL = cue('loop');
  fx.out(tl, h4, tL - 0.12);
  ctx.sfx('whoosh', tL - 0.08, { gain: 0.55 });
  tl.to(lobe, { autoAlpha: 0, duration: 0.15 }, tL - 0.12);
  tl.to([jeans, pocket], { opacity: 1, duration: 0.4 }, tL + 0.05);
  tl.set(phone, { x: PH.x, y: PH.y + 60, scale: 1 }, tL + 0.04);
  tl.to(phone, { autoAlpha: 1, y: PH.y, duration: 0.45, ease: 'power3.out' }, tL + 0.08);
  tl.set(lobe, { x: LB.x, y: LB.y + 20, scale: 0.92, rotation: 0 }, tL + 0.08);
  tl.to(lobe, { autoAlpha: 1, y: LB.y, scale: 1, duration: 0.45, ease: 'power3.out' }, tL + 0.12);
  lobe.lookTo(tl, tL + 0.12, -0.9, -0.5, 0.3);
  tl.set(h1, { scale: 0.92, y: 365 + 18 }, tL + 0.1);
  tl.to(h1, { autoAlpha: 1, scale: 1, y: 365, duration: 0.4, ease: 'power3.out' }, Math.min(tL + 0.35, END - 0.5));
}
