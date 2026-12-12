// Smile, and you'll feel happier? Format "myth-or-real". No references on screen (sources in sources.md).
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook     frame 0: headline "HOLD A PEN BETWEEN YOUR TEETH"; a big flat mouth (lips, teeth) biting a yellow pen, smiling.
//  2 feel     rings and two yellow arrows at the mouth corners; the smile widens on "smiling".
//  3 claim    headline out; the mouth moves up; a mood dial (MEH .. HAPPY) appears below, an arrow from the mouth to it;
//             the needle swings far right on "happier" (the claim, as people share it).
//  4 guess    dial out; "REAL OR MYTH?"; the mouth back to centre with a countdown ring around it during the hold.
//  5 origin   kicker "ONE FAMOUS STUDY"; the mouth shrinks to the left ("PEN IN TEETH").
//  6 cartoons a cartoon card pops in the middle; a pouting mouth with the pen in the lips on the right ("PEN IN LIPS");
//             two bars grow under them: teeth funnier than lips.
//  7 redo     everything out; "17 LABS" counts up; 17 small lab tiles pop in, each with a tiny participant.
//  8 gone     the tiles dim; a coral GONE stamp.
//  9 twist    a flat globe; "19 COUNTRIES" counts up; 19 yellow dots pop on the globe; people dots fill in on "people".
// 10 ways     two panels: left a photo of a smile and a mouth copying it ("COPY A SMILE"); right a mouth whose corners
//             lift with arrows ("CORNERS UP").
// 11 result   the mood dial returns, needle at the middle; it nudges a small step right on "lift" (yellow wedge);
//             Lobe arrives bottom-left and looks at it.
// 12 pen      a pen pops above the dial; on "little" the needle drops back near the middle and the pen dims.
// 13 verdict  REAL stamp (mint) on "real", headline "JUST SMALL" on "small".
// 14 loop     the needle nudges once more on "nudge"; then the dial goes, the big smiling mouth returns to centre,
//             the pen slides back into the teeth on "pen", and the frame-0 headline returns.
import { background, headline, label, kicker, fx, canvas, ring, rings, Lobe, arrow, stamp, bars, bigNumber, figure, place, C, svg, el, clamp, lerp } from '/engine/js/kit.js';

