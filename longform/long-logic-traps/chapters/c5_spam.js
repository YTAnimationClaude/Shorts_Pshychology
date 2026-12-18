// Chapter 5 (puzzle 6 / 7): the spam filter (base-rate neglect).
// s1 100 envelopes, one coral, "1 IN 100". s2 a cyan filter funnel: a coral envelope comes out flagged ("CATCHES 90% OF
// SPAM"), then a paper one ("FLAGS 9% OF NORMAL MAIL"). s3 one big flagged envelope, "FLAGGED. SPAM?", think6.
// s4 "90%?" (coral, most people's guess). s5 "ABOUT 9%" (sun), then 1,000 tiny envelopes (canvas). s6 10 turn coral, 9
// get flags. s7 990 normal, 89 of them flagged in a left-to-right wave. s8 the 98 flagged fly into one pile: "9 OF 98",
// "UNDER 1 IN 10". s9 Lobe's eye-line on "90%", "1 IN 100" fades, "Base rate neglect". s10 bars ABOUT 4% vs ABOUT 24%, x 6.
// s11 "%" (new) vs counting envelopes (old), then the four face-down cards slide in.
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, label, keyPhrase, headline, tag, thinkRing, Lobe, fx, svgLayer, canvas2d, arrow } from '/engine/js/kit.js';
import { envCanvas, flagCanvas, envNode, funnel, SHADE } from './lib/c_parts.js';
import { puzzleCard } from './lib/cards.js';

