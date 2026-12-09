// Scintillating grid (Schrauf, Lingelbach & Wist 1997; classic receptive-field account, now debated). Format "try-it".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook/count   frame 0: "COUNT THE BLACK DOTS" + "you have 5 seconds"; a static black grid with grey lanes and a
//                 white disc at every crossing fills the stage. During the count the sub-line counts down 5..1 and a
//                 progress bar runs under the grid. Nothing on the stimulus moves or changes.
//  2 ask          "HOW MANY?" headline (captions normal).
//  3 reveal       "ZERO BLACK DOTS" (captions off), rings on a few discs.
//  4 proof        the grid zooms in 4x on one crossing: a plain white disc; sun ring + "WHITE".
//  5 look         zoom back out; a sun "your eyes" ring sits on one disc (stays white); a drawn simulation of what you
//                 see: dark spots appear on discs far from the ring, never on it. Kicker "SIMULATED: WHAT YOU SEE".
//  6 name         grid shrinks up; kicker + "SCINTILLATING GRID".
//  7 edge         close-up of one crossing; a big coral circle = a patch at the edge of vision; Lobe enters bottom-left.
//  8 blend        the big patch is mostly black: the disc inside goes dark ("LOOKS DARK").
//  9 center       big patch out, tiny sun patch in: the disc is white again ("STAYS WHITE").
// 10 debate       close-up shrinks, kicker "THE CLASSIC IDEA", then "STILL DEBATED".
// 11 line         Lobe + "YOUR SHARP VISION IS TINY." / "THE REST IS A BEST GUESS." (captions off).
// 12 loop         back to frame 0.
import { background, headline, label, kicker, fx, canvas, Lobe, place, C, svg, clamp } from '/engine/js/kit.js';

export const tail = 0.3;
export const thumbAt = 0;
export const thumb = { line: 'HOW MANY\n*BLACK DOTS?*' };
export const captionPos = { y: 1310, yQuiet: 1295 };

const CX = 540, CY = 790;               // grid aperture centre
const AW = 920, AH = 800;               // aperture size
const P = 104, LANE = 18, DR = 14;      // crossing pitch, lane width, disc radius
const LANE_C = '#7E7E7E', DISC_C = '#FFFFFF', BLACK = '#04060F';
const COLS = [-4, -3, -2, -1, 0, 1, 2, 3, 4].map((k) => k * P);
const ROWS = [-3.5, -2.5, -1.5, -0.5, 0.5, 1.5, 2.5, 3.5].map((k) => k * P);
const ZX = P, ZY = -0.5 * P;            // the crossing the proof zooms into
const GX = -2 * P, GY = 0.5 * P;        // the crossing "you" look at in the simulation

// a grid drawn into group g; scale k for the close-up
function drawGrid(g, w, h, k = 1, cols = COLS, rows = ROWS) {
  g.appendChild(svg('rect', { x: -w / 2, y: -h / 2, width: w, height: h, fill: BLACK }));
  for (const x of cols) g.appendChild(svg('rect', { x: (x * k - LANE * k / 2).toFixed(1), y: -h / 2, width: LANE * k, height: h, fill: LANE_C }));
  for (const y of rows) g.appendChild(svg('rect', { x: -w / 2, y: (y * k - LANE * k / 2).toFixed(1), width: w, height: LANE * k, fill: LANE_C }));
  const discs = [];
  for (const x of cols) for (const y of rows) {
    const d = svg('circle', { cx: (x * k).toFixed(1), cy: (y * k).toFixed(1), r: DR * k, fill: DISC_C });
    g.appendChild(d); discs.push({ x, y, d });
  }
  return discs;
}

