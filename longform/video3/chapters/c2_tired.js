// Chapter 2: where the colors came from (diagrams, no experiment).
// t1 the gray picture asks the question; t2 the eye, the cone mosaic, three kinds of cones; t3 three signals feeding
// Lobe (the comparison makes the color); t4 orange light hits the reddish cone over and over, its sensitivity is
// turned down (a dimmer); t5 the gray picture arrives, the tired cone reports less, "gray - orange = blue" as chips;
// t6 the afterimage itself is faint and blurry, yet the sky looked clean with sharp edges; t7 the one study as a
// schematic ("SAME STARE" / "DIFFERENT LINES"); t8 a tint floods each shape until it hits an edge; t9 the bridge.
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, place, label, keyPhrase, tag, card, Lobe, fx, svgLayer, arrow } from '/engine/js/kit.js';
import { PIC_W, PIC_H, landscapeCanvas, landscapePaths, TRUE, ADAPT } from './lib/landscape.js';

const RED = '#D9483B', RED_S = '#A8322A', GRN = '#3DBA6A', GRN_S = '#2A8C4D', BLU = '#4A78E8', BLU_S = '#2F55B8';
const TAU = Math.PI * 2;

// A cone photoreceptor (flat vector, tip up) in a 0-size wrapper at its centre; wrap.glow is a soft halo behind it.
function cone(parent, { x, y, s = 1, fill, shade, glow }) {
  const wrap = el('div', 'abs', { width: '0px', height: '0px' }); parent.appendChild(wrap); gsap.set(wrap, { x, y, scale: s });
  const g = el('div', 'abs', { left: '-230px', top: '-250px', width: '460px', height: '460px', borderRadius: '50%', opacity: 0,
    background: `radial-gradient(closest-side, ${glow} 0%, color-mix(in srgb, ${glow} 45%, transparent) 45%, transparent 100%)` });
  const s2 = svg('svg', { width: 200, height: 440, viewBox: '0 0 100 220' }); s2.classList.add('abs'); s2.style.left = '-100px'; s2.style.top = '-220px'; s2.style.overflow = 'visible';
  s2.append(
    svg('ellipse', { cx: 50, cy: 214, rx: 30, ry: 5, fill: 'rgba(3,5,16,.45)' }),
    svg('rect', { x: 43, y: 146, width: 14, height: 54, rx: 7, fill: shade }),
    svg('ellipse', { cx: 50, cy: 200, rx: 19, ry: 9, fill: shade }),
    svg('ellipse', { cx: 50, cy: 120, rx: 31, ry: 35, fill }),
    svg('path', { d: 'M76 104 C84 124 76 146 56 154 C70 138 74 122 76 104 Z', fill: shade }),
    svg('path', { d: 'M50 6 C59 6 75 66 78 94 L22 94 C25 66 41 6 50 6 Z', fill }),
    svg('path', { d: 'M50 6 C59 6 75 66 78 94 L58 94 C60 66 55 24 50 6 Z', fill: shade, opacity: 0.6 }),
    svg('path', { d: 'M38 40 C42 24 46 14 50 10', fill: 'none', stroke: 'rgba(255,255,255,.45)', 'stroke-width': 4, 'stroke-linecap': 'round' }),
  );
  wrap.append(g, s2); wrap.glow = g; wrap.art = s2; return wrap;
}