export const tail = 0.4;
export const thumbAt = 0;
export const thumb = { line: 'DOES A FORCED SMILE\nMAKE YOU *HAPPIER?*' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const M0 = { x: 540, y: 740, s: 1.7 };   // the big mouth, frame 0
const H1Y = 262;

function box(parent, w, h, x, y) {                 // an SVG centred on (x, y) with its origin in the middle
  const s = svg('svg', { width: w, height: h, viewBox: `${-w / 2} ${-h / 2} ${w} ${h}` });
  s.style.overflow = 'visible';
  parent.appendChild(s); place(s, x, y);
  return s;
}

let clipN = 0;
// A flat mouth icon: coral lips, an ink opening with a row of teeth, optional yellow pen.
// state: s (-1 pout .. 0 neutral .. 1 smile), w (half width), open (0 closed .. 1 open), pen (0 hidden .. 1 shown),
// penX (pen slide offset). Redrawn every frame from the state.
function mouth(parent, x, y, scale, init = {}) {
  const root = box(parent, 560, 300, x, y);
  gsap.set(root, { scale });
  const id = 'mclip' + (clipN++);
  const lips = svg('path', { fill: C.coral });
  const hole = svg('path', { fill: '#04060F' });
  const clipP = svg('path', {});
  const clip = svg('clipPath', { id }, [clipP]);
  const teeth = svg('g', { 'clip-path': `url(#${id})` }, [
    svg('rect', { x: -170, y: -70, width: 340, height: 70, fill: C.paper }),
    ...[-96, -48, 0, 48, 96].map((tx) => svg('rect', { x: tx - 2, y: -70, width: 4, height: 70, fill: '#C9C5BC' })),
    svg('rect', { x: -170, y: 22, width: 340, height: 80, fill: '#DCD8CF' }),
  ]);
  const pen = svg('g', {}, [
    svg('path', { d: 'M-205 -15 L-248 0 L-205 15 Z', fill: C.paper }),
    svg('path', { d: 'M-234 -5 L-250 0 L-234 5 Z', fill: C.ink }),
    svg('rect', { x: -206, y: -16, width: 380, height: 32, rx: 7, fill: C.sun }),
    svg('rect', { x: 150, y: -18, width: 90, height: 36, rx: 10, fill: C.cyan }),
    svg('rect', { x: 120, y: -26, width: 92, height: 10, rx: 5, fill: C.cyan }),
  ]);
  root.append(clip, lips, hole, teeth, pen);
  const st = Object.assign({ s: 1, w: 150, open: 0.5, pen: 1, penX: 0 }, init);
  const draw = () => {
    const { s, w, open } = st;
    const cy = -34 * s, lowC = 62 + 32 * Math.max(s, 0) - 10 * Math.min(s, 0);
    const upC = -58 - 6 * Math.min(s, 0);
    lips.setAttribute('d',
      `M${-w} ${cy} C${-w * 0.6} ${upC} ${-w * 0.28} ${upC - 4} 0 ${-44 - 4 * Math.min(s, 0)} ` +
      `C${w * 0.28} ${upC - 4} ${w * 0.6} ${upC} ${w} ${cy} ` +
      `C${w * 0.62} ${lowC} ${-w * 0.62} ${lowC} ${-w} ${cy} Z`);
    const ix = w * 0.86, icy = -30 * s;
    const up = -34 + 8 * (1 - open), low = up + open * (140 + 80 * Math.max(s, 0));
    const d = `M${-ix} ${icy} Q0 ${up} ${ix} ${icy} Q0 ${low} ${-ix} ${icy} Z`;
    hole.setAttribute('d', d); clipP.setAttribute('d', d);
    pen.setAttribute('transform', `translate(${st.penX.toFixed(1)} 6)`);
    pen.setAttribute('opacity', st.pen.toFixed(3));
  };
  draw();
  root.st = st; root.draw = draw; root.pen = pen;
  return root;
}

// A mood dial: a half circle from MEH (left) to HAPPY (right); needle angle a in degrees (-90 .. 90, 0 = straight up).
function dial(parent, x, y, R = 250) {
  const root = box(parent, 2 * R + 120, R + 160, x, y);
  const pt = (a, r) => [Math.sin(a * Math.PI / 180) * r, -Math.cos(a * Math.PI / 180) * r];
  const arcD = (a0, a1, r) => { const [x0, y0] = pt(a0, r), [x1, y1] = pt(a1, r); return `M${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 0 ${a1 > a0 ? 1 : 0} ${x1.toFixed(1)} ${y1.toFixed(1)}`; };
  root.appendChild(svg('path', { d: arcD(-90, 90, R), fill: 'none', stroke: 'rgba(244,241,234,.14)', 'stroke-width': 40, 'stroke-linecap': 'round' }));
  for (let a = -90; a <= 90; a += 30) { const [x0, y0] = pt(a, R - 42), [x1, y1] = pt(a, R - 62); root.appendChild(svg('line', { x1: x0, y1: y0, x2: x1, y2: y1, stroke: C.mute, 'stroke-width': 6, 'stroke-linecap': 'round' })); }
  const wedge = svg('path', { fill: 'none', stroke: C.sun, 'stroke-width': 40, 'stroke-linecap': 'butt' });
  root.appendChild(wedge);
  const needle = svg('g', {}, [
    svg('path', { d: `M-14 0 L0 ${-(R - 40)} L14 0 Z`, fill: C.paper }),
    svg('circle', { cx: 0, cy: 0, r: 26, fill: C.paper }),
    svg('circle', { cx: 0, cy: 0, r: 10, fill: C.ink }),
  ]);
  root.appendChild(needle);
  const st = { a: 0, base: 0 };
  root.draw = () => {
    needle.setAttribute('transform', `rotate(${st.a.toFixed(2)})`);
    if (Math.abs(st.a - st.base) < 0.5) wedge.setAttribute('d', '');
    else wedge.setAttribute('d', arcD(st.base, st.a, R));
  };
  root.draw();
  root.st = st;
  return root;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.coral, glowB: C.violet });
  const L = ctx.layer('main', 10);
  const T = ctx.layer('top', 15);
  const over = canvas(ctx.layer('overlay', 20));
  const mouths = [];
  const dials = [];
  ctx.onFrame(() => { for (const m of mouths) m.draw(); for (const d of dials) d.draw(); });

  // ---------------------------------------------------------- 1 hook (frame 0)
  const M = mouth(L, M0.x, M0.y, M0.s, { s: 1, open: 0.55 });
  mouths.push(M);
  const h1 = headline(T, 'HOLD A PEN BETWEEN\n*YOUR* *TEETH*', { y: H1Y, size: 96 });
  fx.pulse(tl, M, cue('hook:teeth') - 0.1, { scale: M0.s * 1.04 });
  ctx.sfx('pop', cue('hook:teeth') - 0.1, { gain: 0.4 });

  // ---------------------------------------------------------- 2 feel that? your face is smiling
  const tFe = cue('feel');
  const cL = [M0.x - 150 * M0.s, M0.y - 34 * M0.s], cR = [M0.x + 150 * M0.s, M0.y - 34 * M0.s];
  const rr = rings(over, [[cL[0] - 30, cL[1] - 30], [cR[0] + 30, cR[1] - 30]]);
  fx.rings(tl, rr, tFe - 0.05, { r2: 90 });
  ctx.sfx('shimmer', tFe - 0.05, { gain: 0.4 });
  const aL = arrow(over, cL[0] - 10, cL[1] + 70, cL[0] - 50, cL[1] - 110, { color: C.sun, bend: -0.25 });
  const aR = arrow(over, cR[0] + 10, cR[1] + 70, cR[0] + 50, cR[1] - 110, { color: C.sun, bend: 0.25 });
  gsap.set([aL.head, aR.head], { autoAlpha: 0 });
  const tSm = cue('feel:smiling') - 0.15;
  fx.draw(tl, aL.path, tSm - 0.25, 0.3); tl.to(aL.head, { autoAlpha: 1, duration: 0.1 }, tSm + 0.02);
  fx.draw(tl, aR.path, tSm - 0.2, 0.3); tl.to(aR.head, { autoAlpha: 1, duration: 0.1 }, tSm + 0.07);
  tl.to(M.st, { s: 1.15, w: 162, duration: 0.25, ease: 'power2.out', yoyo: true, repeat: 1 }, tSm);
  ctx.sfx('rise', tSm - 0.25, { gain: 0.4 });

  // ---------------------------------------------------------- 3 claim: a forced smile makes you happier
  const tC = cue('claim');
  fx.out(tl, h1, tC - 0.2);
  tl.to([aL, aR], { autoAlpha: 0, duration: 0.2 }, tC - 0.2);
  tl.to(M, { y: 480, scale: 1.05, duration: 0.55, ease: 'power3.inOut' }, tC - 0.2);
  ctx.sfx('swish', tC - 0.2, { gain: 0.5 });
  const D1 = dial(L, 540, 1010, 250); dials.push(D1);
  const meh1 = label(L, 'MEH', { x: 290, y: 1065, size: 40, color: C.mute, cls: 't-display' });
  const hap1 = label(L, 'HAPPY', { x: 790, y: 1065, size: 40, color: C.sun, cls: 't-display' });
  const tSmile = cue('claim:smile') - 0.15;
  fx.in(tl, D1, tSmile); fx.in(tl, meh1, tSmile + 0.05); fx.in(tl, hap1, tSmile + 0.1);
  ctx.sfx('pop', tSmile, { gain: 0.5 });
  const aMD = arrow(over, 540, 640, 540, 730, { color: C.sun, bend: 0 });
  gsap.set(aMD.head, { autoAlpha: 0 });
  const tMk = cue('claim:makes') - 0.2;
  fx.draw(tl, aMD.path, tMk, 0.25); tl.to(aMD.head, { autoAlpha: 1, duration: 0.1 }, tMk + 0.2);
  fx.pulse(tl, M, cue('claim:forced') - 0.1, { scale: 1.05 * 1.08 });
  const tHap = cue('claim:happier') - 0.25;
  tl.fromTo(D1.st, { a: 0 }, { a: 80, duration: 0.6, ease: 'back.out(2)', immediateRender: false }, tHap);
  fx.pulse(tl, hap1, tHap + 0.35, { scale: 1.2 });
  ctx.sfx('rise', tHap - 0.1, { gain: 0.5 });
  ctx.sfx('ding', tHap + 0.4, { gain: 0.45 });

  // ---------------------------------------------------------- 4 real or myth?
  const tG = cue('guess');
  for (const n of [D1, meh1, hap1, aMD]) fx.out(tl, n, tG - 0.22);
  tl.to(M, { y: 760, scale: 1.25, duration: 0.5, ease: 'power3.inOut' }, tG - 0.2);
  const h2 = headline(T, 'REAL OR *MYTH?*', { y: H1Y, size: 116 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.words(tl, h2, tG - 0.06, { stagger: 0.12 });
  ctx.sfx('whoosh', tG - 0.1, { gain: 0.6 });
  const cdG = svg('g', {}); over.appendChild(cdG);
  const cdr = ring(cdG, 540, 760, 330, { width: 14 });
  gsap.set(cdG, { autoAlpha: 0 });
  tl.to(cdG, { autoAlpha: 1, duration: 0.25 }, tG + 0.05);
  const tTh0 = cue('think'), tTh1 = cue('think.end');
  ctx.onFrame((t) => cdr.set((t - tTh0) / (tTh1 - tTh0)));
  ctx.sfx('rise', tTh0, { gain: 0.45 });

  // ---------------------------------------------------------- 5 origin: one famous study, pen in the teeth
  const tO = cue('origin');
  fx.out(tl, h2, tO - 0.22);
  tl.to(cdG, { autoAlpha: 0, duration: 0.2 }, tO - 0.22);
  const XL = 335, XR = 745, MY = 520;
  tl.to(M, { x: XL, y: MY, scale: 0.68, duration: 0.55, ease: 'power3.inOut' }, tO - 0.2);
  ctx.sfx('swish', tO - 0.2, { gain: 0.5 });
  const k1 = kicker(L, 'ONE FAMOUS STUDY', { y: 330 });
  fx.in(tl, k1, tO);
  const lT = label(L, 'PEN IN TEETH', { x: XL, y: 650, size: 34, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lT, cue('origin:pen') - 0.1);
  fx.pulse(tl, M, cue('origin:pen') - 0.1, { scale: 0.68 * 1.1 });
  ctx.sfx('pop', cue('origin:pen') - 0.1, { gain: 0.45 });
  const ppl0 = [380, 540, 700].map((x) => figure(L, { x, y: 900, size: 150, color: C.paper }));
  const tPo = cue('origin:people') - 0.12;
  ppl0.forEach((f, i) => fx.in(tl, f, tPo + i * 0.08));
  ctx.sfx('pop', tPo, { gain: 0.4, pitch: 2 });
  ppl0.forEach((f) => fx.out(tl, f, cue('cartoons') - 0.15));

  // ---------------------------------------------------------- 6 cartoons: funnier than the pen in the lips
  const tCa = cue('cartoons:cartoons') - 0.15;
  const card = box(L, 200, 180, 540, 740);
  card.appendChild(svg('rect', { x: -84, y: -70, width: 168, height: 140, rx: 16, fill: C.paper }));
  card.appendChild(svg('rect', { x: -70, y: -56, width: 140, height: 112, rx: 8, fill: C.ink3 }));
  card.appendChild(svg('circle', { cx: -26, cy: 22, r: 22, fill: C.cyan }));
  card.appendChild(svg('rect', { x: -48, y: 40, width: 44, height: 16, fill: C.cyan }));
  card.appendChild(svg('path', { d: 'M4 -44 H62 V-6 H30 L18 8 L20 -6 H4 Z', fill: C.paper }));
  const ha = label(L, 'HA!', { x: 573, y: 717, size: 30, color: C.ink, cls: 't-display' });
  fx.in(tl, card, tCa); fx.in(tl, ha, tCa + 0.1);
  ctx.sfx('pop', tCa, { gain: 0.5, pitch: 2 });
  const P = mouth(L, XR, MY, 0.68, { s: -0.7, w: 105, open: 0 });
  mouths.push(P);
  const lP = label(L, 'PEN IN LIPS', { x: XR, y: 650, size: 34, color: C.cyan, cls: 't-mono' });
  const tLi = cue('cartoons:lips') - 0.15;
  fx.in(tl, P, tLi); fx.in(tl, lP, tLi + 0.05);
  ctx.sfx('pop', tLi, { gain: 0.5 });
  const B1 = bars(L, { x: 540, y: 1000, w: 820, h: 380, items: [{ label: ' ', value: 5.1, color: C.sun }, { label: ' ', value: 4.3, color: C.mute }], max: 5.6, decimals: 1 });
  const tFu = cue('cartoons:funnier') - 0.15;
  gsap.set(B1, { autoAlpha: 0 });
  tl.to(B1, { autoAlpha: 1, duration: 0.2 }, tFu - 0.05);
  B1.growOne(tl, 0, tFu, 0.6);
  B1.growOne(tl, 1, tLi + 0.15, 0.6);
  ctx.sfx('rise', tFu - 0.05, { gain: 0.4 });

  // ---------------------------------------------------------- 7 redo: 17 labs, almost 2,000 people
  const tR = cue('redo');
  for (const n of [k1, lT, lP, card, ha, P, M, B1]) fx.out(tl, n, tR - 0.22);
  ctx.sfx('whoosh', tR - 0.2, { gain: 0.55 });
  const n17 = bigNumber(L, { x: 540, y: 420, size: 190, to: 17, suffix: ' LABS' });
  const t17 = cue('redo:17') - 0.25;
  fx.in(tl, n17, t17 - 0.1); n17.count(tl, t17, 0.6);
  const tiles = [];
  const ROWS = [6, 6, 5], TS = 128, GAP = 22;
  ROWS.forEach((n, r) => {
    for (let i = 0; i < n; i++) {
      const x = 540 + (i - (n - 1) / 2) * (TS + GAP), y = 640 + r * (TS + GAP);
      const t = el('div', '', { width: TS + 'px', height: TS + 'px', background: C.ink3, border: `4px solid ${C.line}`, borderRadius: '22px' });
      L.appendChild(t); place(t, x, y);
      const f = figure(L, { x, y: y + 8, size: 82, color: C.paper });
      tiles.push([t, f]);
    }
  });
  tiles.forEach(([t, f], i) => { fx.in(tl, t, t17 + i * 0.035, { y: 12 }); fx.in(tl, f, t17 + 0.05 + i * 0.035, { y: 12 }); });
  ctx.sfx('pop', t17, { gain: 0.45 });
  ctx.sfx('pop', t17 + 0.3, { gain: 0.4, pitch: 2 });
  const tPe = cue('redo:people') - 0.15;
  tl.to(tiles.map(([, f]) => f), { scale: 1.12, duration: 0.14, ease: 'power2.out', yoyo: true, repeat: 1, stagger: 0.015 }, tPe - 0.2);
  ctx.sfx('shimmer', tPe - 0.2, { gain: 0.4 });

  // ---------------------------------------------------------- 8 gone
  const tGo = cue('gone:gone') - 0.12;
  tl.to(tiles.flat(), { opacity: 0.3, duration: 0.3 }, cue('gone') - 0.05);
  const stG = stamp(L, 'GONE', { y: 790, size: 200 });
  fx.stamp(tl, stG, tGo);
  ctx.sfx('thud', tGo + 0.1, { gain: 0.9 });

  // ---------------------------------------------------------- 9 twist: 19 countries, nearly 3,900 people
  const tTw = cue('twist');
  for (const n of [n17, stG, ...tiles.flat()]) fx.out(tl, n, tTw - 0.22);
  ctx.sfx('whoosh', tTw - 0.2, { gain: 0.6 });
  const GX = 540, GY = 760, GR = 300;
  const globe = box(L, 2 * GR + 40, 2 * GR + 40, GX, GY);
  globe.appendChild(svg('circle', { cx: 0, cy: 0, r: GR, fill: C.ink3 }));
  for (const k of [-0.66, -0.33, 0, 0.33, 0.66]) {
    const yy = k * GR, rx = Math.sqrt(GR * GR - yy * yy);
    globe.appendChild(svg('line', { x1: -rx, y1: yy, x2: rx, y2: yy, stroke: C.line, 'stroke-width': 5 }));
  }
  for (const k of [0.35, 0.72]) globe.appendChild(svg('ellipse', { cx: 0, cy: 0, rx: GR * k, ry: GR, fill: 'none', stroke: C.line, 'stroke-width': 5 }));
  globe.appendChild(svg('line', { x1: 0, y1: -GR, x2: 0, y2: GR, stroke: C.line, 'stroke-width': 5 }));
  // land blobs
  globe.appendChild(svg('path', { d: 'M-210 -150 C-160 -200 -80 -190 -60 -140 C-40 -90 -100 -60 -120 -10 C-140 40 -190 30 -210 -20 C-240 -70 -250 -110 -210 -150 Z', fill: '#2F3B78' }));
  globe.appendChild(svg('path', { d: 'M20 -210 C80 -240 170 -200 200 -140 C230 -80 170 -60 120 -70 C80 -80 40 -110 20 -150 C10 -175 0 -200 20 -210 Z', fill: '#2F3B78' }));
  globe.appendChild(svg('path', { d: 'M40 -20 C90 -40 140 0 130 60 C120 130 80 200 40 190 C10 180 20 110 10 60 C0 20 10 -10 40 -20 Z', fill: '#2F3B78' }));
  globe.appendChild(svg('path', { d: 'M-130 70 C-90 60 -60 100 -70 150 C-80 210 -120 250 -140 220 C-160 190 -170 100 -130 70 Z', fill: '#2F3B78' }));
  const tGl = tTw;
  fx.in(tl, globe, tGl);
  const n19 = bigNumber(L, { x: 540, y: 340, size: 150, to: 19, suffix: ' COUNTRIES' });
  const t19 = cue('twist:19') - 0.25;
  fx.in(tl, n19, t19 - 0.1); n19.count(tl, t19, 0.6);
  const R = ctx.rng(19);
  const DOTS = [[-170, -130], [-110, -160], [-140, -60], [-190, -20], [-100, -100], [60, -180], [120, -150], [170, -110], [90, -110], [140, -190],
    [60, 20], [100, 60], [80, 130], [40, 160], [-110, 110], [-100, 170], [-130, 200], [180, -60], [-60, -170]];
  const dots = DOTS.map(([x, y]) => { const c = svg('circle', { cx: x, cy: y, r: 15, fill: C.sun }); globe.appendChild(c); gsap.set(c, { autoAlpha: 0, transformOrigin: `${x}px ${y}px` }); return c; });
  dots.forEach((c, i) => tl.fromTo(c, { autoAlpha: 0, scale: 0.2 }, { autoAlpha: 1, scale: 1, duration: 0.25, ease: 'back.out(3)', immediateRender: false }, t19 + i * 0.04));
  ctx.sfx('shimmer', t19, { gain: 0.45 });
  // people: small paper dots fill the globe
  const ppl = [];
  for (let i = 0; i < 70; i++) {
    const a = R() * Math.PI * 2, rr2 = Math.sqrt(R()) * (GR - 30);
    const x = Math.cos(a) * rr2, y = Math.sin(a) * rr2;
    const c = svg('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: 6, fill: C.paper, opacity: 0 }); globe.appendChild(c); ppl.push(c);
  }
  const tPp = cue('twist:people') - 0.4;
  ppl.forEach((c, i) => tl.to(c, { opacity: 0.8, duration: 0.15 }, tPp + i * 0.006));
  ctx.sfx('pop', tPp, { gain: 0.4, pitch: 3 });

  // ---------------------------------------------------------- 10 ways: copy a smile, or pull the corners up
  const tW = cue('ways');
  fx.out(tl, globe, tW - 0.22); fx.out(tl, n19, tW - 0.22);
  ctx.sfx('swish', tW - 0.2, { gain: 0.5 });
  const PL = 300, PR = 780, PY = 720;
  const mkPanel = (x) => { const p = el('div', '', { width: '420px', height: '640px', background: C.ink3, border: `4px solid ${C.line}`, borderRadius: '40px' }); L.appendChild(p); place(p, x, PY); return p; };
  const pa = mkPanel(PL), pb = mkPanel(PR);
  const kA = label(L, 'COPY A SMILE', { x: PL, y: 450, size: 32, color: C.cyan, cls: 't-mono' });
  const kB = label(L, 'CORNERS UP', { x: PR, y: 450, size: 32, color: C.cyan, cls: 't-mono' });
  // left: a "photo" of a smiling mouth, and a mouth below that copies it
  const photo = el('div', '', { width: '250px', height: '170px', background: C.paper, borderRadius: '18px' }); L.appendChild(photo); place(photo, PL, 600);
  const pm = mouth(L, PL, 600, 0.55, { s: 1, open: 0.6, pen: 0 }); mouths.push(pm);
  const cm = mouth(L, PL, 870, 0.75, { s: 0, open: 0, pen: 0 }); mouths.push(cm);
  const aC = arrow(over, PL, 705, PL, 770, { color: C.sun, bend: 0 }); gsap.set(aC.head, { autoAlpha: 0 });
  // right: a neutral mouth whose corners lift
  const um = mouth(L, PR, 720, 0.8, { s: 0, open: 0, pen: 0 }); mouths.push(um);
  const uL = arrow(over, PR - 140, 790, PR - 150, 640, { color: C.sun, bend: -0.2 });
  const uR = arrow(over, PR + 140, 790, PR + 150, 640, { color: C.sun, bend: 0.2 });
  gsap.set([uL.head, uR.head], { autoAlpha: 0 });
  fx.in(tl, pa, tW); fx.in(tl, kA, tW + 0.05);
  fx.in(tl, photo, tW + 0.1); fx.in(tl, pm, tW + 0.1); fx.in(tl, cm, tW + 0.15);
  ctx.sfx('pop', tW, { gain: 0.45 });
  const tCo = cue('ways:copied') - 0.15;
  fx.draw(tl, aC.path, tCo - 0.1, 0.25); tl.to(aC.head, { autoAlpha: 1, duration: 0.1 }, tCo + 0.12);
  tl.fromTo(cm.st, { s: 0, open: 0 }, { s: 1, open: 0.55, duration: 0.45, ease: 'back.out(1.8)', immediateRender: false }, tCo + 0.1);
  ctx.sfx('rise', tCo, { gain: 0.4 });
  const tOt = cue('ways:Others') - 0.15;
  fx.in(tl, pb, tOt); fx.in(tl, kB, tOt + 0.05); fx.in(tl, um, tOt + 0.1);
  ctx.sfx('pop', tOt, { gain: 0.45, pitch: 2 });
  const tUp = cue('ways:corners') - 0.1;
  fx.draw(tl, uL.path, tUp, 0.3); tl.to(uL.head, { autoAlpha: 1, duration: 0.1 }, tUp + 0.27);
  fx.draw(tl, uR.path, tUp + 0.05, 0.3); tl.to(uR.head, { autoAlpha: 1, duration: 0.1 }, tUp + 0.32);
  tl.fromTo(um.st, { s: 0, open: 0 }, { s: 1, open: 0.5, duration: 0.5, ease: 'back.out(1.8)', immediateRender: false }, cue('ways:up') - 0.25);
  ctx.sfx('ding', cue('ways:up') - 0.1, { gain: 0.45 });

  // ---------------------------------------------------------- 11 result: a small, real lift
  const tRs = cue('result');
  for (const n of [pa, pb, kA, kB, photo, pm, cm, um, aC, uL, uR]) fx.out(tl, n, tRs - 0.22);
  ctx.sfx('swish', tRs - 0.2, { gain: 0.5 });
  const DX = 540, DY = 900;
  const D2 = dial(L, DX, DY, 300); dials.push(D2);
  const meh2 = label(L, 'MEH', { x: DX - 300, y: DY + 62, size: 44, color: C.mute, cls: 't-display' });
  const hap2 = label(L, 'HAPPY', { x: DX + 300, y: DY + 62, size: 44, color: C.sun, cls: 't-display' });
  fx.in(tl, D2, tRs); fx.in(tl, meh2, tRs + 0.05); fx.in(tl, hap2, tRs + 0.1);
  const lobe = Lobe(L, { x: 150, y: 1110, size: 170 });
  lobe.idle(ctx, { amp: 6 });
  fx.in(tl, lobe, tRs + 0.1);
  lobe.lookTo(tl, tRs + 0.2, 1, -0.8, 0.3);
  const tLift = cue('result:lift') - 0.2;
  tl.fromTo(D2.st, { a: 0 }, { a: 16, duration: 0.5, ease: 'back.out(2.5)', immediateRender: false }, tLift);
  ctx.sfx('rise', tLift - 0.1, { gain: 0.45 });
  ctx.sfx('ding', tLift + 0.35, { gain: 0.45 });
  lobe.surprise(tl, tLift + 0.2, 0.4);
  const sm = label(L, 'SMALL', { x: DX + 120, y: DY - 345, size: 50, color: C.sun, cls: 't-display' });
  fx.in(tl, sm, cue('result:small') - 0.1);

  // ---------------------------------------------------------- 12 the pen trick: still little
  const tPn = cue('pen');
  fx.out(tl, sm, tPn - 0.2);
  const pen2 = box(L, 560, 120, DX, 470);
  pen2.appendChild(svg('path', { d: 'M-205 -19 L-252 0 L-205 19 Z', fill: C.paper }));
  pen2.appendChild(svg('path', { d: 'M-238 -6 L-254 0 L-238 6 Z', fill: C.ink }));
  const penBody = svg('rect', { x: -206, y: -21, width: 380, height: 42, rx: 8, fill: C.sun });
  pen2.appendChild(penBody);
  pen2.appendChild(svg('rect', { x: 150, y: -23, width: 90, height: 46, rx: 12, fill: C.cyan }));
  pen2.appendChild(svg('rect', { x: 120, y: -32, width: 92, height: 12, rx: 6, fill: C.cyan }));
  gsap.set(pen2, { rotation: -8 });
  fx.in(tl, pen2, tPn - 0.05);
  ctx.sfx('pop', tPn - 0.05, { gain: 0.5 });
  lobe.lookTo(tl, tPn, 0.6, -1, 0.3);
  const tLt = cue('pen:little') - 0.2;
  tl.to(D2.st, { a: 4, duration: 0.45, ease: 'power2.inOut' }, tLt);
  tl.to(penBody, { attr: { fill: C.mute }, duration: 0.25 }, tLt);
  ctx.sfx('drop', tLt, { gain: 0.5 });
  lobe.squint(tl, tLt + 0.1, 0.5);

  // ---------------------------------------------------------- 13 verdict: real, just small
  const tV = cue('verdict');
  fx.out(tl, pen2, tV - 0.2);
  tl.to(D2.st, { a: 16, duration: 0.4, ease: 'back.out(2)' }, tV - 0.1);
  const stR = stamp(L, 'REAL', { y: 400, size: 160, color: C.mint });
  fx.stamp(tl, stR, cue('verdict:real') - 0.12);
  ctx.sfx('thud', cue('verdict:real') - 0.02, { gain: 1 });
  lobe.lookTo(tl, tV, 1, -1, 0.3);
  lobe.surprise(tl, cue('verdict:real'), 0.4);
  const hS = headline(L, 'JUST *SMALL*', { y: 1060, size: 96 });
  gsap.set(hS, { autoAlpha: 0 });
  fx.words(tl, hS, cue('verdict:Just') - 0.08, { stagger: 0.14 });
  ctx.sfx('pop', cue('verdict:small') - 0.05, { gain: 0.45 });

  // ---------------------------------------------------------- 14 loop: a nudge; just not with a pen
  const tL = cue('loop');
  fx.out(tl, stR, tL - 0.2); fx.out(tl, hS, tL - 0.2);
  const tNu = cue('loop:nudge') - 0.15;
  tl.to(D2.st, { a: 24, duration: 0.18, ease: 'power2.out', yoyo: true, repeat: 1 }, tNu);
  ctx.sfx('pop', tNu, { gain: 0.4, pitch: 2 });
  lobe.lookTo(tl, tNu, 1, -0.6, 0.25);
  const tJ = cue('loop:Just') - 0.2;
  for (const n of [D2, meh2, hap2]) fx.out(tl, n, tJ - 0.1);
  fx.out(tl, lobe, tJ - 0.1);
  ctx.sfx('swish', tJ - 0.1, { gain: 0.5 });
  // the big mouth returns, smiling, without the pen; the pen slides into the teeth on "pen"
  tl.set(M.st, { s: 1, w: 150, open: 0.55, pen: 0, penX: 520 }, tJ - 0.15);
  tl.fromTo(M, { autoAlpha: 0, x: M0.x, y: M0.y, scale: M0.s * 0.8 }, { autoAlpha: 1, x: M0.x, y: M0.y, scale: M0.s, duration: 0.4, ease: ctx.EASE.in, immediateRender: false }, tJ);
  const tPen = cue('loop:pen') - 0.45;
  tl.to(M.st, { pen: 1, duration: 0.12 }, tPen);
  tl.to(M.st, { penX: 0, duration: 0.45, ease: 'power3.out' }, tPen);
  ctx.sfx('whoosh', tPen, { gain: 0.45 });
  tl.set(h1, { y: H1Y, scale: 0.9 }, END - 0.6);
  tl.to(h1, { autoAlpha: 1, scale: 1, duration: 0.35, ease: ctx.EASE.in }, END - 0.55);
}
