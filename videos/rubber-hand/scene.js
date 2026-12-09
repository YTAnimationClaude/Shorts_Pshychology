// The rubber hand illusion. Format "experiment".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310). The table is seen from above: the participant
// sits at the bottom edge, sleeves come in from there.
//  1 hook    frame 0 (captions off): "YOUR REAL HAND / IS HIDDEN"; table: real hand (left, dimmed) behind a
//            standing screen, rubber hand (right) in plain view; tag "YOUR HAND" on the real sleeve.
//  2 rubber  headline out; rings on the rubber hand, tag "RUBBER" on its cloth.
//  3 brush   two brushes stroke both index fingers together; two beat lights above them blink together,
//            "IN SYNC" between them.
//  4 see     lights out; "FEEL" (coral) over the hidden hand, "SEE" (sun) over the rubber hand.
//  5 result  kicker "WITHIN MINUTES"; on "feel" the FEEL tag flies to the rubber hand; rings on its finger.
//  6 point   brushes out; kicker "POINT TO THE HIDDEN HAND"; a yellow pointer "THEIR GUESS" starts over
//            the real hand and slides toward the rubber hand on "toward".
//  7 threat  kicker "A LATER STUDY"; the rubber index finger bends back with a coral burst; on "sweat" drops
//            pop on the hidden hand and a "SKIN RESPONSE" line spikes.
//  8 sync    brushes return out of step; the lights alternate with a coral cross between them; a FEEL tag on
//            the rubber hand fades on "fades".
//  9 name    (captions off) table out; "RUBBER HAND / ILLUSION"; Lobe pops in, surprised.
// 10 why     "ONE LEADING IDEA"; Lobe centre; a small hand above on "body"; SEE and FEEL boxes below with
//            arrows into Lobe; a check on "feel".
// 11 line    (captions off) "SIGHT AND TOUCH / AGREE" top, "THE HAND BECOMES / YOURS" bottom.
// 12 loop    (captions off) "So, which hand is yours?": table and headline return: frame 0.
import { background, headline, label, kicker, fx, canvas, arrow, rings, Lobe, place, C, svg, el } from '/engine/js/kit.js';

export const tail = 0.35;
export const thumbAt = 0;
export const thumb = { line: 'WHICH HAND\nIS *YOURS*?', lobe: false };
export const captionPos = { y: 1310, yQuiet: 1290 };

const SKIN = '#E9C7A6', SKIN2 = '#C9A182';
const RUB = '#F3A79C', RUB2 = '#D07E74';

// A left hand, palm down, seen from above; fingers up, thumb to the right. Local box 0 0 200 420
// (sleeve to y 420). Returns a <g> with .index (the index finger group, pivot at 149 160).
function hand(parent, { skin, shade, sleeve, cuff, x, y, s = 1.25 }) {
  const g = svg('g', { transform: `translate(${x - 100 * s} ${y - 210 * s}) scale(${s})` });
  const finger = (fx0, fy0, w, h) => svg('g', {}, [
    svg('rect', { x: fx0, y: fy0, width: w, height: h, rx: 14, fill: skin }),
    svg('rect', { x: fx0 + 5, y: fy0 + 5, width: w - 10, height: 20, rx: 8, fill: 'rgba(255,255,255,0.32)' }),
    svg('path', { d: `M${fx0 + 7} ${fy0 + h * 0.48} h${w - 14}`, stroke: shade, 'stroke-width': 3, 'stroke-linecap': 'round', opacity: 0.7 }),
  ]);
  g.appendChild(svg('rect', { x: 52, y: 280, width: 116, height: 140, fill: sleeve }));
  g.appendChild(svg('rect', { x: 48, y: 276, width: 124, height: 24, rx: 8, fill: cuff }));
  g.appendChild(svg('rect', { x: 150, y: 150, width: 32, height: 96, rx: 16, fill: skin, transform: 'rotate(32 166 240)' }));
  g.appendChild(finger(45, 80, 26, 92));
  g.appendChild(finger(74, 46, 28, 120));
  g.appendChild(finger(105, 30, 28, 132));
  const index = finger(136, 46, 27, 116);
  g.appendChild(index);
  g.appendChild(svg('path', { d: 'M44 152 Q44 132 64 130 H150 Q168 132 168 152 V262 Q168 290 140 292 H72 Q44 290 44 262 Z', fill: skin }));
  for (const kx of [58, 88, 119, 149]) g.appendChild(svg('circle', { cx: kx, cy: 146, r: 3.5, fill: shade, opacity: 0.6 }));
  parent.appendChild(g);
  g.index = index;
  return g;
}

