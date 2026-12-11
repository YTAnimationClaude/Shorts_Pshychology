// Chapter 2: why your brain runs late (diagrams, no experiment).
// d1 an eye (side view): light rays land on the retina, signals leave along the nerve. d2 the signal hops through four
// stations to Lobe; a stopwatch fills while a second pulse crosses the whole chain ("1/10 of a second").
// d3 one study: a flat "photo" card shown for an instant ("20 ms"), then two brain-signal traces that split at "150 ms".
// d4 "1/10 of a second sounds like nothing"; a ball Lobe's eyes follow late; a tennis ball at "100 mph" frozen with its
// ghost "15 feet" behind. d5 PREDICT: the dot pushed ahead on a ring, the flash left behind. d6 WAIT: the dot reverses
// at the flash; a time axis with the "80 ms" window after the flash. d7 postdiction: the window fills, an arrow goes
// back to the flash. d8 the two ideas side by side, "?", "maybe both", the waiting part lights up.
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, label, keyPhrase, headline, card, Lobe, fx, svgLayer, arrow, figure, canvas2d } from '/engine/js/kit.js';
import { scene, crossSvg, discCanvas, eyeSide, stopwatch, tennisBall, arcPath } from './lib/c23_parts.js';

const D2R = Math.PI / 180;
const onRing = (cx, cy, r, deg) => [cx + r * Math.sin(deg * D2R), cy - r * Math.cos(deg * D2R)];   // 0 deg = 12 o'clock, clockwise
const sstep = (u) => { u = clamp(u); return u * u * (3 - 2 * u); };

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const world = ctx.layer('world', 10), lobeL = ctx.layer('lobe', 15), ui = ctx.layer('ui', 20);
  for (const l of [world, lobeL, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);

  const lobe = Lobe(lobeL, { x: 0, y: 0, size: 240 }); gsap.set(lobe, { x: 1650, y: 470 }); lobe.idle(ctx); lobe.look(-0.9, 0);
  fx.in(tl, lobe, cue('d1') + 0.2, { dur: 0.4 });

  // ================================================================ d1-d2: eye -> stations -> Lobe
  const S1 = scene(world); const s1 = svgLayer(S1);
  const EY = 470;
  const eye = eyeSide(s1, 330, EY, 140);
  const ST = [760, 980, 1200, 1420];
  const nerveY = EY + 12;
  // the wire from the nerve to Lobe, and the stations on it
  const wire = svg('line', { x1: eye.back[0], y1: nerveY, x2: 1560, y2: nerveY, stroke: C.line, 'stroke-width': 10, 'stroke-linecap': 'round' }); s1.insertBefore(wire, s1.firstChild);
  const stations = ST.map((x) => {
    const g = svg('g', {}, [svg('ellipse', { cx: x + 6, cy: nerveY + 60, rx: 40, ry: 8, fill: 'rgba(3,5,16,.4)' }), svg('circle', { cx: x, cy: nerveY, r: 46, fill: C.ink3, stroke: C.line, 'stroke-width': 8 })]);
    s1.appendChild(g); g.disc = g.lastChild; return g;
  });
  gsap.set(S1, { autoAlpha: 0 }); tl.to(S1, { autoAlpha: 1, duration: 0.35 }, 0.1);
  gsap.set(stations, { autoAlpha: 0 });
  stations.forEach((g, i) => tl.to(g, { autoAlpha: 1, duration: 0.25 }, cue('d2:travel') - 0.6 + i * 0.12));
  gsap.set(wire, { attr: { x2: eye.back[0] } }); tl.to(wire, { attr: { x2: 1560 }, duration: 0.6, ease: 'power2.out' }, cue('d2:travel') - 0.65);

  // light rays: three rays from the left converge in the lens and land (inverted) on the retina
  const rays = [-120, 0, 120].map((dy, i) => {
    const [lx, ly] = eye.lens, [rx, ry] = eye.retina[2 - i];
    const p = svg('path', { d: `M110 ${EY + dy} L${lx} ${ly + dy * 0.12} L${rx} ${ry}`, fill: 'none', stroke: '#FFE38A', 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0.9 });
    s1.insertBefore(p, eye.g.nextSibling); return p;
  });
  rays.forEach((p, i) => fx.draw(tl, p, cue('d1:Light') - 0.1 + i * 0.1, 0.6));
  const hits = eye.retina.map(([x, y]) => svg('circle', { cx: x, cy: y, r: 14, fill: C.sun, opacity: 0 }));
  hits.forEach((h, i) => { s1.appendChild(h); tl.to(h, { opacity: 1, duration: 0.15 }, cue('d1:back') + i * 0.06); });
  ctx.sfx('shimmer', cue('d1:Light'), { gain: 0.3 });
  tl.to(rays, { opacity: 0.35, duration: 0.4 }, cue('d1:turns'));
  const kEye = label(S1, 'ELECTRICAL SIGNALS', { x: 600, y: 700, size: 48, color: C.cyan, cls: 't-mono' });
  fx.in(tl, kEye, cue('d1:electrical') - 0.15); fx.out(tl, kEye, cue('d2') + 0.4);
  lobe.lookTo(tl, cue('d1'), -1, 0);

  // pulses (canvas): a stream in the nerve during d1, the lead pulse hopping station to station in d2,
  // and one pulse crossing the whole chain while the stopwatch fills.
  const pc = canvas2d(S1);
  const X0 = eye.retina[1][0], XL = 1560;
  const tStream0 = cue('d1:turns'), tStream1 = cue('d2:travel') - 0.3;
  const arrive = [cue('d2:travel') + 0.1, cue('d2:step') + 0.15, cue('d2:step#2') + 0.2, cue('d2:every') + 0.25, cue('d2:time') + 0.1];
  const hopX = [X0, ...ST, XL];
  const tW0 = cue('d2:All') + 0.5, tW1 = cue('d2:tenth') + 0.05;
  const glowAt = (i, t) => { const a = arrive[i]; return t < a ? 0 : 0.35 + 0.65 * Math.exp(-(t - a) / 0.5); };
  ctx.onFrame((t) => {
    const g = pc.g; g.clearRect(0, 0, 1920, 1080);
    if (t > cue('d3') + 0.2) return;
    // stream in the nerve
    if (t > tStream0 && t < tStream1 + 0.6) {
      for (let k = 0; k < 8; k++) {
        const t0 = tStream0 + k * 0.42; const u = (t - t0) / 0.9; if (u < 0 || u > 1 || t0 > tStream1) continue;
        const x = X0 + (ST[0] - 60 - X0) * u; discCanvas(g, x, nerveY, 13, C.sun, { alpha: Math.min(1, (1 - u) * 4), shadow: false });
      }
    }
    // lead pulse
    let lx = null;
    for (let i = 0; i < arrive.length; i++) {
      const a = arrive[i], prev = i ? arrive[i - 1] : arrive[0] - 0.9, dur = Math.min(0.5, a - prev);
      if (t >= a - dur && t < a) { lx = hopX[i] + (hopX[i + 1] - hopX[i]) * sstep((t - (a - dur)) / dur); break; }
      if (t >= a && (i === arrive.length - 1 ? t < a + 0.3 : t < arrive[i + 1] - Math.min(0.5, arrive[i + 1] - a))) { lx = hopX[i + 1]; break; }
    }
    if (lx != null && t >= arrive[0] - 0.9) discCanvas(g, lx, nerveY, 18, C.sun, { shade: '#D9A514' });
    // whole-chain pulse with the stopwatch
    if (t >= tW0 && t <= tW1 + 0.25) { const x = X0 + (XL - X0) * clamp((t - tW0) / (tW1 - tW0)); discCanvas(g, x, nerveY, 18, C.sun, { shade: '#D9A514', alpha: t > tW1 ? 1 - (t - tW1) / 0.25 : 1 }); }
    // stations glow when the lead pulse arrives
    stations.forEach((s, i) => { const v = glowAt(i, t); s.disc.setAttribute('fill', v > 0 ? `rgba(255,210,63,${(v * 0.85).toFixed(3)})` : C.ink3); s.disc.setAttribute('stroke', v > 0 ? '#D9A514' : C.line); });
  });
  arrive.slice(0, 4).forEach((a, i) => ctx.sfx('tick', a, { gain: 0.35, pitch: i * 2 }));
  ctx.sfx('pop', arrive[4], { gain: 0.45, pitch: 6 });
  lobe.lookTo(tl, cue('d2:travel'), -0.9, 0.1); lobe.surprise(tl, arrive[4], 0.5);
  const kStep = keyPhrase(S1, 'Step by *step*', { x: 1090, y: 760, size: 88 });
  fx.in(tl, kStep, cue('d2:step') - 0.15); fx.out(tl, kStep, cue('d2:All') - 0.2);

  const sw = stopwatch(s1, 1090, 230, 84); gsap.set(sw, { autoAlpha: 0 });
  tl.to(sw, { autoAlpha: 1, duration: 0.3 }, cue('d2:All') - 0.1);
  const swSt = { p: 0 }; tl.to(swSt, { p: 1, duration: tW1 - tW0, ease: 'none', onUpdate: () => sw.set(swSt.p) }, tW0);
  ctx.sfx('tick', tW0, { gain: 0.3 });
  const kTenth = keyPhrase(S1, '*1/10* of a second', { x: 1090, y: 760, size: 96 });
  fx.in(tl, kTenth, cue('d2:tenth') - 0.15); ctx.sfx('ding', cue('d2:tenth'), { gain: 0.45 });
  lobe.blink(tl, cue('d2:build')); lobe.lookTo(tl, cue('d2:see'), -0.3, 0);
  fx.out(tl, S1, cue('d3') - 0.3, { y: 0 });

  // ================================================================ d3: photo for an instant, then two traces
  const S3 = scene(world);
  tl.to(lobe, { x: 1660, y: 260, scale: 0.65, duration: 0.6, ease: 'power3.inOut' }, cue('d3') - 0.4);
  tl.to(lobe, { autoAlpha: 0, duration: 0.25 }, cue('d3:Their') - 0.6);
  const person = figure(S3, { x: 470, y: 560, size: 300, color: C.paper }); fx.in(tl, person, cue('d3:people') - 0.2);
  const mon = card(S3, { x: 1080, y: 470, w: 620, h: 420, fill: C.ink3, radius: 30, rim: 'rgba(120,140,255,.35)' }); fx.in(tl, mon, cue('d3') - 0.05);
  const photo = svg('svg', { width: 540, height: 340, viewBox: '0 0 540 340' }); photo.classList.add('abs'); photo.style.left = '40px'; photo.style.top = '40px';
  photo.append(
    svg('rect', { width: 540, height: 340, rx: 18, fill: '#3B6C8F' }),
    svg('circle', { cx: 430, cy: 80, r: 34, fill: '#7FA6BD' }),
    svg('path', { d: 'M0 240 Q140 200 270 230 T540 220 L540 340 L0 340 Z', fill: '#3E7A55' }),
    // a flat deer silhouette
    svg('path', { fill: '#1A2236', d: 'M200 250 L206 196 C196 190 194 176 204 168 L250 160 C270 156 300 158 318 160 L330 136 L322 112 L330 110 L338 130 L346 108 L352 110 L344 138 L360 140 L366 152 L350 156 L344 174 L340 200 L346 250 L336 250 L330 206 L318 208 L314 250 L304 250 L302 206 L262 206 L246 250 L236 250 L240 206 L222 206 L212 250 Z' }),
  );
  mon.appendChild(photo); gsap.set(photo, { autoAlpha: 0 });
  const tPh = cue('d3:flashed') + 0.05;
  tl.to(photo, { autoAlpha: 1, duration: 0.1, ease: 'none' }, tPh); tl.to(photo, { autoAlpha: 0, duration: 0.12, ease: 'none' }, tPh + 0.4);
  ctx.sfx('tick', tPh, { gain: 0.5 });
  const qMark = label(mon, '?', { x: 310, y: 210, size: 200, color: C.mute, cls: 't-display' }); gsap.set(qMark, { autoAlpha: 0 });
  tl.to(qMark, { autoAlpha: 1, duration: 0.3 }, tPh + 0.6);
  const l20 = label(S3, '20 ms', { x: 1080, y: 760, size: 64, color: C.cyan, cls: 't-mono' }); fx.in(tl, l20, cue('d3:twenty') - 0.1);
  const kAnimal = keyPhrase(S3, 'An *animal?*', { x: 1080, y: 880, size: 88 }); fx.in(tl, kAnimal, cue('d3:animal') - 0.3);
  tl.to(qMark, { color: C.sun, duration: 0.2 }, cue('d3:animal') - 0.2);
  for (const n of [person, mon, l20, kAnimal]) fx.out(tl, n, cue('d3:Their') - 0.4);

  // the traces
  const GW = 1480, GH = 620;
  const graph = card(S3, { x: 960, y: 470, w: GW, h: GH, fill: C.ink3, radius: 30, rim: 'rgba(120,140,255,.35)' });
  fx.in(tl, graph, cue('d3:Their') - 0.15, { dur: 0.45 });
  const gc = canvas2d(graph, { w: GW, h: GH });
  const AX0 = 170, AX1 = 1100, BASE = 330, SPLIT = 560;   // 0 ms at AX0, 150 ms at SPLIT
  const R = ctx.rng('traces'); const N = 240, noise = [];
  for (let i = 0; i <= N; i++) noise.push((R() - 0.5) * 2);
  const smooth = noise.map((_, i) => { let s = 0, w = 0; for (let k = -3; k <= 3; k++) { const j = Math.min(N, Math.max(0, i + k)); s += noise[j]; w++; } return s / w; });
  const tracePt = (i, which) => {
    const x = AX0 + ((AX1 - AX0) * i) / N, u = Math.max(0, (x - SPLIT) / (AX1 - SPLIT));
    let y = BASE + 22 * smooth[i] + 14 * Math.sin(i * 0.21);
    if (which === 0) y -= 190 * Math.sin(Math.min(1, u * 1.6) * Math.PI * 0.5) * (1 - 0.35 * Math.max(0, u - 0.62));
    else y += 10 * Math.sin(u * 3);
    return [x, y];
  };
  const tPen0 = cue('d3:Their') + 0.2, tPen1 = cue('d3:milliseconds#2') + 0.2;
  ctx.onFrame((t) => {
    const g = gc.g; g.clearRect(0, 0, GW, GH);
    if (t < tPen0 - 0.5 || t > cue('d4') + 0.3) return;
    // axis + the photo marker at 0
    g.fillStyle = 'rgba(244,241,234,.25)'; g.fillRect(AX0, 540, AX1 - AX0 + 40, 5);
    g.fillStyle = '#3B6C8F'; g.beginPath(); g.roundRect(AX0 - 36, 474, 72, 50, 8); g.fill(); g.fillStyle = '#3E7A55'; g.fillRect(AX0 - 36, 506, 72, 18);
    g.fillStyle = 'rgba(244,241,234,.5)'; g.fillRect(AX0 - 2, 524, 4, 20);
    const p = clamp((t - tPen0) / (tPen1 - tPen0)); const n = Math.round(N * p); if (n < 1) return;
    for (const which of [1, 0]) {
      g.strokeStyle = which ? C.cyan : C.sun; g.lineWidth = 9; g.lineJoin = 'round'; g.lineCap = 'round'; g.beginPath();
      for (let i = 0; i <= n; i++) { const [x, y] = tracePt(i, which); i ? g.lineTo(x, y) : g.moveTo(x, y); }
      g.stroke();
      const [x, y] = tracePt(n, which); g.fillStyle = which ? C.cyan : C.sun; g.beginPath(); g.arc(x, y, 13, 0, 6.2832); g.fill();
    }
  });
  const split = svg('line', { x1: SPLIT, y1: 110, x2: SPLIT, y2: 540, stroke: C.paper, 'stroke-width': 5, 'stroke-dasharray': '14 12', opacity: 0 });
  const gs = svgLayer(graph, { w: GW, h: GH }); gs.appendChild(split);
  tl.to(split, { opacity: 0.6, duration: 0.3 }, cue('d3:hundred') - 0.2);
  const l150 = label(graph, '150 ms', { x: SPLIT, y: 66, size: 56, color: C.cyan, cls: 't-mono' }); fx.in(tl, l150, cue('d3:hundred') - 0.15);
  ctx.sfx('pop', cue('d3:hundred') - 0.1, { gain: 0.4 });
  const lA = label(graph, 'ANIMAL', { x: 1150, y: 150, size: 48, color: C.sun, cls: 't-mono', align: 'left' }); gsap.set(lA, { xPercent: 0 });
  const lN = label(graph, 'NO ANIMAL', { x: 1150, y: 340, size: 48, color: C.cyan, cls: 't-mono', align: 'left' }); gsap.set(lN, { xPercent: 0 });
  fx.in(tl, lA, tPen1 - 0.1); fx.in(tl, lN, tPen1);
  const kFast = keyPhrase(S3, 'Fast. Not *instant*', { x: 960, y: 880, size: 88 }); fx.in(tl, kFast, cue('d3:Fast') - 0.15);
  ctx.sfx('thud', cue('d3:instant'), { gain: 0.3 });
  fx.out(tl, S3, cue('d4') - 0.3, { y: 0 });

  // ================================================================ d4: a tenth of a second; the tennis ball
  const S4 = scene(world);
  const hTenth = headline(S4, '*1/10* of a second', { x: 960, y: 420, size: 150, width: 1500 }); fx.words(tl, hTenth, cue('d4') - 0.1, { stagger: 0.08 });
  const kNothing = keyPhrase(S4, 'Sounds like *nothing*', { x: 960, y: 640, size: 96 }); fx.in(tl, kNothing, cue('d4:nothing') - 0.2);
  fx.out(tl, hTenth, cue('d4:But') - 0.15); fx.out(tl, kNothing, cue('d4:But') - 0.12);
  // Lobe follows a moving ball, late
  const tB0 = cue('d4:moving') - 0.1, tB1 = cue('d4:tennis') - 0.35, LAG = 0.4;
  const ballX = (t) => 180 + (1740 - 180) * clamp((t - tB0) / (tB1 - tB0));
  tl.to(lobe, { x: 960, y: 330, scale: 1.05, duration: 0.01 }, cue('d4:But') - 0.3);
  tl.to(lobe, { autoAlpha: 1, duration: 0.3 }, cue('d4:But') - 0.25);
  const bc = canvas2d(S4);
  ctx.onFrame((t) => {
    const g = bc.g; g.clearRect(0, 0, 1920, 1080);
    if (t >= tB0 - 0.3 && t <= tB1 + 0.4) {
      const a = Math.min(clamp((t - tB0 + 0.3) / 0.3), clamp((tB1 + 0.4 - t) / 0.3));
      const x = ballX(t), xg = ballX(t - LAG);
      g.save(); g.globalAlpha = a * 0.9; g.strokeStyle = C.coral; g.lineWidth = 6; g.setLineDash([14, 10]); g.beginPath(); g.arc(xg, 720, 44, 0, 6.2832); g.stroke(); g.restore();
      tennisBall(g, x, 720, 44, { alpha: a, rot: (x - 180) / 44 });
      if (t >= tB0 && t <= tB1 + 0.4) lobe.look(clamp((xg - 960) / 700, -1, 1), 0.8);
    }
  });
  const kCatch = keyPhrase(S4, 'Brain *catches* up', { x: 960, y: 880, size: 88 }); fx.in(tl, kCatch, cue('d4:catches') - 0.4); fx.out(tl, kCatch, tB1 + 0.1);
  lobe.blink(tl, cue('d4:keep'));
  // tennis
  tl.to(lobe, { x: 1660, y: 220, scale: 0.6, duration: 0.6, ease: 'power3.inOut' }, cue('d4:tennis') - 0.35);
  const court = svgLayer(S4);
  court.append(
    svg('rect', { x: 120, y: 690, width: 1680, height: 150, rx: 16, fill: '#1C2550' }),
    svg('rect', { x: 140, y: 706, width: 1640, height: 118, rx: 8, fill: 'none', stroke: 'rgba(244,241,234,.45)', 'stroke-width': 6 }),
    svg('line', { x1: 140, y1: 765, x2: 1780, y2: 765, stroke: 'rgba(244,241,234,.3)', 'stroke-width': 5 }),
  );
  gsap.set(court, { autoAlpha: 0 }); tl.to(court, { autoAlpha: 1, duration: 0.35 }, cue('d4:tennis') - 0.2);
  const tT0 = cue('d4:served') - 0.05, tT1 = cue('d4:travels');   // the ball flies, then freezes
  const XA = 200, XG = 760, XR = 1380, BY = 600;
  const tc = canvas2d(S4);
  const tx = (t) => XA + (XR - XA) * clamp((t - tT0) / (tT1 - tT0));
  ctx.onFrame((t) => {
    const g = tc.g; g.clearRect(0, 0, 1920, 1080);
    if (t < tT0 - 0.2 || t > cue('d5') + 0.2) return;
    const x = tx(t);
    // motion streaks while flying
    if (t < tT1 + 0.2) {
      const a = t < tT1 ? 1 : 1 - (t - tT1) / 0.2;
      for (let k = 0; k < 3; k++) { g.fillStyle = `rgba(255,210,63,${(0.32 - k * 0.09) * a})`; g.beginPath(); g.roundRect(Math.max(XA - 40, x - 260 + k * 30), BY - 30 + k * 20 - 10, Math.max(0, Math.min(220, x - XA)), 14, 7); g.fill(); }
    }
    // the ghost: where the ball was when the light left it
    const ga = clamp((t - tT1 - 0.1) / 0.3);
    if (ga > 0) {
      tennisBall(g, XG, BY, 44, { alpha: 0.35 * ga, rot: (XG - XA) / 44 });
      g.save(); g.globalAlpha = ga; g.strokeStyle = C.coral; g.lineWidth = 6; g.setLineDash([14, 10]); g.beginPath(); g.arc(XG, BY, 50, 0, 6.2832); g.stroke(); g.restore();
    }
    tennisBall(g, x, BY, 44, { rot: (x - XA) / 44 });
  });
  ctx.sfx('whoosh', tT0, { gain: 0.5 }); ctx.sfx('thud', tT1, { gain: 0.35 });
  const l100 = label(S4, '100 mph', { x: 560, y: 470, size: 64, color: C.cyan, cls: 't-mono' }); fx.in(tl, l100, cue('d4:hundred') - 0.1); fx.out(tl, l100, cue('d4:fifteen') - 0.3);
  const lSee = label(S4, 'WHAT YOU SEE', { x: XG, y: 900, size: 48, color: C.coral, cls: 't-mono' });
  const lIs = label(S4, 'WHERE IT IS', { x: XR, y: 900, size: 48, color: C.sun, cls: 't-mono' });
  fx.in(tl, lSee, tT1 + 0.15); fx.in(tl, lIs, tT1 + 0.3);
  const brk = svgLayer(S4);
  const brPath = svg('path', { d: `M${XG} 500 L${XG} 470 L${XR} 470 L${XR} 500`, fill: 'none', stroke: C.paper, 'stroke-width': 6, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }); brk.appendChild(brPath);
  fx.draw(tl, brPath, cue('d4:fifteen') - 0.35, 0.4);
  const l15 = label(S4, '15 feet', { x: (XG + XR) / 2, y: 410, size: 72, color: C.sun, cls: 't-display' }); fx.in(tl, l15, cue('d4:fifteen') - 0.1);
  ctx.sfx('pop', cue('d4:fifteen'), { gain: 0.45 });
  lobe.lookTo(tl, cue('d4:served'), -0.6, 0.6); lobe.lookTo(tl, tT1 + 0.1, -0.9, 0.7); lobe.surprise(tl, cue('d4:fifteen'), 0.6);
  fx.out(tl, S4, cue('d5') - 0.3, { y: 0 });

  // ================================================================ d5: PREDICT
  const S5 = scene(world);
  const RC = { x: 720, y: 520, r: 250 };
  const r5 = svgLayer(S5);
  r5.appendChild(svg('circle', { cx: RC.x, cy: RC.y, r: RC.r, fill: 'none', stroke: 'rgba(244,241,234,.12)', 'stroke-width': 4 }));
  crossSvg(r5, RC.x, RC.y);
  gsap.set(r5, { autoAlpha: 0 }); tl.to(r5, { autoAlpha: 1, duration: 0.35 }, cue('d5') - 0.1);
  const TH0 = 60, TH1 = 105, tPush = cue('d5:pushes') - 0.05;
  const fwd = arrowAlong(r5, RC, RC.r - 70, TH0 + 6, TH1 - 6, C.sun);
  gsap.set(fwd, { autoAlpha: 0 }); tl.to(fwd, { autoAlpha: 1, duration: 0.2 }, tPush); fx.draw(tl, fwd.path, tPush, 0.45);
  const tFl5 = cue('d5:flash') - 0.1;
  const c5 = canvas2d(S5);
  ctx.onFrame((t) => {
    const g = c5.g; g.clearRect(0, 0, 1920, 1080);
    if (t < cue('d5') - 0.2 || t > cue('d6') + 0.2) return;
    const a = clamp((t - cue('d5') + 0.1) / 0.35);
    // before the push the dot circles slowly up to TH0; on "pushes" it slides ahead to TH1, a ghost stays at TH0
    const th = t < tPush ? TH0 - 30 * Math.max(0, tPush - t) : TH0 + (TH1 - TH0) * sstep((t - tPush) / 0.5);
    if (t >= tPush) {
      const [gx, gy] = onRing(RC.x, RC.y, RC.r, TH0);
      g.save(); g.globalAlpha = 0.8 * clamp((t - tPush) / 0.3); g.strokeStyle = 'rgba(244,241,234,.6)'; g.lineWidth = 5; g.setLineDash([12, 9]); g.beginPath(); g.arc(gx, gy, 34, 0, 6.2832); g.stroke(); g.restore();
    }
    const [x, y] = onRing(RC.x, RC.y, RC.r, th); discCanvas(g, x, y, 34, C.sun, { shade: '#D9A514', alpha: a });
    if (t >= tFl5) {
      const [fx_, fy] = onRing(RC.x, RC.y, RC.r + 90, TH0); const s = 1 + 0.25 * Math.max(0, 1 - (t - tFl5) / 0.3);
      discCanvas(g, fx_, fy, 34 * Math.min(1, (t - tFl5) / 0.12) * s, C.cyan, { shade: '#1C9CC4' });
    }
  });
  ctx.sfx('swish', tPush, { gain: 0.4 }); ctx.sfx('pop', tFl5, { gain: 0.45, pitch: 5 });
  const hPred = headline(S5, '_Predict_', { x: 1440, y: 260, size: 130, width: 700 }); fx.in(tl, hPred, cue('d5:predicts') - 0.2);
  ctx.sfx('pop', cue('d5:predicts') - 0.15, { gain: 0.4 });
  const lNow = label(S5, 'WHERE IT IS BY NOW', { x: 1440, y: 430, size: 48, color: C.sun, cls: 't-mono' }); fx.in(tl, lNow, cue('d5:probably') - 0.1);
  const lNo = label(S5, 'NOTHING TO PUSH', { x: 1440, y: 530, size: 48, color: C.cyan, cls: 't-mono' }); fx.in(tl, lNo, cue('d5:nothing') - 0.1);
  tl.to(lobe, { x: 1440, y: 740, scale: 0.75, duration: 0.6, ease: 'power3.inOut' }, cue('d5') - 0.2);
  lobe.lookTo(tl, cue('d5'), -1, -0.2); lobe.lookTo(tl, cue('d5:flash'), -0.9, -0.6); lobe.blink(tl, cue('d5:nowhere') + 0.3);
  const kBehind = keyPhrase(S5, 'Left *behind*', { x: 720, y: 880, size: 88 }); fx.in(tl, kBehind, cue('d5:left') - 0.15);
  ctx.sfx('drop', cue('d5:left'), { gain: 0.35 });
  fx.out(tl, S5, cue('d6') - 0.3, { y: 0 });

  // ================================================================ d6: WAIT (the dot reverses at the flash; the 80 ms window)
  const S6 = scene(world);
  const R6 = { x: 560, y: 520, r: 230 };
  const r6 = svgLayer(S6);
  r6.appendChild(svg('circle', { cx: R6.x, cy: R6.y, r: R6.r, fill: 'none', stroke: 'rgba(244,241,234,.12)', 'stroke-width': 4 }));
  crossSvg(r6, R6.x, R6.y);
  gsap.set(r6, { autoAlpha: 0 }); tl.to(r6, { autoAlpha: 1, duration: 0.35 }, cue('d6:In') - 0.2);
  const hWait = headline(S6, '_Wait_', { x: 1400, y: 250, size: 130, width: 700 }); fx.in(tl, hWait, cue('d6:second') - 0.15);
  ctx.sfx('pop', cue('d6:second') - 0.1, { gain: 0.4 });
  tl.to(lobe, { x: 1720, y: 250, scale: 0.6, duration: 0.6, ease: 'power3.inOut' }, cue('d6') - 0.2);
  lobe.lookTo(tl, cue('d6'), -1, -0.3); lobe.squint(tl, cue('d6:stranger'), 0.6, 0.35);
  const tM0 = cue('d6:moving') - 0.1, tF = cue('d6:flash') - 0.05, THF = 60, TH6S = -60, TBACK = 0;
  const w6 = (THF - TH6S) / (tF - tM0);
  const th6 = (t) => (t < tM0 ? TH6S : t < tF ? TH6S + w6 * (t - tM0) : Math.max(TBACK, THF - w6 * (t - tF)));
  const c6 = canvas2d(S6);
  const back6 = arrowAlong(r6, R6, R6.r - 64, THF - 6, TBACK + 8, C.coral);
  gsap.set(back6, { autoAlpha: 0 }); tl.to(back6, { autoAlpha: 1, duration: 0.2 }, tF + 0.1); fx.draw(tl, back6.path, tF + 0.1, 0.5);
  ctx.onFrame((t) => {
    const g = c6.g; g.clearRect(0, 0, 1920, 1080);
    if (t < cue('d6:In') - 0.3 || t > cue('d7') + 0.2) return;
    const a = clamp((t - cue('d6:In') + 0.2) / 0.35);
    if (t >= tF) { const [fx_, fy] = onRing(R6.x, R6.y, R6.r + 86, THF); discCanvas(g, fx_, fy, 32 * Math.min(1, (t - tF) / 0.12), C.cyan, { shade: '#1C9CC4' }); }
    const [x, y] = onRing(R6.x, R6.y, R6.r, th6(t)); discCanvas(g, x, y, 32, C.sun, { shade: '#D9A514', alpha: a });
  });
  ctx.sfx('pop', tF, { gain: 0.45, pitch: 5 }); ctx.sfx('swish', tF + 0.1, { gain: 0.35 });
  const lTurn = label(S6, 'TURNS BACK', { x: R6.x, y: 880, size: 48, color: C.coral, cls: 't-mono' }); fx.in(tl, lTurn, tF + 0.3);
  // the time axis: flash, then the 80 ms window
  const AXL = 1080, AXR = 1760, AY = 560, FX = 1180, WX = 1470;
  const ax = svgLayer(S6);
  const axLine = svg('line', { x1: AXL, y1: AY, x2: AXR, y2: AY, stroke: C.paper, 'stroke-width': 6, 'stroke-linecap': 'round' });
  const axHead = svg('path', { d: `M${AXR - 26} ${AY - 18} L${AXR} ${AY} L${AXR - 26} ${AY + 18}`, fill: 'none', stroke: C.paper, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  const win = svg('rect', { x: FX, y: AY - 110, width: 0, height: 110, fill: 'rgba(255,210,63,.22)' });
  const winEdge = svg('line', { x1: WX, y1: AY - 120, x2: WX, y2: AY + 10, stroke: C.sun, 'stroke-width': 5, 'stroke-dasharray': '12 10', opacity: 0 });
  const fTick = svg('line', { x1: FX, y1: AY - 120, x2: FX, y2: AY + 14, stroke: C.cyan, 'stroke-width': 6, 'stroke-linecap': 'round' });
  const fDot = svg('circle', { cx: FX, cy: AY - 150, r: 26, fill: C.cyan });
  ax.append(win, axLine, axHead, fTick, fDot, winEdge);
  gsap.set(ax, { autoAlpha: 0 }); tl.to(ax, { autoAlpha: 1, duration: 0.3 }, cue('d6:And#2') - 0.1);
  const lFlash = label(S6, 'FLASH', { x: FX, y: AY + 60, size: 48, color: C.cyan, cls: 't-mono' }); fx.in(tl, lFlash, cue('d6:And#2') + 0.05);
  tl.to(win, { attr: { width: WX - FX }, duration: 0.7, ease: 'power2.out' }, cue('d6:afterwards') - 0.1); tl.to(winEdge, { opacity: 1, duration: 0.3 }, cue('d6:afterwards') + 0.4);
  const l80 = label(S6, '80 ms', { x: (FX + WX) / 2 + 30, y: AY - 165, size: 56, color: C.sun, cls: 't-mono' });
  fx.in(tl, l80, cue('d6:eighty') - 0.1); ctx.sfx('ding', cue('d6:eighty'), { gain: 0.4 });
  const kAfter = keyPhrase(S6, 'What came *after*', { x: 1420, y: 820, size: 88 }); fx.in(tl, kAfter, cue('d6:depended') - 0.1);
  lobe.lookTo(tl, cue('d6:And#2'), -1, 0.6);
  fx.out(tl, S6, cue('d7') - 0.3, { y: 0 });

  // ================================================================ d7: postdiction
  const S7 = scene(world);
  const L7 = 220, R7 = 1700, Y7 = 600, F7 = 560, W7 = 1120;
  const a7 = svgLayer(S7);
  const win7 = svg('rect', { x: F7, y: Y7 - 150, width: 0, height: 150, rx: 6, fill: 'rgba(255,210,63,.18)' });
  a7.append(win7,
    svg('line', { x1: L7, y1: Y7, x2: R7, y2: Y7, stroke: C.paper, 'stroke-width': 6, 'stroke-linecap': 'round' }),
    svg('path', { d: `M${R7 - 26} ${Y7 - 18} L${R7} ${Y7} L${R7 - 26} ${Y7 + 18}`, fill: 'none', stroke: C.paper, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
    svg('line', { x1: F7, y1: Y7 - 150, x2: F7, y2: Y7 + 14, stroke: C.cyan, 'stroke-width': 6, 'stroke-linecap': 'round' }),
    svg('circle', { cx: F7, cy: Y7 - 190, r: 28, fill: C.cyan }));
  gsap.set(a7, { autoAlpha: 0 }); tl.to(a7, { autoAlpha: 1, duration: 0.3 }, cue('d7') - 0.15);
  const lF7 = label(S7, 'FLASH', { x: F7, y: Y7 + 60, size: 48, color: C.cyan, cls: 't-mono' }); fx.in(tl, lF7, cue('d7') - 0.05);
  tl.to(win7, { attr: { width: W7 - F7 }, duration: 1.0, ease: 'power2.out' }, cue('d7:waits') - 0.1);
  const lWait = label(S7, 'WAIT', { x: (F7 + W7) / 2, y: Y7 + 60, size: 48, color: C.sun, cls: 't-mono' }); fx.in(tl, lWait, cue('d7:waits'));
  const evs = [700, 840, 980].map((x, i) => { const c = svg('circle', { cx: x, cy: Y7 - 75, r: 18, fill: C.sun }); a7.appendChild(c); gsap.set(c, { svgOrigin: `${x} ${Y7 - 75}` }); return c; });
  evs.forEach((c, i) => fx.in(tl, c, cue('d7:collects') + i * 0.3, { from: 0.2, y: -40 }));
  evs.forEach((_, i) => ctx.sfx('tick', cue('d7:collects') + i * 0.3, { gain: 0.3, pitch: i * 2 }));
  const back7 = arrow(a7, W7 - 20, Y7 - 160, F7 + 40, Y7 - 200, { color: C.coral, width: 10, bend: 0.28 });
  gsap.set(back7, { autoAlpha: 0 }); tl.to(back7, { autoAlpha: 1, duration: 0.1 }, cue('d7:decides') - 0.1); fx.draw(tl, back7.path, cue('d7:decides') - 0.1, 0.5);
  gsap.set(back7.head, { opacity: 0 }); tl.to(back7.head, { opacity: 1, duration: 0.1 }, cue('d7:decides') + 0.35);
  const seen = svg('circle', { cx: F7, cy: Y7 - 190, r: 50, fill: 'none', stroke: C.coral, 'stroke-width': 8, opacity: 0 }); a7.appendChild(seen);
  tl.to(seen, { opacity: 1, duration: 0.2 }, cue('d7:saw') - 0.1);
  const lSeen = label(S7, 'SEEN', { x: F7 - 160, y: Y7 - 190, size: 48, color: C.coral, cls: 't-mono' }); fx.in(tl, lSeen, cue('d7:saw') - 0.05);
  ctx.sfx('swish', cue('d7:decides'), { gain: 0.4 });
  tl.to(lobe, { x: 1560, y: 250, scale: 0.6, duration: 0.6, ease: 'power3.inOut' }, cue('d7') - 0.3);
  lobe.lookTo(tl, cue('d7'), -0.8, 0.6); lobe.squint(tl, cue('d7:waits'), 0.7, 0.4); lobe.lookTo(tl, cue('d7:decides'), -1, 0.4);
  const kPost = keyPhrase(S7, '*Postdiction*', { x: 960, y: 850, size: 120 }); fx.in(tl, kPost, cue('d7:postdiction') - 0.15);
  ctx.sfx('ding', cue('d7:postdiction'), { gain: 0.45 });
  fx.out(tl, S7, cue('d8') - 0.3, { y: 0 });

  // ================================================================ d8: both ideas, "?"
  const S8 = scene(world);
  const mk = (x, title, color) => {
    const c = card(S8, { x, y: 470, w: 620, h: 500, fill: C.ink3, radius: 30, rim: 'rgba(120,140,255,.35)' });
    c.appendChild(el('div', 't-display abs', { left: 0, top: '30px', width: '620px', textAlign: 'center', fontSize: '84px', color }, title));
    const s = svgLayer(c, { w: 620, h: 500 }); return { c, s };
  };
  const P = mk(540, 'Predict', C.coral), Wt = mk(1380, 'Wait', C.coral);
  // mini PREDICT: a ring, the dot pushed ahead, the flash behind
  { const m = { x: 310, y: 300, r: 120 }; P.s.append(svg('circle', { cx: m.x, cy: m.y, r: m.r, fill: 'none', stroke: 'rgba(244,241,234,.14)', 'stroke-width': 4 }));
    const [ax_, ay_] = onRing(m.x, m.y, m.r, 100), [gx, gy] = onRing(m.x, m.y, m.r, 60), [fx_, fy] = onRing(m.x, m.y, m.r + 46, 60);
    P.s.append(svg('circle', { cx: gx, cy: gy, r: 18, fill: 'none', stroke: 'rgba(244,241,234,.5)', 'stroke-width': 4, 'stroke-dasharray': '8 6' }), svg('circle', { cx: ax_, cy: ay_, r: 20, fill: C.sun }), svg('circle', { cx: fx_, cy: fy, r: 20, fill: C.cyan }));
    arrowAlong(P.s, m, m.r - 40, 66, 96, C.sun, 7); crossSvg(P.s, m.x, m.y, { len: 30, w: 6 }); }
  // mini WAIT: an axis, the flash, the window, the arrow back
  { const y = 360; Wt.s.append(svg('rect', { x: 200, y: y - 90, width: 260, height: 90, fill: 'rgba(255,210,63,.2)' }), svg('line', { x1: 70, y1: y, x2: 560, y2: y, stroke: C.paper, 'stroke-width': 5, 'stroke-linecap': 'round' }),
      svg('line', { x1: 200, y1: y - 100, x2: 200, y2: y + 10, stroke: C.cyan, 'stroke-width': 5 }), svg('circle', { cx: 200, cy: y - 124, r: 18, fill: C.cyan }));
    const b = arrow(Wt.s, 450, y - 100, 236, y - 130, { color: C.coral, width: 7, bend: 0.3 }); b.head.setAttribute('stroke-width', 7); }
  fx.in(tl, P.c, cue('d8') - 0.15); fx.in(tl, Wt.c, cue('d8') + 0.05);
  ctx.sfx('swish', cue('d8') - 0.1, { gain: 0.4 });
  const qm = label(S8, '?', { x: 960, y: 470, size: 200, color: C.sun, cls: 't-display' }); fx.in(tl, qm, cue('d8:right') - 0.15);
  ctx.sfx('pop', cue('d8:right') - 0.1, { gain: 0.45 });
  tl.to(lobe, { x: 960, y: 820, scale: 0.55, duration: 0.6, ease: 'power3.inOut' }, cue('d8') - 0.3);
  lobe.lookTo(tl, cue('d8'), -1, -0.6); lobe.lookTo(tl, cue('d8:Scientists'), 1, -0.6); lobe.lookTo(tl, cue('d8:argue') + 0.3, -1, -0.6);
  const kBoth = keyPhrase(S8, 'Maybe *both*', { x: 960, y: 470, size: 96 }); fx.in(tl, kBoth, cue('d8:both') - 0.15);
  fx.out(tl, qm, cue('d8:both') - 0.2);
  tl.to(P.c, { opacity: 0.35, duration: 0.4 }, cue('d8:waiting') - 0.1);
  tl.to(Wt.c, { scale: 1.08, boxShadow: `0 34px 60px rgba(2,4,14,.5), 0 6px 0 rgba(2,4,14,.35), inset 0 0 0 6px ${C.sun}`, duration: 0.35, ease: 'back.out(2)' }, cue('d8:waiting') - 0.1);
  fx.out(tl, kBoth, cue('d8:waiting') - 0.2);
  lobe.lookTo(tl, cue('d8:waiting'), 1, -0.6); lobe.surprise(tl, cue('d8:catch'), 0.6);
  ctx.sfx('rise', cue('d8:waiting') - 0.1, { gain: 0.3 });
}

// A curved arrow along a ring between two angles (0 = 12 o'clock, clockwise positive), arrowhead at the end.
function arrowAlong(root, c, r, a0, a1, color, width = 9) {
  const [x0, y0] = onRing(c.x, c.y, r, a0), [x1, y1] = onRing(c.x, c.y, r, a1);
  const sweep = a1 > a0 ? 1 : 0;
  const path = svg('path', { d: `M${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${x1.toFixed(1)} ${y1.toFixed(1)}`, fill: 'none', stroke: color, 'stroke-width': width, 'stroke-linecap': 'round' });
  // tangent direction at the end
  const dir = sweep ? 1 : -1, ang = (a1 * D2R), tx = Math.cos(ang) * dir, ty = Math.sin(ang) * dir, L = width * 3.4;
  const nx = -ty, ny = tx;
  const head = svg('path', { d: `M${(x1 - tx * L + nx * L * 0.6).toFixed(1)} ${(y1 - ty * L + ny * L * 0.6).toFixed(1)} L${x1.toFixed(1)} ${y1.toFixed(1)} L${(x1 - tx * L - nx * L * 0.6).toFixed(1)} ${(y1 - ty * L - ny * L * 0.6).toFixed(1)}`, fill: 'none', stroke: color, 'stroke-width': width, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  const g = svg('g', {}, [path, head]); root.appendChild(g); g.path = path; g.head = head; return g;
}
