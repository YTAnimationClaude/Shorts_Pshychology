// Chapter 7: a color no one had seen (the 2025 Berkeley "olo" study, shown as it happened).
// o1 the cone sensitivity curves: reddish and greenish overlap, a beam of light always lights both. o2 the signal
// light never sends: greenish cones firing alone. o3 2025, UC Berkeley, a device aimed into an eye. o4 a patch of
// cones mapped one by one. o5 the eye jitters, a crosshair tracks it, a laser hits only the greenish cones. o6 five
// people, an EMPTY frame with "?" named OLO. o7 a saturation scale that ends at the screen's limit (marked NOT OLO),
// the "?" beyond it. o8 "? + white = ordinary light". o9 Lobe can't show it; a pixel is red, green and blue light.
// o10 the bridge: the brain shifts the balance between the cones itself.
// Olo is never shown as a color: research/13 section 1.
import { C, W, H, el, svg, clamp, prog, lerp, ease } from '/engine/js/core.js';
import { background, place, headline, label, keyPhrase, tag, Lobe, fx, svgLayer, canvas2d, figure, stamp, camera } from '/engine/js/kit.js';
import { CONE, cone, unknown } from './lib/olo.js';

// ---- cone sensitivity (schematic, normalised to a peak of 1; asymmetric Gaussians in nm)
const SENS = {
  S: (l) => Math.exp(-0.5 * ((l - 442) / (l < 442 ? 20 : 27)) ** 2),
  M: (l) => Math.exp(-0.5 * ((l - 538) / (l < 538 ? 46 : 38)) ** 2),
  L: (l) => Math.exp(-0.5 * ((l - 564) / (l < 564 ? 55 : 42)) ** 2),
};
const L0 = 400, L1 = 700, AX0 = 200, AX1 = 1260, BASE = 700, HGT = 400;
const lx = (l) => AX0 + (l - L0) / (L1 - L0) * (AX1 - AX0);
const ly = (v) => BASE - v * HGT;

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { fixed: 0 });
  const world = ctx.layer('world', 10), mosL = ctx.layer('mosaic', 12), lobeL = ctx.layer('lobe', 15), ui = ctx.layer('ui', 20);
  for (const l of [world, mosL, lobeL, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);

  // ------------------------------------------------------------ Lobe (enters at o2, idles, blinks)
  const lobe = Lobe(lobeL, { x: 1560, y: 470, size: 300 }); lobe.idle(ctx, { amp: 7 }); gsap.set(lobe, { autoAlpha: 0 });
  [13.4, 17.0, 22.6, 27.1, 31.5, 36.0, 41.8, 45.0, 49.3, 53.9, 57.5, 61.2, 64.4, 68.0, 72.0].forEach((b) => lobe.blink(tl, b));

  // ============================================================ o1: three cones, then their curves
  const o1 = cue('o1');
  const cones = ['L', 'M', 'S'].map((k, i) => cone(world, { x: 760 + i * 200, y: 470, size: 150, color: CONE[k] }));
  cones.forEach((c, i) => { fx.in(tl, c, cue('o1:three') - 0.2 + i * 0.1); ctx.sfx('pop', cue('o1:three') - 0.15 + i * 0.1, { gain: 0.4, pitch: i * 2 }); });
  const k3 = keyPhrase(world, '*3* kinds of cones', { x: 960, y: 760, size: 92 });
  fx.in(tl, k3, cue('o1:three') - 0.1); fx.out(tl, k3, cue('o1:catch') - 0.15);

  // the chart: axis, spectrum strip, three curves (draw on), a beam of light that sweeps
  const chart = svgLayer(world);
  gsap.set(chart, { autoAlpha: 0 });
  const defs = svg('defs');
  const grad = svg('linearGradient', { id: 'spec7', x1: 0, x2: 1, y1: 0, y2: 0 });
  [[400, '#5B2BB8'], [440, '#2B3BFF'], [480, '#1499F0'], [500, '#14C8D6'], [520, '#2FD04A'], [560, '#B8E62A'], [580, '#F2E02A'], [600, '#FF9A1F'], [640, '#FF3A1F'], [700, '#A01414']]
    .forEach(([l, c]) => grad.appendChild(svg('stop', { offset: ((l - L0) / (L1 - L0)).toFixed(3), 'stop-color': c })));
  defs.appendChild(grad); chart.appendChild(defs);
  chart.appendChild(svg('rect', { x: AX0, y: BASE + 18, width: AX1 - AX0, height: 34, rx: 10, fill: 'url(#spec7)' }));
  chart.appendChild(svg('path', { d: `M${AX0} ${BASE} H${AX1}`, stroke: C.line, 'stroke-width': 6, 'stroke-linecap': 'round' }));
  const curve = (k) => { let d = ''; for (let l = L0; l <= L1; l += 3) d += (d ? ' L' : 'M') + lx(l).toFixed(1) + ' ' + ly(SENS[k](l)).toFixed(1); return d; };
  const curves = {};
  for (const k of ['S', 'M', 'L']) {
    const d = curve(k);
    const fill = svg('path', { d: `${d} L${AX1} ${BASE} L${AX0} ${BASE} Z`, fill: CONE[k], opacity: 0 });
    const line = svg('path', { d, fill: 'none', stroke: CONE[k], 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    chart.append(fill, line); curves[k] = { fill, line };
  }
  const wl = label(world, 'Wavelength', { x: lx(550), y: BASE + 100, size: 48, color: C.mute }); gsap.set(wl, { autoAlpha: 0 });
  const catchAt = cue('o1:catch') - 0.2;
  tl.to(chart, { autoAlpha: 1, duration: 0.3 }, catchAt); fx.fadeIn(tl, wl, catchAt + 0.1, 0.3);
  // the three cones become the curves' markers, above their peaks
  const PEAK = { L: [lx(572), ly(1) - 74], M: [lx(530), ly(1) - 74], S: [lx(442), ly(1) - 74] };
  ['L', 'M', 'S'].forEach((k, i) => tl.to(cones[i], { x: PEAK[k][0], y: PEAK[k][1], scale: 0.5, duration: 0.6, ease: 'power3.inOut' }, catchAt + i * 0.05));
  ctx.sfx('whoosh', catchAt, { gain: 0.4 });
  const drawCurve = (k, at) => { fx.draw(tl, curves[k].line, at, 0.6); tl.to(curves[k].fill, { opacity: 0.22, duration: 0.5 }, at + 0.3); };
  drawCurve('S', catchAt + 0.4); drawCurve('L', cue('o1:reddish') - 0.15); drawCurve('M', cue('o1:greenish') - 0.15);
  ctx.sfx('swish', cue('o1:reddish') - 0.1, { gain: 0.3 }); ctx.sfx('swish', cue('o1:greenish') - 0.1, { gain: 0.3, pitch: 3 });

  // beam + two meters
  const beam = svg('g', {}); chart.appendChild(beam);
  const beamR = svg('rect', { x: -14, y: 250, width: 28, height: BASE - 250, rx: 14, fill: 'rgba(244,241,234,.22)' });
  const beamC = svg('rect', { x: -4, y: 250, width: 8, height: BASE - 250, rx: 4, fill: C.paper });
  const hitL = svg('circle', { r: 17, fill: CONE.L, stroke: C.paper, 'stroke-width': 6 }), hitM = svg('circle', { r: 17, fill: CONE.M, stroke: C.paper, 'stroke-width': 6 });
  beam.append(beamR, beamC, hitM, hitL); gsap.set(beam, { autoAlpha: 0 });
  const meters = svgLayer(world); gsap.set(meters, { autoAlpha: 0 });
  const MX = [1480, 1680], MTOP = 300, MBOT = 690;
  const mBars = ['L', 'M'].map((k, i) => {
    meters.appendChild(svg('rect', { x: MX[i] - 50, y: MTOP, width: 100, height: MBOT - MTOP, rx: 22, fill: C.ink3 }));
    const b = svg('rect', { x: MX[i] - 50, y: MBOT, width: 100, height: 0, rx: 22, fill: CONE[k] }); meters.appendChild(b); return b;
  });
  const mlab = [label(world, 'Reddish', { x: MX[0], y: MBOT + 56, size: 48, color: C.cyan }), label(world, 'Greenish', { x: MX[1], y: MBOT + 56, size: 48, color: C.cyan })];
  mlab.forEach((m) => gsap.set(m, { autoAlpha: 0 }));
  const bIn = cue('o1:respond') - 0.25, bS = cue('o1:respond'), bE = cue('o2') - 0.2;
  tl.to(beam, { autoAlpha: 1, duration: 0.25 }, bIn); tl.to(meters, { autoAlpha: 1, duration: 0.25 }, bIn);
  mlab.forEach((m) => fx.fadeIn(tl, m, bIn, 0.25));
  ctx.sfx('rise', bIn, { gain: 0.25 });
  const beamL = (t) => { const u = prog(t, bS, bE); return 478 + 170 * (0.5 - 0.5 * Math.cos(Math.PI * 2 * u * 1.0)) * 1; };
  ctx.onFrame((t) => {
    if (t < bIn - 0.05 || t > cue('o2') + 0.4) return;
    const l = beamL(t), x = lx(l);
    beam.setAttribute('transform', `translate(${x.toFixed(1)} 0)`);
    const vL = SENS.L(l), vM = SENS.M(l);
    hitL.setAttribute('cy', ly(vL).toFixed(1)); hitM.setAttribute('cy', ly(vM).toFixed(1));
    [vL, vM].forEach((v, i) => { const hh = (MBOT - MTOP) * v; mBars[i].setAttribute('y', (MBOT - hh).toFixed(1)); mBars[i].setAttribute('height', hh.toFixed(1)); });
  });
  const never = keyPhrase(world, 'Never *alone*', { x: 960, y: 905, size: 88 });
  fx.in(tl, never, cue('o1:nothing') - 0.1); fx.out(tl, never, cue('o2') - 0.25);
  // o1 out
  const o1out = cue('o2') - 0.25;
  [chart, meters, wl, ...mlab].forEach((n) => tl.to(n, { autoAlpha: 0, duration: 0.25 }, o1out));

  // ============================================================ o2: greenish cones, firing alone
  const o2 = cue('o2');
  const CX2 = [520, 760, 1000];
  ['L', 'M', 'S'].forEach((k, i) => tl.to(cones[i], { x: CX2[i], y: 500, scale: 1.2, duration: 0.6, ease: 'power3.inOut' }, o2 - 0.25));
  fx.in(tl, lobe, cue('o2:brain') - 0.2); lobe.lookTo(tl, cue('o2:brain'), -0.9, 0.1);
  ctx.sfx('pop', cue('o2:brain') - 0.15, { gain: 0.4 });
  // the wire from the cones to Lobe and its pulses
  const wire = svgLayer(world); world.insertBefore(wire, world.firstChild);
  const wPath = svg('path', { d: 'M1000 630 C1100 720 1260 700 1400 560', fill: 'none', stroke: C.line, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-dasharray': '2 18' });
  const wPath2 = svg('path', { d: 'M760 640 C900 780 1200 760 1400 580', fill: 'none', stroke: C.line, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-dasharray': '2 18' });
  const wPath3 = svg('path', { d: 'M520 640 C700 840 1150 820 1400 600', fill: 'none', stroke: C.line, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-dasharray': '2 18' });
  wire.append(wPath3, wPath2, wPath); gsap.set(wire, { autoAlpha: 0 });
  tl.to(wire, { autoAlpha: 1, duration: 0.3 }, cue('o2:signal') - 0.15);
  const pulse = svg('circle', { r: 16, fill: CONE.M }); wire.appendChild(pulse); gsap.set(pulse, { autoAlpha: 0 });
  // light: reddish + greenish glow together, then the light goes and greenish glows alone
  const lightAt = cue('o2:ordinary') - 0.1;
  const rays = svgLayer(world); gsap.set(rays, { autoAlpha: 0 }); world.insertBefore(rays, cones[0]);
  rays.appendChild(svg('path', { d: 'M190 250 L1090 330 L1090 640 L430 660 Z', fill: 'rgba(244,241,234,.09)' }));
  rays.appendChild(svg('circle', { cx: 190, cy: 260, r: 70, fill: 'rgba(244,241,234,.18)' }));
  rays.appendChild(svg('circle', { cx: 190, cy: 260, r: 44, fill: C.paper }));
  tl.to(rays, { autoAlpha: 1, duration: 0.3 }, lightAt);
  tl.to([cones[0].glow, cones[1].glow], { autoAlpha: 0.9, duration: 0.3 }, lightAt + 0.15);
  tl.to(cones[2].glow, { autoAlpha: 0.25, duration: 0.3 }, lightAt + 0.15);
  const nevS = keyPhrase(world, 'Never *sent*', { x: 760, y: 900, size: 88 });
  fx.in(tl, nevS, cue('o2:never') - 0.15); fx.out(tl, nevS, cue('o2:greenish') - 0.45);
  const xMark = svgLayer(world); gsap.set(xMark, { autoAlpha: 0 });
  xMark.appendChild(svg('path', { d: 'M150 220 L230 300 M230 220 L150 300', stroke: C.coral, 'stroke-width': 16, 'stroke-linecap': 'round' }));
  tl.fromTo(xMark, { autoAlpha: 0, scale: 1.5, transformOrigin: '190px 260px' }, { autoAlpha: 1, scale: 1, duration: 0.25, ease: 'back.out(2)', immediateRender: false }, cue('o2:never') - 0.05);
  ctx.sfx('thud', cue('o2:never'), { gain: 0.35 });
  const aloneAt = cue('o2:greenish') - 0.2;
  tl.to([rays, xMark], { autoAlpha: 0, duration: 0.3 }, aloneAt - 0.2);
  tl.to([cones[0].glow, cones[2].glow], { autoAlpha: 0, duration: 0.3 }, aloneAt);
  tl.to([cones[0], cones[2]], { opacity: 0.3, duration: 0.3 }, aloneAt);
  tl.to(cones[1].glow, { autoAlpha: 1, scale: 1.15, duration: 0.35 }, aloneAt);
  tl.to(cones[1], { scale: 1.35, duration: 0.35, ease: 'back.out(2)' }, aloneAt);
  tl.to([wPath3, wPath], { opacity: 0.25, duration: 0.3 }, aloneAt);
  tl.to(wPath2, { attr: { stroke: CONE.M }, duration: 0.3 }, aloneAt);
  ctx.sfx('shimmer', aloneAt + 0.1, { gain: 0.35 });
  const P2 = wPath2;
  ctx.onFrame((t) => {
    const a = aloneAt + 0.3, b = cue('o3') - 0.2;
    if (t < a || t > b) { pulse.setAttribute('opacity', 0); return; }
    const u = ((t - a) / 0.7) % 1, len = P2.getTotalLength(), p = P2.getPointAtLength(u * len);
    pulse.setAttribute('cx', p.x.toFixed(1)); pulse.setAttribute('cy', p.y.toFixed(1)); pulse.setAttribute('opacity', Math.min(1, (1 - u) * 3).toFixed(2));
  });
  gsap.set(pulse, { autoAlpha: 1 });
  const gAlone = keyPhrase(world, 'Greenish, *alone*', { x: 760, y: 900, size: 92 });
  fx.in(tl, gAlone, cue('o2:greenish') - 0.05); fx.out(tl, gAlone, cue('o3') - 0.25);
  lobe.lookTo(tl, cue('o2:greenish'), -0.9, 0.4); lobe.surprise(tl, cue('o2:alone'), 0.6);
  const o2out = cue('o3') - 0.3;
  [...cones, wire].forEach((n) => fx.out(tl, n, o2out));

  // ============================================================ o3: 2025, UC Berkeley, the device and the eye
  const o3 = cue('o3');
  const study = tag(ui, 'A real study'); fx.fadeIn(tl, study, o3 - 0.1, 0.4); fx.fadeOut(tl, study, cue('o9') - 0.3, 0.3);
  tl.to(lobe, { x: 1740, y: 880, scale: 0.6, duration: 0.6, ease: 'power3.inOut' }, o3 - 0.3);
  lobe.lookTo(tl, o3, -0.9, -0.6);
  const yr = headline(world, '*2025*', { x: 520, y: 330, size: 210, width: 700 });
  fx.in(tl, yr, cue('o3:twenty') - 0.2); ctx.sfx('pop', cue('o3:twenty') - 0.15, { gain: 0.45 });
  const ucb = label(world, 'UC BERKELEY', { x: 520, y: 480, size: 76, color: C.cyan, cls: 't-display' });
  fx.in(tl, ucb, cue('o3:University') - 0.15);
  const team = [0, 1, 2].map((i) => figure(world, { x: 400 + i * 120, y: 700, size: 150, color: '#A3EFFF' }));
  team.forEach((f, i) => { fx.in(tl, f, cue('o3:team') - 0.2 + i * 0.08); });
  ctx.sfx('pop', cue('o3:team') - 0.15, { gain: 0.35, pitch: 3 });
  // the eye (side view) and the device: a camera zooms into a patch at the back of the eye at o4
  const eyeL = el('div', 'layer'); world.appendChild(eyeL); const eyeCam = camera(eyeL);
  const es = svgLayer(eyeL);
  const EX = 1330, EY = 470, ER = 230;
  const dev = svg('g', {});
  dev.append(svg('rect', { x: 910, y: 405, width: 150, height: 130, rx: 24, fill: C.ink3 }), svg('rect', { x: 1050, y: 440, width: 40, height: 60, rx: 10, fill: '#2A3468' }),
    svg('circle', { cx: 960, cy: 470, r: 22, fill: '#0A0F24' }), svg('path', { d: 'M922 420 H1040', stroke: 'rgba(120,140,255,.35)', 'stroke-width': 5, 'stroke-linecap': 'round' }));
  const eyeG = svg('g', {});
  eyeG.append(
    svg('ellipse', { cx: EX + 10, cy: EY + ER + 14, rx: ER * 0.8, ry: 14, fill: 'rgba(3,5,16,.4)' }),
    svg('circle', { cx: EX, cy: EY, r: ER, fill: '#E9E3D6' }),
    svg('path', { d: `M${EX + ER * Math.cos(-1.2)} ${EY + ER * Math.sin(-1.2)} A${ER} ${ER} 0 0 1 ${EX + ER * Math.cos(1.2)} ${EY + ER * Math.sin(1.2)}`, fill: 'none', stroke: CONE.L, 'stroke-width': 18, 'stroke-linecap': 'round' }),
    svg('path', { d: `M${EX + ER * Math.cos(2.4)} ${EY + ER * Math.sin(2.4)} A${ER} ${ER} 0 0 1 ${EX + ER * Math.cos(3.88)} ${EY + ER * Math.sin(3.88)}`, fill: 'none', stroke: C.cyan, 'stroke-width': 22, 'stroke-linecap': 'round' }),
    svg('ellipse', { cx: EX - ER + 46, cy: EY, rx: 22, ry: 62, fill: '#A3EFFF', opacity: 0.85 }),
    svg('path', { d: `M${EX + ER - 10} ${EY + 20} C${EX + ER + 40} ${EY + 50} ${EX + ER + 60} ${EY + 110} ${EX + ER + 90} ${EY + 160}`, fill: 'none', stroke: '#E9E3D6', 'stroke-width': 34, 'stroke-linecap': 'round' }),
    svg('circle', { cx: EX - 70, cy: EY - 80, r: 34, fill: 'rgba(255,255,255,.35)' }));
  const laser = svg('path', { d: `M1090 470 L${EX + ER - 14} ${EY}`, stroke: C.sun, 'stroke-width': 8, 'stroke-linecap': 'round', fill: 'none' });
  const patch = svg('rect', { x: EX + ER - 30, y: EY - 22, width: 44, height: 44, rx: 6, fill: 'none', stroke: C.sun, 'stroke-width': 7 });
  es.append(eyeG, dev, laser, patch);
  gsap.set([eyeG, dev], { autoAlpha: 0 }); gsap.set(patch, { autoAlpha: 0 });
  tl.to(eyeG, { autoAlpha: 1, duration: 0.35 }, cue('o3:California') - 0.2);
  tl.to(dev, { autoAlpha: 1, duration: 0.35 }, cue('o3:Berkeley') - 0.1);
  fx.draw(tl, laser, cue('o3:sent') - 0.1, 0.45);
  ctx.sfx('whoosh', cue('o3:sent') - 0.05, { gain: 0.4, pitch: 4 });
  lobe.lookTo(tl, cue('o3:California'), -0.5, -0.5);

  // ============================================================ o4: map the cones one by one
  const o4 = cue('o4');
  const patchAt = cue('o4:patch') - 0.15;
  tl.to(patch, { autoAlpha: 1, duration: 0.2 }, patchAt);
  tl.fromTo(patch, { attr: { 'stroke-width': 14 } }, { attr: { 'stroke-width': 7 }, duration: 0.4, immediateRender: false }, patchAt);
  ctx.sfx('tick', patchAt + 0.05, { gain: 0.4 });
  [yr, ucb, ...team].forEach((n) => fx.out(tl, n, o4 - 0.15));
  const zoomAt = cue('o4:eye') - 0.35;
  eyeCam.to(tl, zoomAt, { x: EX + ER - 8, y: EY, scale: 9 }, 0.9, 'power3.in');
  tl.to(eyeL, { autoAlpha: 0, duration: 0.3 }, zoomAt + 0.6);
  ctx.sfx('whoosh', zoomAt + 0.1, { gain: 0.5 });

  // the mosaic (canvas): a patch of ~200 cones, classified one by one, jittering with the eye, laser on greenish only
  const R = ctx.rng('mosaic');
  const MCX = 960, MCY = 470, MR = 340, SP = 48, CR = 19;
  const cells = [];
  for (let row = -10; row <= 10; row++) for (let col = -10; col <= 10; col++) {
    const x = col * SP + (row & 1 ? SP / 2 : 0) + (R() - 0.5) * 8, y = row * SP * 0.866 + (R() - 0.5) * 8;
    if (Math.hypot(x, y) > MR) continue;
    const u = R(); const k = u < 0.56 ? 'L' : u < 0.9 ? 'M' : 'S';
    cells.push({ x, y, k, ord: x + R() * 70, r: CR * (0.9 + R() * 0.2) });
  }
  const order = cells.slice().sort((a, b) => a.ord - b.ord); order.forEach((c, i) => { c.i = i; });
  const greens = cells.filter((c) => c.k === 'M');
  const seq = []; { let last = -1; for (let i = 0; i < 60; i++) { let j; do { j = Math.floor(R() * greens.length); } while (j === last || Math.hypot(greens[j].x - (greens[last] || { x: 1e4 }).x, greens[j].y - (greens[last] || { y: 1e4 }).y) < 120); seq.push(j); last = j; } }
  const { g: mg } = canvas2d(mosL);
  const FILL = { L: CONE.L, M: CONE.M, S: CONE.S }, UNK = '#3A4374';
  const mIn0 = zoomAt + 0.45, mIn1 = zoomAt + 1.2;
  const cls0 = cue('o4:one') - 0.35, cls1 = cue('o4:kind') + 0.1;
  const jit0 = cue('o5:tracking') - 0.3, mOut = cue('o6') - 0.6;
  const las0 = cue('o5:laser') - 0.1, dim0 = cue('o5:just') - 0.15, HOP = 0.36;
  const jit = (t) => [16 * (0.6 * Math.sin(2.1 * t) + 0.4 * Math.sin(5.3 * t + 1)) + 7 * Math.sin(11 * t + 2), 14 * (0.6 * Math.cos(1.7 * t + 0.5) + 0.4 * Math.sin(4.1 * t + 2)) + 6 * Math.sin(9.3 * t)];
  ctx.onFrame((t) => {
    mg.clearRect(0, 0, W, H);
    const a = prog(t, mIn0, mIn1) * (1 - prog(t, mOut, mOut + 0.3));
    if (a <= 0) return;
    const sc = lerp(0.25, 1, ease.outCubic(prog(t, mIn0, mIn1 + 0.2)));
    const env = prog(t, jit0, jit0 + 0.5);
    const [jx, jy] = jit(t).map((v) => v * env);
    const nCls = Math.floor(prog(t, cls0, cls1) * cells.length);
    const dim = prog(t, dim0, dim0 + 0.4);
    const lasOn = t >= las0 && t < mOut;
    const hopK = Math.floor((t - las0) / HOP), hopU = ((t - las0) / HOP) - hopK;
    const tgt = lasOn ? greens[seq[hopK % seq.length]] : null;
    mg.save(); mg.globalAlpha = a; mg.translate(MCX + jx, MCY + jy); mg.scale(sc, sc);
    mg.fillStyle = '#121A40'; mg.beginPath(); mg.arc(0, 0, MR + 34, 0, Math.PI * 2); mg.fill();
    for (const c of cells) {
      const known = c.i < nCls;
      let col = known ? FILL[c.k] : UNK;
      mg.globalAlpha = a * (known && c.k !== 'M' ? 1 - 0.62 * dim : 1);
      mg.fillStyle = col; mg.beginPath(); mg.arc(c.x, c.y, c.r, 0, Math.PI * 2); mg.fill();
      mg.fillStyle = 'rgba(255,255,255,.28)'; mg.beginPath(); mg.arc(c.x - c.r * 0.3, c.y - c.r * 0.3, c.r * 0.32, 0, Math.PI * 2); mg.fill();
    }
    mg.globalAlpha = a;
    // the classifier: a sun ring on the cone being mapped
    if (nCls > 0 && nCls < cells.length) { const c = order[nCls]; mg.strokeStyle = C.sun; mg.lineWidth = 7; mg.beginPath(); mg.arc(c.x, c.y, c.r + 12, 0, Math.PI * 2); mg.stroke(); }
    if (tgt) {
      mg.fillStyle = '#B8F5C4'; mg.beginPath(); mg.arc(tgt.x, tgt.y, tgt.r, 0, Math.PI * 2); mg.fill();
      mg.strokeStyle = C.sun; mg.lineWidth = 6; mg.globalAlpha = a * (1 - hopU * 0.7); mg.beginPath(); mg.arc(tgt.x, tgt.y, tgt.r + 8 + hopU * 18, 0, Math.PI * 2); mg.stroke();
      mg.globalAlpha = a;
    }
    mg.restore();
    // the tracking crosshair follows the eye (a hair behind it)
    const ce = prog(t, jit0 + 0.1, jit0 + 0.4) * a;
    if (ce > 0) {
      const [kx, ky] = jit(t - 0.05).map((v) => v * env);
      const x = MCX + kx, y = MCY + ky;
      mg.save(); mg.globalAlpha = ce; mg.strokeStyle = C.cyan; mg.lineWidth = 6; mg.lineCap = 'round';
      mg.beginPath(); mg.arc(x, y, 70, 0, Math.PI * 2); mg.stroke();
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { mg.beginPath(); mg.moveTo(x + dx * 40, y + dy * 40); mg.lineTo(x + dx * 110, y + dy * 110); mg.stroke(); }
      mg.restore();
    }
    // the laser: a thin beam from the device (top right) onto the target cone
    if (tgt) {
      const x = MCX + jx + tgt.x * sc, y = MCY + jy + tgt.y * sc;
      mg.save(); mg.globalAlpha = a; mg.lineCap = 'round';
      mg.strokeStyle = 'rgba(255,210,63,.28)'; mg.lineWidth = 22; mg.beginPath(); mg.moveTo(1880, -20); mg.lineTo(x, y); mg.stroke();
      mg.strokeStyle = C.sun; mg.lineWidth = 7; mg.beginPath(); mg.moveTo(1880, -20); mg.lineTo(x, y); mg.stroke();
      mg.restore();
    }
  });
  ctx.sfx('shimmer', mIn0, { gain: 0.3 });
  const one = keyPhrase(world, 'One by *one*', { x: 960, y: 905, size: 92 });
  fx.in(tl, one, cue('o4:one') - 0.15); fx.out(tl, one, cue('o5') - 0.2);
  for (let i = 0; i < 8; i++) ctx.sfx('tick', cls0 + 0.1 + i * (cls1 - cls0) / 8, { gain: 0.22, pitch: i % 4 });
  lobe.lookTo(tl, o4, -1, -0.8);

  // ============================================================ o5: track the eye, laser the greenish cones
  const track = keyPhrase(world, 'Tracking the *eye*', { x: 960, y: 905, size: 92 });
  fx.in(tl, track, cue('o5:tracking') - 0.15); fx.out(tl, track, cue('o5:laser') - 0.2);
  const onlyG = keyPhrase(world, 'Only the *greenish*', { x: 960, y: 905, size: 92 });
  fx.in(tl, onlyG, cue('o5:just') - 0.15); fx.out(tl, onlyG, cue('o6') - 0.25);
  ctx.sfx('rise', las0 - 0.1, { gain: 0.3 });
  for (let k = 0; las0 + k * HOP < mOut; k++) ctx.sfx('tick', las0 + k * HOP, { gain: 0.16, pitch: 8 + (k % 3) });

  // ============================================================ o6: five people, a color unlike any: OLO (an empty frame)
  const o6 = cue('o6');
  const five = [0, 1, 2, 3, 4].map((i) => figure(world, { x: 560 + i * 200, y: 720, size: 190, color: C.paper }));
  five.forEach((f, i) => { fx.in(tl, f, cue('o6:Five') - 0.2 + i * 0.07, { dur: 0.3 }); ctx.sfx('pop', cue('o6:Five') - 0.15 + i * 0.07, { gain: 0.3, pitch: i }); });
  const k5 = keyPhrase(world, '*5* people', { x: 960, y: 905, size: 92 });
  fx.in(tl, k5, cue('o6:Five') - 0.1); fx.out(tl, k5, cue('o6:They') - 0.15);
  const q = unknown(world, { x: 960, y: 360, w: 340, h: 250, size: 170 });
  fx.in(tl, q, cue('o6:color') - 0.2); ctx.sfx('pop', cue('o6:color') - 0.15, { gain: 0.45, pitch: 5 });
  const unlike = keyPhrase(world, 'Unlike *any*', { x: 960, y: 905, size: 92 });
  fx.in(tl, unlike, cue('o6:unlike') - 0.15); fx.out(tl, unlike, cue('o6:named') - 0.2);
  const olo = label(world, 'OLO', { x: 960, y: 170, size: 110, color: C.sun, cls: 't-display' });
  fx.in(tl, olo, cue('o6:olo') - 0.15); ctx.sfx('ding', cue('o6:olo') - 0.05, { gain: 0.45 });
  five.forEach((f, i) => tl.to(f, { y: 700, duration: 0.15, yoyo: true, repeat: 1, ease: 'power2.out' }, cue('o6:reported') - 0.1 + i * 0.06));
  lobe.lookTo(tl, o6, -1, -0.4); lobe.lookTo(tl, cue('o6:olo'), -1, -0.9); lobe.surprise(tl, cue('o6:olo'), 0.5);

  // ============================================================ o7: a blue-green past the screen's limit
  const o7 = cue('o7');
  five.forEach((f, i) => fx.out(tl, f, o7 - 0.25 + i * 0.03));
  // the frame and its name move right, a saturation scale grows from the left and stops at the screen's limit
  tl.to(q, { x: 1500, y: 470, duration: 0.7, ease: 'power3.inOut' }, o7 - 0.2);
  tl.to(olo, { x: 1500, y: 280, duration: 0.7, ease: 'power3.inOut' }, o7 - 0.2);
  const scale = el('div', '', { width: '880px', height: '140px', borderRadius: '30px', background: 'linear-gradient(90deg, #8A9694 0%, #5FB8A8 45%, #00F0C8 100%)', boxShadow: '0 24px 44px rgba(2,4,14,.45)' });
  world.appendChild(scale); place(scale, 640, 470); gsap.set(scale, { autoAlpha: 0, scaleX: 0, transformOrigin: '0% 50%' });
  tl.to(scale, { autoAlpha: 1, scaleX: 1, duration: 0.8, ease: 'power3.out' }, cue('o7:described') - 0.2);
  ctx.sfx('swish', cue('o7:described') - 0.15, { gain: 0.35 });
  const satL = label(world, 'Saturation →', { x: 640, y: 335, size: 52, color: C.mute });
  fx.in(tl, satL, cue('o7:described'));
  const limit = svgLayer(world); gsap.set(limit, { autoAlpha: 0 });
  limit.appendChild(svg('path', { d: 'M1080 380 V560', stroke: C.paper, 'stroke-width': 8, 'stroke-linecap': 'round' }));
  const arr = svg('path', { d: 'M1110 470 H1290', stroke: C.sun, 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-dasharray': '4 22' });
  const arrH = svg('path', { d: 'M1270 446 L1300 470 L1270 494', stroke: C.sun, 'stroke-width': 10, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  limit.append(arr, arrH);
  tl.to(limit, { autoAlpha: 1, duration: 0.3 }, cue('o7:blue-green') - 0.1);
  const notOlo = stamp(world, 'NOT OLO', { x: 960, y: 640, size: 64, color: C.coral, rotate: -6 });
  fx.stamp(tl, notOlo, cue('o7:blue-green') + 0.15); ctx.sfx('thud', cue('o7:blue-green') + 0.3, { gain: 0.35 });
  const unpre = keyPhrase(world, '*Unprecedented* saturation', { x: 960, y: 880, size: 84 });
  fx.in(tl, unpre, cue('o7:unprecedented') - 0.15); fx.out(tl, unpre, cue('o8') - 0.2);
  tl.to(q, { scale: 1.08, duration: 0.3, yoyo: true, repeat: 1, ease: 'sine.inOut' }, cue('o7:saturation') - 0.1);
  lobe.lookTo(tl, o7, -0.9, -0.6); lobe.lookTo(tl, cue('o7:unprecedented'), -0.4, -0.8);
  const o7out = cue('o8') - 0.2;
  [scale, satL, limit, notOlo].forEach((n) => fx.out(tl, n, o7out));

  // ============================================================ o8: ? + white = ordinary light
  const o8 = cue('o8');
  const EQY = 470;
  tl.to(q, { x: 330, y: EQY, scale: 0.85, duration: 0.7, ease: 'power3.inOut' }, o8 - 0.1);
  tl.to(olo, { x: 330, y: EQY - 190, scale: 0.8, duration: 0.7, ease: 'power3.inOut' }, o8 - 0.1);
  const ord = el('div', '', { width: '260px', height: '220px', borderRadius: '28px', background: '#6CCFBF', boxShadow: '0 24px 44px rgba(2,4,14,.45), inset 3px 3px 0 rgba(255,255,255,.35)' });
  world.appendChild(ord); place(ord, 1480, EQY);
  const ordL = label(world, 'Ordinary light', { x: 1480, y: EQY + 175, size: 52, color: C.cyan });
  fx.in(tl, ord, cue('o8:match') - 0.15); fx.in(tl, ordL, cue('o8:ordinary') - 0.15);
  ctx.sfx('pop', cue('o8:match') - 0.1, { gain: 0.4 });
  const sign = (kind, color) => { const s = svgLayer(world); s.append(svg('path', { d: `M1090 ${EQY - 26} H1190 M1090 ${EQY + 26} H1190` + (kind === 'neq' ? ` M1160 ${EQY - 70} L1120 ${EQY + 70}` : ''), stroke: color, 'stroke-width': 18, 'stroke-linecap': 'round', fill: 'none' })); s.classList.add('abs'); gsap.set(s, { transformOrigin: `1140px ${EQY}px` }); return s; };
  const neq = sign('neq', C.coral);
  fx.in(tl, neq, cue('o8:match') + 0.1);
  const plus = svgLayer(world); plus.appendChild(svg('path', { d: `M590 ${EQY - 44} V${EQY + 44} M546 ${EQY} H634`, stroke: C.paper, 'stroke-width': 18, 'stroke-linecap': 'round' })); gsap.set(plus, { transformOrigin: `590px ${EQY}px` });
  const white = el('div', '', { width: '220px', height: '220px', borderRadius: '28px', background: '#FFFFFF', boxShadow: '0 24px 44px rgba(2,4,14,.45)' });
  world.appendChild(white); place(white, 840, EQY);
  const whiteL = label(world, 'White', { x: 840, y: EQY + 175, size: 52, color: C.mute });
  const washAt = cue('o8:wash') - 0.15;
  fx.in(tl, plus, washAt); fx.in(tl, white, washAt + 0.1); fx.in(tl, whiteL, cue('o8:white') - 0.15);
  ctx.sfx('pop', washAt + 0.1, { gain: 0.4, pitch: 3 });
  const eq = sign('eq', C.mint); gsap.set(eq, { autoAlpha: 0 });
  const eqAt = cue('o8:white') + 0.1;
  tl.to(neq, { autoAlpha: 0, duration: 0.15 }, eqAt); fx.in(tl, eq, eqAt); ctx.sfx('ding', eqAt + 0.05, { gain: 0.4 });
  const wash = keyPhrase(world, 'Wash it *out*', { x: 960, y: 880, size: 92 });
  fx.in(tl, wash, cue('o8:wash') - 0.1); fx.out(tl, wash, cue('o9') - 0.2);
  lobe.lookTo(tl, o8, -1, -0.5); lobe.lookTo(tl, cue('o8:white'), -0.6, -0.5);
  const o8out = cue('o9') - 0.25;
  [q, olo, ord, ordL, plus, white, whiteL, eq].forEach((n) => fx.out(tl, n, o8out));

  // ============================================================ o9: I can't show you olo; a pixel is red, green, blue light
  const o9 = cue('o9');
  tl.to(lobe, { x: 560, y: 470, scale: 1.3, duration: 0.7, ease: 'power3.inOut' }, o9 - 0.3);
  lobe.lookTo(tl, o9 + 0.2, 0, 0.05);
  tl.to(lobe, { rotation: -8, duration: 0.18, ease: 'power2.inOut' }, cue("o9:can't")).to(lobe, { rotation: 7, duration: 0.22, ease: 'power2.inOut' }, '>').to(lobe, { rotation: -4, duration: 0.2, ease: 'power2.inOut' }, '>').to(lobe, { rotation: 0, duration: 0.2, ease: 'power2.inOut' }, '>');
  const noScreen = keyPhrase(world, 'No screen *can*', { x: 560, y: 830, size: 92 });
  fx.in(tl, noScreen, cue('o9:No') - 0.15); fx.out(tl, noScreen, cue('o9:ordinary') - 0.2);
  ctx.sfx('pop', cue('o9:No') - 0.1, { gain: 0.4 });
  // one pixel, magnified: three subpixels
  const px = el('div', '', { width: '480px', height: '480px', borderRadius: '34px', background: C.ink2, boxShadow: '0 30px 54px rgba(2,4,14,.5), inset 3px 3px 0 rgba(120,140,255,.3)' });
  world.appendChild(px); place(px, 1340, 450);
  const SUB = ['#FF3B30', '#3CE060', '#3A6BFF'];
  const subs = SUB.map((c, i) => { const s = el('div', 'abs', { left: 54 + i * 132 + 'px', top: '54px', width: '108px', height: '372px', borderRadius: '20px', background: c, opacity: 0.25 }); px.appendChild(s); return s; });
  const pxL = label(world, '1 PIXEL', { x: 1340, y: 160, size: 52, color: C.cyan, cls: 't-mono' });
  fx.in(tl, px, cue('o9:pixel') - 0.25); fx.in(tl, pxL, cue('o9:pixel') - 0.15);
  ctx.sfx('swish', cue('o9:pixel') - 0.2, { gain: 0.35 });
  ['red', 'green', 'blue'].forEach((w, i) => { const at = cue('o9:' + w) - 0.1; tl.to(subs[i], { opacity: 1, duration: 0.2 }, at); ctx.sfx('tick', at + 0.05, { gain: 0.3, pitch: i * 3 }); });
  const ordK = keyPhrase(world, 'Ordinary *light*', { x: 1340, y: 830, size: 92 });
  fx.in(tl, ordK, cue('o9:ordinary') - 0.15); fx.out(tl, ordK, cue('o10') - 0.2);
  lobe.lookTo(tl, cue('o9:pixel'), 1, -0.2);
  const o9out = cue('o10') - 0.25;
  [px, pxL].forEach((n) => fx.out(tl, n, o9out));

  // ============================================================ o10: your brain shifts the balance itself
  const o10 = cue('o10');
  tl.to(lobe, { x: 1500, y: 470, scale: 1.1, duration: 0.7, ease: 'power3.inOut' }, o10 - 0.2);
  lobe.lookTo(tl, o10 + 0.3, -1, 0.2);
  const BX = [420, 600, 780], BB = 700, BH = 400;
  const bal = svgLayer(world); gsap.set(bal, { autoAlpha: 0 });
  const levels = [0.62, 0.8, 0.5];
  const bars = ['L', 'M', 'S'].map((k, i) => {
    bal.appendChild(svg('rect', { x: BX[i] - 62, y: BB - BH, width: 124, height: BH, rx: 26, fill: C.ink3 }));
    const b = svg('rect', { x: BX[i] - 62, y: BB - BH * levels[i], width: 124, height: BH * levels[i], rx: 26, fill: CONE[k] }); bal.appendChild(b); return b;
  });
  tl.to(bal, { autoAlpha: 1, duration: 0.35 }, cue('o10:brain') - 0.2);
  ctx.sfx('pop', cue('o10:brain') - 0.15, { gain: 0.35 });
  const shiftAt = cue('o10:shifting') - 0.1;
  const setBar = (b, v) => ({ attr: { y: BB - BH * v, height: BH * v } });
  tl.to(bars[0], { ...setBar(bars[0], 0.28), duration: 0.7, ease: 'power3.inOut' }, shiftAt);
  tl.to(bars[1], { ...setBar(bars[1], 0.9), duration: 0.7, ease: 'power3.inOut' }, shiftAt + 0.1);
  ctx.sfx('swish', shiftAt, { gain: 0.35 });
  const balK = keyPhrase(world, 'Shift the *balance*', { x: 600, y: 860, size: 92 });
  fx.in(tl, balK, cue('o10:balance') - 0.25); fx.out(tl, balK, cue('o10:And') - 0.2);
  const more = keyPhrase(world, 'More than it *is*', { x: 600, y: 860, size: 92 });
  fx.in(tl, more, cue('o10:more') - 0.2);
  ctx.sfx('shimmer', cue('o10:more') - 0.1, { gain: 0.35 });
  tl.to(bars[1], { ...setBar(bars[1], 0.97), duration: 0.4, yoyo: true, repeat: 1, ease: 'sine.inOut' }, cue('o10:more') - 0.1);
  lobe.lookTo(tl, cue('o10:And'), -0.8, 0.3); lobe.lookTo(tl, cue('o10:more'), -0.2, 0); lobe.squint(tl, cue('o10:more') + 0.2, 0.6, 0.3);
}
