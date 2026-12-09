// The broken escalator phenomenon: you step onto a stopped escalator and still lurch, because the brain launches
// the learned move before it checks what is really there. Format "why-you". No references on screen.
// Storyboard (stage x 70–1010, y 290–1200; captions ~1300):
//  1 hook     frame 0: "THE ESCALATOR IS BROKEN" over a flat side-view escalator (steps still), an OUT OF ORDER sign,
//             a figure on the floor at the bottom. "YOU CAN SEE IT'S STOPPED" -> "YOU STEP ON ANYWAY": the figure
//             hops onto the first step.
//  2 lurch    the figure pitches forward and catches itself; speed lines, thud.
//  3 why      "SO WHY DOES THIS HAPPEN?"; Lobe pops in top left and looks at the figure.
//  4 habit    the sign goes, the escalator runs; a rider boards and rides up again and again; "1000+ RIDES" counts up.
//  5 learned  card "THE MOVE": 1 SPEED UP / 2 LEAN FORWARD / 3 BRACE, one row per word; the rider leans as it boards.
//  6 launch   the escalator stops, the sign returns, the figure is back at the bottom; on "fires" the card flashes and
//             a coral arrow runs from Lobe to the figure, which leans; rings on the steps on "stairs".
//  7 lab      kicker "IN ONE LAB STUDY"; a lab panel: a moving platform (blue belt), a researcher (cyan), a volunteer
//             walks on and is carried off, again and again, "TRY 1, 2, 3...".
//  8 off      the switch flips to OFF, the belt stops; a speech bubble "IT WON'T MOVE".
//  9 still    "I KNOW IT'S OFF" thought; on "faster" the volunteer dashes on (FASTER), on "swayed" pitches forward (SWAY).
// 10 name     kicker "RESEARCHERS CALL IT" + "THE BROKEN ESCALATOR PHENOMENON" (captions off); Lobe below.
// 11 idea     kicker "ONE LEADING IDEA"; a race: THE PREDICTED MOVE bar finishes first, THE CHECK arrives LATE.
// 12 loop     a switch "THE MOVE" won't turn off on "switch it off" (STILL ON); on "Not even when" everything
//             returns to frame 0: escalator, sign, figure, headline.
import { background, headline, label, kicker, fx, canvas, Lobe, figure, bigNumber, arrow, rings, place, C, svg, el, clamp } from '/engine/js/kit.js';

export const tail = 0.35;
export const thumbAt = 0;
export const thumb = { line: "IT'S NOT MOVING.\nYOU STILL *LURCH*" };
export const captionPos = { y: 1300, yQuiet: 1285 };

const BLUE = '#5468FF', STEP = '#3E4B8C';
const B = { x: 330, y: 1150 }, T = { x: 830, y: 730 };         // bottom and top of the incline
const NST = 10, SX = (T.x - B.x) / NST, SY = (B.y - T.y) / NST;   // one step: run and rise
const FLOOR = 1150, FIG = 190, FOFF = FIG * 0.49;                 // figure base offset from its centre
const START = { x: 200, y: FLOOR - FOFF };
const tread = (s) => ({ x: B.x + s * SX + SX / 2, y: B.y - s * SY });   // centre of the tread s steps up

