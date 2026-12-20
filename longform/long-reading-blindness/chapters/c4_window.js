// Chapter 4 (Test 4 / 6): the reading window. v1-v2 fixation test on one mono line; w3 the sharp zone; w4-w5 the
// moving-window studies (a real window over junk letters, gaze jumps 0.4 s apart), the span 4 left / 15 right; w6
// English vs Hebrew (blocks), preview; w7-w8 speed reading myth-check; w9 Lobe.
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, label, keyPhrase, tag, Lobe, fx, svgLayer, canvas2d, card, figure } from '/engine/js/kit.js';
import { stillPanel, chip, box, sstep } from './lib/parts.js';

const LINE = 'Keep your eyes on the dot and this line runs on to: walrus';
const FS = 48, CW = FS * 0.6, LX = 960 - (LINE.length * CW) / 2, FIXI = 22;   // fixation over char 22
const DEMO = 'They read on a screen that followed their eyes.';

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { fixed: 0 });
  const world = ctx.layer('world', 10), lobeL = ctx.layer('lobe', 15), calm = ctx.layer('calm', 25), stim = ctx.layer('stim', 30), ui = ctx.layer('ui', 40);
  for (const l of [world, lobeL, calm, stim, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const tg = tag(ui, 'Test 4 / 6'); fx.fadeIn(tl, tg, 0.15, 0.3); fx.fadeOut(tl, tg, cue('v1') - 0.3);
  tl.to(tg, { autoAlpha: 1, duration: 0.3 }, cue('w3') + 0.3); fx.fadeOut(tl, tg, cue('w4') - 0.3);

  // ------------------------------------------------------------ v1-v2, w3: the fixation line (canvas, mono)
  const panel = stillPanel(calm);
  tl.to(panel, { autoAlpha: 1, duration: 0.4, ease: 'none' }, cue('w1:dot') - 0.2);
  tl.to(panel, { autoAlpha: 0, duration: 0.5, ease: 'none' }, cue('w3:yet') - 0.2);
  const lc = canvas2d(stim);
  const IN = cue('w1:dot') - 0.15, SHARP = cue('w3:few') - 0.15, CLEAR = cue('w3:yet') - 0.1, OUT = cue('w4') - 0.4;
  const FX = LX + (FIXI + 0.5) * CW, FY = 540;
  const LASTI = LINE.indexOf('walrus'), LASTIN = cue('w2:last') - 0.1;   // the last word appears only once the eyes are on the dot
  ctx.onFrame((t) => {
    const g = lc.g; g.clearRect(0, 0, 1920, 1080);
    if (t < IN || t > OUT + 0.3) return;
    const a = clamp((t - IN) / 0.25) * (1 - clamp((t - OUT) / 0.3));
    const blur = sstep((t - SHARP) / 0.5) * (1 - sstep((t - CLEAR) / 0.5));
    g.save(); g.globalAlpha = a; g.font = `600 ${FS}px JBMono`; g.textBaseline = 'middle'; g.textAlign = 'center';
    const lastA = clamp((t - LASTIN) / 0.3);
    for (let i = 0; i < LINE.length; i++) {
      if (i >= LASTI && lastA <= 0) continue;
      g.globalAlpha = a * (i >= LASTI ? lastA : 1);
      const d = Math.abs(i - FIXI), x = LX + (i + 0.5) * CW;
      const k = blur * clamp((d - 4) / 6);
      g.filter = k > 0.02 ? `blur(${(k * 7).toFixed(1)}px)` : 'none';
      g.fillStyle = `rgba(244,241,234,${1 - 0.45 * k})`; g.fillText(LINE[i], x, FY);
    }
    g.filter = 'none'; g.globalAlpha = a;
    g.fillStyle = C.sun; g.beginPath(); g.arc(FX, FY - 62, 13, 0, Math.PI * 2); g.fill();
    if (blur > 0.01) {   // the sharp-zone bracket
      g.globalAlpha = a * blur; g.strokeStyle = C.sun; g.lineWidth = 6; g.lineJoin = 'round';
      const x0 = LX + (FIXI - 4) * CW, x1 = LX + (FIXI + 5) * CW;
      g.beginPath(); g.moveTo(x0, FY + 52); g.lineTo(x0, FY + 66); g.lineTo(x1, FY + 66); g.lineTo(x1, FY + 52); g.stroke();
    }
    g.restore();
  });
  ctx.sfx('pop', IN, { gain: 0.35, pitch: 5 });
  const lSharp = label(stim, 'SHARP', { x: FX, y: FY + 130, size: 56, color: C.sun, cls: 't-display' });
  const lBlur = label(stim, 'BLUR', { x: 1500, y: FY + 130, size: 56, color: C.mute || '#8A90A8', cls: 't-display' });
  const lBlur2 = label(stim, 'BLUR', { x: 300, y: FY + 130, size: 56, color: C.mute || '#8A90A8', cls: 't-display' });
  fx.in(tl, lSharp, cue('w3:sharp') - 0.1); fx.in(tl, lBlur, cue('w3:blur') - 0.1); fx.in(tl, lBlur2, cue('w3:blur') - 0.05);
  [lSharp, lBlur, lBlur2].forEach((n) => fx.out(tl, n, CLEAR));
  const kHard = keyPhrase(stim, 'Harder than *expected*?', { x: 960, y: 300, size: 110 }); fx.in(tl, kHard, cue('w3') - 0.1); fx.out(tl, kHard, cue('w3:most') + 0.4);
  const kClear = keyPhrase(stim, 'Feels *clear*', { x: 960, y: 300, size: 110 }); fx.in(tl, kClear, cue('w3:clear') - 0.4); fx.out(tl, kClear, OUT);

  // ------------------------------------------------------------ w4-w5: the moving window
  const lNames = label(world, 'GEORGE MCCONKIE + KEITH RAYNER', { x: 960, y: 150, size: 52, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lNames, cue('w4:george') - 0.1); fx.out(tl, lNames, cue('w5') - 0.3);
  const scr = card(world, { x: 960, y: 520, w: 1640, h: 300, fill: '#141B38', rim: 'rgba(120,140,255,.3)', radius: 30 });
  fx.in(tl, scr, cue('w4') + 0.2);
  const eyeB = box(world, 960, 780, 200, 130); const es = svgLayer(eyeB, { w: 200, h: 130 });
  es.append(svg('path', { d: 'M10 65 Q100 0 190 65 Q100 130 10 65 Z', fill: C.paper }), svg('circle', { cx: 100, cy: 65, r: 32, fill: '#1C9CC4' }), svg('circle', { cx: 100, cy: 65, r: 14, fill: C.ink }));
  fx.in(tl, eyeB, cue('w4:tracked') - 0.15); fx.out(tl, eyeB, cue('w4:only') - 0.3);
  const DX0 = 960 - (DEMO.length * CW) / 2, DY = 520;
  const junk = (ch, i) => (ch === ' ' ? ' ' : ch === '.' ? '.' : 'xmnrsvzuo'[i % 9]);
  const wc = canvas2d(world);
  const W0 = cue('w4:only') - 0.2, JK = cue('w4:junk') - 0.2, MV = cue('w4:window#2') - 0.1, SL = cue('w5:small') - 0.2, WI = cue('w5:wider') - 0.2, SP = cue('w5:point#2') - 0.3, WEND = cue('w6:english') - 0.5;
  // gaze positions (char indices), one jump every 0.4 s from MV
  const GZ = [2, 9, 16, 23, 30, 37, 44];
  const gazeAt = (t, t0) => { if (t < t0) return GZ[0]; const k = Math.floor((t - t0) / 0.4); return GZ[k % GZ.length]; };
  ctx.onFrame((t) => {
    const g = wc.g; g.clearRect(0, 0, 1920, 1080);
    if (t < W0 || t > WEND + 0.3) return;
    const a = clamp((t - W0) / 0.25) * (1 - clamp((t - WEND) / 0.3));
    let gi, halfL, halfR;
    if (t < SL) { gi = gazeAt(t, MV); halfL = 4; halfR = 8; }
    else if (t < WI) { gi = gazeAt(t, SL); halfL = 2; halfR = 3; }
    else if (t < SP) { const u = clamp((t - WI) / 2.2); gi = gazeAt(t, SL); halfL = Math.round(2 + 2 * u); halfR = Math.round(3 + 12 * u); }
    else { gi = 20; halfL = 4; halfR = 15; }
    const junkOn = t >= JK;
    g.save(); g.globalAlpha = a; g.font = `600 ${FS}px JBMono`; g.textBaseline = 'middle'; g.textAlign = 'center';
    // window box
    const wx0 = DX0 + (gi - halfL) * CW, wx1 = DX0 + (gi + halfR + 1) * CW;
    g.fillStyle = 'rgba(255,210,63,.12)'; g.beginPath(); g.roundRect(wx0 - 6, DY - 44, wx1 - wx0 + 12, 88, 14); g.fill();
    g.strokeStyle = C.sun; g.lineWidth = 4; g.stroke();
    for (let i = 0; i < DEMO.length; i++) {
      const inW = i >= gi - halfL && i <= gi + halfR;
      const ch = !junkOn || inW ? DEMO[i] : junk(DEMO[i], i);
      g.fillStyle = inW ? C.paper : 'rgba(244,241,234,.55)'; g.fillText(ch, DX0 + (i + 0.5) * CW, DY);
    }
    g.fillStyle = C.cyan; g.beginPath(); g.arc(DX0 + (gi + 0.5) * CW, DY - 70, 13, 0, Math.PI * 2); g.fill();
    if (t >= SP) {   // span labels
      const u = clamp((t - SP) / 0.4); g.globalAlpha = a * u; g.lineWidth = 6;
      g.strokeStyle = C.cyan; g.beginPath(); g.moveTo(DX0 + (gi - 4) * CW, DY + 70); g.lineTo(DX0 + (gi + 0.5) * CW, DY + 70); g.stroke();
      g.strokeStyle = C.sun; g.beginPath(); g.moveTo(DX0 + (gi + 0.5) * CW, DY + 70); g.lineTo(DX0 + (gi + 16) * CW, DY + 70); g.stroke();
    }
    g.restore();
  });
  ctx.sfx('wipe', JK, { gain: 0.3 }); ctx.sfx('tick', MV, { gain: 0.3 });
  const lReal = label(world, 'REAL', { x: 960, y: 330, size: 52, color: C.sun, cls: 't-mono' }); fx.in(tl, lReal, cue('w4:real') - 0.1); fx.out(tl, lReal, cue('w4:everything') - 0.2);
  const lJunk = label(world, 'JUNK OUTSIDE', { x: 960, y: 330, size: 52, color: C.paper, cls: 't-mono' }); fx.in(tl, lJunk, cue('w4:junk') - 0.1); fx.out(tl, lJunk, cue('w5') - 0.3);
  const lSlow = label(world, 'SLOWER', { x: 960, y: 800, size: 72, color: C.coral, cls: 't-display' }); fx.in(tl, lSlow, cue('w5:slowed') - 0.1); fx.out(tl, lSlow, WI);
  const lNorm = label(world, 'NORMAL SPEED', { x: 960, y: 800, size: 72, color: C.mint, cls: 't-display' }); fx.in(tl, lNorm, cue('w5:stops') - 0.1); fx.out(tl, lNorm, SP);
  const n4 = label(world, '4', { x: DX0 + 18 * CW, y: 660, size: 84, color: C.cyan, cls: 't-display' });
  const n15 = label(world, '15', { x: DX0 + 28 * CW, y: 660, size: 84, color: C.sun, cls: 't-display' });
  fx.in(tl, n15, cue('w5:fifteen') - 0.1); fx.in(tl, n4, cue('w5:four') - 0.1);
  const lR = label(world, 'LETTERS TO THE RIGHT', { x: DX0 + 28 * CW, y: 760, size: 48, color: C.sun, cls: 't-mono' }); fx.in(tl, lR, cue('w5:right') - 0.1);
  const lL = label(world, 'TO THE LEFT', { x: DX0 + 14 * CW, y: 840, size: 48, color: C.cyan, cls: 't-mono' }); fx.in(tl, lL, cue('w5:left') - 0.1);
  ctx.sfx('pop', cue('w5:fifteen') - 0.1, { gain: 0.4 }); ctx.sfx('pop', cue('w5:four') - 0.1, { gain: 0.4, pitch: 4 });
  [scr, n4, n15, lR, lL].forEach((n) => fx.out(tl, n, WEND));

  // ------------------------------------------------------------ w6: English vs Hebrew; peeking ahead
  const row = (y, dir, name, at) => {
    const n = el('div', 'layer'); world.appendChild(n);
    const xs = [380, 560, 740, 920, 1100, 1280];
    xs.forEach((x) => n.appendChild(el('div', 'abs', { left: x - 70 + 'px', top: y - 26 + 'px', width: '140px', height: '52px', borderRadius: '26px', background: 'rgba(244,241,234,.8)' })));
    const fxp = 830;   // fixation
    const left = dir > 0 ? 4 : 15, right = dir > 0 ? 15 : 4, s = 22;
    n.appendChild(el('div', 'abs', { left: fxp - left * s + 'px', top: y - 50 + 'px', width: (left + right) * s + 'px', height: '100px', borderRadius: '20px', border: `5px solid ${C.sun}`, background: 'rgba(255,210,63,.1)' }));
    n.appendChild(el('div', 'abs', { left: fxp - 12 + 'px', top: y - 90 + 'px', width: '24px', height: '24px', borderRadius: '12px', background: C.cyan }));
    const l = label(n, name, { x: 1580, y, size: 64, color: C.paper, cls: 't-display' });
    fx.in(tl, n, at); return n;
  };
  const rE = row(400, 1, 'ENGLISH →', cue('w6:english') - 0.2), rH = row(640, -1, '← HEBREW', cue('w6:hebrew') - 0.2);
  ctx.sfx('swish', cue('w6:english') - 0.2, { gain: 0.3 }); ctx.sfx('swish', cue('w6:hebrew') - 0.2, { gain: 0.3, pitch: -3 });
  const W6b = cue('w6:your') - 0.35;
  fx.out(tl, rE, W6b); fx.out(tl, rH, W6b);
  // peeking ahead: a fixation on a word, a preview cone over the next one (THE), then the jump over it
  const pv = el('div', 'layer'); world.appendChild(pv);
  const PB = [[520, 260], [760, 130], [960, 200], [1220, 260]];
  PB.forEach(([x, w], i) => {
    const b = el('div', 'abs', { left: x - w / 2 + 'px', top: '510px', width: w + 'px', height: '60px', borderRadius: '30px', background: i === 1 ? C.sun : 'rgba(244,241,234,.8)' });
    if (i === 1) b.appendChild(el('div', 't-display abs', { left: 0, top: '6px', width: w + 'px', textAlign: 'center', fontSize: '48px', color: C.ink }, 'THE'));
    pv.appendChild(b);
  });
  const ps = svgLayer(pv);
  const cone = svg('path', { d: 'M520 470 L700 430 L900 430 L900 650 L700 650 L520 610 Z', fill: 'rgba(61,220,255,.14)' });
  const fixD = svg('circle', { cx: 520, cy: 470, r: 14, fill: C.cyan });
  const jump = svg('path', { d: 'M520 470 Q740 330 960 470', fill: 'none', stroke: C.cyan, 'stroke-width': 7, 'stroke-linecap': 'round' });
  ps.append(cone, fixD, jump);
  fx.in(tl, pv, cue('w6:peeking') - 0.2); gsap.set(cone, { opacity: 0 }); tl.to(cone, { opacity: 1, duration: 0.3 }, cue('w6:ahead') - 0.1);
  gsap.set(jump, { opacity: 1 }); fx.draw(tl, jump, cue('w6:skip') - 0.1, 0.4);
  const lPrev = label(world, 'PREVIEW', { x: 760, y: 730, size: 56, color: C.cyan, cls: 't-mono' }); fx.in(tl, lPrev, cue('w6:ahead') - 0.05);
  const kSk = keyPhrase(world, 'Already *read*', { x: 960, y: 860, size: 100 }); fx.in(tl, kSk, cue('w6:already') - 0.15);
  ctx.sfx('swish', cue('w6:skip') - 0.1, { gain: 0.35 });
  const W7 = cue('w7') - 0.35;
  [pv, lPrev, kSk].forEach((n) => fx.out(tl, n, W7));

  // ------------------------------------------------------------ w7: stretch the window? speed reading
  const page = card(world, { x: 620, y: 540, w: 560, h: 680, fill: C.paper, radius: 24 });
  const pgs = svgLayer(page, { w: 560, h: 680 });
  for (let i = 0; i < 11; i++) pgs.appendChild(svg('rect', { x: 50, y: 60 + i * 54, width: i === 10 ? 260 : 460, height: 20, rx: 10, fill: '#CFC9BC' }));
  fx.in(tl, page, cue('w7:stretch') - 0.2);
  const kTi = keyPhrase(world, 'A *tempting* idea', { x: 960, y: 480, size: 110 }); fx.in(tl, kTi, cue('w7') - 0.1); fx.out(tl, kTi, cue('w7:stretch') - 0.45);
  const big = el('div', 'abs', { left: '320px', top: '180px', width: '600px', height: '720px', borderRadius: '30px', border: `7px solid ${C.sun}`, background: 'rgba(255,210,63,.08)' }); world.appendChild(big);
  gsap.set(big, { autoAlpha: 0, scale: 0.3, transformOrigin: '50% 50%' });
  tl.to(big, { autoAlpha: 1, scale: 1, duration: 0.7, ease: 'power3.out' }, cue('w7:whole') - 0.2);
  const qm = label(world, '?', { x: 620, y: 540, size: 260, color: C.sun, cls: 't-display' }); fx.in(tl, qm, cue('w7:glance') - 0.1);
  const phone = box(world, 1360, 540, 320, 600); const phs = svgLayer(phone, { w: 320, h: 600 });
  phs.append(svg('rect', { x: 10, y: 10, width: 300, height: 580, rx: 44, fill: '#1A2246' }), svg('rect', { x: 30, y: 60, width: 260, height: 470, rx: 18, fill: C.ink }));
  phone.appendChild(el('div', 't-display abs', { left: 0, top: '262px', width: '320px', textAlign: 'center', fontSize: '64px', color: C.paper }, 'FASTER'));
  fx.in(tl, phone, cue('w7:promise') - 0.2);
  const lSR = label(world, 'SPEED READING', { x: 1360, y: 900, size: 56, color: C.cyan, cls: 't-mono' }); fx.in(tl, lSR, cue('w7:speedreading') - 0.1);
  ctx.sfx('pop', cue('w7:promise') - 0.2, { gain: 0.35 });
  const W8 = cue('w8') - 0.35;
  [page, big, qm, phone, lSR].forEach((n) => fx.out(tl, n, W8));

  // ------------------------------------------------------------ w8: the 2016 review
  const l16 = label(world, '2016', { x: 960, y: 140, size: 72, color: C.cyan, cls: 't-mono' }); fx.in(tl, l16, cue('w8:twenty') - 0.1);
  const team = [0, 1, 2, 3, 4].map((i) => { const f = figure(world, { x: 720 + i * 120, y: 330, size: 140, color: C.cyan }); fx.in(tl, f, cue('w8:team') - 0.15 + i * 0.06); return f; });
  const W8b = cue('w8:faster') - 0.35;
  team.forEach((f) => fx.out(tl, f, W8b));
  // faster vs understanding (two bars)
  const bars = el('div', 'layer'); world.appendChild(bars);
  const mkBar = (x, col, name, from, to, at) => {
    const b = el('div', 'abs', { left: x - 110 + 'px', top: 780 - 420 + 'px', width: '220px', height: '420px', background: col, borderRadius: '18px 18px 0 0', transformOrigin: '50% 100%' });
    bars.appendChild(b); gsap.set(b, { scaleY: from }); tl.to(b, { scaleY: to, duration: 0.8, ease: 'power3.inOut' }, at);
    label(bars, name, { x, y: 830, size: 52, color: C.paper, cls: 't-display' });
  };
  mkBar(760, C.sun, 'SPEED', 0.45, 0.95, cue('w8:faster') - 0.1); mkBar(1160, C.cyan, 'UNDERSTANDING', 0.8, 0.4, cue('w8:less') - 0.2);
  fx.in(tl, bars, cue('w8:faster') - 0.3);
  ctx.sfx('rise', cue('w8:faster') - 0.1, { gain: 0.3 }); ctx.sfx('drop', cue('w8:less') - 0.2, { gain: 0.35 });
  const W8c = cue('w8:doubling') - 0.35;
  fx.out(tl, bars, W8c);
  const x23 = chip(world, '2× OR 3×', { x: 960, y: 430, w: 600, h: 150, size: 96, color: C.sun });
  fx.in(tl, x23, cue('w8:doubling') - 0.15);
  const unl = label(world, 'SAME UNDERSTANDING?', { x: 960, y: 580, size: 60, color: C.paper, cls: 't-display' }); fx.in(tl, unl, cue('w8:understanding') - 0.1);
  const vu = label(world, 'UNLIKELY', { x: 960, y: 680, size: 72, color: C.coral, cls: 't-display' }); fx.in(tl, vu, cue('w8:unlikely') - 0.1);
  ctx.sfx('thud', cue('w8:unlikely') - 0.1, { gain: 0.4 });
  const kSkim = keyPhrase(world, 'Mostly *skimming*', { x: 960, y: 850, size: 110 }); fx.in(tl, kSkim, cue('w8:skimming') - 0.2);
  const W9 = cue('w9') - 0.35;
  [l16, x23, unl, vu, kSkim].forEach((n) => fx.out(tl, n, W9));

  // ------------------------------------------------------------ w9: Lobe; the bridge
  const lobe = Lobe(lobeL, { x: 1500, y: 600, size: 320 }); lobe.idle(ctx); lobe.look(-0.7, 0);
  fx.in(tl, lobe, cue('w9') - 0.2, { dur: 0.45 });
  const kC = keyPhrase(world, 'Cuts *corners*', { x: 720, y: 430, size: 120 }); fx.in(tl, kC, cue('w9:speed') - 0.2); fx.out(tl, kC, cue('w9:sometimes') - 0.3);
  const kW = keyPhrase(world, 'Every word, still _wrong_', { x: 720, y: 560, size: 100 }); fx.in(tl, kW, cue('w9:sometimes') - 0.1);
  lobe.squint(tl, cue('w9:corners'), 0.5, 0.35); lobe.surprise(tl, cue('w9:wrong'), 0.4);
}