function stimulus(parent) {
  const s = svg('svg', { width: AW, height: AH, viewBox: `${-AW / 2} ${-AH / 2} ${AW} ${AH}` });
  s.style.overflow = 'visible';
  s.appendChild(svg('defs', {}, [
    svg('clipPath', { id: 'gclip' }, [svg('rect', { x: -AW / 2, y: -AH / 2, width: AW, height: AH, rx: 40 })]),
    svg('radialGradient', { id: 'darkspot' }, [
      svg('stop', { offset: '0%', 'stop-color': '#15171E', 'stop-opacity': 1 }),
      svg('stop', { offset: '65%', 'stop-color': '#22242C', 'stop-opacity': 0.92 }),
      svg('stop', { offset: '100%', 'stop-color': '#3A3C44', 'stop-opacity': 0 }),
    ]),
  ]));
  s.appendChild(svg('rect', { x: -AW / 2 - 14, y: -AH / 2 - 14, width: AW + 28, height: AH + 28, rx: 52, fill: 'rgba(84,104,255,.18)' }));
  const zoomG = svg('g', {});
  const discs = drawGrid(zoomG, AW * 1.2, AH * 1.2);
  const spotG = svg('g', {});
  zoomG.appendChild(spotG);
  s.appendChild(svg('g', { 'clip-path': 'url(#gclip)' }, [zoomG]));
  s.appendChild(svg('rect', { x: -AW / 2, y: -AH / 2, width: AW, height: AH, rx: 40, fill: 'none', stroke: C.line, 'stroke-width': 5 }));
  parent.appendChild(s); place(s, CX, CY);
  s.zoomG = zoomG; s.discs = discs; s.spotG = spotG;
  return s;
}