const sstep = (u) => { u = clamp(u); return u * u * (3 - 2 * u); };
const backOut = (u) => { u = clamp(u); const s = 1.7; return 1 + (s + 1) * Math.pow(u - 1, 3) + s * Math.pow(u - 1, 2); };

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const world = ctx.layer('world', 10), lobeL = ctx.layer('lobe', 15), ui = ctx.layer('ui', 20);
  for (const l of [world, lobeL, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);

  const t6 = tag(ui, 'Puzzle 6 / 7'); fx.fadeIn(tl, t6, 0.2, 0.4); fx.fadeOut(tl, t6, cue('s9') - 0.4);

  const lobe = Lobe(lobeL, { x: 0, y: 0, size: 220 }); gsap.set(lobe, { x: 1640, y: 520 }); lobe.idle(ctx); lobe.look(-0.9, 0);
  fx.in(tl, lobe, 0.3, { dur: 0.4 });
  lobe.blink(tl, 2.2);

  // ================================================================ s1: 100 envelopes, one is spam (canvas)
  const cv = canvas2d(world);
  const G1 = { cols: 10, px: 76, py: 56, w: 60, h: 40, cx: 760, cy: 450 };
  const SPAM1 = 36;
  const g1In = cue('s1') - 0.1, g1Out = cue('s2') - 0.35, tSpam1 = cue('s1:spam') - 0.12;
  const one = headline(world, '*1* IN 100', { x: 760, y: 830, size: 120, width: 900 });
  fx.in(tl, one, cue('s1:hundred') - 0.25); fx.out(tl, one, g1Out);
  ctx.sfx('swish', g1In, { gain: 0.4 }); ctx.sfx('pop', tSpam1, { pitch: 3, gain: 0.6 });
  lobe.lookTo(tl, cue('s1:spam'), -0.8, -0.1);

  // ================================================================ s2: the filter
  const S2 = el('div', 'layer'); world.appendChild(S2); const s2 = svgLayer(S2);
  const FX = 380, FY = 470;
  const fun = funnel(s2, FX, FY, 330);
  gsap.set(S2, { autoAlpha: 0 }); tl.to(S2, { autoAlpha: 1, duration: 0.3 }, cue('s2') - 0.25);
  fx.in(tl, fun, cue('s2:filter') - 0.4);
  const eSpam = envNode(S2, { x: FX, y: 150, w: 110, h: 74, color: C.coral, shade: SHADE.coral, flag: true });
  const eNorm = envNode(S2, { x: FX, y: 150, w: 110, h: 74, flag: true });
  for (const [e, tIn, tFlag, tOut] of [[eSpam, cue('s2:catches') - 0.3, cue('s2:ninety'), cue('s2:But') - 0.1], [eNorm, cue('s2:flags') - 0.35, cue('s2:nine'), cue('s3') - 0.4]]) {
    gsap.set(e, { autoAlpha: 0 }); gsap.set(e.flag, { scale: 0 });
    tl.fromTo(e, { autoAlpha: 0, y: 80 }, { autoAlpha: 1, y: 170, duration: 0.25, ease: 'power2.out', immediateRender: false }, tIn);
    tl.to(e, { y: 420, scale: 0.4, duration: 0.35, ease: 'power2.in' }, tIn + 0.3);
    tl.to(e, { y: 800, scale: 1, duration: 0.4, ease: 'back.out(1.6)' }, tIn + 0.65);
    tl.to(e.flag, { scale: 1, duration: 0.3, ease: 'back.out(2.2)' }, tFlag);
    ctx.sfx('whoosh', tIn + 0.3, { gain: 0.35 }); ctx.sfx('pop', tFlag, { pitch: 5, gain: 0.5 });
    tl.to(e, { autoAlpha: 0, x: '+=60', duration: 0.25 }, tOut);
  }
  const lab1 = label(S2, `CATCHES <span style="color:${C.sun}">90%</span> OF SPAM`, { x: 1010, y: 400, size: 56 });
  const lab2 = label(S2, `FLAGS <span style="color:${C.sun}">9%</span> OF NORMAL MAIL`, { x: 1010, y: 560, size: 56 });
  const ico1 = envNode(S2, { x: 1010, y: 320, w: 70, h: 48, color: C.coral, shade: SHADE.coral });
  fx.in(tl, lab1, cue('s2:catches') - 0.1); fx.in(tl, ico1, cue('s2:catches'));
  fx.in(tl, lab2, cue('s2:flags') - 0.1);
  const mist = label(S2, 'BY MISTAKE', { x: 1010, y: 650, size: 48, color: C.coral, cls: 't-display' });
  fx.in(tl, mist, cue('s2:mistake') - 0.15);
  lobe.lookTo(tl, cue('s2:filter'), -1, 0); lobe.lookTo(tl, cue('s2:catches') + 0.2, -0.6, -0.3); lobe.lookTo(tl, cue('s2:mistake'), -0.6, 0.2);
  lobe.blink(tl, cue('s2:But'));
  fx.out(tl, S2, cue('s3') - 0.3, { y: 0 });

  // ================================================================ s3: one flagged email, think6
  const big = envNode(world, { x: 760, y: 470, w: 440, h: 300, flag: true });
  gsap.set(big.flag, { scale: 0 });
  fx.in(tl, big, cue('s3') - 0.1); ctx.sfx('swish', cue('s3') - 0.1, { gain: 0.45 });
  tl.to(big.flag, { scale: 1, duration: 0.35, ease: 'back.out(2.2)' }, cue('s3:flagged') - 0.05); ctx.sfx('pop', cue('s3:flagged'), { pitch: 4 });
  const q3 = headline(world, 'FLAGGED. *SPAM?*', { x: 760, y: 800, size: 96, width: 1000 });
  fx.in(tl, q3, cue('s3:Roughly') - 0.1);
  lobe.lookTo(tl, cue('s3'), -0.9, -0.1);
  const ring6 = thinkRing(world, { x: 1700, y: 860, r: 54 }); gsap.set(ring6, { autoAlpha: 0 });
  const th6 = ctx.beat('think6');
  tl.to(ring6, { autoAlpha: 1, duration: 0.2 }, th6.s - 0.1); ring6.run(tl, th6.s, th6.e - th6.s); tl.to(ring6, { autoAlpha: 0, duration: 0.2 }, th6.e);
  lobe.blink(tl, th6.s + 1.5); lobe.blink(tl, th6.s + 4.2);
  fx.out(tl, q3, cue('s4') - 0.2);

  // ================================================================ s4-s5: the guess and the answer
  tl.to(big, { x: 330, y: 470, scale: 0.5, duration: 0.5, ease: 'power3.inOut' }, cue('s4') - 0.35);
  const g90 = headline(world, '_90%?_', { x: 960, y: 420, size: 240, width: 900 });
  fx.in(tl, g90, cue('s4:Ninety') - 0.12); ctx.sfx('pop', cue('s4:Ninety') - 0.1, { pitch: -2 });
  const most = label(world, "MOST PEOPLE'S GUESS", { x: 960, y: 640, size: 52, color: C.paper });
  fx.in(tl, most, cue('s4:many') - 0.15);
  fx.pulse(tl, g90, cue('s4:filter'), { scale: 1.08 });
  lobe.lookTo(tl, cue('s4'), -0.7, -0.2); lobe.squint(tl, cue('s4:answer'), 1.2, 0.3);
  // the strike and the real answer
  const strike = el('div', 'abs', { left: '700px', top: '412px', width: '520px', height: '16px', background: C.paper, borderRadius: '8px', transformOrigin: '0 50%' });
  world.appendChild(strike); gsap.set(strike, { scaleX: 0, rotation: -8 });
  tl.to(strike, { scaleX: 1, duration: 0.25, ease: 'power2.out' }, cue('s5:real') - 0.05);
  tl.to([g90, strike], { autoAlpha: 0, y: '-=120', scale: 0.7, duration: 0.3, ease: 'power2.in' }, cue('s5:nine') - 0.35);
  fx.out(tl, most, cue('s5:nine') - 0.35);
  const a9 = headline(world, 'ABOUT *9%*', { x: 960, y: 450, size: 200, width: 1100 });
  fx.in(tl, a9, cue('s5:nine') - 0.12); ctx.sfx('ding', cue('s5:nine'), { gain: 0.5 });
  lobe.surprise(tl, cue('s5:nine'), 0.7);
  const cnt = label(world, "LET'S COUNT", { x: 960, y: 650, size: 56, color: C.cyan, cls: 't-display' });
  fx.in(tl, cnt, cue('s5:count') - 0.15);
  for (const n of [a9, cnt, big]) fx.out(tl, n, cue('s5:Take') - 0.15);

  // ================================================================ s5-s8: 1,000 emails (canvas)
  tl.to(lobe, { x: 1720, y: 850, scale: 0.55, duration: 0.6, ease: 'power3.inOut' }, cue('s5:Take') - 0.2);
  const G = { cols: 40, rows: 25, px: 32, py: 24, w: 24, h: 16, x0: 136, y0: 196 };
  const N = G.cols * G.rows;
  const R = ctx.rng('spam-grid');
  const idx = [...Array(N).keys()];
  for (let i = N - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  const spam = idx.slice(0, 10), normFlag = idx.slice(10, 99);              // 10 spam, 89 flagged normal
  const caught = spam.slice(0, 9);                                          // 9 of the 10 spam caught
  const isSpam = new Uint8Array(N), flagT = new Float64Array(N).fill(Infinity), spamT = new Float64Array(N).fill(Infinity);
  const tGrid = cue('s5:thousand') - 0.2, tTen = cue('s6:ten') - 0.15, tNine = cue('s6:nine') - 0.1, tWave = cue('s7:Nine') + 0.05;
  spam.forEach((i, k) => { isSpam[i] = 1; spamT[i] = tTen + k * 0.05; });
  caught.forEach((i, k) => { flagT[i] = tNine + k * 0.06; });
  normFlag.forEach((i) => { flagT[i] = tWave + ((i % G.cols) / G.cols) * 1.3; });
  // the pile: 98 flagged (9 coral first), 14 x 7, bigger envelopes
  const pile = [...caught, ...normFlag.slice().sort((a, b) => (a % G.cols) - (b % G.cols) || a - b)];
  const P = { cols: 14, px: 50, py: 38, scale: 1.7, cx: 780, cy: 440 };
  const pileOf = new Map(); pile.forEach((i, j) => pileOf.set(i, j));
  const tFly = cue('s8:flagged') - 0.2, tGridOut = cue('s9') - 0.45;
  const pos = (i) => [G.x0 + (i % G.cols) * G.px + G.w / 2, G.y0 + Math.floor(i / G.cols) * G.py + G.h / 2];
  const pilePos = (j) => [P.cx + ((j % P.cols) - (P.cols - 1) / 2) * P.px, P.cy + (Math.floor(j / P.cols) - 3) * P.py];

  ctx.onFrame((t) => {
    const g = cv.g; g.clearRect(0, 0, 1920, 1080);
    // ---- s1 grid of 100
    if (t > g1In - 0.1 && t < g1Out + 0.4) {
      const out = clamp((t - g1Out) / 0.3);
      for (let i = 0; i < 100; i++) {
        const c = i % 10, r = Math.floor(i / 10);
        const a = clamp((t - (g1In + (c + r) * 0.03)) / 0.25); if (a <= 0) continue;
        const s = backOut(a) * (1 - out * 0.3);
        const x = G1.cx + (c - 4.5) * G1.px, y = G1.cy + (r - 4.5) * G1.py;
        const sp = i === SPAM1 && t >= tSpam1;
        const pop = sp ? 1 + 0.35 * Math.max(0, 1 - Math.abs(t - tSpam1 - 0.12) / 0.15) : 1;
        envCanvas(g, x, y, G1.w * s * pop, G1.h * s * pop, sp ? C.coral : C.paper, sp ? SHADE.coral : SHADE.paper, Math.min(a, 1) * (1 - out) * (sp ? 1 : 0.85));
      }
    }
    // ---- 1,000 grid
    if (t < tGrid - 0.05 || t > tGridOut + 0.4) return;
    const gOut = clamp((t - tGridOut) / 0.35);
    const dim = clamp((t - tFly) / 0.6);
    const flying = [];
    for (let i = 0; i < N; i++) {
      const c = i % G.cols, r = Math.floor(i / G.cols);
      const a = clamp((t - (tGrid + (c + r) * 0.012)) / 0.2); if (a <= 0) continue;
      const sp = isSpam[i] && t >= spamT[i];
      const fl = t >= flagT[i];
      const [x, y] = pos(i);
      if (fl && pileOf.has(i)) { flying.push(i); continue; }
      const alpha = a * (1 - gOut) * (1 - 0.94 * dim);
      const k = backOut(a);
      const sw = sp ? 1 + 0.5 * Math.max(0, 1 - Math.abs(t - spamT[i] - 0.1) / 0.18) : 1;
      envCanvas(g, x, y, G.w * k * sw, G.h * k * sw, sp ? C.coral : C.paper, sp ? SHADE.coral : SHADE.paper, alpha * (sp ? 1 : 0.8));
    }
    for (const i of flying) {
      const j = pileOf.get(i), [x0, y0] = pos(i), [x1, y1] = pilePos(j);
      const u = sstep((t - (tFly + j * 0.008)) / 0.75);
      const x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u - Math.sin(u * Math.PI) * 40, s = 1 + (P.scale - 1) * u;
      const sp = isSpam[i];
      const alpha = 1 - gOut;
      const fu = clamp((t - flagT[i]) / 0.22);
      envCanvas(g, x, y, G.w * s, G.h * s, sp ? C.coral : C.paper, sp ? SHADE.coral : SHADE.paper, alpha);
      flagCanvas(g, x + G.w * s * 0.36, y - G.h * s * 0.3, 13 * s * backOut(fu), alpha);
    }
  });
  ctx.sfx('shimmer', tGrid, { gain: 0.35 });
  ctx.sfx('pop', tTen, { pitch: 2, gain: 0.5 }); ctx.sfx('tick', tNine, { gain: 0.4 });
  ctx.sfx('rise', tWave, { gain: 0.3 }); ctx.sfx('whoosh', tFly, { gain: 0.5 });

  // labels column (right)
  const LX = 1625;
  const L1 = headline(world, '1,000 EMAILS', { x: LX, y: 250, size: 60, width: 420 });
  const L2 = headline(world, '_10_ SPAM', { x: LX, y: 360, size: 60, width: 420 });
  const L3 = headline(world, '*9* CAUGHT', { x: LX, y: 450, size: 60, width: 420 });
  const L4 = headline(world, '990 NORMAL', { x: LX, y: 580, size: 60, width: 420 });
  const L5 = headline(world, '*89* FLAGGED', { x: LX, y: 670, size: 60, width: 420 });
  fx.in(tl, L1, cue('s5:thousand') - 0.1); fx.in(tl, L2, cue('s6:ten') - 0.15); fx.in(tl, L3, cue('s6:nine') - 0.1);
  fx.in(tl, L4, cue('s7:nine') - 0.1); fx.in(tl, L5, cue('s7:eighty-nine') - 0.15);
  ctx.sfx('pop', cue('s7:eighty-nine') - 0.1, { pitch: 4, gain: 0.5 });
  for (const n of [L1, L2, L3, L4, L5]) fx.out(tl, n, tFly - 0.1);
  lobe.lookTo(tl, cue('s5:thousand'), -1, -0.6); lobe.blink(tl, cue('s6:That\'s'));
  lobe.lookTo(tl, cue('s7:Nine'), -1, -0.8); lobe.lookTo(tl, cue('s7:Nine') + 1.0, -1, -0.5, 0.6);
  // s8 pile labels
  const p98 = headline(world, '*9* OF 98', { x: P.cx, y: 690, size: 120, width: 900 });
  fx.in(tl, p98, cue('s8:only') - 0.1); ctx.sfx('pop', cue('s8:nine'), { pitch: 2 });
  const u10 = keyPhrase(world, 'Under *1* *in* *10*', { x: P.cx, y: 840, size: 84 });
  fx.in(tl, u10, cue('s8:Under') - 0.1); ctx.sfx('ding', cue('s8:Under'), { gain: 0.45 });
  const lab98 = label(world, 'FLAGGED PILE', { x: P.cx, y: 250, size: 52, color: C.cyan, cls: 't-display' });
  fx.in(tl, lab98, cue('s8:pile') - 0.1);
  lobe.lookTo(tl, cue('s8:pile'), -1, -0.5); lobe.surprise(tl, cue('s8:Under'), 0.6);
  for (const n of [p98, u10, lab98]) fx.out(tl, n, tGridOut);

  // ================================================================ s9: base rate neglect
  tl.to(lobe, { x: 560, y: 500, scale: 1.3, duration: 0.6, ease: 'power3.inOut' }, cue('s9') - 0.45);
  lobe.lookTo(tl, cue('s9') - 0.2, 0.9, -0.4);
  const S9 = el('div', 'layer'); world.appendChild(S9); const s9 = svgLayer(S9);
  const eye = svg('line', { x1: 660, y1: 470, x2: 1060, y2: 400, stroke: C.sun, 'stroke-width': 8, 'stroke-linecap': 'round', opacity: 0.9 });
  s9.appendChild(eye); fx.draw(tl, eye, cue('s9:grabbed') - 0.1, 0.35);
  const n90 = headline(world, '*90%*', { x: 1270, y: 390, size: 220, width: 700 });
  const n100 = headline(world, '1 IN 100', { x: 1270, y: 620, size: 96, width: 700 });
  fx.in(tl, n100, cue('s9') - 0.1);
  fx.in(tl, n90, cue('s9:grabbed') - 0.05); ctx.sfx('pop', cue('s9:grabbed'), { pitch: 3 });
  fx.pulse(tl, n90, cue('s9:ninety'), { scale: 1.1 });
  tl.to(n100, { autoAlpha: 0.18, duration: 0.6, ease: 'none' }, cue('s9:forgot'));
  ctx.sfx('drop', cue('s9:forgot'), { gain: 0.35 });
  lobe.blink(tl, cue('s9:Psychologists'));
  const brn = keyPhrase(world, 'Base rate *neglect*', { x: 960, y: 860, size: 96 });
  fx.in(tl, brn, cue('s9:base') - 0.12); ctx.sfx('ding', cue('s9:neglect'), { gain: 0.4 });
  for (const n of [S9, n90, n100, brn]) fx.out(tl, n, cue('s10') - 0.25);

  // ================================================================ s10: counts fix it
  tl.to(lobe, { x: 1660, y: 560, scale: 1, duration: 0.6, ease: 'power3.inOut' }, cue('s10') - 0.3);
  lobe.lookTo(tl, cue('s10'), -0.9, 0);
  const fixed = keyPhrase(world, 'What *fixed* it?', { x: 870, y: 170, size: 88 });
  fx.in(tl, fixed, cue('s10:fixed') - 0.2); fx.out(tl, fixed, cue('s10:review') - 0.2);
  const right = label(world, 'GOT IT RIGHT', { x: 870, y: 170, size: 64, cls: 't-display' });
  fx.in(tl, right, cue('s10:review') - 0.05);
  const simp = label(world, 'SIMPLEST VERSIONS', { x: 870, y: 238, size: 48, color: C.cyan });
  fx.in(tl, simp, cue('s10:simplest') - 0.1);
  const BX = [620, 1120], BASE = 790, BW = 210, MAXH = 430;
  const barL = el('div', 'layer'); world.appendChild(barL);
  barL.appendChild(el('div', 'abs', { left: '420px', top: BASE + 'px', width: '900px', height: '6px', background: C.line, borderRadius: '3px' }));
  const mk = (x, v, col, shade, name, val) => {
    const b = el('div', 'abs', { left: x - BW / 2 + 'px', top: BASE + 'px', width: BW + 'px', height: '0px', background: col, borderRadius: '18px 18px 0 0', boxShadow: `inset -24px 0 0 ${shade}` });
    barL.appendChild(b);
    const nm = label(barL, name, { x, y: BASE + 60, size: 52, color: C.cyan });
    const vl = headline(barL, val, { x, y: BASE - MAXH * v / 24 - 56, size: 64, width: 500 });
    return { b, nm, vl, h: MAXH * v / 24 };
  };
  const b1 = mk(BX[0], 4, C.paper, SHADE.paper, 'PERCENTAGES', 'ABOUT 4%');
  const b2 = mk(BX[1], 24, C.sun, SHADE.sun, 'COUNTS', 'ABOUT *24%*');
  gsap.set(barL.firstChild, { autoAlpha: 0 }); tl.to(barL.firstChild, { autoAlpha: 1, duration: 0.3 }, cue('s10:Counting') - 0.3);
  fx.in(tl, b2.nm, cue('s10:Counting') - 0.1); fx.in(tl, b1.nm, cue('s10:percentages') - 0.15);
  const tGrow = cue('s10:six') - 0.15;
  for (const [bb, d] of [[b1, 0], [b2, 0.15]]) tl.fromTo(bb.b, { height: 0, top: BASE }, { height: bb.h, top: BASE - bb.h, duration: 0.7, ease: 'power3.out', immediateRender: false }, tGrow + d);
  ctx.sfx('rise', tGrow, { gain: 0.35 });
  const sv = svgLayer(barL);
  const arr = arrow(sv, BX[0] + BW / 2 + 30, BASE - 60, BX[1] - BW / 2 - 30, BASE - b2.h * 0.55, { color: C.sun, width: 9, bend: 0.12 });
  fx.draw(tl, arr.path, tGrow + 0.4, 0.45); gsap.set(arr.head, { autoAlpha: 0 }); tl.to(arr.head, { autoAlpha: 1, duration: 0.1 }, tGrow + 0.8);
  const x6 = headline(barL, '*×* *6*', { x: 850, y: 470, size: 120, width: 400 });
  fx.in(tl, x6, cue('s10:six') - 0.05); ctx.sfx('pop', cue('s10:six'), { pitch: 5 });
  fx.in(tl, b1.vl, cue('s10:four') - 0.15); fx.in(tl, b2.vl, cue('s10:twenty-four') - 0.15);
  ctx.sfx('tick', cue('s10:four'), { gain: 0.4 }); ctx.sfx('ding', cue('s10:twenty-four'), { gain: 0.45 });
  lobe.lookTo(tl, cue('s10:six'), -0.9, -0.4); lobe.surprise(tl, cue('s10:twenty-four'), 0.6);
  lobe.blink(tl, cue('s10:review') + 0.3);
  for (const n of [barL, right, simp]) fx.out(tl, n, cue('s11') - 0.3, { y: 0 });

  // ================================================================ s11: % is new, counting is old; back to the cards
  const pct = headline(world, '%', { x: 520, y: 410, size: 300, width: 400, color: C.paper });
  fx.in(tl, pct, cue('s11:percentages') - 0.15); ctx.sfx('pop', cue('s11:percentages') - 0.1, { pitch: -2 });
  const lNew = label(world, 'NEW', { x: 520, y: 650, size: 64, color: C.cyan, cls: 't-display' }); fx.in(tl, lNew, cue('s11:new') - 0.1);
  const row = []; const tC = cue('s11:counting') - 0.1;
  for (let k = 0; k < 5; k++) {
    const x = 980 + k * 110;
    const e = envNode(world, { x, y: 420, w: 84, h: 58 });
    const n = label(world, String(k + 1), { x, y: 520, size: 56, color: C.sun, cls: 't-display' });
    fx.in(tl, e, tC + k * 0.16, { dur: 0.3 }); fx.in(tl, n, tC + k * 0.16 + 0.05, { dur: 0.3 });
    ctx.sfx('tick', tC + k * 0.16, { pitch: k * 2, gain: 0.35 }); row.push(e, n);
  }
  const lOld = label(world, 'OLD', { x: 1200, y: 650, size: 64, color: C.cyan, cls: 't-display' }); fx.in(tl, lOld, cue('s11:old') - 0.1);
  lobe.lookTo(tl, cue('s11:percentages'), -1, -0.2); lobe.lookTo(tl, cue('s11:counting'), -0.4, -0.2);
  const knows = keyPhrase(world, 'Problems it *knows*', { x: 860, y: 850, size: 88 });
  fx.in(tl, knows, cue('s11:problem') - 0.2); lobe.blink(tl, cue('s11:knows'));
  for (const n of [pct, lNew, lOld, knows, ...row]) fx.out(tl, n, cue('s11:Which') - 0.1);
  tl.to(lobe, { x: 1720, y: 850, scale: 0.6, duration: 0.5, ease: 'power3.inOut' }, cue('s11:Which') - 0.1);
  const cards = [540, 820, 1100, 1380].map((x) => puzzleCard(world, { x, y: 520, fill: C.line, text: '?', color: C.sun, size: 120 }));
  cards.forEach((c, i) => {
    gsap.set(c, { autoAlpha: 0 });
    tl.fromTo(c, { autoAlpha: 0, x: 1980 + i * 120, rotation: 8 }, { autoAlpha: 1, x: [540, 820, 1100, 1380][i], rotation: 0, duration: 0.55, ease: 'power3.out', immediateRender: false }, cue('s11:brings') - 0.2 + i * 0.12);
    ctx.sfx('swish', cue('s11:brings') - 0.2 + i * 0.12, { gain: 0.35, pitch: i });
  });
  lobe.lookTo(tl, cue('s11:cards'), -1, -0.4);
}