// Gray picture region masks (for the tint floods), at picture scale k.
function regionMasks(k) {
  const w = Math.round(PIC_W * k), h = Math.round(PIC_H * k);
  const P = landscapePaths();
  const mk = (draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.scale(k, k); draw(g); return c; };
  const cut = (g, ...ps) => { g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; for (const p of ps) g.fill(P[p]); g.globalCompositeOperation = 'source-over'; };
  return {
    w, h,
    sky: mk((g) => { g.fillStyle = '#000'; g.beginPath(); g.roundRect(0, 0, PIC_W, PIC_H, 36); g.fill(); cut(g, 'sun', 'far', 'mid', 'lake', 'near'); }),
    sun: mk((g) => { g.fillStyle = '#000'; g.fill(P.sun); }),
    far: mk((g) => { g.fillStyle = '#000'; g.fill(P.far); cut(g, 'mid', 'lake', 'near'); }),
    mid: mk((g) => { g.fillStyle = '#000'; g.fill(P.mid); cut(g, 'lake', 'near'); }),
    lake: mk((g) => { g.fillStyle = '#000'; g.fill(P.lake); cut(g, 'near'); }),
    near: mk((g) => { g.fillStyle = '#000'; g.save(); g.beginPath(); g.roundRect(0, 0, PIC_W, PIC_H, 36); g.clip(); g.fill(P.near); g.restore(); }),
  };
}
// A picture card: <div> holding one canvas (w x h) the picture is drawn on.
function picCard(parent, k, x, y) {
  const w = Math.round(PIC_W * k), h = Math.round(PIC_H * k);
  const n = el('div', '', { width: w + 'px', height: h + 'px', borderRadius: Math.round(36 * k) + 'px', boxShadow: '0 30px 50px rgba(2,4,14,.5), 0 5px 0 rgba(2,4,14,.35)' });
  parent.appendChild(n); place(n, x, y);
  const add = (cv) => { cv.className = 'abs'; Object.assign(cv.style, { left: '0px', top: '0px' }); n.appendChild(cv); return cv; };
  n.add = add; n.w = w; n.h = h; n.k = k;
  return n;
}
// 4-point star path (tips at radius R, inner corners at r), rotated by rot.
function star4(cx, cy, R, r, rot) {
  let d = '';
  for (let i = 0; i < 8; i++) { const a = rot + (i * Math.PI) / 4 - Math.PI / 2, rr = i % 2 ? r : R; d += (i ? 'L' : 'M') + (cx + rr * Math.cos(a)).toFixed(1) + ' ' + (cy + rr * Math.sin(a)).toFixed(1) + ' '; }
  return d + 'Z';
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { fixed: 0 });
  const world = ctx.layer('world', 10), lobeL = ctx.layer('lobe', 15), ui = ctx.layer('ui', 20);
  for (const l of [world, lobeL, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);

  const lobe = Lobe(lobeL, { x: 0, y: 0, size: 300 }); gsap.set(lobe, { x: 1560, y: 560 }); lobe.idle(ctx); lobe.look(-0.9, -0.3);
  fx.in(tl, lobe, 0.1, { dur: 0.4 });
  const lobeTo = (at, x, y, scale, dur = 0.6) => tl.to(lobe, { x, y, scale, duration: dur, ease: 'power3.inOut' }, at);

  // ------------------------------------------------------------ t1: the question
  const q = picCard(world, 0.5, 820, 420); q.add(landscapeCanvas('gray', { w: q.w, h: q.h, radius: 18 }));
  fx.in(tl, q, 0.15, { from: 0.85 });
  const qk = keyPhrase(world, 'Colors from *where?*', { x: 820, y: 800, size: 96 });
  fx.in(tl, qk, cue('t1:colors') - 0.2); ctx.sfx('pop', cue('t1:colors') - 0.15, { gain: 0.35 });
  lobe.squint(tl, cue('t1:come'), 0.7, 0.35);
  fx.out(tl, q, cue('t2') - 0.2); fx.out(tl, qk, cue('t2') - 0.25);

  // ------------------------------------------------------------ t2: the eye, the cones, three kinds
  lobeTo(cue('t2') - 0.3, 1690, 820, 0.62);
  const eyeL = svgLayer(world); const EX = 700, EY = 470, ER = 260;
  const eye = svg('g', {}, [
    svg('rect', { x: EX + ER - 40, y: EY - 34, width: 230, height: 68, rx: 30, fill: '#CFC9BC' }),
    svg('circle', { cx: EX, cy: EY, r: ER, fill: C.paper }),
    svg('path', { d: `M${EX + ER * 0.95} ${EY - ER * 0.3} A${ER} ${ER} 0 0 1 ${EX - ER * 0.3} ${EY + ER * 0.95} A${ER * 1.05} ${ER * 1.05} 0 0 0 ${EX + ER * 0.95} ${EY - ER * 0.3} Z`, fill: '#CFC9BC' }),
    svg('ellipse', { cx: EX - ER + 6, cy: EY, rx: 46, ry: 132, fill: '#E6F7FC' }),
    svg('rect', { x: EX - ER + 30, y: EY - 128, width: 22, height: 88, rx: 11, fill: C.cyan }),
    svg('rect', { x: EX - ER + 30, y: EY + 40, width: 22, height: 88, rx: 11, fill: C.cyan }),
    svg('ellipse', { cx: EX - ER + 86, cy: EY, rx: 34, ry: 76, fill: '#BFEFFF' }),
  ]);
  const retina = svg('path', { d: `M${EX + (ER - 16) * Math.cos(-1.05)} ${EY + (ER - 16) * Math.sin(-1.05)} A${ER - 16} ${ER - 16} 0 0 1 ${EX + (ER - 16) * Math.cos(1.05)} ${EY + (ER - 16) * Math.sin(1.05)}`, fill: 'none', stroke: C.sun, 'stroke-width': 24, 'stroke-linecap': 'round' });
  const ray = svg('path', { d: `M60 ${EY - 150} L${EX - ER + 40} ${EY} L${EX + ER - 30} ${EY + 80}`, fill: 'none', stroke: 'rgba(255,210,63,.55)', 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-dasharray': '2 22' });
  eyeL.append(eye, ray, retina);
  gsap.set(eye, { transformOrigin: `${EX}px ${EY}px` });
  fx.in(tl, eye, cue('t2') - 0.15, { from: 0.8, y: 0 }); ctx.sfx('swish', cue('t2') - 0.1, { gain: 0.35 });
  gsap.set(ray, { autoAlpha: 0 }); tl.to(ray, { autoAlpha: 1, duration: 0.3 }, cue('t2:back') - 0.2);
  fx.draw(tl, retina, cue('t2:back') - 0.1, 0.5);
  const backL = label(world, 'BACK OF THE EYE', { x: EX + 60, y: 130, size: 48, cls: 't-mono', color: C.cyan });
  fx.in(tl, backL, cue('t2:back')); ctx.sfx('tick', cue('t2:back'), { gain: 0.4 });
  // magnifier: the cone mosaic
  const MX = 1380, MY = 440, MR = 200, RPX = EX + (ER - 16), RPY = EY;
  const mag = svg('g', {});
  const clipM = svg('clipPath', { id: 'c2mag' }, [svg('circle', { cx: MX, cy: MY, r: MR })]);
  const mos = svg('g', { 'clip-path': 'url(#c2mag)' }, [svg('rect', { x: MX - MR, y: MY - MR, width: MR * 2, height: MR * 2, fill: '#1A2148' })]);
  const R = ctx.rng('mosaic'); const tints = [[RED, RED_S], [GRN, GRN_S], [BLU, BLU_S]];
  for (let row = 0; row < 7; row++) for (let col = 0; col < 9; col++) {
    const x = MX - MR + 10 + col * 48 + (row % 2) * 24, y = MY - MR + 30 + row * 62;
    const r0 = R(); const [f, sh] = tints[r0 < 0.55 ? 0 : r0 < 0.9 ? 1 : 2];
    mos.appendChild(svg('path', { d: `M${x} ${y - 24} C${x + 5} ${y - 24} ${x + 13} ${y + 2} ${x + 14} ${y + 10} L${x - 14} ${y + 10} C${x - 13} ${y + 2} ${x - 5} ${y - 24} ${x} ${y - 24} Z`, fill: f }));
    mos.appendChild(svg('ellipse', { cx: x, cy: y + 20, rx: 14, ry: 14, fill: sh }));
  }
  const tA = Math.asin(MR / Math.hypot(MX - RPX, MY - RPY)), base = Math.atan2(MY - RPY, MX - RPX), dl = Math.sqrt((MX - RPX) ** 2 + (MY - RPY) ** 2 - MR * MR);
  const leader = svg('path', { d: `M${RPX} ${RPY} L${RPX + dl * Math.cos(base - tA)} ${RPY + dl * Math.sin(base - tA)} M${RPX} ${RPY} L${RPX + dl * Math.cos(base + tA)} ${RPY + dl * Math.sin(base + tA)}`, stroke: 'rgba(244,241,234,.35)', 'stroke-width': 5, fill: 'none' });
  mag.append(clipM, leader, mos, svg('circle', { cx: MX, cy: MY, r: MR, fill: 'none', stroke: C.paper, 'stroke-width': 10 }));
  eyeL.appendChild(mag); gsap.set(mag, { transformOrigin: `${MX}px ${MY}px` });
  fx.in(tl, mag, cue('t2:millions') - 0.2, { from: 0.4, y: 0 }); ctx.sfx('pop', cue('t2:millions') - 0.1, { gain: 0.4 });
  const mill = keyPhrase(world, '*Millions* of sensors', { x: 820, y: 860, size: 88 });
  fx.in(tl, mill, cue('t2:millions') - 0.1); fx.out(tl, mill, cue('t2:cones') - 0.15);
  const conesL = keyPhrase(world, 'Called *cones*', { x: 820, y: 860, size: 88 });
  fx.in(tl, conesL, cue('t2:cones') - 0.1);
  lobe.lookTo(tl, cue('t2:millions'), -0.6, -0.8);
  const killEye = cue('t2:three') - 0.35;
  for (const n of [eye, ray, retina, mag, backL, conesL]) fx.out(tl, n, killEye);
  // three kinds
  const CXS = [560, 960, 1360], CY = 440;
  const cones = [[RED, RED_S, '#FF6A5A'], [GRN, GRN_S, '#5BE38A'], [BLU, BLU_S, '#6C9BFF']].map(([f, s, gl], i) => cone(world, { x: CXS[i], y: CY, s: 1, fill: f, shade: s, glow: gl }));
  cones.forEach((c, i) => { fx.in(tl, c, cue('t2:three') - 0.15 + i * 0.1); ctx.sfx('pop', cue('t2:three') - 0.1 + i * 0.1, { gain: 0.35, pitch: i * 2 }); });
  const kinds = keyPhrase(world, '*3* kinds of cones', { x: 960, y: 880, size: 96 });
  fx.in(tl, kinds, cue('t2:kinds') - 0.2); fx.out(tl, kinds, cue('t2:reddish') - 0.4);
  const cNames = ['REDDISH', 'GREENISH', 'BLUISH'], cWords = ['reddish', 'greenish', 'bluish'];
  const cLabs = cNames.map((n, i) => label(world, n, { x: CXS[i], y: 740, size: 52, cls: 't-mono', color: C.cyan }));
  cWords.forEach((w, i) => {
    const at = cue('t2:' + w) - 0.1;
    fx.in(tl, cLabs[i], at);
    tl.to(cones[i].glow, { opacity: 0.85, duration: 0.25 }, at); tl.to(cones[i].glow, { opacity: 0, duration: 0.6 }, at + 0.7);
    fx.pulse(tl, cones[i].art, at, { scale: 1.08 });
    ctx.sfx('tick', at, { gain: 0.35, pitch: i * 3 });
  });
  lobe.lookTo(tl, cue('t2:three'), -0.9, -0.5);

  // ------------------------------------------------------------ t3: three signals -> Lobe compares
  const t3 = cue('t3');
  for (const n of cLabs) fx.out(tl, n, t3 - 0.35);
  const COLX = 300, ROWY = [230, 470, 710];
  cones.forEach((c, i) => tl.to(c, { x: COLX, y: ROWY[i] + 10, scale: 0.42, duration: 0.7, ease: 'power3.inOut' }, t3 - 0.35 + i * 0.05));
  lobeTo(t3 - 0.3, 1500, 470, 1.0, 0.7);
  lobe.lookTo(tl, t3, -0.9, 0);
  const sigL = svgLayer(world);
  const BX = 420, BH = 46, BMAX = 560;
  const barState = [{ v: 0 }, { v: 0 }, { v: 0 }];
  const barEls = [RED, GRN, BLU].map((col, i) => {
    const track = svg('rect', { x: BX, y: ROWY[i] - BH / 2, width: BMAX, height: BH, rx: BH / 2, fill: 'rgba(244,241,234,.08)' });
    const b = svg('rect', { x: BX, y: ROWY[i] - BH / 2, width: BH, height: BH, rx: BH / 2, fill: col });
    const wire = svg('path', { d: `M${BX + BMAX + 30} ${ROWY[i]} C${BX + BMAX + 200} ${ROWY[i]} ${1220} ${470 + (i - 1) * 40} ${1340} ${470 + (i - 1) * 40}`, fill: 'none', stroke: col, 'stroke-width': 8, 'stroke-linecap': 'round', opacity: 0.8 });
    sigL.append(track, wire, b); return { track, b, wire };
  });
  const drawBars = () => barState.forEach((s, i) => barEls[i].b.setAttribute('width', (BH + (BMAX - BH) * clamp(s.v)).toFixed(1)));
  drawBars();
  gsap.set(sigL, { autoAlpha: 0 }); tl.to(sigL, { autoAlpha: 1, duration: 0.3 }, t3 - 0.05);
  barEls.forEach((e, i) => fx.draw(tl, e.wire, t3 + 0.1 + i * 0.08, 0.5));
  // the result swatch above Lobe, changing with the balance
  const sw = el('div', '', { width: '150px', height: '150px', borderRadius: '30px', background: '#FF9A1F', boxShadow: '0 16px 30px rgba(2,4,14,.5)' });
  world.appendChild(sw); place(sw, 1500, 200);
  const setBars = (at, vals, color) => {
    vals.forEach((v, i) => tl.to(barState[i], { v, duration: 0.5, ease: 'power3.out', onUpdate: drawBars }, at + i * 0.06));
    tl.to(sw, { backgroundColor: color, duration: 0.4 }, at + 0.15);
  };
  setBars(cue('t3:color') - 0.1, [0.9, 0.55, 0.12], '#FF9A1F');
  fx.in(tl, sw, cue('t3:color') + 0.1);
  setBars(cue('t3:comparing') - 0.1, [0.15, 0.45, 0.92], '#3F7BEA');
  setBars(cue('t3:signals'), [0.35, 0.95, 0.3], '#4CC46A');
  const cmp = keyPhrase(world, 'Comparing *3* signals', { x: 760, y: 880, size: 88 });
  fx.in(tl, cmp, cue('t3:comparing') - 0.15); ctx.sfx('pop', cue('t3:comparing') - 0.1, { gain: 0.35 });
  lobe.lookTo(tl, cue('t3:comparing'), 0, -1); lobe.blink(tl, cue('t3:signals') + 0.4);

  // ------------------------------------------------------------ t4: orange light, over and over, sensitivity down
  const t4 = cue('t4');
  for (const n of [sigL, sw, cmp]) fx.out(tl, n, t4 - 0.3);
  fx.out(tl, cones[1], t4 - 0.3); fx.out(tl, cones[2], t4 - 0.3);
  lobeTo(t4 - 0.3, 1700, 830, 0.62);
  const RCX = 960, RCY = 470;
  tl.to(cones[0], { x: RCX, y: RCY, scale: 1.15, duration: 0.75, ease: 'power3.inOut' }, t4 - 0.2);
  // the adapting picture (small) with its orange sky = the light source
  const src = picCard(world, 0.3, 330, 420);
  const srcA = src.add(landscapeCanvas('adapt', { w: src.w, h: src.h, radius: 18 })), srcG = src.add(landscapeCanvas('gray', { w: src.w, h: src.h, radius: 18 }));
  gsap.set(srcG, { autoAlpha: 0 });
  fx.in(tl, src, cue('t4:stared') - 0.15, { from: 0.8 });
  const srcLab = label(world, 'WHILE YOU STARED', { x: 330, y: 600, size: 48, cls: 't-mono', color: C.cyan });
  fx.in(tl, srcLab, cue('t4:stared'));
  const orangeK = keyPhrase(world, 'The sky was *orange*', { x: 760, y: 880, size: 88 });
  fx.in(tl, orangeK, cue('t4:orange') - 0.2); fx.out(tl, orangeK, cue('t4:over') - 0.3);
  // light pulses: orange blobs flying from the sky to the cone, ~2.4 per second (no flashing), as a function of t
  const pulseL = svgLayer(world); world.insertBefore(pulseL, cones[0]);
  const NP = 6; const blobs = Array.from({ length: NP }, () => { const c = svg('circle', { r: 22, fill: '#FF9A1F', opacity: 0 }); pulseL.appendChild(c); return c; });
  const pA = cue('t4:hit') - 0.6, pB = cue('t5:reported') + 0.3, gStart = cue('t5:gray') - 0.05;
  const PER = 0.42, FLY = 0.55, SX = 450, SY = 380, TX = RCX - 40, TY = RCY - 120;
  ctx.onFrame((t) => {
    for (let i = 0; i < NP; i++) {
      // pulse number k launches at pA + k*PER; slot i shows pulses k = i, i+NP, ...
      const k0 = Math.floor((t - pA - i * PER) / (NP * PER)); const k = i + k0 * NP; const t0 = pA + k * PER; const u = (t - t0) / FLY;
      const on = k >= 0 && t0 < pB && u >= 0 && u <= 1;
      const c = blobs[i];
      if (!on) { c.setAttribute('opacity', 0); continue; }
      const e = 1 - Math.pow(1 - u, 2);
      c.setAttribute('cx', (SX + (TX - SX) * e).toFixed(1)); c.setAttribute('cy', (SY + (TY - SY) * e - 60 * Math.sin(Math.PI * e)).toFixed(1));
      c.setAttribute('opacity', (u < 0.85 ? 0.95 : 0.95 * (1 - (u - 0.85) / 0.15)).toFixed(2));
      c.setAttribute('fill', t0 >= gStart ? '#868686' : '#FF9A1F');
    }
  });
  // the cone's glow: up with each hit while sensitivity is high, then the dimmer turns it down
  const sens = { v: 1 };
  const DX = 1330, DT = 250, DB = 690;
  const dim = svgLayer(world);
  const knob = svg('rect', { x: DX - 46, y: DT - 22, width: 92, height: 44, rx: 22, fill: C.paper });
  const lvl = svg('rect', { x: DX - 10, y: DT, width: 20, height: DB - DT, rx: 10, fill: RED });
  dim.append(svg('rect', { x: DX - 10, y: DT, width: 20, height: DB - DT, rx: 10, fill: 'rgba(244,241,234,.14)' }), lvl, knob);
  const drawDim = () => { const y = DB - (DB - DT) * sens.v; knob.setAttribute('y', (y - 22).toFixed(1)); lvl.setAttribute('y', y.toFixed(1)); lvl.setAttribute('height', (DB - y).toFixed(1)); };
  drawDim();
  const sensL = label(world, 'SENSITIVITY', { x: DX, y: 180, size: 48, cls: 't-mono', color: C.cyan });
  gsap.set(dim, { autoAlpha: 0 }); tl.to(dim, { autoAlpha: 1, duration: 0.3 }, cue('t4:respond') - 0.2); fx.in(tl, sensL, cue('t4:respond') - 0.2);
  ctx.onFrame((t) => {
    if (t < pA) return;
    let g = 0;
    for (let k = 0; ; k++) { const ta = pA + k * PER + FLY; if (ta > t || pA + k * PER >= pB) break; const d = t - ta; g = Math.max(g, Math.exp(-d * 3.2)); }
    const base = t > pA + FLY ? 0.35 : 0;
    const gray = t >= gStart + FLY ? 0.45 : 1;
    cones[0].glow.style.opacity = clamp((base + 0.6 * g) * sens.v * gray).toFixed(3);
  });
  const over = keyPhrase(world, 'Over and *over*', { x: 760, y: 880, size: 88 });
  fx.in(tl, over, cue('t4:over') - 0.15); fx.out(tl, over, cue('t4:turned') - 0.35);
  lobe.lookTo(tl, cue('t4:hit'), -0.9, -0.4);
  const turned = cue('t4:turned') - 0.1;
  tl.to(sens, { v: 0.38, duration: 1.2, ease: 'power2.inOut', onUpdate: drawDim }, turned);
  tl.to(cones[0].art, { opacity: 0.78, duration: 1.2 }, turned);
  ctx.sfx('drop', turned + 0.2, { gain: 0.4 });
  const down = keyPhrase(world, 'Turned *down*', { x: 760, y: 880, size: 88 });
  fx.in(tl, down, turned); fx.out(tl, down, cue('t5') - 0.15);
  lobe.squint(tl, turned + 0.2, 1.0, 0.4);

  // ------------------------------------------------------------ t5: the gray picture arrives: less orange -> blue
  tl.set(srcA, { autoAlpha: 0 }, cue('t5:gray')); tl.set(srcG, { autoAlpha: 1 }, cue('t5:gray'));
  fx.out(tl, srcLab, cue('t5:gray') - 0.2);
  const srcLab2 = label(world, 'THEN: GRAY', { x: 330, y: 600, size: 48, cls: 't-mono', color: C.cyan });
  fx.in(tl, srcLab2, cue('t5:gray'));
  const less = keyPhrase(world, 'A little *less* orange', { x: 760, y: 880, size: 88 });
  fx.in(tl, less, cue('t5:less') - 0.25); ctx.sfx('pop', cue('t5:less') - 0.2, { gain: 0.35 });
  lobe.lookTo(tl, cue('t5:reported'), -0.6, -0.2);
  const eqAt = cue('t5:And') - 0.3;
  for (const n of [src, srcLab2, less, dim, sensL, cones[0], pulseL]) fx.out(tl, n, eqAt);
  // gray - orange = blue
  const chip = (x, col, name) => {
    const c = card(world, { x, y: 450, w: 250, h: 250, fill: col, radius: 40, rim: 'rgba(255,255,255,.25)' });
    const l = label(world, name, { x, y: 650, size: 56, cls: 't-display', color: C.paper });
    return { c, l };
  };
  const cG = chip(420, '#868686', 'Gray'), cO = chip(960, '#FF9A1F', 'Orange'), cB = chip(1500, '#5B83D6', 'Blue');
  const minus = label(world, '−', { x: 690, y: 440, size: 160, cls: 't-display', color: C.paper });
  const eq = label(world, '=', { x: 1230, y: 440, size: 160, cls: 't-display', color: C.paper });
  const eqItems = [[cG, cue('t5:gray#2') - 0.15], [cO, cue('t5:orange#2') - 0.15], [cB, cue('t5:blue') - 0.15]];
  eqItems.forEach(([o, at]) => { fx.in(tl, o.c, at); fx.in(tl, o.l, at + 0.05); ctx.sfx('pop', at, { gain: 0.35 }); });
  fx.in(tl, minus, cue('t5:orange#2') - 0.35); fx.in(tl, eq, cue('t5:looks') - 0.15);
  ctx.sfx('ding', cue('t5:blue'), { gain: 0.4 });
  lobeTo(eqAt, 1690, 860, 0.55); lobe.lookTo(tl, cue('t5:blue'), -0.4, -0.9); lobe.surprise(tl, cue('t5:blue'), 0.6);
  const eqOut = cue('t6:An') - 0.3;
  for (const o of [cG, cO, cB]) { fx.out(tl, o.c, eqOut); fx.out(tl, o.l, eqOut); }
  fx.out(tl, minus, eqOut); fx.out(tl, eq, eqOut);

  // ------------------------------------------------------------ t6: faint and blurry, yet sharp edges
  const strange = keyPhrase(world, 'The *stranger* part', { x: 960, y: 860, size: 96 });
  fx.in(tl, strange, cue('t6:stranger') - 0.3); fx.out(tl, strange, cue('t6:An') - 0.2);
  lobeTo(cue('t6') - 0.2, 1690, 830, 0.6);
  const K6 = 0.42, LX = 520, RX = 1400, PY6 = 430;
  const left = picCard(world, K6, LX, PY6); left.add(landscapeCanvas('gray', { w: left.w, h: left.h, radius: 15 }));
  { // the afterimage: a faint, blurry blue blob, pre-blurred once
    const b = document.createElement('canvas'); b.width = left.w; b.height = left.h; const g = b.getContext('2d');
    g.save(); g.beginPath(); g.roundRect(0, 0, b.width, b.height, 15); g.clip();
    g.filter = 'blur(26px)'; g.fillStyle = 'rgba(74,143,224,.55)'; g.beginPath(); g.ellipse(b.width * 0.42, b.height * 0.3, b.width * 0.42, b.height * 0.22, -0.08, 0, TAU); g.fill();
    g.fillStyle = 'rgba(74,143,224,.4)'; g.beginPath(); g.ellipse(b.width * 0.62, b.height * 0.28, b.width * 0.2, b.height * 0.2, 0, 0, TAU); g.fill(); g.restore();
    left.add(b);
  }
  const lL = label(world, 'FAINT + BLURRY', { x: LX, y: 690, size: 48, cls: 't-mono', color: C.mute });
  fx.in(tl, left, cue('t6:afterimage') - 0.2, { from: 0.85 }); fx.in(tl, lL, cue('t6:faint') - 0.1);
  ctx.sfx('swish', cue('t6:afterimage') - 0.2, { gain: 0.35 });
  const right = picCard(world, K6, RX, PY6); right.add(landscapeCanvas('gray', { w: right.w, h: right.h, radius: 15 }));
  const masks6 = regionMasks(K6);
  { const t = document.createElement('canvas'); t.width = right.w; t.height = right.h; const g = t.getContext('2d');
    g.fillStyle = 'rgba(74,143,224,.6)'; g.fillRect(0, 0, t.width, t.height); g.globalCompositeOperation = 'destination-in'; g.drawImage(masks6.sky, 0, 0); right.add(t); }
  const edge = document.createElement('canvas'); edge.width = right.w; edge.height = right.h;
  { const g = edge.getContext('2d'); g.beginPath(); g.rect(8, 8, edge.width - 16, edge.height - 16); g.clip(); g.scale(K6, K6); const P = landscapePaths();
    g.strokeStyle = C.sun; g.lineWidth = 9 / K6; g.lineJoin = 'round'; for (const p of ['sun', 'far', 'mid']) g.stroke(P[p]); }
  right.add(edge); gsap.set(edge, { autoAlpha: 0 });
  const rL = label(world, 'WHAT YOU SAW', { x: RX, y: 690, size: 48, cls: 't-mono', color: C.cyan });
  fx.in(tl, right, cue('t6:clean') - 0.25, { from: 0.85 }); fx.in(tl, rL, cue('t6:clean') - 0.1);
  ctx.sfx('swish', cue('t6:clean') - 0.25, { gain: 0.35 });
  tl.to(edge, { autoAlpha: 1, duration: 0.3 }, cue('t6:sharp') - 0.05); tl.to(edge, { autoAlpha: 0, duration: 0.4 }, cue('t6:hills') + 0.4);
  const sharp = keyPhrase(world, '*Sharp* edges', { x: 960, y: 860, size: 96 });
  fx.in(tl, sharp, cue('t6:sharp') - 0.1); ctx.sfx('pop', cue('t6:sharp'), { gain: 0.35 });
  lobe.lookTo(tl, cue('t6:afterimage'), -0.9, -0.6); lobe.lookTo(tl, cue('t6:clean'), -0.4, -0.7); lobe.surprise(tl, cue('t6:sharp'), 0.6);
  const t7 = cue('t7');
  for (const n of [left, right, lL, rL, sharp]) fx.out(tl, n, t7 - 0.3);

  // ------------------------------------------------------------ t7: one study, as a schematic
  const st = tag(ui, 'A real study'); fx.fadeIn(tl, st, t7 - 0.1, 0.4); fx.fadeOut(tl, st, cue('t8') - 0.4, 0.3);
  lobeTo(t7 - 0.2, 1660, 560, 0.8); lobe.lookTo(tl, t7, -0.9, 0);
  const PX = 470, PYc = 540, PS = 380, SR = 150, Sr = 50;
  const pat = card(world, { x: PX, y: PYc, w: PS, h: PS, fill: '#868686', radius: 36, rim: 'rgba(255,255,255,.25)' });
  const patS = svgLayer(pat, { w: PS, h: PS });
  patS.append(svg('path', { d: star4(PS / 2, PS / 2, SR, Sr, Math.PI / 4), fill: '#18B7A8' }), svg('path', { d: star4(PS / 2, PS / 2, SR, Sr, 0), fill: '#FF9A1F' }));
  fx.in(tl, pat, cue('t7:people') - 0.2); ctx.sfx('pop', cue('t7:people') - 0.15, { gain: 0.35 });
  const same = label(world, 'SAME STARE', { x: PX, y: 290, size: 52, cls: 't-mono', color: C.cyan }); fx.in(tl, same, cue('t7:same') - 0.15);
  const x2 = label(world, '×2', { x: PX, y: PYc + 260, size: 96, cls: 't-display', color: C.sun }); fx.in(tl, x2, cue('t7:twice') - 0.15);
  tl.to(pat, { scale: 1.05, duration: 0.14, yoyo: true, repeat: 1 }, cue('t7:twice') - 0.1); tl.to(pat, { scale: 1.05, duration: 0.14, yoyo: true, repeat: 1 }, cue('t7:twice') + 0.3);
  ctx.sfx('tick', cue('t7:twice') - 0.1, { gain: 0.3 }); ctx.sfx('tick', cue('t7:twice') + 0.3, { gain: 0.3, pitch: 2 });
  const TXc = 1180, TYs = [370, 735], TS = 300;
  const tests = TYs.map((ty, i) => {
    const c = card(world, { x: TXc, y: ty, w: TS, h: TS, fill: '#868686', radius: 32, rim: 'rgba(255,255,255,.25)' });
    const s = svgLayer(c, { w: TS, h: TS });
    const rot = i ? Math.PI / 4 : 0, sr = 0.78;
    const tint = svg('path', { d: star4(TS / 2, TS / 2, SR * sr, Sr * sr, rot), fill: i ? '#E88AA0' : '#7FA6E8', opacity: 0 });
    const out = svg('path', { d: star4(TS / 2, TS / 2, SR * sr, Sr * sr, rot), fill: 'none', stroke: '#14182C', 'stroke-width': 9, 'stroke-linejoin': 'round' });
    s.append(tint, out); c.tint = tint; c.out = out; return c;
  });
  const diff = label(world, 'DIFFERENT LINES', { x: TXc, y: 165, size: 52, cls: 't-mono', color: C.cyan });
  const arL = svgLayer(world);
  const arrs = TYs.map((ty) => arrow(arL, PX + PS / 2 + 30, PYc + (ty < PYc ? -60 : 60), TXc - TS / 2 - 30, ty, { color: 'rgba(244,241,234,.6)', width: 8, bend: ty < PYc ? -0.12 : 0.12 }));
  const dAt = cue('t7:different') - 0.2;
  arrs.forEach((a, i) => { fx.draw(tl, a.path, dAt + i * 0.12, 0.4); gsap.set(a.head, { autoAlpha: 0 }); tl.to(a.head, { autoAlpha: 1, duration: 0.15 }, dAt + 0.35 + i * 0.12); });
  tests.forEach((c, i) => { fx.in(tl, c, dAt + 0.2 + i * 0.12); fx.draw(tl, c.out, cue('t7:outlines') + i * 0.15, 0.6); });
  fx.in(tl, diff, cue('t7:different') - 0.05); ctx.sfx('swish', dAt + 0.2, { gain: 0.35 });
  lobe.lookTo(tl, cue('t7:outlines'), -0.9, -0.3);
  const ch = cue('t7:changed') - 0.1;
  tests.forEach((c, i) => { tl.to(c.tint, { opacity: 0.85, duration: 0.6 }, ch + i * 0.25); });
  ctx.sfx('shimmer', ch, { gain: 0.35 }); lobe.surprise(tl, ch + 0.1, 0.7);
  tests.forEach((c, i) => fx.pulse(tl, c.out, cue('t7:lines') - 0.1 + i * 0.1, { scale: 1.06 }));
  const t8 = cue('t8');
  for (const n of [pat, x2, same, diff, arL, ...tests]) fx.out(tl, n, t8 - 0.3);

  // ------------------------------------------------------------ t8: the tint spreads until it hits an edge
  lobeTo(t8 - 0.2, 1690, 820, 0.62);
  const K8 = 0.62, FX = 880, FY = 440;
  const fp = picCard(world, K8, FX, FY); fp.add(landscapeCanvas('gray', { w: fp.w, h: fp.h, radius: 22 }));
  const fl = document.createElement('canvas'); fl.width = fp.w; fl.height = fp.h; fp.add(fl); const fg = fl.getContext('2d');
  const tmp = document.createElement('canvas'); tmp.width = fp.w; tmp.height = fp.h; const tg = tmp.getContext('2d');
  const masks = regionMasks(K8);
  fx.in(tl, fp, t8 - 0.15, { from: 0.88 });
  const sp = cue('t8:spreads') - 0.2, ob = cue('t8:colors') - 0.1;
  const FLOODS = [
    { r: 'sky', c: TRUE.sky, x: 560, y: 190, at: cue('t8:tint') - 0.1, dur: 2.6 },
    { r: 'far', c: TRUE.far, x: 1150, y: 520, at: ob, dur: 1.2 },
    { r: 'mid', c: TRUE.mid, x: 300, y: 540, at: ob + 0.25, dur: 1.2 },
    { r: 'near', c: TRUE.near, x: 250, y: 760, at: ob + 0.5, dur: 1.0 },
    { r: 'sun', c: TRUE.sun, x: 1130, y: 200, at: ob + 0.7, dur: 0.6 },
    { r: 'lake', c: TRUE.lake, x: 900, y: 742, at: ob + 0.85, dur: 0.8 },
  ];
  const seed = svg('circle', { r: 16, fill: C.sun, opacity: 0 }); const seedL = svgLayer(world); seedL.appendChild(seed);
  const sx0 = FX + (FLOODS[0].x - PIC_W / 2) * K8, sy0 = FY + (FLOODS[0].y - PIC_H / 2) * K8; seed.setAttribute('cx', sx0); seed.setAttribute('cy', sy0);
  tl.fromTo(seed, { opacity: 0, attr: { r: 4 } }, { opacity: 1, attr: { r: 16 }, duration: 0.3, immediateRender: false }, FLOODS[0].at - 0.25);
  tl.to(seed, { opacity: 0, duration: 0.3 }, sp + 0.6);
  ctx.onFrame((t) => {
    fg.clearRect(0, 0, fl.width, fl.height);
    for (const f of FLOODS) {
      // the sky's faint tint waits as a small spot, then spreads (from "spreads") until it fills the region
      const u = f.r === 'sky' ? (t < f.at ? 0 : t < sp ? 0.05 * clamp((t - f.at) / 0.4) : 0.05 + 0.95 * clamp((t - sp) / f.dur)) : clamp((t - f.at) / f.dur);
      if (u <= 0) continue;
      const e = 1 - Math.pow(1 - u, 2.2), rad = e * 1500 * K8;
      tg.globalCompositeOperation = 'source-over'; tg.clearRect(0, 0, tmp.width, tmp.height);
      tg.fillStyle = f.c; tg.beginPath(); tg.arc(f.x * K8, f.y * K8, Math.max(rad, 1), 0, TAU); tg.fill();
      tg.globalCompositeOperation = 'destination-in'; tg.drawImage(masks[f.r], 0, 0);
      fg.globalAlpha = 0.5; fg.drawImage(tmp, 0, 0); fg.globalAlpha = 1;
    }
  });
  ctx.sfx('rise', sp, { gain: 0.3 });
  const until = keyPhrase(world, 'Until it hits an *edge*', { x: 880, y: 860, size: 88 });
  fx.in(tl, until, cue('t8:until') - 0.15); fx.out(tl, until, cue('t8:shapes') - 0.35);
  ctx.sfx('thud', cue('t8:edge'), { gain: 0.35 });
  const shapes = keyPhrase(world, 'It colors in *objects*', { x: 880, y: 860, size: 88 });
  fx.in(tl, shapes, cue('t8:shapes') - 0.2);
  lobe.lookTo(tl, t8, -0.9, -0.5); lobe.lookTo(tl, ob, -0.8, -0.1); lobe.blink(tl, cue('t8:objects') + 0.3);
  const t9 = cue('t9');
  for (const n of [fp, shapes]) fx.out(tl, n, t9 - 0.3);

  // ------------------------------------------------------------ t9: skip the staring; a little color + the edges
  lobeTo(t9 - 0.2, 1690, 820, 0.62);
  const ic = svgLayer(world); const IX = 560, IY = 440;
  const eyeIcon = svg('g', {}, [
    svg('circle', { cx: IX, cy: IY, r: 190, fill: 'none', stroke: 'rgba(244,241,234,.14)', 'stroke-width': 16 }),
    svg('path', { d: `M${IX - 150} ${IY} C${IX - 80} ${IY - 100} ${IX + 80} ${IY - 100} ${IX + 150} ${IY} C${IX + 80} ${IY + 100} ${IX - 80} ${IY + 100} ${IX - 150} ${IY} Z`, fill: C.paper }),
    svg('circle', { cx: IX, cy: IY, r: 56, fill: C.cyan }), svg('circle', { cx: IX, cy: IY, r: 26, fill: C.ink }), svg('circle', { cx: IX + 14, cy: IY - 14, r: 9, fill: C.paper }),
  ]);
  const timer = svg('circle', { cx: IX, cy: IY, r: 190, fill: 'none', stroke: C.sun, 'stroke-width': 16, 'stroke-linecap': 'round', transform: `rotate(-90 ${IX} ${IY})` });
  const strike = svg('path', { d: `M${IX - 170} ${IY + 170} L${IX + 170} ${IY - 170}`, stroke: C.coral, 'stroke-width': 26, 'stroke-linecap': 'round' });
  ic.append(eyeIcon, timer, strike); gsap.set(eyeIcon, { transformOrigin: `${IX}px ${IY}px` });
  fx.in(tl, eyeIcon, t9 - 0.1, { y: 0 }); fx.draw(tl, timer, t9, 0.9); gsap.set(timer, { autoAlpha: 0 }); tl.to(timer, { autoAlpha: 1, duration: 0.1 }, t9);
  fx.draw(tl, strike, cue('t9:skip') - 0.05, 0.3); ctx.sfx('swish', cue('t9:skip'), { gain: 0.4 });
  const skip = label(world, 'NO STARING', { x: IX, y: 700, size: 52, cls: 't-mono', color: C.coral }); fx.in(tl, skip, cue('t9:staring'));
  // a gray apple with a little color (a few lines) and its edge
  const AX = 1240, AY = 440; const ap = svgLayer(world);
  const appleD = `M${AX} ${AY - 120} C${AX + 60} ${AY - 175} ${AX + 190} ${AY - 140} ${AX + 190} ${AY - 10} C${AX + 190} ${AY + 120} ${AX + 100} ${AY + 200} ${AX + 40} ${AY + 185} C${AX + 15} ${AY + 178} ${AX - 15} ${AY + 178} ${AX - 40} ${AY + 185} C${AX - 100} ${AY + 200} ${AX - 190} ${AY + 120} ${AX - 190} ${AY - 10} C${AX - 190} ${AY - 140} ${AX - 60} ${AY - 175} ${AX} ${AY - 120} Z`;
  const clipA = svg('clipPath', { id: 'c2apple' }, [svg('path', { d: appleD })]);
  const apple = svg('path', { d: appleD, fill: '#7C7C7C' });
  const stem = svg('rect', { x: AX - 8, y: AY - 190, width: 16, height: 80, rx: 8, fill: '#6A6A6A', transform: `rotate(12 ${AX} ${AY - 150})` });
  const lines = svg('g', { 'clip-path': 'url(#c2apple)' }, [0, 1, 2, 3, 4].map((i) => svg('rect', { x: AX - 220, y: AY - 120 + i * 66, width: 440, height: 10, fill: '#F0303A', opacity: 0 })));
  const outline = svg('path', { d: appleD, fill: 'none', stroke: C.paper, 'stroke-width': 10, 'stroke-linejoin': 'round' });
  ap.append(clipA, stem, apple, lines, outline); gsap.set([apple, stem], { autoAlpha: 0 });
  tl.to([apple, stem], { autoAlpha: 1, duration: 0.3 }, cue('t9:give') - 0.2);
  [...lines.children].forEach((r, i) => tl.to(r, { opacity: 1, duration: 0.15 }, cue('t9:color') - 0.25 + i * 0.07));
  ctx.sfx('tick', cue('t9:color') - 0.2, { gain: 0.35 });
  fx.draw(tl, outline, cue('t9:edges') - 0.15, 0.5);
  const ce = keyPhrase(world, 'Color + *edges*', { x: 960, y: 860, size: 96 });
  fx.in(tl, ce, cue('t9:color') - 0.1);
  lobe.lookTo(tl, cue('t9:give'), -0.9, -0.5); lobe.surprise(tl, cue('t9:edges'), 0.5);
}
