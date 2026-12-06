// Blue field entoptic phenomenon (Riva & Petrig 1980; Martin & Roorda 2005, 2009). Format "try-it".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook                frame 0: "LET YOUR EYES GO SOFT", a big plain bright-blue panel. Nothing else.
//  2 promise/keep/stare  the blue grows to fill the whole frame and stays perfectly steady (captions quiet).
//  3 gone                the blue shrinks back to the panel; "TINY ZIPPING LIGHTS?"; rings search the blue.
//  4 never               "NOT ON THE SCREEN"; a scan line sweeps the blue: every pixel the same (captions off).
//  5 inside              the blue becomes a small screen on the left; an eye in side view, blue rays to the retina,
//                        tiny white sparks zip along the retina; "INSIDE YOUR OWN EYE" (captions off).
//  6 name                kicker + "BLUE FIELD / ENTOPTIC PHENOMENON" under the eye.
//  7 vessels             inside the retina: blue light arrows, a blood vessel, a row of light sensors under it.
//  8 hidden              Lobe enters bottom-left and squints; the vessel fades: "TUNED OUT".
//  9 red                 red cells stream along the vessel; the sensors under them go dark.
// 10 white               a big white cell fills the vessel; the sensors under it light up yellow: "SPOT OF LIGHT".
// 11 pulse               the stream surges with each heartbeat; a pulse trace beats in time.
// 12 edit                Lobe + "NOT THE SCREEN." / "YOUR OWN BLOOD FLOW." (captions off).
// 13 loop                back to frame 0.
import { background, headline, label, kicker, fx, canvas, arrow, Lobe, place, C, el, svg, clamp, ease, lerp } from '/engine/js/kit.js';