function stepsD(ph) {
  const f = ph - Math.floor(ph);
  let d = '';
  for (let k = -2; k <= NST + 1; k++) {
    const x = B.x + (k + f) * SX, y = B.y - (k + f) * SY;
    d += (d ? ` L${x.toFixed(1)} ${y.toFixed(1)}` : `M${x.toFixed(1)} ${y.toFixed(1)}`) + ` H${(x + SX).toFixed(1)} V${(y - SY).toFixed(1)}`;
  }
  return d + ` L${T.x + 3 * SX} ${T.y + 400} L${B.x - 3 * SX} ${B.y + 400} Z`;
}
function edgesD(ph) {
  const f = ph - Math.floor(ph);
  let d = '';
  for (let k = -2; k <= NST + 1; k++) {
    const x = B.x + (k + f) * SX, y = B.y - (k + f) * SY;
    d += `M${(x + 4).toFixed(1)} ${(y - 2).toFixed(1)} H${(x + SX - 4).toFixed(1)} `;
  }
  return d;
}
function bubble(parent, text, x, y, { bg = C.paper, color = C.ink, size = 44 } = {}) {
  const n = el('div', 't-display', { fontSize: size + 'px', color, background: bg, padding: '16px 28px 12px', borderRadius: '34px', whiteSpace: 'pre', textAlign: 'center' }, text);
  parent.appendChild(n); place(n, x, y); return n;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const M = ctx.layer('mid', 15);
  const over = canvas(ctx.layer('overlay', 20));
  const T2 = ctx.layer('text', 25);

  // ---------------------------------------------------------- the escalator (frame 0)
  const cv = canvas(L);
  const escG = svg('g', {}); cv.appendChild(escG);
  const band = `${B.x},${B.y} ${T.x},${T.y} ${T.x},${T.y + 110} ${B.x + 110 / 0.84},${B.y}`;
  escG.appendChild(svg('defs', {}, [svg('clipPath', { id: 'be-band' }, [svg('polygon', { points: band })])]));
  // balustrade glass + handrail
  escG.appendChild(svg('polygon', { points: `250,1030 ${B.x},1030 ${T.x},${T.y - 120} 930,${T.y - 120} 930,${T.y} ${T.x},${T.y} ${B.x},${B.y} 250,${B.y}`, fill: 'rgba(84,104,255,.13)' }));
  escG.appendChild(svg('path', { d: `M250 1030 H${B.x} L${T.x} ${T.y - 120} H930`, fill: 'none', stroke: BLUE, 'stroke-width': 20, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  const stepsG = svg('g', { 'clip-path': 'url(#be-band)' }); escG.appendChild(stepsG);
  const steps = svg('path', { d: stepsD(0), fill: STEP }); stepsG.appendChild(steps);
  const edges = svg('path', { d: edgesD(0), fill: 'none', stroke: C.sun, 'stroke-width': 5, 'stroke-linecap': 'round' }); stepsG.appendChild(edges);
  // side panel of the truss (covers the lower part of the steps)
  escG.appendChild(svg('polygon', { points: `${B.x},${B.y + 40} ${T.x},${T.y + 40} ${T.x},${T.y + 110} ${B.x + 110 / 0.84},${B.y}`, fill: C.ink3, 'clip-path': 'url(#be-band)' }));
  // floors, top landing, comb plates
  escG.appendChild(svg('rect', { x: T.x, y: T.y, width: 1010 - T.x, height: 110, fill: C.ink3 }));
  escG.appendChild(svg('rect', { x: T.x - 6, y: T.y - 4, width: 1010 - T.x + 6, height: 16, fill: C.line }));
  escG.appendChild(svg('rect', { x: 70, y: FLOOR - 4, width: 940, height: 18, fill: C.line }));
  escG.appendChild(svg('rect', { x: B.x - 34, y: B.y - 6, width: 46, height: 10, rx: 4, fill: C.sun }));
  escG.appendChild(svg('rect', { x: T.x - 12, y: T.y - 6, width: 46, height: 10, rx: 4, fill: C.sun }));
  // the sign
  const signPost = svg('rect', { x: 715, y: 1060, width: 12, height: FLOOR - 1060, fill: C.mute });
  cv.appendChild(signPost);
  const sign = bubble(L, 'OUT OF\nORDER', 721, 1040, { bg: C.coral, color: C.paper, size: 46 });
  sign.style.borderRadius = '18px';

  // the figure (frame 0: on the floor at the bottom)
  const fig = figure(M, { x: START.x, y: START.y, size: FIG });
  gsap.set(fig, { transformOrigin: '50% 98%' });
  const rider = figure(M, { x: START.x, y: START.y, size: FIG });
  gsap.set(rider, { transformOrigin: '50% 98%', autoAlpha: 0 });

  const h1 = headline(T2, 'THE ESCALATOR\nIS *BROKEN*', { y: 250, size: 96 });

  // ---------------------------------------------------------- 1 hook
  const h1b = headline(T2, "YOU CAN SEE\nIT'S _STOPPED_", { y: 250, size: 96 });
  const h1c = headline(T2, 'YOU STEP ON\n*ANYWAY*', { y: 250, size: 96 });
  gsap.set([h1b, h1c], { autoAlpha: 0 });
  const tSee = cue('hook:You') - 0.1, tStep = cue('hook:step') - 0.1;
  fx.out(tl, h1, tSee - 0.05);
  fx.words(tl, h1b, tSee, { stagger: 0.08 });
  fx.pulse(tl, sign, cue('hook:moving') - 0.1, { scale: 1.12 });
  ctx.sfx('tick', cue('hook:moving') - 0.1, { gain: 0.5 });
  fx.out(tl, h1b, tStep - 0.05);
  fx.words(tl, h1c, tStep, { stagger: 0.08 });
  const S1 = tread(1);
  const tHop = cue('hook:anyway') - 0.05;
  tl.to(fig, { x: S1.x, duration: 0.42, ease: 'power1.inOut' }, tHop);
  tl.to(fig, { y: S1.y - FOFF - 34, duration: 0.21, ease: 'power2.out' }, tHop);
  tl.to(fig, { y: S1.y - FOFF + 2, duration: 0.21, ease: 'power2.in' }, tHop + 0.21);
  ctx.sfx('swish', tHop, { gain: 0.45 });

  // ---------------------------------------------------------- 2 lurch
  const tL1 = cue('lurch:lurches') - 0.12;
  tl.to(fig, { rotation: 24, duration: 0.18, ease: 'power3.out' }, tL1);
  tl.to(fig, { rotation: -6, duration: 0.25, ease: 'power2.inOut' }, tL1 + 0.2);
  tl.to(fig, { rotation: 0, duration: 0.3, ease: 'power2.out' }, tL1 + 0.45);
  ctx.sfx('thud', tL1 + 0.12, { gain: 0.9 });
  const speed = svg('g', { opacity: 0, stroke: C.paper, 'stroke-width': 8, 'stroke-linecap': 'round' });
  for (const [dy, w] of [[-60, 70], [-20, 95], [20, 60]]) speed.appendChild(svg('line', { x1: S1.x - 70 - w, y1: S1.y - FOFF + dy, x2: S1.x - 80, y2: S1.y - FOFF + dy }));
  over.appendChild(speed);
  tl.fromTo(speed, { opacity: 0 }, { opacity: 0.9, duration: 0.1, immediateRender: false }, tL1 + 0.04);
  tl.to(speed, { opacity: 0, duration: 0.35 }, tL1 + 0.5);
  const lurchR = rings(over, [[S1.x + 40, S1.y - FIG * 0.8]], { color: C.coral });
  fx.rings(tl, lurchR, tL1 + 0.1, { r1: 30, r2: 120 });
  fx.pulse(tl, h1c, cue('lurch:forward') - 0.1, { scale: 1.06 });

  // ---------------------------------------------------------- 3 why: Lobe
  const tWhy = cue('why');
  fx.out(tl, h1c, tWhy - 0.2);
  const h2 = headline(T2, 'SO WHY DOES\nTHIS *HAPPEN*?', { y: 250, size: 96 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.words(tl, h2, tWhy - 0.06, { stagger: 0.07 });
  ctx.sfx('whoosh', tWhy - 0.1, { gain: 0.5 });
  const LP = { x: 190, y: 560 };
  const lobe = Lobe(M, { x: LP.x, y: LP.y, size: 190, shadow: false });
  lobe.idle(ctx, { amp: 4, speed: 1.4 });
  gsap.set(lobe, { autoAlpha: 0 });
  fx.in(tl, lobe, tWhy + 0.3, { from: 0.4, y: 0 });
  ctx.sfx('pop', tWhy + 0.3, { gain: 0.6 });
  lobe.lookTo(tl, tWhy + 0.45, 0.6, 1, 0.25);
  lobe.squint(tl, cue('why:happen') - 0.05, 0.5);

  // ---------------------------------------------------------- 4 habit: the escalator runs, rides repeat
  const tM0 = cue('habit') - 0.1, tM1 = cue('launch') - 0.05;
  const V = Math.max(1, Math.round(5 * (tM1 - tM0))) / (tM1 - tM0);         // whole steps only, so the loop matches
  const phase = (t) => V * (clamp(t, tM0, tM1) - tM0);
  fx.out(tl, h2, tM0 - 0.1);
  fx.out(tl, fig, tM0 - 0.05);
  tl.to([sign, signPost], { autoAlpha: 0, duration: 0.25 }, tM0);
  ctx.sfx('rise', tM0, { gain: 0.4 });
  const WALK = 0.35, RIDE = (NST - 0.3) / V, P = WALK + RIDE + 0.25;
  ctx.onFrame((t) => {
    const ph = phase(t);
    steps.setAttribute('d', stepsD(ph));
    edges.setAttribute('d', edgesD(ph));
    // the rider: walk on, ride up, step off; again and again while the escalator runs
    if (t < tM0 + 0.15 || t > tM1) { gsap.set(rider, { autoAlpha: 0 }); return; }
    const u = (t - tM0 - 0.15) % P, n0 = t - u;
    let x, y, rot = 0, a = 1;
    if (u < WALK) {
      const k = u / WALK; x = START.x + 40 + (tread(0).x - START.x - 40) * k; y = FLOOR - FOFF; a = Math.min(1, k * 4);
    } else {
      const s = Math.min(NST - 0.3, phase(t) - phase(n0 + WALK));
      const p = tread(s); x = p.x; y = p.y - FOFF;
      rot = 13 * Math.sin(Math.PI * clamp(s / 1.6));
      if (u > WALK + RIDE) a = Math.max(0, 1 - (u - WALK - RIDE) / 0.25);
    }
    if (t > tM1 - 0.25) a = Math.min(a, (tM1 - t) / 0.25);
    gsap.set(rider, { x, y, rotation: rot, autoAlpha: a });
  });
  const big = bigNumber(T2, { to: 1000, suffix: '+ RIDES', x: 600, y: 400, size: 130 });
  gsap.set(big, { autoAlpha: 0 });
  fx.in(tl, big, cue('habit:ridden') - 0.15);
  big.count(tl, cue('habit:ridden') - 0.1, Math.max(0.6, cue('habit:thousands') - cue('habit:ridden') + 0.3));
  ctx.sfx('pop', cue('habit:ridden') - 0.15, { gain: 0.5 });
  fx.pulse(tl, big, cue('habit:thousands') - 0.05, { scale: 1.12 });
  ctx.sfx('ding', cue('habit:thousands') - 0.05, { gain: 0.5 });
  lobe.lookTo(tl, tM0 + 0.2, 0.9, 1, 0.3);

  // ---------------------------------------------------------- 5 learned: the move card
  const tLe = cue('learned');
  fx.out(tl, big, tLe - 0.15);
  const card = el('div', '', { width: '520px', height: '290px', background: C.ink3, border: `5px solid ${C.line}`, borderRadius: '36px', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 44px', boxSizing: 'border-box', gap: '10px' });
  T2.appendChild(card); place(card, 640, 445);
  const rowsTxt = [['1', 'SPEED UP', 'learned:speed'], ['2', 'LEAN FORWARD', 'learned:lean'], ['3', 'BRACE', 'learned:brace']];
  const cardK = el('div', 'kicker', { color: C.cyan, marginBottom: '6px' }, 'THE MOVE');
  card.appendChild(cardK);
  const rows = rowsTxt.map(([n, txt]) => { const r = el('div', 't-display', { fontSize: '56px', color: C.paper }, `<span style="color:${C.sun}">${n}</span>&nbsp; ${txt}`); card.appendChild(r); return r; });
  gsap.set(card, { autoAlpha: 0 });
  fx.in(tl, card, cue('learned:learned') - 0.15);
  ctx.sfx('pop', cue('learned:learned') - 0.15, { gain: 0.5 });
  rowsTxt.forEach(([, , at], i) => { gsap.set(rows[i], { autoAlpha: 0 }); fx.in(tl, rows[i], cue(at) - 0.12, { y: 14 }); ctx.sfx('tick', cue(at) - 0.12, { gain: 0.5 }); });
  lobe.lookTo(tl, tLe, 1, -0.3, 0.25);
  lobe.blink(tl, cue('learned:brace') + 0.25);

  // ---------------------------------------------------------- 6 launch: stairs stop, the move fires anyway
  tl.to([sign, signPost], { autoAlpha: 1, duration: 0.25 }, tM1);
  ctx.sfx('brake', tM1, { gain: 0.5 });
  tl.set(fig, { x: START.x, y: START.y, rotation: 0, scale: 1 }, tM1 - 0.01);
  tl.fromTo(fig, { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'back.out(1.6)', immediateRender: false }, tM1 + 0.05);
  const tFire = cue('launch:fires') - 0.1;
  tl.to(card, { borderColor: C.sun, duration: 0.12 }, tFire);
  fx.pulse(tl, card, tFire, { scale: 1.07 });
  const fireA = arrow(over, LP.x + 10, LP.y + 125, START.x + 10, START.y - FIG * 0.62, { color: C.coral, bend: 0.12, width: 10 });
  gsap.set(fireA, { autoAlpha: 0 }); gsap.set(fireA.head, { opacity: 0 });
  tl.set(fireA, { autoAlpha: 1 }, tFire); fx.draw(tl, fireA.path, tFire, 0.3);
  tl.to(fireA.head, { opacity: 1, duration: 0.1 }, tFire + 0.25);
  ctx.sfx('swish', tFire, { gain: 0.55 });
  tl.to(fig, { rotation: 12, duration: 0.25, ease: 'power2.out' }, tFire + 0.3);
  lobe.surprise(tl, tFire, 0.4);
  const tStairs = cue('launch:stairs') - 0.12;
  lobe.lookTo(tl, cue('launch:see') - 0.1, 1, 1, 0.2);
  const stR = rings(over, [[tread(2).x, tread(2).y - 20], [tread(5).x, tread(5).y - 20], [tread(8).x, tread(8).y - 20]]);
  fx.rings(tl, stR, tStairs, { r1: 24, r2: 80 });
  ctx.sfx('ding', tStairs, { gain: 0.45 });

  // ---------------------------------------------------------- 7 lab: the moving platform
  const tLab = cue('lab');
  fx.out(tl, card, tLab - 0.2);
  tl.to(fireA, { autoAlpha: 0, duration: 0.2 }, tLab - 0.2);
  tl.to([escG, signPost, sign, fig], { autoAlpha: 0, duration: 0.3 }, tLab - 0.2);
  tl.to(lobe, { x: 160, y: 1100, duration: 0.6, ease: ctx.EASE.move }, tLab - 0.2);
  ctx.sfx('whoosh', tLab - 0.2, { gain: 0.6 });
  const k1 = kicker(T2, 'IN ONE LAB STUDY', { y: 400 });
  gsap.set(k1, { autoAlpha: 0 });
  fx.in(tl, k1, cue('lab:lab') - 0.15);
  const labP = el('div', '', { width: '880px', height: '520px', background: C.ink3, border: `4px solid ${C.line}`, borderRadius: '44px' });
  L.appendChild(labP); place(labP, 560, 730);
  const labC = canvas(L);
  const labG = svg('g', {}); labC.appendChild(labG);
  labG.appendChild(svg('rect', { x: 150, y: 878, width: 820, height: 12, rx: 6, fill: C.line }));
  labG.appendChild(svg('defs', {}, [svg('clipPath', { id: 'be-belt' }, [svg('rect', { x: 520, y: 852, width: 440, height: 30, rx: 12 })])]));
  labG.appendChild(svg('rect', { x: 520, y: 852, width: 440, height: 30, rx: 12, fill: BLUE }));
  const chev = svg('path', { d: '', fill: 'none', stroke: C.paper, 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0.6, 'clip-path': 'url(#be-belt)' });
  labG.appendChild(chev);
  const labNodes = [labP, labC];
  for (const n of labNodes) gsap.set(n, { autoAlpha: 0 });
  fx.in(tl, labP, tLab - 0.05, { from: 0.9, y: 10 });
  tl.to(labC, { autoAlpha: 1, duration: 0.3 }, tLab + 0.05);
  const plat = label(T2, 'MOVING PLATFORM', { x: 740, y: 935, size: 44, color: C.cyan, cls: 't-display' });
  labNodes.push(plat); gsap.set(plat, { autoAlpha: 0 });
  fx.in(tl, plat, cue('lab:moving') - 0.12);
  const LF = 120, LOFF = LF * 0.49;
  const res = figure(M, { x: 200, y: 884 - LOFF, size: LF, color: C.cyan });
  labNodes.push(res); gsap.set(res, { autoAlpha: 0 });
  fx.in(tl, res, tLab + 0.15);
  // the switch
  const sw = svg('g', {}); labG.appendChild(sw);
  const swTrack = svg('rect', { x: 780, y: 568, width: 130, height: 64, rx: 32, fill: C.sun });
  const swKnob = svg('circle', { cx: 878, cy: 600, r: 25, fill: C.paper });
  sw.append(swTrack, swKnob);
  const swOn = label(T2, 'ON', { x: 700, y: 602, size: 52, color: C.sun, cls: 't-display' });
  const swOff = label(T2, 'OFF', { x: 700, y: 602, size: 52, color: C.mute, cls: 't-display' });
  labNodes.push(swOn, swOff); gsap.set(swOff, { autoAlpha: 0 }); gsap.set(swOn, { autoAlpha: 0 });
  fx.in(tl, swOn, tLab + 0.2);
  // volunteers walk on and get carried, again and again
  const tW0 = cue('lab:volunteers') - 0.2, tSw = cue('off:switched') - 0.1;
  const walker = figure(M, { x: 340, y: 884 - LOFF, size: LF });
  gsap.set(walker, { autoAlpha: 0, transformOrigin: '50% 98%' });
  const tryL = label(T2, 'TRY 1', { x: 330, y: 560, size: 50, color: C.cyan, cls: 't-display' });
  gsap.set(tryL, { autoAlpha: 0 });
  tl.to(tryL, { autoAlpha: 1, duration: 0.2 }, tW0);
  tl.to(tryL, { autoAlpha: 0, duration: 0.2 }, tSw);
  const WP = 1.5;
  ctx.onFrame((t) => {
    const bt = clamp(t, tLab - 0.2, tSw) - (tLab - 0.2);
    const off = (bt * 150) % 50;
    let d = '';
    for (let x = 480 + off; x < 1000; x += 50) d += `M${x.toFixed(1)} 858 L${(x + 12).toFixed(1)} 867 L${x.toFixed(1)} 876 `;
    chev.setAttribute('d', d);
    if (t < tW0 || t > tSw + 0.25) { gsap.set(walker, { autoAlpha: 0 }); return; }
    const u = (t - tW0) % WP, n = Math.floor((t - tW0) / WP) + 1;
    tryL.textContent = 'TRY ' + n;
    let x, y, a = 1, rot = 0;
    if (u < 0.5) { const k = u / 0.5; x = 340 + (560 - 340) * k; y = 884 - LOFF - (k > 0.8 ? 26 * (k - 0.8) / 0.2 : 0); a = Math.min(1, k * 5); rot = 10 * clamp((k - 0.6) / 0.4); }
    else { const k = (u - 0.5) / 0.85; x = 560 + 150 * (u - 0.5); y = 858 - LOFF; rot = 10 * (1 - clamp(k * 3)); a = u > 1.3 ? Math.max(0, 1 - (u - 1.3) / 0.2) : 1; }
    if (t > tSw) a = Math.min(a, 1 - (t - tSw) / 0.25);
    gsap.set(walker, { x, y, rotation: rot, autoAlpha: Math.max(0, a) });
  });
  lobe.lookTo(tl, tLab + 0.3, 1, -0.6, 0.3);
  ctx.sfx('pop', tW0, { gain: 0.4 });
  ctx.sfx('pop', cue('lab:again#2') - 0.1, { gain: 0.35, pitch: 2 });

  // ---------------------------------------------------------- 8 off: switched off, and told
  tl.to(swKnob, { attr: { cx: 812 }, duration: 0.18, ease: 'power2.inOut' }, tSw);
  tl.to(swTrack, { attr: { fill: C.line }, duration: 0.18 }, tSw);
  tl.to(swOn, { autoAlpha: 0, duration: 0.12 }, tSw);
  tl.to(swOff, { autoAlpha: 1, duration: 0.12 }, tSw + 0.06);
  ctx.sfx('brake', tSw, { gain: 0.55 });
  const part = figure(M, { x: 340, y: 884 - LOFF, size: LF });
  gsap.set(part, { transformOrigin: '50% 98%', autoAlpha: 0 });
  labNodes.push(part);
  fx.in(tl, part, tSw + 0.25, { y: 0 });
  const say1 = bubble(T2, "IT WON'T MOVE", 330, 640);
  labNodes.push(say1); gsap.set(say1, { autoAlpha: 0 });
  fx.in(tl, say1, cue('off:told') - 0.12);
  ctx.sfx('pop', cue('off:told') - 0.12, { gain: 0.5 });
  lobe.lookTo(tl, tSw, 1, -0.9, 0.2);

  // ---------------------------------------------------------- 9 still: faster, and a sway
  const tKnew = cue('still:knew') - 0.12;
  fx.out(tl, say1, tKnew - 0.08);
  const think = bubble(T2, "I KNOW. IT'S OFF.", 400, 640, { bg: C.ink2, color: C.paper });
  think.style.border = `4px solid ${C.line}`;
  labNodes.push(think); gsap.set(think, { autoAlpha: 0 });
  fx.in(tl, think, tKnew);
  const tFast = cue('still:walked') - 0.1;
  fx.out(tl, think, tFast - 0.1);
  tl.to(part, { x: 610, duration: 0.34, ease: 'power2.in' }, tFast);
  tl.to(part, { y: 858 - LOFF, duration: 0.12 }, tFast + 0.22);
  const sl = svg('g', { opacity: 0, stroke: C.paper, 'stroke-width': 7, 'stroke-linecap': 'round' });
  for (const [dy, w] of [[-50, 60], [-15, 85], [20, 50]]) sl.appendChild(svg('line', { x1: 540 - w, y1: 858 - LOFF + dy, x2: 530, y2: 858 - LOFF + dy }));
  over.appendChild(sl);
  tl.fromTo(sl, { opacity: 0 }, { opacity: 0.9, duration: 0.1, immediateRender: false }, tFast + 0.25);
  tl.to(sl, { opacity: 0, duration: 0.4 }, tFast + 0.7);
  ctx.sfx('whoosh', tFast, { gain: 0.5, pitch: 3 });
  const lFast = label(T2, 'FASTER', { x: 470, y: 640, size: 64, color: C.sun, cls: 't-display' });
  labNodes.push(lFast); gsap.set(lFast, { autoAlpha: 0 });
  fx.in(tl, lFast, cue('still:faster') - 0.12);
  const tSway = cue('still:swayed') - 0.1;
  tl.to(part, { rotation: 22, duration: 0.2, ease: 'power3.out' }, tSway);
  tl.to(part, { rotation: -5, duration: 0.25, ease: 'power2.inOut' }, tSway + 0.22);
  tl.to(part, { rotation: 0, duration: 0.3 }, tSway + 0.47);
  const lSway = label(T2, 'SWAY', { x: 740, y: 700, size: 64, color: C.coral, cls: 't-display' });
  labNodes.push(lSway); gsap.set(lSway, { autoAlpha: 0 });
  fx.in(tl, lSway, tSway + 0.05);
  ctx.sfx('thud', tSway + 0.1, { gain: 0.85 });
  const swR = rings(over, [[650, 858 - LF * 0.8]], { color: C.coral });
  fx.rings(tl, swR, tSway + 0.1, { r1: 24, r2: 100 });
  lobe.lookTo(tl, tFast, 1, -0.4, 0.2);
  lobe.surprise(tl, tSway, 0.5);

  // ---------------------------------------------------------- 10 name
  const tName = cue('name');
  for (const n of [...labNodes, k1, swOn, swOff]) fx.out(tl, n, tName - 0.2);
  tl.to(lobe, { x: 540, y: 1060, scale: 1.2, duration: 0.6, ease: ctx.EASE.move }, tName - 0.2);
  ctx.sfx('whoosh', tName - 0.2, { gain: 0.55 });
  const k2 = kicker(T2, 'RESEARCHERS CALL IT', { y: 410 });
  const h3 = headline(T2, 'THE BROKEN\n*ESCALATOR*\nPHENOMENON', { y: 650, size: 118 });
  gsap.set([k2, h3], { autoAlpha: 0 });
  fx.in(tl, k2, cue('name:call') - 0.12);
  fx.words(tl, h3, cue('name:broken') - 0.12, { stagger: 0.13 });
  ctx.sfx('thud', cue('name:escalator') - 0.08, { gain: 0.6 });
  ctx.sfx('shimmer', cue('name:phenomenon') - 0.1, { gain: 0.45 });
  lobe.lookTo(tl, tName + 0.3, 0, -1, 0.25);
  lobe.blink(tl, cue('name:phenomenon') + 0.3);

  // ---------------------------------------------------------- 11 idea: the move beats the check
  const tIdea = cue('idea');
  fx.out(tl, k2, tIdea - 0.2); fx.out(tl, h3, tIdea - 0.2);
  const k3 = kicker(T2, 'ONE LEADING IDEA', { y: 400 });
  gsap.set(k3, { autoAlpha: 0 });
  fx.in(tl, k3, cue('idea:leading') - 0.15);
  const raceC = canvas(L);
  const X0 = 140, X1 = 900;
  const mkLane = (y, color) => {
    const track = svg('rect', { x: X0, y: y - 34, width: X1 - X0, height: 68, rx: 34, fill: C.ink3 });
    const bar = svg('rect', { x: X0, y: y - 34, width: 68, height: 68, rx: 34, fill: color });
    raceC.append(track, bar); return bar;
  };
  const finish = svg('line', { x1: X1 + 30, y1: 470, x2: X1 + 30, y2: 860, stroke: C.paper, 'stroke-width': 6, 'stroke-dasharray': '14 12', opacity: 0.7 });
  const bar1 = mkLane(600, C.sun), bar2 = mkLane(800, C.cyan);
  raceC.appendChild(finish);
  gsap.set(raceC, { autoAlpha: 0 });
  tl.to(raceC, { autoAlpha: 1, duration: 0.3 }, cue('idea:your') - 0.2);
  const ln1 = label(T2, 'THE PREDICTED MOVE', { x: 520, y: 525, size: 52, color: C.sun, cls: 't-display' });
  const ln2 = label(T2, 'THE CHECK', { x: 520, y: 725, size: 52, color: C.cyan, cls: 't-display' });
  gsap.set([ln1, ln2], { autoAlpha: 0 });
  fx.in(tl, ln1, cue('idea:launches') - 0.15);
  const tB1 = cue('idea:launches') - 0.05, tB1e = Math.max(tB1 + 0.7, cue('idea:predicted.end'));
  tl.to(bar1, { attr: { width: X1 - X0 }, duration: tB1e - tB1, ease: 'power2.out' }, tB1);
  ctx.sfx('rise', tB1, { gain: 0.4 });
  const first = label(T2, '1ST', { x: X1 - 70, y: 602, size: 50, color: C.ink, cls: 't-display' });
  gsap.set(first, { autoAlpha: 0 });
  fx.in(tl, first, tB1e - 0.05);
  ctx.sfx('ding', tB1e - 0.05, { gain: 0.5 });
  fx.in(tl, ln2, cue('idea:checks') - 0.15);
  const tB2 = cue('idea:checks') - 0.05, tB2e = Math.max(tB2 + 0.9, cue('idea:there.end') + 0.15);
  tl.to(bar2, { attr: { width: X1 - X0 }, duration: tB2e - tB2, ease: 'power1.inOut' }, tB2);
  const late = label(T2, 'LATE', { x: X1 - 80, y: 802, size: 50, color: C.ink, cls: 't-display' });
  gsap.set(late, { autoAlpha: 0 });
  fx.in(tl, late, tB2e - 0.05);
  ctx.sfx('thud', tB2e - 0.05, { gain: 0.55 });
  lobe.lookTo(tl, tB1, 0.3, -1, 0.25);
  lobe.lookTo(tl, tB2, 0.3, -0.6, 0.25);
  lobe.squint(tl, tB2e - 0.05, 0.4);

  // ---------------------------------------------------------- 12 loop: knowing doesn't switch it off
  const tLoop = cue('loop');
  for (const n of [k3, raceC, ln1, ln2, first, late]) fx.out(tl, n, tLoop - 0.15);
  const swC = canvas(L);
  const bigTrack = svg('rect', { x: 400, y: 600, width: 280, height: 136, rx: 68, fill: C.sun });
  const bigKnob = svg('circle', { cx: 612, cy: 668, r: 54, fill: C.paper });
  swC.append(bigTrack, bigKnob);
  gsap.set(swC, { autoAlpha: 0 });
  const swT = label(T2, 'THE MOVE', { x: 540, y: 500, size: 72, color: C.paper, cls: 't-display' });
  const swS = label(T2, 'STILL ON', { x: 540, y: 840, size: 72, color: C.sun, cls: 't-display' });
  gsap.set([swT, swS], { autoAlpha: 0 });
  fx.in(tl, swT, cue('loop:knowing') - 0.15);
  tl.to(swC, { autoAlpha: 1, duration: 0.25 }, cue('loop:knowing') - 0.15);
  ctx.sfx('pop', cue('loop:knowing') - 0.15, { gain: 0.5 });
  const tTry = cue('loop:switch') - 0.08;
  tl.to(bigKnob, { attr: { cx: 500 }, duration: 0.22, ease: 'power2.out' }, tTry);
  tl.to(bigKnob, { attr: { cx: 612 }, duration: 0.3, ease: 'back.out(2.5)' }, tTry + 0.26);
  ctx.sfx('tick', tTry, { gain: 0.5 });
  fx.in(tl, swS, cue('loop:off') - 0.05);
  ctx.sfx('thud', cue('loop:off') - 0.05, { gain: 0.6 });
  lobe.lookTo(tl, tLoop, 0, -1, 0.2);
  lobe.squint(tl, cue('loop:off'), 0.3);
  // back to frame 0
  const tNot = cue('loop:Not') - 0.12;
  for (const n of [swT, swS, swC]) fx.out(tl, n, tNot);
  fx.out(tl, lobe, tNot);
  ctx.sfx('whoosh', tNot, { gain: 0.55 });
  tl.set(fig, { x: START.x, y: START.y, rotation: 0, scale: 1 }, tNot);
  tl.to([escG, signPost, sign], { autoAlpha: 1, duration: 0.35 }, tNot + 0.1);
  tl.fromTo(fig, { autoAlpha: 0, scale: 0.85 }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'power3.out', immediateRender: false }, tNot + 0.15);
  tl.fromTo(h1, { autoAlpha: 0, scale: 0.92 }, { autoAlpha: 1, scale: 1, y: 250, duration: 0.35, ease: 'power3.out', immediateRender: false }, Math.min(tNot + 0.35, END - 0.45));
}