// A paintbrush with its bristle tip at (0,0), tilted so the handle leans up and to the right.
function brush(parent) {
  const g = svg('g', {});
  const inner = svg('g', { transform: 'rotate(28)' }, [
    svg('rect', { x: -9, y: -196, width: 18, height: 122, rx: 9, fill: '#C98B3A' }),
    svg('rect', { x: -13, y: -80, width: 26, height: 28, rx: 4, fill: C.mute }),
    svg('path', { d: 'M0 0 C-12 -10 -15 -36 -12 -54 H12 C15 -36 12 -10 0 0 Z', fill: C.paper }),
  ]);
  g.appendChild(inner); parent.appendChild(g);
  return g;
}

// A small pill tag (display type on ink) that reads over any colour.
function tag(parent, text, { x, y, color, size = 44 }) {
  const n = el('div', 't-display', { padding: '8px 20px', borderRadius: '18px', background: C.ink, color, fontSize: size + 'px', whiteSpace: 'nowrap' }, text);
  parent.appendChild(n); place(n, x, y); return n;
}

function box(parent, text, { x, y, color }) {
  const n = el('div', 't-display', { width: '300px', padding: '30px 0', borderRadius: '30px', background: color, color: C.ink, fontSize: '64px', textAlign: 'center' }, text);
  parent.appendChild(n); place(n, x, y); return n;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { glowA: C.violet, glowB: C.coral });
  const tab = canvas(ctx.layer('table', 5));
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- the table (frame 0)
  const RX = 250, FX = 760, HY = 912;          // real hand x, rubber (fake) hand x, hand centre y
  const S = 1.25, IDX = (cx) => cx - 100 * S + 149.5 * S;   // index finger centre x in stage px
  const T = svg('g', {});
  tab.appendChild(T);
  T.appendChild(svg('rect', { x: 92, y: 547, width: 896, height: 628, rx: 44, fill: C.ink3, stroke: C.line, 'stroke-width': 4 }));
  const real = hand(T, { skin: SKIN, shade: SKIN2, sleeve: C.violet, cuff: '#7263E0', x: RX, y: HY });
  const fake = hand(T, { skin: RUB, shade: RUB2, sleeve: C.mute, cuff: '#A3A9C8', x: FX, y: HY });
  const bReal = brush(T), bFake = brush(T);
  gsap.set([bReal, bFake], { autoAlpha: 0 });
  // what the participant cannot see: everything left of the screen is dimmed
  T.appendChild(svg('path', { d: 'M136 549 H486 V1173 H136 Q94 1173 94 1131 V591 Q94 549 136 549 Z', fill: C.ink, opacity: 0.5 }));
  T.appendChild(svg('rect', { x: 472, y: 549, width: 30, height: 624, fill: '#CFCADF' }));
  T.appendChild(svg('rect', { x: 472, y: 549, width: 9, height: 624, fill: C.paper }));

  const tagReal = tag(L, 'YOUR HAND', { x: RX + 8, y: 1095, color: C.cyan });
  const h1 = headline(L, 'YOUR REAL HAND\nIS *HIDDEN*', { y: 400, size: 98 });

  // brushes: smooth strokes along the index fingers, about 0.75 per second (no flicker)
  const tB0 = cue('brush') - 0.1;
  const tSync = cue('sync');
  const STROKE = (t, shift) => 770 + 46 * Math.sin(2 * Math.PI * 0.75 * (t - tB0) + shift);
  const lights = svg('g', {});
  const lR = svg('circle', { cx: IDX(RX), cy: 470, r: 24, fill: C.sun });
  const lF = svg('circle', { cx: IDX(FX), cy: 470, r: 24, fill: C.sun });
  lights.appendChild(svg('circle', { cx: IDX(RX), cy: 470, r: 24, fill: 'none', stroke: C.line, 'stroke-width': 5 }));
  lights.appendChild(svg('circle', { cx: IDX(FX), cy: 470, r: 24, fill: 'none', stroke: C.line, 'stroke-width': 5 }));
  lights.appendChild(lR); lights.appendChild(lF);
  over.appendChild(lights);
  gsap.set(lights, { autoAlpha: 0 });
  ctx.onFrame((t) => {
    const shift = t >= tSync - 0.3 ? Math.PI : 0;
    const yR = STROKE(t, 0), yF = STROKE(t, shift);
    bReal.setAttribute('transform', `translate(${IDX(RX).toFixed(1)} ${yR.toFixed(1)})`);
    bFake.setAttribute('transform', `translate(${IDX(FX).toFixed(1)} ${yF.toFixed(1)})`);
    const glow = (y) => (0.18 + 0.82 * Math.pow(Math.max(0, (y - 724) / 92), 3)).toFixed(3);
    lR.setAttribute('opacity', glow(yR)); lF.setAttribute('opacity', glow(yF));
  });

  // ---------------------------------------------------------- 2 rubber
  const tRu = cue('rubber');
  fx.out(tl, h1, tRu - 0.2);
  const tRub = cue('rubber:rubber') - 0.1;
  fx.rings(tl, rings(over, [[FX, 800], [FX, 960]]), tRub);
  const tagFake = tag(L, 'RUBBER', { x: FX + 8, y: 1095, color: C.sun });
  fx.in(tl, tagFake, tRub);
  ctx.sfx('pop', tRub, { gain: 0.6 });

  // ---------------------------------------------------------- 3 brush: same time
  const tBr = cue('brush');
  fx.fadeIn(tl, bReal, tBr - 0.1, 0.2);
  fx.fadeIn(tl, bFake, tBr - 0.1, 0.2);
  ctx.sfx('swish', tBr - 0.1, { gain: 0.5 });
  const tSame = cue('brush:same') - 0.15;
  fx.fadeIn(tl, lights, Math.min(cue('brush:brushes') - 0.1, tSame - 0.6), 0.2);
  const inSync = label(L, 'IN SYNC', { x: 564, y: 470, size: 58, color: C.sun, cls: 't-display' });
  fx.in(tl, inSync, tSame);
  ctx.sfx('ding', tSame, { gain: 0.5 });

  // ---------------------------------------------------------- 4 see: feel one, see the other
  const tSe = cue('see');
  fx.out(tl, inSync, tSe - 0.2);
  fx.fadeOut(tl, lights, tSe - 0.2, 0.2);
  const feel = label(L, 'FEEL', { x: RX + 8, y: 440, size: 84, color: C.coral, cls: 't-display' });
  const see = label(L, 'SEE', { x: FX + 8, y: 440, size: 84, color: C.sun, cls: 't-display' });
  fx.in(tl, feel, cue('see:feel') - 0.1);
  fx.in(tl, see, cue('see:see') - 0.1);
  ctx.sfx('pop', cue('see:feel') - 0.1, { gain: 0.5 });
  ctx.sfx('pop', cue('see:see') - 0.1, { gain: 0.5, pitch: 3 });

  // ---------------------------------------------------------- 5 result: the touch moves to the rubber hand
  const tRe = cue('result');
  const kMin = kicker(L, 'AFTER A WHILE', { y: 330 });
  fx.in(tl, kMin, tRe - 0.05);
  const tFeel = cue('result:feel') - 0.15;
  tl.to(see, { y: '-=40', duration: 0.35, ease: ctx.EASE.move }, tFeel);
  tl.to(feel, { x: FX + 8, y: 500, duration: 0.55, ease: ctx.EASE.move }, tFeel);
  ctx.sfx('rise', tFeel - 0.1, { gain: 0.45 });
  const tRR = cue('result:rubber') - 0.1;
  fx.rings(tl, rings(over, [[IDX(FX), 770], [IDX(FX), 770]]), tRR);
  ctx.sfx('ding', tRR, { gain: 0.6 });

  // ---------------------------------------------------------- 6 point: reaching for the hidden hand
  const tPo = cue('point');
  for (const n of [kMin, feel, see]) fx.out(tl, n, tPo - 0.22);
  fx.fadeOut(tl, bReal, tPo - 0.22, 0.2);
  fx.fadeOut(tl, bFake, tPo - 0.22, 0.2);
  ctx.sfx('whoosh', tPo - 0.2, { gain: 0.45 });
  const kPo = kicker(L, 'WHERE IS YOUR HAND?', { y: 330 });
  fx.in(tl, kPo, tPo - 0.05);
  const pointer = svg('g', {}, [svg('path', { d: 'M-30 -40 H30 L0 0 Z', fill: C.sun })]);
  pointer.setAttribute('transform', `translate(${RX + 8} 560)`);
  over.appendChild(pointer);
  const pState = { x: RX + 8 };
  const guess = label(L, 'THEIR GUESS', { x: RX + 8, y: 470, size: 46, color: C.sun, cls: 't-display' });
  gsap.set(pointer, { autoAlpha: 0 });
  const tPt = cue('point:point') - 0.1;
  fx.fadeIn(tl, pointer, tPt, 0.15);
  fx.in(tl, guess, tPt);
  ctx.sfx('pop', tPt, { gain: 0.5 });
  const tTw = cue('point:toward') - 0.15;
  const DRIFT = 190;
  tl.to(pState, { x: RX + 8 + DRIFT, duration: 0.9, ease: 'power2.inOut', onUpdate: () => pointer.setAttribute('transform', `translate(${pState.x.toFixed(1)} 560)`) }, tTw);
  tl.to(guess, { x: `+=${DRIFT}`, duration: 0.9, ease: 'power2.inOut' }, tTw);
  ctx.sfx('swish', tTw, { gain: 0.55 });

  // ---------------------------------------------------------- 7 threat: the finger bends, the skin sweats
  const tTh = cue('threat');
  fx.out(tl, kPo, tTh - 0.22); fx.out(tl, guess, tTh - 0.22);
  fx.fadeOut(tl, pointer, tTh - 0.22, 0.15);
  ctx.sfx('whoosh', tTh - 0.2, { gain: 0.45 });
  const kTh = kicker(L, 'THE THREAT TEST', { y: 330 });
  fx.in(tl, kTh, tTh - 0.05);
  const tBent = cue('threat:bent') - 0.12;
  tl.to(fake.index, { rotation: 34, svgOrigin: '149 160', duration: 0.3, ease: 'back.out(2)' }, tBent);
  const tipX = IDX(FX) + 70, tipY = 700;
  const burst = svg('g', { stroke: C.coral, 'stroke-width': 9, 'stroke-linecap': 'round' }, [
    svg('path', { d: `M${tipX + 30} ${tipY - 40} l26 -26` }),
    svg('path', { d: `M${tipX + 44} ${tipY} l36 0` }),
    svg('path', { d: `M${tipX + 30} ${tipY + 40} l26 26` }),
  ]);
  over.appendChild(burst);
  gsap.set(burst, { autoAlpha: 0 });
  tl.fromTo(burst, { autoAlpha: 0, scale: 0.6, svgOrigin: `${tipX} ${tipY}` }, { autoAlpha: 1, scale: 1, svgOrigin: `${tipX} ${tipY}`, duration: 0.25, ease: ctx.EASE.in, immediateRender: false }, tBent + 0.1);
  ctx.sfx('thud', tBent + 0.05, { gain: 0.7 });
  // skin response line
  const graph = svg('g', {});
  const gl = svg('text', { x: 130, y: 420, fill: C.cyan, 'font-size': 34, 'font-family': 'Bricolage Grotesque, sans-serif', 'font-weight': 800 });
  gl.textContent = 'SKIN RESPONSE';
  const base = svg('path', { d: 'M130 500 H950', stroke: C.line, 'stroke-width': 4 });
  const line = svg('path', { d: 'M130 500 H560 L590 500 L625 405 L665 512 L700 490 L740 500 H950', fill: 'none', stroke: C.sun, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  graph.appendChild(gl); graph.appendChild(base); graph.appendChild(line);
  over.appendChild(graph);
  gsap.set(graph, { autoAlpha: 0 });
  fx.fadeIn(tl, graph, Math.min(cue('threat:skin') - 0.3, tBent + 0.5), 0.2);
  const tSw = cue('threat:sweat') - 0.2;
  fx.draw(tl, line, Math.min(cue('threat:skin') - 0.3, tBent + 0.5), Math.max(0.6, tSw + 0.3 - Math.min(cue('threat:skin') - 0.3, tBent + 0.5)));
  const drops = [[RX - 60, 720], [RX + 10, 660], [RX + 75, 735]].map(([x, y], i) => {
    const d = svg('path', { d: `M${x} ${y - 30} C${x + 18} ${y - 6} ${x + 18} ${y + 14} ${x} ${y + 14} C${x - 18} ${y + 14} ${x - 18} ${y - 6} ${x} ${y - 30} Z`, fill: C.cyan });
    over.appendChild(d);
    gsap.set(d, { autoAlpha: 0 });
    tl.fromTo(d, { autoAlpha: 0, y: -20 }, { autoAlpha: 1, y: 0, duration: 0.3, ease: ctx.EASE.in, immediateRender: false }, tSw + i * 0.1);
    return d;
  });
  ctx.sfx('pop', tSw, { gain: 0.5, pitch: 5 });

  // ---------------------------------------------------------- 8 sync: out of step, the feeling fades
  const tSy = cue('sync');
  for (const n of [kTh]) fx.out(tl, n, tSy - 0.22);
  for (const n of [graph, burst, ...drops]) fx.fadeOut(tl, n, tSy - 0.22, 0.2);
  tl.to(fake.index, { rotation: 0, svgOrigin: '149 160', duration: 0.25, ease: 'power2.out' }, tSy - 0.22);
  ctx.sfx('whoosh', tSy - 0.2, { gain: 0.45 });
  fx.fadeIn(tl, bReal, tSy - 0.1, 0.2);
  fx.fadeIn(tl, bFake, tSy - 0.1, 0.2);
  fx.fadeIn(tl, lights, tSy - 0.05, 0.2);
  const cross = svg('g', { stroke: C.coral, 'stroke-width': 12, 'stroke-linecap': 'round' }, [
    svg('path', { d: 'M534 440 l60 60' }), svg('path', { d: 'M594 440 l-60 60' }),
  ]);
  over.appendChild(cross);
  gsap.set(cross, { autoAlpha: 0 });
  tl.fromTo(cross, { autoAlpha: 0, scale: 0.5, svgOrigin: '564 470' }, { autoAlpha: 1, scale: 1, svgOrigin: '564 470', duration: 0.3, ease: ctx.EASE.in, immediateRender: false }, cue('sync:sync') - 0.1);
  ctx.sfx('thud', cue('sync:sync') - 0.05, { gain: 0.6 });
  const feel2 = label(L, 'FEEL', { x: FX + 8, y: 610, size: 70, color: C.coral, cls: 't-display' });
  fx.in(tl, feel2, cue('sync:feeling') - 0.15);
  tl.to(feel2, { autoAlpha: 0.15, duration: 0.6, ease: 'power1.in' }, cue('sync:fades') - 0.1);

  // ---------------------------------------------------------- 9 name (captions off)
  const tN = cue('name');
  fx.out(tl, tagReal, tN - 0.22); fx.out(tl, tagFake, tN - 0.22); fx.out(tl, feel2, tN - 0.22);
  for (const n of [T, lights, cross]) fx.fadeOut(tl, n, tN - 0.22, 0.22);
  ctx.sfx('whoosh', tN - 0.2, { gain: 0.5 });
  const hN = headline(L, 'RUBBER HAND\n*ILLUSION*', { y: 600, size: 140 });
  gsap.set(hN, { autoAlpha: 0 });
  fx.words(tl, hN, tN - 0.05, { stagger: 0.16 });
  ctx.sfx('ding', cue('name:illusion') - 0.05, { gain: 0.6 });
  const lobe = Lobe(L, { x: 540, y: 1010, size: 230 });
  lobe.idle(ctx);
  gsap.set(lobe, { autoAlpha: 0 });
  tl.fromTo(lobe, { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 1, scale: 1, duration: 0.38, ease: ctx.EASE.in, immediateRender: false }, tN + 0.1);
  lobe.lookTo(tl, tN, 0, -0.9, 0.2);
  lobe.surprise(tl, cue('name:illusion'), 0.6);

  // ---------------------------------------------------------- 10 why: matching sight and touch
  const tW = cue('why');
  fx.out(tl, hN, tW - 0.22);
  ctx.sfx('swish', tW - 0.2, { gain: 0.5 });
  const kW = kicker(L, 'ONE LEADING IDEA', { y: 330 });
  fx.in(tl, kW, tW - 0.05);
  tl.to(lobe, { y: 740, scale: 1.15, duration: 0.5, ease: ctx.EASE.move }, tW - 0.15);
  fx.pulse(tl, lobe, cue('why:brain') - 0.05, { scale: 1.25 });
  const mini = svg('svg', { width: 150, height: 315, viewBox: '0 0 200 420' });
  hand(mini, { skin: SKIN, shade: SKIN2, sleeve: C.violet, cuff: '#7263E0', x: 100, y: 210, s: 1 });
  L.appendChild(mini); place(mini, 540, 1035);
  const miniWrap = mini;
  gsap.set(miniWrap, { autoAlpha: 0 });
  // the small hand sits under Lobe's gaze on "body", then the two senses arrive
  fx.in(tl, miniWrap, cue('why:body') - 0.1);
  ctx.sfx('pop', cue('why:body') - 0.1, { gain: 0.5 });
  lobe.lookTo(tl, cue('why:body') - 0.1, 0, 0.9, 0.25);
  const bS = box(L, 'SEE', { x: 230, y: 1020, color: C.sun });
  const bF = box(L, 'FEEL', { x: 850, y: 1020, color: C.cyan });
  const aS = arrow(over, 250, 930, 410, 800, { color: C.sun, width: 9, bend: 0.2 });
  const aF = arrow(over, 830, 930, 670, 800, { color: C.cyan, width: 9, bend: -0.2 });
  gsap.set([aS, aF], { autoAlpha: 0 });
  fx.in(tl, bS, cue('why:see') - 0.1);
  fx.fadeIn(tl, aS, cue('why:see'), 0.15);
  fx.in(tl, bF, cue('why:feel') - 0.1);
  fx.fadeIn(tl, aF, cue('why:feel'), 0.15);
  ctx.sfx('pop', cue('why:see') - 0.1, { gain: 0.5 });
  ctx.sfx('pop', cue('why:feel') - 0.1, { gain: 0.5, pitch: 3 });
  lobe.lookTo(tl, cue('why:see') - 0.1, -0.8, 0.5, 0.2);
  lobe.lookTo(tl, cue('why:feel') - 0.1, 0.8, 0.5, 0.2);
  const tM = cue('why:matching') - 0.1;
  const match = label(L, 'MATCH?', { x: 540, y: 470, size: 70, color: C.sun, cls: 't-display' });
  fx.in(tl, match, tM);
  ctx.sfx('rise', tM - 0.1, { gain: 0.4 });

  // ---------------------------------------------------------- 11 line (captions off)
  const tLn = cue('line');
  for (const n of [kW, match]) fx.out(tl, n, tLn - 0.22);
  const hL1 = headline(L, 'SIGHT AND TOUCH\n*AGREE*', { y: 420, size: 92 });
  gsap.set(hL1, { autoAlpha: 0 });
  fx.words(tl, hL1, tLn - 0.05, { stagger: 0.08 });
  const tAg = cue('line:agree') - 0.1;
  tl.to(bS, { x: 400, duration: 0.4, ease: ctx.EASE.move }, tAg);
  tl.to(bF, { x: 680, duration: 0.4, ease: ctx.EASE.move }, tAg);
  for (const n of [aS, aF]) fx.fadeOut(tl, n, tAg, 0.15);
  ctx.sfx('thud', tAg + 0.05, { gain: 0.6 });
  lobe.lookTo(tl, tAg, 0, 0.6, 0.2);
  // then the senses give way to the hand: it becomes yours
  const tHand = cue('line:hand') - 0.15;
  for (const n of [bS, bF]) fx.out(tl, n, tHand);
  fx.pulse(tl, miniWrap, tHand, { scale: 1.18 });
  const hL2 = label(L, 'YOURS', { x: 540, y: 1250, size: 96, color: C.sun, cls: 't-display' });
  fx.in(tl, hL2, cue('line:yours') - 0.12);
  ctx.sfx('ding', cue('line:yours') - 0.05, { gain: 0.6 });
  lobe.surprise(tl, cue('line:yours'), 0.4);

  // ---------------------------------------------------------- 12 loop back to frame 0 (captions off)
  const tLoop = cue('loop');
  for (const n of [hL1, hL2, miniWrap, lobe]) fx.out(tl, n, tLoop - 0.22);
  ctx.sfx('whoosh', tLoop - 0.15, { gain: 0.45 });
  tl.set([bReal, bFake], { autoAlpha: 0 }, tLoop - 0.25);
  tl.to(T, { autoAlpha: 1, duration: 0.3, ease: 'none' }, tLoop - 0.05);
  tl.set(tagReal, { y: 1095, scale: 1 }, tLoop - 0.1);
  tl.to(tagReal, { autoAlpha: 1, duration: 0.25 }, tLoop + 0.05);
  tl.set(h1, { y: 400, scale: 1 }, tLoop - 0.1);
  tl.to(h1, { autoAlpha: 1, duration: 0.25 }, cue('loop:which') - 0.1);
}