export const tail = 0.3;
export const thumbAt = 0;
export const thumb = { line: 'TINY LIGHTS\nWILL *APPEAR*' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const FIELD = '#1F55FF';                 // the stimulus: plain, bright, steady blue
const BLUEL = '#5B78FF';                 // blue light in the diagrams
const A = { x: 80, y: 340, w: 920, h: 860, r: 46 };       // frame-0 panel
const F = { x: 0, y: 0, w: 1080, h: 1920, r: 0 };         // full frame during the stare
const S = { x: 92, y: 540, w: 116, h: 200, r: 20 };       // small "screen" beside the eye
const mix = (P, Q, k) => ({ x: lerp(P.x, Q.x, k), y: lerp(P.y, Q.y, k), w: lerp(P.w, Q.w, k), h: lerp(P.h, Q.h, k), r: lerp(P.r, Q.r, k) });

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const G = canvas(L);                                     // diagrams, under the headlines
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- the blue field (driven per frame)
  const field = el('div', 'abs', { left: '0px', top: '0px', background: FIELD, boxShadow: '0 0 0 14px rgba(84,104,255,.18)' });
  L.appendChild(field);
  const tExp0 = cue('promise') - 0.1, tExp1 = tExp0 + 1.3;
  const tBack0 = cue('gone') - 0.15, tBack1 = tBack0 + 0.6;
  const tIn0 = cue('inside') - 0.25, tIn1 = tIn0 + 0.6;
  const tFieldOut = cue('vessels') - 0.25;
  const tLoop = cue('loop');
  const fieldState = (t) => {
    if (t < tExp0) return [A, 1];
    if (t < tExp1) return [mix(A, F, ease.inOut((t - tExp0) / (tExp1 - tExp0))), 1];
    if (t < tBack0) return [F, 1];
    if (t < tBack1) return [mix(F, A, ease.inOut((t - tBack0) / (tBack1 - tBack0))), 1];
    if (t < tIn0) return [A, 1];
    if (t < tIn1) return [mix(A, S, ease.inOut((t - tIn0) / (tIn1 - tIn0))), 1];
    if (t < tLoop) return [S, 1 - clamp((t - tFieldOut) / 0.22)];
    const k = clamp((t - tLoop) / 0.5);
    const P = mix({ x: 540 - 276, y: 770 - 258, w: 552, h: 516, r: 30 }, A, ease.outCubic(k));
    return [P, k < 1 ? clamp(k * 2.5) : 1];
  };
  ctx.onFrame((t) => {
    const [R, o] = fieldState(t);
    field.style.left = R.x.toFixed(1) + 'px'; field.style.top = R.y.toFixed(1) + 'px';
    field.style.width = R.w.toFixed(1) + 'px'; field.style.height = R.h.toFixed(1) + 'px';
    field.style.borderRadius = R.r.toFixed(1) + 'px';
    field.style.opacity = o.toFixed(3); field.style.visibility = o > 0.001 ? 'visible' : 'hidden';
  });

  // ---------------------------------------------------------- phase 1: the test
  const h1 = headline(L, 'LET YOUR EYES *GO* *SOFT*', { y: 262, size: 90 });
  fx.out(tl, h1, tExp0);
  ctx.sfx('whoosh', tExp0, { gain: 0.5 });
  // a faint progress line low on the blue while the eyes rest
  const bar = svg('rect', { x: 390, y: 1196, width: 0, height: 6, rx: 3, fill: C.paper, opacity: 0 });
  over.appendChild(bar);
  const tBar0 = cue('promise:zip'), tBar1 = cue('gone');
  ctx.onFrame((t) => {
    bar.setAttribute('width', (300 * clamp((t - tBar0) / (tBar1 - tBar0))).toFixed(1));
    bar.setAttribute('opacity', (0.35 * clamp((t - tBar0) * 3) * clamp((tBar1 - 0.1 - t) * 4)).toFixed(3));
  });
  ctx.sfx('rise', cue('gone') - 3.0, { gain: 0.8 });

  // ---------------------------------------------------------- phase 2: did you see them?
  const h2 = headline(L, 'TINY *ZIPPING* LIGHTS?', { y: 262, size: 92 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.words(tl, h2, cue('gone') + 0.15);
  ctx.sfx('swish', tBack0, { gain: 0.6 });
  const spots = [[330, 560], [760, 700], [450, 980], [820, 1060], [250, 820]];
  const rr = spots.map(([x, y]) => { const c = svg('circle', { cx: x, cy: y, r: 20, fill: 'none', stroke: C.paper, 'stroke-width': 6, opacity: 0 }); over.appendChild(c); return c; });
  const tSee = cue('gone:dots');
  rr.forEach((c, i) => tl.fromTo(c, { attr: { r: 14 }, opacity: 0.85 }, { attr: { r: 62 }, opacity: 0, duration: 0.6, ease: 'power2.out', immediateRender: false }, tSee - 0.3 + i * 0.28));
  ctx.sfx('shimmer', tSee - 0.3, { gain: 0.6 });

  // ---------------------------------------------------------- phase 3: not on the screen
  const h3 = headline(L, 'NOT ON THE *SCREEN*', { y: 262, size: 98 });
  gsap.set(h3, { autoAlpha: 0 });
  fx.out(tl, h2, cue('never') - 0.2);
  fx.words(tl, h3, cue('never') - 0.08, { stagger: 0.08 });
  ctx.sfx('thud', cue('never:screen') - 0.05, { gain: 0.8 });
  const scan = svg('rect', { x: A.x + 20, y: A.y, width: A.w - 40, height: 8, rx: 4, fill: C.paper, opacity: 0 });
  over.appendChild(scan);
  const tScan = cue('never:not') - 0.05;
  tl.fromTo(scan, { attr: { y: A.y + 24 }, opacity: 0.9 }, { attr: { y: A.y + A.h - 32 }, duration: 0.95, ease: 'power1.inOut', immediateRender: false }, tScan);
  tl.to(scan, { opacity: 0, duration: 0.2 }, tScan + 0.95);
  ctx.sfx('wipe', tScan, { gain: 0.6 });

  // ---------------------------------------------------------- phase 4: inside your eye
  const EX = 640, EY = 640, ER = 214;
  const eye = svg('g');
  eye.appendChild(svg('circle', { cx: EX, cy: EY, r: ER, fill: '#E9E4D8' }));
  eye.appendChild(svg('circle', { cx: EX, cy: EY, r: ER - 22, fill: C.ink2 }));
  eye.appendChild(svg('ellipse', { cx: EX - ER + 4, cy: EY, rx: 34, ry: 92, fill: 'rgba(61,220,255,.32)' }));
  eye.appendChild(svg('rect', { x: EX - ER + 14, y: EY - 98, width: 16, height: 52, rx: 6, fill: C.mute }));
  eye.appendChild(svg('rect', { x: EX - ER + 14, y: EY + 46, width: 16, height: 52, rx: 6, fill: C.mute }));
  eye.appendChild(svg('ellipse', { cx: EX - ER + 46, cy: EY, rx: 24, ry: 56, fill: 'rgba(61,220,255,.6)' }));
  const RR = ER - 30, a0 = -52, a1 = 52, rad = (d) => d * Math.PI / 180;
  const retina = svg('path', { d: `M${EX + RR * Math.cos(rad(a0))} ${EY + RR * Math.sin(rad(a0))} A${RR} ${RR} 0 0 1 ${EX + RR * Math.cos(rad(a1))} ${EY + RR * Math.sin(rad(a1))}`, fill: 'none', stroke: C.sun, 'stroke-width': 12, 'stroke-linecap': 'round' });
  eye.appendChild(retina);
  // rays from the small screen through the lens to the retina
  const rays = svg('g', { stroke: BLUEL, 'stroke-width': 7, 'stroke-linecap': 'round', fill: 'none', opacity: 0.9 });
  const lensX = EX - ER + 46, back = EX + RR - 6;
  const rayPaths = [-60, 0, 60].map((d) => { const p = svg('path', { d: `M${S.x + S.w + 14} ${EY + d} L${lensX} ${EY + d * 0.8} L${back} ${EY - d * 0.9}` }); rays.appendChild(p); return p; });
  // sparks zipping along the retina
  const sparkG = svg('g');
  const SPK = [0, 1, 2, 3, 4, 5].map((i) => { const c = svg('circle', { r: 7, fill: C.paper }); sparkG.appendChild(c); return { c, ph: i / 6, sp: 0.45 + 0.13 * (i % 3), w: 7 + 4 * (i % 2) }; });
  eye.appendChild(sparkG);
  G.appendChild(rays); G.appendChild(eye);
  gsap.set([eye, rays], { autoAlpha: 0 });
  ctx.onFrame((t) => SPK.forEach((s) => {
    const u = (s.ph + t * s.sp) % 1, a = lerp(a0 + 6, a1 - 6, u);
    const r = RR - 16 - s.w * (1 + Math.sin(t * 5 + s.ph * 12));
    s.c.setAttribute('cx', (EX + r * Math.cos(rad(a))).toFixed(1));
    s.c.setAttribute('cy', (EY + r * Math.sin(rad(a))).toFixed(1));
    s.c.setAttribute('opacity', Math.sin(Math.PI * u).toFixed(3));
  }));
  const tInside = cue('inside');
  const h4 = headline(L, 'INSIDE YOUR OWN *EYE*', { y: 262, size: 96 });
  gsap.set(h4, { autoAlpha: 0 });
  fx.out(tl, h3, tIn0);
  fx.words(tl, h4, tInside - 0.08, { stagger: 0.08 });
  ctx.sfx('whoosh', tIn0, { gain: 0.6 });
  tl.fromTo(eye, { autoAlpha: 0, scale: 0.7, svgOrigin: `${EX} ${EY}` }, { autoAlpha: 1, scale: 1, duration: 0.45, ease: ctx.EASE.in, immediateRender: false }, tInside - 0.15);
  gsap.set(rays, { autoAlpha: 1 });
  rayPaths.forEach((p, i) => fx.draw(tl, p, tInside + 0.15 + i * 0.08, 0.5));
  const retLbl = label(L, 'RETINA', { x: 905, y: 395, size: 46, color: C.sun, cls: 't-display' });
  fx.in(tl, retLbl, cue('inside:eye') + 0.05);
  ctx.sfx('pop', tInside - 0.15, { gain: 0.6 });
  ctx.sfx('ding', cue('inside:eye'), { gain: 0.7 });

  // ---------------------------------------------------------- phase 5: the name
  const tName = cue('name');
  fx.out(tl, h4, tName - 0.2);
  const k1 = kicker(L, 'IT HAS A NAME', { y: 935 });
  const h5 = headline(L, 'BLUE FIELD\n*ENTOPTIC* PHENOMENON', { y: 1070, size: 86, width: 960 });
  gsap.set(h5, { autoAlpha: 0 });
  fx.in(tl, k1, cue('name:called') - 0.1);
  fx.words(tl, h5, cue('name:blue') - 0.1, { stagger: 0.14 });
  ctx.sfx('pop', cue('name:blue') - 0.1, { gain: 0.6 });
  ctx.sfx('thud', cue('name:entoptic') - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- phase 6: inside the retina
  const tVes = cue('vessels');
  for (const n of [k1, h5, retLbl]) fx.out(tl, n, tVes - 0.25);
  tl.to([eye, rays], { autoAlpha: 0, scale: 1.6, svgOrigin: `${back} ${EY}`, duration: 0.3, ease: 'power2.in' }, tVes - 0.3);
  ctx.sfx('whoosh', tVes - 0.3, { gain: 0.7 });
  const kv = kicker(L, 'INSIDE YOUR RETINA', { y: 372 });
  fx.in(tl, kv, tVes);
  // blue light coming in from above
  const lightG = svg('g');
  const AX = [150, 245, 340, 435, 530, 625, 720, 815, 910];
  const lightArrows = AX.map((x) => arrow(lightG, x, 445, x, 575, { color: BLUEL, width: 8, bend: 0 }));
  G.appendChild(lightG);
  // the vessel
  const TY = 652, TH = 80;
  const tube = svg('g');
  tube.appendChild(svg('rect', { x: 60, y: TY - TH / 2, width: 960, height: TH, fill: 'rgba(255,90,78,.16)' }));
  tube.appendChild(svg('rect', { x: 60, y: TY - TH / 2 - 8, width: 960, height: 8, rx: 4, fill: 'rgba(255,90,78,.7)' }));
  tube.appendChild(svg('rect', { x: 60, y: TY + TH / 2, width: 960, height: 8, rx: 4, fill: 'rgba(255,90,78,.7)' }));
  const cellsG = svg('g');
  tube.appendChild(cellsG);
  G.appendChild(tube);
  const vesLbl = label(L, 'BLOOD VESSEL', { x: 290, y: 745, size: 44, color: C.cyan, cls: 't-display' });
  // the light sensors
  const SX = [], sensors = [];
  const sensG = svg('g');
  for (let x = 100; x <= 980; x += 55) { SX.push(x); const r = svg('rect', { x: x - 19, y: 815, width: 38, height: 140, rx: 19, fill: BLUEL }); sensG.appendChild(r); sensors.push(r); }
  const glow = svg('ellipse', { cx: 0, cy: 885, rx: 90, ry: 110, fill: 'url(#sunglow)', opacity: 0 });
  G.appendChild(svg('defs', {}, [svg('radialGradient', { id: 'sunglow' }, [svg('stop', { offset: '0%', 'stop-color': C.sun, 'stop-opacity': 0.55 }), svg('stop', { offset: '100%', 'stop-color': C.sun, 'stop-opacity': 0 })])]));
  G.appendChild(glow); G.appendChild(sensG);
  const sensLbl = label(L, 'LIGHT SENSORS', { x: 540, y: 1012, size: 44, color: C.cyan, cls: 't-display' });
  gsap.set([lightG, tube, sensG], { autoAlpha: 0 });
  lightArrows.forEach((a, i) => { fx.draw(tl, a.path, tVes + 0.05 + i * 0.04, 0.3); gsap.set(a.head, { autoAlpha: 0 }); tl.to(a.head, { autoAlpha: 1, duration: 0.1 }, tVes + 0.3 + i * 0.04); });
  tl.set(lightG, { autoAlpha: 1 }, tVes);
  fx.in(tl, tube, cue('vessels:blood') - 0.1, { from: 0.92, y: 0 });
  fx.in(tl, vesLbl, cue('vessels:vessels') - 0.05);
  fx.in(tl, sensG, cue('vessels:cells') - 0.15, { from: 0.9, y: 20 });
  fx.in(tl, sensLbl, cue('vessels:sense') - 0.1);
  ctx.sfx('pop', cue('vessels:blood') - 0.1, { gain: 0.6 });
  ctx.sfx('pop', cue('vessels:cells') - 0.15, { gain: 0.6, pitch: 3 });

  // ---------------------------------------------------------- phase 7: your brain tunes them out
  const tHid = cue('hidden');
  const lobe = Lobe(L, { x: 170, y: 1090, size: 210 });
  lobe.idle(ctx);
  fx.in(tl, lobe, tHid - 0.1, { from: 0.4 });
  ctx.sfx('pop', tHid - 0.1, { gain: 0.6, pitch: 4 });
  lobe.look(0.6, -0.9);
  const tuned = label(L, 'TUNED OUT', { x: 790, y: 745, size: 44, color: C.mute, cls: 't-display' });
  tl.to(tube, { autoAlpha: 0.22, duration: 0.5 }, cue('hidden:tunes') - 0.05);
  fx.in(tl, tuned, cue('hidden:tunes') - 0.05);
  lobe.squint(tl, cue('hidden:tunes'), 0.8, 0.55);
  ctx.sfx('drop', cue('hidden:tunes') - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- phase 8–10: red cells, white cells, heartbeat
  const tRed = cue('red'), tWhite = cue('white'), tPulse = cue('pulse');
  fx.out(tl, tuned, tRed - 0.2);
  tl.to(tube, { autoAlpha: 1, duration: 0.3 }, tRed - 0.2);
  const redLbl = label(L, 'RED CELLS', { x: 290, y: 745, size: 44, color: C.coral, cls: 't-display' });
  fx.out(tl, vesLbl, cue('red:red') - 0.2);
  fx.in(tl, redLbl, cue('red:red') - 0.05);
  // stream speed: steady, then surging with each heartbeat (period P)
  const V0 = 210, P = 0.82, tBeat0 = cue('pulse:speed') - 0.25;
  const bump = (t) => { if (t < tBeat0) return 0; const ph = ((t - tBeat0) % P) / P; return Math.exp(-Math.pow((ph - 0.12) / 0.09, 2)); };
  const speed = (t) => t < tBeat0 ? V0 : V0 * (0.45 + 2.2 * bump(t));
  const DT = 1 / 240, NT = Math.ceil(END / DT) + 2, S_ = new Float32Array(NT);
  for (let i = 1; i < NT; i++) S_[i] = S_[i - 1] + speed((i - 0.5) * DT) * DT;
  const Sx = (t) => { const f = clamp(t / DT, 0, NT - 2), i = Math.floor(f); return S_[i] + (S_[i + 1] - S_[i]) * (f - i); };
  const rg = ctx.rng('cells');
  const SPAN = 1100;
  const reds = []; let p = 0;
  while (p < SPAN - 30) { const c = svg('ellipse', { cx: 0, cy: TY, rx: 17, ry: 27, fill: C.coral }); cellsG.appendChild(c); reds.push({ c, p, dy: (rg() - 0.5) * 16 }); p += 46 + rg() * 30; }
  const wbc = svg('circle', { cx: 0, cy: TY, r: 37, fill: C.paper, opacity: 0 });
  cellsG.appendChild(wbc);
  const spotLbl = label(L, 'SPOT OF LIGHT', { x: 540, y: 1012, size: 44, color: C.sun, cls: 't-display' });
  gsap.set(spotLbl, { autoAlpha: 0 });
  const wrap = (v) => ((v % SPAN) + SPAN) % SPAN - 50;
  const redOn = (t) => clamp((t - (cue('red:red') - 0.2)) / 0.4);
  const whiteOn = (t) => clamp((t - (cue('white:white') - 0.15)) / 0.3);
  const tWhiteStart = cue('white:white') - 0.15;
  const LIT = [0x5B, 0x78, 0xFF], DIM = [0x1C, 0x25, 0x50], SUN = [0xFF, 0xD2, 0x3F];
  const rgb = (a, b, k) => `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], k))).join(',')})`;
  ctx.onFrame((t) => {
    const s = Sx(t), ro = redOn(t), wo = whiteOn(t);
    const wx = wo > 0 ? wrap(s - Sx(tWhiteStart) - 10) : -999;
    wbc.setAttribute('cx', wx.toFixed(1)); wbc.setAttribute('opacity', (wo * clamp((wx - 80) / 30) * clamp((1000 - wx) / 30)).toFixed(3));
    const xs = [];
    for (const r of reds) {
      const x = wrap(r.p + s);
      const near = wo > 0 && Math.abs(x - wx) < 52;
      const o = ro * (near ? 0 : 1) * clamp((x - 70) / 30) * clamp((1010 - x) / 30);
      r.c.setAttribute('cx', x.toFixed(1)); r.c.setAttribute('cy', (TY + r.dy).toFixed(1)); r.c.setAttribute('opacity', o.toFixed(3));
      if (o > 0.5) xs.push(x);
    }
    sensors.forEach((n, i) => {
      const x = SX[i];
      let dark = 0; for (const rx of xs) dark = Math.max(dark, clamp(1 - Math.abs(rx - x) / 34));
      const bright = wo * clamp(1 - Math.abs(wx - x) / 46);
      n.setAttribute('fill', bright > 0.05 ? rgb(LIT, SUN, bright) : rgb(LIT, DIM, dark * ro * 0.85));
    });
    glow.setAttribute('cx', wx.toFixed(1)); glow.setAttribute('opacity', (wo * (wx > 60 && wx < 1020 ? 1 : 0)).toFixed(3));
    gsap.set(spotLbl, { x: clamp(wx, 260, 820) });
  });
  fx.out(tl, sensLbl, cue('white:white') - 0.2);
  tl.to(spotLbl, { autoAlpha: 1, duration: 0.25 }, cue('white:spot') - 0.1);
  ctx.sfx('pop', cue('white:white') - 0.15, { gain: 0.7, pitch: 5 });
  ctx.sfx('ding', cue('white:spot') - 0.05, { gain: 0.7 });
  lobe.lookTo(tl, cue('white:through') - 0.1, 0.8, -0.6, 0.3);
  lobe.surprise(tl, cue('white:spot'), 0.6);

  // heartbeat trace (scrolling) during the pulse beat
  const pulsePath = svg('path', { fill: 'none', stroke: C.coral, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0 });
  G.appendChild(pulsePath);
  const PX0 = 330, PX1 = 860, PYb = 1120;
  ctx.onFrame((t) => {
    if (t < tPulse - 0.3 || t > cue('edit')) { pulsePath.setAttribute('d', ''); return; }
    let d = '';
    for (let x = PX0; x <= PX1; x += 6) {
      const tt = t - (PX1 - x) / 260;                    // older samples to the left
      const y = PYb - 70 * bump(tt) + 18 * bump(tt - 0.1);
      d += (x === PX0 ? 'M' : 'L') + x + ' ' + y.toFixed(1);
    }
    pulsePath.setAttribute('d', d);
  });
  tl.fromTo(pulsePath, { opacity: 0 }, { opacity: 1, duration: 0.3, immediateRender: false }, tPulse - 0.3);
  fx.out(tl, spotLbl, tPulse + 0.1);
  const beatLbl = label(L, 'HEARTBEAT', { x: 600, y: 1012, size: 44, color: C.coral, cls: 't-display' });
  fx.in(tl, beatLbl, cue('pulse:heartbeat') - 0.1);
  for (let k = 0; k < 8; k++) { const tb = tBeat0 + k * P + 0.1; if (tb < cue('edit') - 0.3) ctx.sfx('tick', tb, { gain: 0.45, pitch: -3 }); }
  lobe.lookTo(tl, tPulse, 0.4, 0.2, 0.3);
  lobe.blink(tl, cue('pulse:heartbeat') + 0.3);

  // ---------------------------------------------------------- phase 11: the line
  const tEdit = cue('edit');
  for (const n of [kv, lightG, tube, sensG, redLbl, beatLbl, spotLbl]) fx.out(tl, n, tEdit - 0.25);
  tl.to(pulsePath, { opacity: 0, duration: 0.2 }, tEdit - 0.25);
  tl.to(glow, { autoAlpha: 0, duration: 0.2 }, tEdit - 0.25);
  tl.to(lobe, { x: 540, y: 520, scale: 1.4, duration: 0.55, ease: ctx.EASE.move }, tEdit - 0.2);
  lobe.lookTo(tl, tEdit, 0, 0.7, 0.3);
  ctx.sfx('swish', tEdit - 0.2, { gain: 0.6 });
  const h6 = headline(L, 'NOT THE SCREEN.', { y: 820, size: 104, color: C.mute });
  const h7 = headline(L, 'YOUR OWN\n*BLOOD* *FLOW.*', { y: 1065, size: 124 });
  fx.words(tl, h6, tEdit + 0.15, { stagger: 0.09 });
  fx.words(tl, h7, cue('edit:your') - 0.08, { stagger: 0.1 });
  ctx.sfx('thud', cue('edit:blood') - 0.05, { gain: 0.9 });
  lobe.blink(tl, cue('edit:flow') + 0.3);

  // ---------------------------------------------------------- loop back to frame 0
  for (const n of [h6, h7, lobe]) fx.out(tl, n, tLoop - 0.1);
  tl.to(h1, { autoAlpha: 1, scale: 1, y: 262, duration: 0.3 }, tLoop + 0.2);
  ctx.sfx('whoosh', tLoop - 0.05, { gain: 0.6 });
}