function pulseRing(svgRoot, x, y, color = C.sun, w = 7) {
  const c = svg('circle', { cx: x, cy: y, r: 20, fill: 'none', stroke: color, 'stroke-width': w, opacity: 0 });
  svgRoot.appendChild(c); return c;
}
function ringPulse(tl, c, at, { r1 = 24, r2 = 70, dur = 0.55 } = {}) {
  tl.fromTo(c, { attr: { r: r1 }, opacity: 0.95 }, { attr: { r: r2 }, opacity: 0, duration: dur, ease: 'power2.out', immediateRender: false }, at);
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- phase 1: the count (frame 0)
  const stim = stimulus(L);
  const h1 = headline(L, 'COUNT THE *BLACK* *DOTS*', { y: 250, size: 92 });
  const sub = label(L, 'you have 5 seconds', { y: 338, size: 42, color: C.mute });
  const tC0 = cue('hook:seconds.end') + 0.1, tC1 = tC0 + 5;
  const BX0 = CX - AW / 2 + 40, BX1 = CX + AW / 2 - 40, BY = CY + AH / 2 + 34;
  const track = svg('line', { x1: BX0, y1: BY, x2: BX1, y2: BY, stroke: 'rgba(244,241,234,.14)', 'stroke-width': 8, 'stroke-linecap': 'round', opacity: 0 });
  const bar = svg('line', { x1: BX0, y1: BY, x2: BX1, y2: BY, stroke: C.sun, 'stroke-width': 8, 'stroke-linecap': 'round', opacity: 0 });
  over.appendChild(track); over.appendChild(bar);
  let lastTxt = '';
  ctx.onFrame((t) => {
    const p = clamp((t - tC0) / (tC1 - tC0));
    const o = clamp((t - tC0 + 0.3) * 4) * clamp((tC1 + 0.35 - t) * 3);
    bar.setAttribute('x2', (BX1 - (BX1 - BX0) * p).toFixed(1));
    bar.setAttribute('opacity', (0.8 * o).toFixed(3)); track.setAttribute('opacity', o.toFixed(3));
    const txt = t >= tC0 && t < tC1 ? `${Math.max(1, Math.ceil(tC1 - t))}` : 'you have 5 seconds';
    if (txt !== lastTxt) {
      sub.textContent = txt; lastTxt = txt;
      Object.assign(sub.style, txt.length < 3 ? { color: C.sun, fontWeight: 800, fontSize: '56px' } : { color: C.mute, fontWeight: '', fontSize: '42px' });
    }
  });
  for (let i = 0; i < 5; i++) ctx.sfx('tick', tC0 + i, { gain: 0.45 });

  // ---------------------------------------------------------- phase 2: how many?
  const tA = cue('ask');
  const hA = headline(L, 'HOW *MANY?*', { y: 250, size: 104 });
  gsap.set(hA, { autoAlpha: 0 });
  fx.out(tl, h1, tA - 0.15); fx.out(tl, sub, tA - 0.15);
  fx.words(tl, hA, tA - 0.05);
  ctx.sfx('swish', tA - 0.1, { gain: 0.5 });

  // ---------------------------------------------------------- phase 3: zero black dots
  const tR = cue('reveal');
  const hR = headline(L, 'ZERO *BLACK* *DOTS*', { y: 250, size: 96 });
  gsap.set(hR, { autoAlpha: 0 });
  fx.out(tl, hA, tR - 0.15);
  fx.words(tl, hR, tR - 0.05, { stagger: 0.1 });
  const revealPts = [[-3, -2.5], [2, -1.5], [-1, 1.5], [3, 2.5], [0, -3.5], [-4, 0.5]];
  const revealRings = revealPts.map(([a, b]) => pulseRing(over, CX + a * P, CY + b * P));
  revealRings.forEach((c, i) => ringPulse(tl, c, cue('reveal:zero') + i * 0.09));
  ctx.sfx('ding', cue('reveal:zero') - 0.05, { gain: 0.8 });
  ctx.sfx('thud', cue('reveal:dots') - 0.05, { gain: 0.7 });

  // ---------------------------------------------------------- phase 4: zoom in, it's white
  const tZ0 = cue('proof:Zoom') - 0.1, tZ1 = cue('look') - 0.1;
  const ZOOM = 4.2;
  const hP = headline(L, 'ALL *WHITE*', { y: 250, size: 104 });
  gsap.set(hP, { autoAlpha: 0 });
  fx.out(tl, hR, tZ0);
  fx.words(tl, hP, cue('proof:white') - 0.1);
  ctx.sfx('whoosh', tZ0, { gain: 0.6 });
  const zRing = pulseRing(over, CX, CY, C.sun, 10);
  tl.fromTo(zRing, { attr: { r: DR * ZOOM + 70 }, opacity: 0 }, { attr: { r: DR * ZOOM + 26 }, opacity: 1, duration: 0.4, ease: 'back.out(1.6)', immediateRender: false }, cue('proof:white') - 0.15);
  tl.to(zRing, { opacity: 0, duration: 0.2 }, tZ1);
  ctx.sfx('ding', cue('proof:white') - 0.1, { gain: 0.6, pitch: 3 });
  ctx.onFrame((t) => {
    const a = clamp((t - tZ0) / 0.7), b = clamp((t - tZ1) / 0.6);
    const s = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
    const z = 1 + (ZOOM - 1) * (s(a) - s(b));
    const k = s(a) - s(b);
    // zoom around the target crossing and bring it to the centre of the aperture
    const tx = -ZX * z * k, ty = -ZY * z * k;
    stim.zoomG.setAttribute('transform', z === 1 ? '' : `translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${z.toFixed(4)})`);
  });

  // ---------------------------------------------------------- phase 5: look straight at one; dark where you're not looking
  const tL = cue('look');
  fx.out(tl, hP, tL - 0.15);
  const kS = kicker(L, 'SIMULATED: WHAT YOU SEE', { y: 250 });
  const eyesRing = svg('circle', { cx: CX + GX, cy: CY + GY, r: DR + 22, fill: 'none', stroke: C.sun, 'stroke-width': 8, opacity: 0 });
  over.appendChild(eyesRing);
  const eyesLbl = label(L, 'your eyes', { x: CX + GX, y: CY + GY - 86, size: 44, color: C.sun, cls: 't-display' });
  Object.assign(eyesLbl.style, { background: C.ink, padding: '4px 20px 8px', borderRadius: '30px' });
  const stays = label(L, 'STAYS WHITE', { x: CX + GX, y: CY + GY + 92, size: 44, color: C.paper, cls: 't-display' });
  Object.assign(stays.style, { background: C.ink, padding: '4px 20px 8px', borderRadius: '30px' });
  fx.in(tl, kS, tL + 0.45);
  tl.fromTo(eyesRing, { opacity: 0, attr: { r: DR + 60 } }, { opacity: 1, attr: { r: DR + 22 }, duration: 0.4, ease: 'back.out(1.6)', immediateRender: false }, cue('look:straight') - 0.1);
  fx.in(tl, eyesLbl, cue('look:straight') - 0.05);
  fx.in(tl, stays, cue('look:stays') - 0.1);
  ctx.sfx('pop', cue('look:straight') - 0.1, { gain: 0.6 });
  // simulated dark spots on discs away from the gaze: soft, slow, never on the looked-at disc
  const far = stim.discs.filter((d) => Math.hypot(d.x - GX, d.y - GY) > 2.2 * P);
  const r = ctx.rng(7);
  const spots = [];
  const tS0 = cue('look:dark') - 0.1, tS1 = cue('name') - 0.2;
  for (let i = 0; i < 16; i++) {
    const d = far[Math.floor(r() * far.length)];
    const t0 = tS0 + (i / 16) * (tS1 - tS0 - 0.6) + r() * 0.15;
    const c = svg('circle', { cx: d.x, cy: d.y, r: DR * 1.05, fill: 'url(#darkspot)', opacity: 0 });
    stim.spotG.appendChild(c); spots.push(c);
    tl.to(c, { opacity: 1, duration: 0.25, ease: 'power1.out' }, t0);
    tl.to(c, { opacity: 0, duration: 0.45, ease: 'power1.in' }, t0 + 1.1);
  }
  ctx.sfx('shimmer', tS0, { gain: 0.4 });

  // ---------------------------------------------------------- phase 6: the name
  const tN = cue('name');
  for (const n of [kS, eyesLbl, stays]) fx.out(tl, n, tN - 0.22);
  tl.to(eyesRing, { opacity: 0, duration: 0.2 }, tN - 0.22);
  tl.to(stim, { scale: 0.55, y: 560, duration: 0.65, ease: ctx.EASE.move }, tN - 0.15);
  ctx.sfx('whoosh', tN - 0.15, { gain: 0.7 });
  const k1 = kicker(L, 'IT HAS A NAME', { y: 860 });
  const h3 = headline(L, 'SCINTILLATING\n*GRID*', { y: 1000, size: 112 });
  fx.in(tl, k1, cue('name:called') - 0.1);
  fx.words(tl, h3, cue('name:scintillating') - 0.1, { stagger: 0.2 });
  ctx.sfx('thud', cue('name:grid') - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- phase 7: edge of vision = big patches
  const tE = cue('edge');
  for (const n of [k1, h3, stim]) fx.out(tl, n, tE - 0.22);
  ctx.sfx('swish', tE - 0.2, { gain: 0.6 });
  const K = 3.2, CW = 700, CH = 640, QX = 540, QY = 660;
  const close = svg('svg', { width: CW, height: CH, viewBox: `${-CW / 2} ${-CH / 2} ${CW} ${CH}` });
  close.style.overflow = 'visible';
  close.appendChild(svg('defs', {}, [svg('clipPath', { id: 'cclip' }, [svg('rect', { x: -CW / 2, y: -CH / 2, width: CW, height: CH, rx: 40 })])]));
  const cg = svg('g', {});
  const cd = drawGrid(cg, CW, CH, K, [0], [0]);
  const disc = cd[0].d;
  const darkDisc = svg('circle', { cx: 0, cy: 0, r: DR * K, fill: '#3A3C44', opacity: 0 });
  cg.appendChild(darkDisc);
  const bigPatch = svg('circle', { cx: 0, cy: 0, r: 250, fill: 'rgba(255,90,78,.10)', stroke: C.coral, 'stroke-width': 9, 'stroke-dasharray': '26 16', opacity: 0 });
  const tinyPatch = svg('circle', { cx: 0, cy: 0, r: DR * K + 16, fill: 'none', stroke: C.sun, 'stroke-width': 9, opacity: 0 });
  cg.appendChild(bigPatch); cg.appendChild(tinyPatch);
  close.appendChild(svg('g', { 'clip-path': 'url(#cclip)' }, [cg]));
  close.appendChild(svg('rect', { x: -CW / 2, y: -CH / 2, width: CW, height: CH, rx: 40, fill: 'none', stroke: C.line, 'stroke-width': 5 }));
  L.appendChild(close); place(close, QX, QY);
  const kE = kicker(L, 'EDGE OF YOUR VISION', { y: 290 });
  const bigL = label(L, 'BIG PATCH', { x: QX, y: QY - 290, size: 48, color: C.coral, cls: 't-display' });
  Object.assign(bigL.style, { background: C.ink, padding: '4px 20px 8px', borderRadius: '30px' });
  const lobe = Lobe(L, { x: 190, y: 1090, size: 190 });
  lobe.idle(ctx);
  lobe.look(0.8, -0.8);
  fx.in(tl, close, tE + 0.02, { from: 0.85 });
  fx.in(tl, kE, tE + 0.1);
  ctx.sfx('pop', tE + 0.02, { gain: 0.5 });
  tl.fromTo(bigPatch, { opacity: 0, attr: { r: 120 } }, { opacity: 1, attr: { r: 250 }, duration: 0.5, ease: 'back.out(1.4)', immediateRender: false }, cue('edge:big') - 0.15);
  fx.in(tl, bigL, cue('edge:patches') - 0.1);
  ctx.sfx('pop', cue('edge:big') - 0.15, { gain: 0.6, pitch: -3 });
  fx.in(tl, lobe, cue('edge:vision') - 0.1, { from: 0.4 });

  // ---------------------------------------------------------- phase 8: mostly black, so the dot comes out dark
  const blackL = label(L, 'MOSTLY BLACK', { x: QX, y: QY + 250, size: 46, color: C.paper, cls: 't-display' });
  Object.assign(blackL.style, { background: C.ink, padding: '4px 20px 8px', borderRadius: '30px' });
  const darkL = label(L, 'DOT LOOKS DARK', { x: 600, y: 1060, size: 54, color: C.coral, cls: 't-display' });
  fx.in(tl, blackL, cue('blend:black') - 0.1);
  tl.to(bigPatch, { attr: { fill: 'rgba(4,6,15,.45)' }, duration: 0.4 }, cue('blend:black') - 0.1);
  tl.to(darkDisc, { opacity: 1, duration: 0.6, ease: 'power1.inOut' }, cue('blend:dark') - 0.25);
  fx.in(tl, darkL, cue('blend:dark') - 0.1);
  ctx.sfx('drop', cue('blend:dark') - 0.1, { gain: 0.6 });
  lobe.lookTo(tl, cue('blend:dot'), 0.9, -0.5, 0.3);
  lobe.squint(tl, cue('blend:dark'), 0.6);

  // ---------------------------------------------------------- phase 9: the centre uses tiny patches
  const tCe = cue('center');
  const kC = kicker(L, 'CENTER OF YOUR VISION', { y: 290 });
  const tinyL = label(L, 'TINY PATCH', { x: QX, y: QY - 150, size: 48, color: C.sun, cls: 't-display' });
  Object.assign(tinyL.style, { background: C.ink, padding: '4px 20px 8px', borderRadius: '30px' });
  const whiteL = label(L, 'STAYS WHITE', { x: 600, y: 1060, size: 54, color: C.paper, cls: 't-display' });
  for (const n of [kE, bigL, blackL, darkL]) fx.out(tl, n, tCe - 0.2);
  tl.to(bigPatch, { opacity: 0, attr: { r: 120 }, duration: 0.35, ease: 'power2.in' }, tCe - 0.2);
  fx.in(tl, kC, tCe + 0.05);
  ctx.sfx('swish', tCe - 0.15, { gain: 0.5 });
  tl.fromTo(tinyPatch, { opacity: 0, attr: { r: 110 } }, { opacity: 1, attr: { r: DR * K + 16 }, duration: 0.45, ease: 'back.out(1.6)', immediateRender: false }, cue('center:tiny') - 0.15);
  fx.in(tl, tinyL, cue('center:tiny') - 0.05);
  ctx.sfx('pop', cue('center:tiny') - 0.15, { gain: 0.6, pitch: 4 });
  tl.to(darkDisc, { opacity: 0, duration: 0.5 }, cue('center:sees') - 0.15);
  fx.in(tl, whiteL, cue('center:sees') - 0.05);
  ctx.sfx('ding', cue('center:sees') - 0.05, { gain: 0.6 });
  lobe.lookTo(tl, cue('center:sees'), 0.8, -0.8, 0.3);
  lobe.blink(tl, cue('center:is'));

  // ---------------------------------------------------------- phase 10: still debated
  const tD = cue('debate');
  for (const n of [kC, tinyL, whiteL]) fx.out(tl, n, tD - 0.2);
  tl.to(close, { scale: 0.62, y: 600, duration: 0.6, ease: ctx.EASE.move }, tD - 0.15);
  ctx.sfx('whoosh', tD - 0.15, { gain: 0.5 });
  const kD = kicker(L, 'THE CLASSIC IDEA', { y: 330 });
  const hD = headline(L, 'STILL *DEBATED*', { y: 930, size: 110 });
  gsap.set(hD, { autoAlpha: 0 });
  fx.in(tl, kD, tD + 0.05);
  fx.words(tl, hD, cue('debate:argue') - 0.1, { stagger: 0.12 });
  ctx.sfx('thud', cue('debate:argue') - 0.05, { gain: 0.6 });
  tl.to(lobe, { x: 860, y: 1100, duration: 0.6, ease: ctx.EASE.move }, tD);
  lobe.lookTo(tl, tD + 0.3, -0.9, -0.6, 0.3);
  lobe.squint(tl, cue('debate:argue'), 0.6);

  // ---------------------------------------------------------- phase 11: the line
  const tLn = cue('line');
  for (const n of [kD, hD, close]) fx.out(tl, n, tLn - 0.22);
  tl.to(lobe, { x: 540, y: 520, scale: 1.25, duration: 0.55, ease: ctx.EASE.move }, tLn - 0.2);
  lobe.lookTo(tl, tLn, 0, 0.7, 0.3);
  ctx.sfx('swish', tLn - 0.2, { gain: 0.6 });
  const h4 = headline(L, 'YOUR SHARP VISION\nIS *TINY.*', { y: 820, size: 100 });
  const h5 = headline(L, "THE REST IS YOUR\nBRAIN'S *BEST* *GUESS.*", { y: 1080, size: 96, color: C.paper });
  gsap.set(h4.words, { color: C.paper });
  fx.words(tl, h4, tLn, { stagger: 0.08 });
  fx.words(tl, h5, cue('line:rest') - 0.15, { stagger: 0.08 });
  ctx.sfx('thud', cue('line:guess') - 0.05, { gain: 0.9 });
  lobe.blink(tl, cue('line:guess') + 0.3);

  // ---------------------------------------------------------- loop back to frame 0
  const tLoop = cue('loop');
  for (const n of [h4, h5, lobe]) fx.out(tl, n, tLoop - 0.1);
  tl.set(stim, { x: CX, y: CY, scale: 0.6 }, tLoop - 0.05);
  tl.to(stim, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power3.out' }, tLoop);
  tl.to(h1, { autoAlpha: 1, scale: 1, y: 250, duration: 0.3 }, tLoop + 0.15);
  tl.to(sub, { autoAlpha: 1, scale: 1, y: 338, duration: 0.3 }, Math.min(tLoop + 0.25, END - 0.32));
  ctx.sfx('whoosh', tLoop - 0.05, { gain: 0.6 });
}
