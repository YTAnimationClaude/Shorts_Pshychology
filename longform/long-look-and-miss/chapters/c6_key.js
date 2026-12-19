// Chapter 6: the experts, the key, the ending.
// k1 a monitor with a lung scan (nodules ringed cyan), a pawn radiologist, the gorilla, "48× A NODULE"; k2 24 pawns
// (20 missed, 4 saw it), then gaze dots landing on the gorilla, LOOKED RIGHT AT IT; k3 "Looking for nodules", a crossed
// NODULE tag on the gorilla; k4 Lobe leaning in, the big key, "STOP?"; k5 the replay of c2's q2 display (CONJ64 + KEY,
// no transform, stopwatch 3.5 -> 7.5 s in real time), a sun ring on the key, 4 SECONDS, the letters dim; k6 the display
// shrinks left, a sieve (T shapes fall through, the key bounces off), a timeline of the video with one sun tick,
// "Rare + unexpected"; k6b the open fridge, gaze dots skip the butter, another hand takes it; k7 Lobe and four chips, an
// eye with a coral cross; k8 c1's frame 0 again (still panel, field + DOTS10 under C1_VIEW, the headline), hold, fade.
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, label, keyPhrase, headline, Lobe, fx, svgLayer, arrow, canvas2d, figure } from '/engine/js/kit.js';
import { FIELD, KEY, CONJ64, DOTS10, drawField, drawDisplay, drawItem, drawKey, drawClock } from './lib/search.js';
import { C1_VIEW, C1_HEAD } from './c1_odd.js';
import { scene, stillPanel, drawScan, NODULES, GORILLA, drawFridge, drawButter, drawReach, BUTTER } from './lib/c56_draw.js';
import { group, ringAt, check, cross, eyeIcon, bubble, pill } from './lib/c56_icons.js';

const sstep = (u) => { u = clamp(u); return u * u * (3 - 2 * u); };
const offscreen = (fn) => { const cv = document.createElement('canvas'); cv.width = 1920; cv.height = 1080; fn(cv.getContext('2d')); return cv; };
const VIEW = C1_VIEW || { scale: 0.86, dx: 0, dy: 40 };
const HEAD = C1_HEAD || { text: 'Find the *odd* *one* out', x: 960, y: 122, size: 96, width: 1700 };

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { fixed: 0 });
  const world = ctx.layer('world', 10), lobeL = ctx.layer('lobe', 15), calm = ctx.layer('calm', 25), stim = ctx.layer('stim', 30), ui = ctx.layer('ui', 40);
  for (const l of [world, lobeL, calm, stim, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const still = stillPanel(calm);

  // ------------------------------------------------------------ k1-k3: the radiologists and the gorilla
  const SC = { x: 760, y: 470, r: 290 }, k = SC.r / 300;
  const at = (dx, dy) => ({ x: SC.x + dx * k, y: SC.y + dy * k });
  const gor = at(GORILLA.dx, GORILLA.dy);
  const MON = scene(world);
  const mon = el('div', 'abs', { left: SC.x - 400 + 'px', top: SC.y - 330 + 'px', width: '800px', height: '660px', borderRadius: '30px', background: '#262C3A', boxShadow: '0 34px 60px rgba(2,4,14,.5), inset 3px 3px 0 rgba(120,140,255,.3)' });
  MON.appendChild(mon);
  const scv = canvas2d(MON);
  const tGor = cue('k1:gorilla') - 0.15;
  let lastG = -1;
  ctx.onFrame((t) => {
    const gA = +clamp((t - tGor) / 0.3).toFixed(3);
    if (gA === lastG) return; lastG = gA;
    scv.g.clearRect(0, 0, 1920, 1080); drawScan(scv.g, SC.x, SC.y, SC.r, { gorilla: gA });
  });
  gsap.set(MON, { autoAlpha: 0 });
  tl.fromTo(MON, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out', immediateRender: false }, cue('k1:study') - 0.2);
  ctx.sfx('swish', cue('k1:study') - 0.2, { gain: 0.4 });
  const kExp = keyPhrase(world, 'Even *experts*', { x: 960, y: 520, size: 130 }); fx.in(tl, kExp, cue('k1') - 0.15); fx.out(tl, kExp, cue('k1:study') - 0.35);
  const doc = figure(world, { x: 1450, y: 680, size: 320, color: C.paper }); fx.in(tl, doc, cue('k1:twenty-four') - 0.15);
  const l24 = label(world, '24 RADIOLOGISTS', { x: 1450, y: 900, size: 48, color: C.cyan, cls: 't-mono' }); fx.in(tl, l24, cue('k1:radiologists') - 0.1);
  const s1 = svgLayer(MON);
  const nodRings = NODULES.map(([nx, ny], i) => { const p = at(nx, ny); return ringAt(tl, s1, p.x, p.y, 22, cue('k1:nodules') - 0.15 + i * 0.07, { color: C.cyan, width: 5 }); });
  const lNod = label(MON, 'NODULES', { x: SC.x, y: 880, size: 52, color: C.cyan, cls: 't-mono' }); fx.in(tl, lNod, cue('k1:nodules') - 0.1);
  ctx.sfx('tick', cue('k1:nodules') - 0.1, { gain: 0.35 });
  const rGor = ringAt(tl, s1, gor.x, gor.y, 74, cue('k1:gorilla') + 0.1); ctx.sfx('pop', cue('k1:gorilla'), { gain: 0.5 });
  const l48 = label(world, '48× A NODULE', { x: 1450, y: 300, size: 56, color: C.cyan, cls: 't-mono' }); fx.in(tl, l48, cue('k1:forty-eight') - 0.1);
  const l48a = arrow(svgLayer(world), 1225, 330, gor.x + 90, gor.y - 10, { color: C.cyan, width: 6, bend: 0.15 });
  gsap.set(l48a, { autoAlpha: 0 }); tl.to(l48a, { autoAlpha: 1, duration: 0.25 }, cue('k1:times') - 0.1);
  // k2: out for the grid, back for the eye tracking
  const K2 = cue('k2'), ET = cue('k2:eye') - 0.25;
  tl.to(MON, { autoAlpha: 0, duration: 0.25 }, K2 - 0.3); tl.to(MON, { autoAlpha: 1, duration: 0.3 }, ET);
  for (const n of [doc, l24, l48, l48a]) tl.to(n, { autoAlpha: 0, duration: 0.25 }, K2 - 0.3);
  tl.to([...nodRings, lNod], { autoAlpha: 0, duration: 0.2 }, K2 - 0.3);
  const GRID = scene(world);
  const SAW = new Set([3, 10, 16, 21]);
  const pawns = [];
  for (let i = 0; i < 24; i++) {
    const c = i % 6, r = Math.floor(i / 6);
    const f = figure(GRID, { x: 560 + c * 160, y: 290 + r * 160, size: 120, color: C.paper }); pawns.push(f);
    fx.in(tl, f, K2 - 0.15 + i * 0.015, { dur: 0.3 });
    const parts = f.querySelectorAll('path, circle');
    tl.to(parts, { attr: { fill: SAW.has(i) ? C.sun : C.coral }, duration: 0.25 }, cue("k2:didn't") - 0.1 + (SAW.has(i) ? 0 : 0.05));
    if (!SAW.has(i)) tl.to(f, { opacity: 0.45, duration: 0.25 }, cue("k2:didn't") - 0.05);
  }
  const l2024 = label(GRID, '20 OF 24', { x: 960, y: 140, size: 56, color: C.cyan, cls: 't-mono' }); fx.in(tl, l2024, K2 - 0.05);
  ctx.sfx('pop', K2 - 0.1, { gain: 0.4 }); ctx.sfx('thud', cue("k2:didn't") - 0.1, { gain: 0.4 });
  fx.fadeOut(tl, GRID, ET - 0.3, 0.25);
  // gaze dots landing on the gorilla
  const s2 = svgLayer(MON);
  const GZ = [at(-150, -40), at(-60, -120), at(60, -30), at(100, -70), { x: gor.x - 6, y: gor.y + 4 }];
  const tG0 = cue('k2:showed') - 0.1;
  GZ.forEach((p, i) => {
    const d = group(s2, p.x, p.y, [svg('circle', { cx: p.x, cy: p.y, r: 20, fill: 'none', stroke: C.cyan, 'stroke-width': 6 }), svg('circle', { cx: p.x, cy: p.y, r: 8, fill: C.cyan })]);
    gsap.set(d, { autoAlpha: 0 }); tl.fromTo(d, { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 0.2, ease: 'back.out(2)', immediateRender: false }, tG0 + i * 0.4);
    if (i) { const q = GZ[i - 1]; const ln = svg('line', { x1: q.x, y1: q.y, x2: p.x, y2: p.y, stroke: C.cyan, 'stroke-width': 4, 'stroke-dasharray': '8 8', opacity: 0 }); s2.insertBefore(ln, s2.firstChild); tl.to(ln, { opacity: 0.7, duration: 0.2 }, tG0 + i * 0.4 - 0.05); }
    ctx.sfx('tick', tG0 + i * 0.4, { gain: 0.25, pitch: i });
  });
  const lLook = label(world, 'LOOKED RIGHT AT IT', { x: SC.x, y: 880, size: 52, color: C.sun, cls: 't-mono' }); fx.in(tl, lLook, cue('k2:looked') - 0.1);
  tl.to(rGor, { autoAlpha: 0, duration: 0.2 }, K2 - 0.3); tl.to(rGor, { autoAlpha: 1, duration: 0.2 }, cue('k2:looked') - 0.1);
  // k3: they did their job
  const K3 = cue('k3');
  fx.out(tl, lLook, K3 - 0.25); tl.to(s2, { autoAlpha: 0, duration: 0.3 }, K3 - 0.2);
  const doc3 = figure(world, { x: 1450, y: 680, size: 320, color: C.paper }); fx.in(tl, doc3, K3 - 0.1);
  const s3 = svgLayer(world);
  const ck3 = group(s3, 1450, 430, [check(1450, 430, 1.4)]); fx.in(tl, ck3, cue('k3:exactly') - 0.1, { y: 0 }); ctx.sfx('ding', cue('k3:exactly'), { gain: 0.35 });
  const kNod = keyPhrase(world, 'Looking for *nodules*', { x: 960, y: 880, size: 84 }); fx.in(tl, kNod, cue('k3:Looking') - 0.1);
  const tagN = pill(world, 'NODULE', { x: 1300, y: 250, size: 48, color: C.cyan });
  const tagX = svgLayer(world); const strike = svg('line', { x1: 1185, y1: 250, x2: 1415, y2: 250, stroke: C.coral, 'stroke-width': 9, 'stroke-linecap': 'round' }); tagX.appendChild(strike);
  const tagLine = svg('line', { x1: 1180, y1: 270, x2: gor.x + 60, y2: gor.y - 20, stroke: C.paper, 'stroke-width': 4, 'stroke-dasharray': '8 8' }); tagX.appendChild(tagLine);
  fx.in(tl, tagN, cue('k3:gorilla') - 0.15); gsap.set([strike, tagLine], { opacity: 0 });
  tl.to(tagLine, { opacity: 0.7, duration: 0.2 }, cue('k3:gorilla') - 0.1); tl.to(strike, { opacity: 1, duration: 0.15 }, cue("k3:isn't") - 0.05);
  ctx.sfx('swish', cue("k3:isn't") - 0.05, { gain: 0.4 });
  const K4 = cue('k4');
  for (const n of [MON, doc3, ck3, kNod, tagN, tagX, rGor]) tl.to(n, { autoAlpha: 0, duration: 0.25 }, K4 - 0.35);

  // ------------------------------------------------------------ k4: the key
  const lobe = Lobe(lobeL, { x: 0, y: 0, size: 340 }); gsap.set(lobe, { x: 1000, y: 600 }); lobe.idle(ctx); lobe.look(0, 0.2);
  fx.in(tl, lobe, K4 - 0.15, { dur: 0.45 });
  tl.to(lobe, { scale: 1.12, y: 630, rotation: -5, duration: 0.6, ease: 'power3.inOut' }, cue('k4:brings'));
  const keyBox = el('div', 'abs', { left: '230px', top: '340px', width: '460px', height: '360px' }); lobeL.appendChild(keyBox);
  const kc = canvas2d(keyBox, { w: 460, h: 360 }); drawKey(kc.g, 230, 180, 3.2, -24);
  fx.in(tl, keyBox, cue('k4:key') - 0.15); ctx.sfx('shimmer', cue('k4:key') - 0.1, { gain: 0.5 });
  lobe.lookTo(tl, cue('k4:key'), -1, 0); lobe.lookTo(tl, cue('k4:Did') - 0.1, 0, 0.2); lobe.squint(tl, cue('k4:stop') + 0.3, 0.6, 0.35);
  const stop = bubble(lobeL, 'STOP?', { x: 1450, y: 300, size: 96, tail: 'left' }); fx.in(tl, stop, cue('k4:Did') - 0.1);
  ctx.sfx('pop', cue('k4:Did') - 0.1, { gain: 0.5, pitch: 3 });
  const K5 = cue('k5'), R0 = K5 - 0.6;
  for (const n of [lobe, keyBox, stop]) fx.out(tl, n, R0 - 0.35);
  ctx.sfx('rise', R0 - 1.2, { gain: 0.3 });

  // ------------------------------------------------------------ k5-k6: the replay (c2's q2 display, no transform)
  tl.to(still, { autoAlpha: 1, duration: 0.3, ease: 'none' }, R0 - 0.35);
  const K6 = cue('k6');
  tl.to(still, { autoAlpha: 0, duration: 0.5, ease: 'none' }, K6 - 0.1);
  const RP = scene(stim);
  const rpc = canvas2d(RP);
  const kt = CONJ64.find((it) => it.target);
  const tRing = cue('k5:Here') - 0.1, tDim = cue('k5:Right') - 0.1, tClockOut = K6 - 0.45, tPulse = cue('k6:Everything') - 0.05;
  ctx.onFrame((t) => {
    const g = rpc.g; g.clearRect(0, 0, 1920, 1080);
    if (t < R0 || t > cue('k6b')) return;
    const a = clamp((t - R0) / 0.2);
    g.globalAlpha = a; drawField(g); g.globalAlpha = 1;
    const dim = 1 - 0.85 * sstep((t - tDim) / 0.4);
    drawDisplay(g, CONJ64, { alpha: a * dim });
    g.globalAlpha = a; drawKey(g); g.globalAlpha = 1;
    const ca = a * (1 - clamp((t - tClockOut) / 0.3));
    if (ca > 0) drawClock(g, KEY.start + clamp(t - R0, 0, KEY.dur), { alpha: ca });
    if (t >= tRing) {
      const u = clamp((t - tRing) / 0.3), pu = t > tPulse ? Math.sin(Math.PI * clamp((t - tPulse) / 0.6)) : 0;
      g.save(); g.globalAlpha = Math.min(1, u * 1.5); g.strokeStyle = C.sun; g.lineWidth = 10;
      g.beginPath(); g.arc(KEY.x, KEY.y, (66 + 24 * (1 - u)) * (1 + 0.22 * pu), 0, Math.PI * 2); g.stroke(); g.restore();
    }
  });
  ctx.sfx('swish', R0, { gain: 0.3 }); ctx.sfx('ding', tRing, { gain: 0.55 });
  const p4 = pill(RP, '4 SECONDS', { x: KEY.x, y: KEY.y + 140, size: 52 }); fx.in(tl, p4, cue('k5:four') - 0.15); fx.out(tl, p4, K6 - 0.4);
  // k6: shrink to the left
  const MINI = { x: 560, y: 500, s: 0.5 };
  gsap.set(RP, { transformOrigin: '960px 510px' });
  tl.to(RP, { scale: MINI.s, x: MINI.x - 960, y: MINI.y - 510, duration: 0.7, ease: 'power3.inOut' }, K6 - 0.1);
  const S6 = scene(world); const s6 = svgLayer(S6);
  const ckNice = group(s6, 880, 300, [check(880, 300, 1.2)]); fx.in(tl, ckNice, cue('k6:nice') - 0.1, { y: 0 }); ctx.sfx('ding', cue('k6:nice') - 0.1, { gain: 0.35, pitch: 4 });
  // "think about what your brain was doing": Lobe peeks in on the right
  const lobe6 = Lobe(lobeL, { x: 0, y: 0, size: 220 }); gsap.set(lobe6, { x: 1400, y: 520 }); lobe6.idle(ctx, { phase: 2 }); lobe6.look(-1, 0);
  fx.in(tl, lobe6, cue('k6:think') - 0.15, { dur: 0.4 }); lobe6.squint(tl, cue('k6:brain'), 0.7, 0.4); fx.out(tl, lobe6, cue('k6:set') - 0.4);
  const lBrain = label(world, 'YOUR BRAIN', { x: 1400, y: 720, size: 52, color: C.coral, cls: 't-mono' }); fx.in(tl, lBrain, cue('k6:brain') - 0.1); fx.out(tl, lBrain, cue('k6:set') - 0.4);
  // the sieve: T shapes drop through the gaps, the key bounces off
  const SV = { y: 470, x0: 1080, x1: 1700, gaps: [1200, 1420, 1610], gw: 76 };
  const tS = cue('k6:set') - 0.1, tSE = cue('k6:only') - 0.35;
  const lSet = label(S6, 'SET FOR T', { x: 1390, y: 170, size: 52, color: C.cyan, cls: 't-mono' }); fx.in(tl, lSet, tS); fx.out(tl, lSet, tSE);
  const sieve = canvas2d(S6);
  const DROPS = [{ x: SV.gaps[0], d: 0 }, { x: SV.gaps[2], d: 0.35 }, { x: 1310, d: 0.75, key: true }, { x: SV.gaps[1], d: 1.1 }];
  ctx.onFrame((t) => {
    const g = sieve.g; g.clearRect(0, 0, 1920, 1080);
    if (t < tS || t > tSE + 0.4) return;
    const A = clamp((t - tS) / 0.25) * (1 - clamp((t - tSE) / 0.3));
    g.globalAlpha = A; g.fillStyle = C.cyan;
    let x = SV.x0;
    for (const gx of SV.gaps) { g.fillRect(x, SV.y, gx - SV.gw / 2 - x, 16); x = gx + SV.gw / 2; }
    g.fillRect(x, SV.y, SV.x1 - x, 16);
    for (const d of DROPS) {
      const u = t - (tS + 0.3 + d.d);
      if (u < 0) continue;
      if (!d.key) {
        const y = 230 + 900 * u * u; if (y > 800) continue;
        drawItem(g, { kind: 'T', x: d.x, y, rot: 0, color: C.sun, size: 54 }, { alpha: A * (1 - clamp((y - 700) / 100)) });
      } else {
        const tc = Math.sqrt((SV.y - 22 - 230) / 900);   // time to touch the bar
        let kx = d.x, ky, ang = -24;
        if (u < tc) ky = 230 + 900 * u * u;
        else { const v = u - tc; kx = d.x - 200 * v; ky = SV.y - 22 - 420 * v + 900 * v * v; ang = -24 - 260 * v; }
        if (ky < 800) drawKey(g, kx, ky, 1, ang, C.sun);
        if (u >= tc) {   // the bounce mark (coral)
          g.save(); g.globalAlpha = A * Math.min(1, (u - tc) * 5); g.strokeStyle = C.coral; g.lineWidth = 9; g.lineCap = 'round';
          const cx = d.x, cy = SV.y - 40;
          g.beginPath(); g.moveTo(cx - 20, cy - 20); g.lineTo(cx + 20, cy + 20); g.moveTo(cx + 20, cy - 20); g.lineTo(cx - 20, cy + 20); g.stroke();
          g.setLineDash([10, 10]); g.lineWidth = 5; g.beginPath(); g.moveTo(cx, SV.y - 10); g.quadraticCurveTo(cx - 110, SV.y - 200, cx - 230, SV.y - 60); g.stroke(); g.restore();
        }
      }
    }
    g.globalAlpha = 1;
  });
  ctx.sfx('drop', tS + 0.4, { gain: 0.3 }); ctx.sfx('thud', tS + 0.3 + 0.75 + 0.5, { gain: 0.45 });
  // the timeline of the whole video: one sun tick where the key was
  const q2 = ctx.timing.beats.find((b) => b.id === 'q2'), total = ctx.timing.duration;
  const TL = { x0: 1010, x1: 1780, y: 560 };
  const tickX = TL.x0 + (TL.x1 - TL.x0) * ((q2.start + KEY.start) / total);
  const s6b = svgLayer(S6);
  const bar = svg('rect', { x: TL.x0, y: TL.y - 10, width: TL.x1 - TL.x0, height: 20, rx: 10, fill: 'rgba(244,241,234,.22)' }); s6b.appendChild(bar);
  const cuts = ctx.timing.chapters.slice(1).map((c) => { const x = TL.x0 + (TL.x1 - TL.x0) * (c.start / total); const r = svg('rect', { x: x - 2, y: TL.y - 10, width: 4, height: 20, fill: C.ink }); s6b.appendChild(r); return r; });
  const tick = svg('rect', { x: tickX - 5, y: TL.y - 34, width: 10, height: 68, rx: 4, fill: C.sun }); s6b.appendChild(tick);
  gsap.set([bar, ...cuts, tick], { opacity: 0 });
  const tTL = cue('k6:only') - 0.2;
  tl.to([bar, ...cuts], { opacity: 1, duration: 0.3 }, tTL); tl.fromTo(tick, { opacity: 0, attr: { height: 0, y: TL.y } }, { opacity: 1, attr: { height: 68, y: TL.y - 34 }, duration: 0.3, ease: 'back.out(2)', immediateRender: false }, cue('k6:once') - 0.1);
  const lVid = label(S6, 'THE WHOLE VIDEO', { x: (TL.x0 + TL.x1) / 2, y: 640, size: 48, color: C.cyan, cls: 't-mono' }); fx.in(tl, lVid, cue('k6:whole') - 0.15);
  const lOnce = label(S6, 'ONCE', { x: tickX, y: 470, size: 52, color: C.sun, cls: 't-mono' }); fx.in(tl, lOnce, cue('k6:once') - 0.05);
  ctx.sfx('tick', cue('k6:once') - 0.1, { gain: 0.45 });
  const kRare = keyPhrase(S6, '*Rare* + unexpected', { x: 960, y: 880, size: 88 }); fx.in(tl, kRare, cue('k6:Rare') - 0.15);
  const K6B = cue('k6b');
  fx.fadeOut(tl, S6, K6B - 0.35, 0.3); tl.to(RP, { autoAlpha: 0, duration: 0.3 }, K6B - 0.35);

  // ------------------------------------------------------------ k6b: the butter
  const FR = scene(world);
  const FRIDGE = offscreen((g) => drawFridge(g, { butter: 0 }));
  const fc = canvas2d(FR);
  const tH0 = cue('k6b:someone') - 0.1, tH1 = cue('k6b:finds') + 0.1, tH2 = cue('k6b:right') + 0.5;
  const HAND = (t) => {   // hand position: in from the right, grab, take the butter out to the right
    if (t < tH0) return null;
    if (t < tH1) { const u = sstep((t - tH0) / (tH1 - tH0)); return { x: 2050 + (830 - 2050) * u, y: 452, grab: false }; }
    const u = sstep((t - tH1 - 0.2) / (tH2 - tH1 - 0.2));
    return { x: 830 + 420 * u, y: 452 - 60 * u, grab: t > tH1 + 0.15 };
  };
  ctx.onFrame((t) => {
    const g = fc.g; g.clearRect(0, 0, 1920, 1080);
    if (t < K6B - 0.5 || t > cue('k7')) return;
    g.drawImage(FRIDGE, 0, 0);
    const h = HAND(t);
    if (h && h.grab) drawButter(g, h.x - 30, h.y + 18); else drawButter(g, BUTTER.x, BUTTER.y);
    if (h) drawReach(g, h.x, h.y);
  });
  gsap.set(FR, { autoAlpha: 0 }); tl.fromTo(FR, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out', immediateRender: false }, K6B - 0.2);
  ctx.sfx('whoosh', K6B - 0.2, { gain: 0.4 });
  const sF = svgLayer(FR);
  const FG = [[620, 230], [930, 270], [580, 400], [960, 420], [650, 600], [900, 620]];
  const tF0 = cue('k6b:search') - 0.05, tGive = cue('k6b:give') - 0.05;
  const gzDot = (x, y) => group(sF, x, y, [svg('circle', { cx: x, cy: y, r: 22, fill: 'none', stroke: C.cyan, 'stroke-width': 7 }), svg('circle', { cx: x, cy: y, r: 9, fill: C.cyan })]);
  FG.forEach(([x, y], i) => {
    const d = gzDot(x, y); const a0 = tF0 + i * 0.26;
    gsap.set(d, { autoAlpha: 0 }); tl.fromTo(d, { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 0.15, ease: 'back.out(2)', immediateRender: false }, a0);
    tl.to(d, { autoAlpha: 0, duration: 0.2 }, i === FG.length - 1 ? tGive + 0.1 : a0 + 0.3);
    ctx.sfx('tick', a0, { gain: 0.22, pitch: i });
  });
  const lGive = label(FR, 'GAVE UP', { x: 1420, y: 640, size: 52, color: C.coral, cls: 't-mono' }); fx.in(tl, lGive, tGive); fx.out(tl, lGive, tH0 + 0.2);
  const lFront = label(FR, 'RIGHT IN FRONT OF YOU', { x: 1420, y: 200, size: 52, color: C.cyan, cls: 't-mono' }); fx.in(tl, lFront, cue('k6b:right') - 0.1);
  ctx.sfx('swish', tH0, { gain: 0.4 });
  const ghost = svg('rect', { x: BUTTER.x - 52, y: BUTTER.y - 48, width: 104, height: 52, rx: 8, fill: 'none', stroke: C.sun, 'stroke-width': 5, 'stroke-dasharray': '10 8', opacity: 0 }); sF.appendChild(ghost);
  tl.to(ghost, { opacity: 1, duration: 0.25 }, cue('k6b:eyes') - 0.2);
  const eyeDot = gzDot(BUTTER.x, BUTTER.y - 24); gsap.set(eyeDot, { autoAlpha: 0 });
  tl.fromTo(eyeDot, { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 0.2, ease: 'back.out(2)', immediateRender: false }, cue('k6b:eyes') - 0.1);
  tl.to(eyeDot, { x: 430 - BUTTER.x, y: 380 - (BUTTER.y - 24), duration: 0.6, ease: 'power3.inOut' }, cue('k6b:moved') - 0.2);
  const lThere = label(FR, 'YOUR EYES WERE THERE', { x: 1420, y: 760, size: 48, color: C.paper, cls: 't-mono' }); fx.in(tl, lThere, cue('k6b:eyes') - 0.1);
  ctx.sfx('tick', cue('k6b:eyes') - 0.1, { gain: 0.35 }); ctx.sfx('whoosh', cue('k6b:moved') - 0.2, { gain: 0.3 });
  const K7 = cue('k7');
  fx.fadeOut(tl, FR, K7 - 0.35, 0.3);

  // ------------------------------------------------------------ k7: how your brain searches
  const S7 = scene(world); const s7 = svgLayer(S7);
  const lobe7 = Lobe(lobeL, { x: 0, y: 0, size: 280 }); gsap.set(lobe7, { x: 1580, y: 560 }); lobe7.idle(ctx, { phase: 1 }); lobe7.look(-0.8, 0);
  fx.in(tl, lobe7, K7 - 0.15, { dur: 0.45 });
  const CHIPS = [['COLOR', 'k7:color'], ['SHAPE', 'k7:shape'], ['WHERE THINGS BELONG', 'k7:where'], ['GIVES UP', 'k7:gives']];
  CHIPS.forEach(([txt, w], i) => {
    const n = el('div', 't-mono abs', { fontSize: '52px', fontWeight: 700, color: C.paper, background: C.ink3, padding: '14px 30px', borderRadius: '40px', whiteSpace: 'nowrap', boxShadow: `inset 0 0 0 5px ${C.line}`, letterSpacing: '.04em' }, txt);
    S7.appendChild(n); gsap.set(n, { x: 150, y: 230 + i * 140, yPercent: -50 });
    const a = cue(w) - 0.12;
    fx.in(tl, n, a, { y: 0 }); tl.to(n, { boxShadow: `inset 0 0 0 5px ${C.sun}`, duration: 0.2 }, a);
    if (i === 3) tl.to(n, { color: C.coral, boxShadow: `inset 0 0 0 5px ${C.coral}`, duration: 0.2 }, a);
    ctx.sfx('pop', a, { gain: 0.4, pitch: i * 2 });
  });
  const kAll = keyPhrase(S7, "Doesn't search *everything*", { x: 960, y: 880, size: 88 }); fx.in(tl, kAll, cue("k7:doesn't") - 0.15); fx.out(tl, kAll, cue('k7:makes') - 0.4);
  lobe7.lookTo(tl, cue('k7:guides'), -1, -0.3); lobe7.blink(tl, cue('k7:usually')); lobe7.lookTo(tl, cue('k7:look') - 0.2, -0.9, -0.1);
  const kFast = keyPhrase(S7, 'Makes you *fast*', { x: 1240, y: 880, size: 88 }); fx.in(tl, kFast, cue('k7:makes') - 0.15); fx.out(tl, kFast, cue('k7:look') - 0.3);
  const eye7 = eyeIcon(s7, 1180, 480, 1.35); fx.in(tl, eye7, cue('k7:look') - 0.15, { y: 0 });
  const x7 = group(s7, 1180, 480, [cross(1180, 480, 2.6, C.coral, 7)]); fx.in(tl, x7, cue('k7:miss') - 0.1, { y: 0 });
  lobe7.surprise(tl, cue('k7:miss'), 0.5);
  ctx.sfx('thud', cue('k7:miss') - 0.05, { gain: 0.45 });
  const K8 = cue('k8');
  fx.fadeOut(tl, S7, K8 - 0.35, 0.3); fx.out(tl, lobe7, K8 - 0.35);

  // ------------------------------------------------------------ k8: frame 0 again (C1_VIEW, the headline), hold, fade
  const tEnd = cue('k8:Find') - 0.15;
  tl.to(still, { autoAlpha: 1, duration: 0.3, ease: 'none' }, K8 - 0.3);
  const E8 = scene(stim);
  const ec = canvas2d(E8);
  ec.g.save(); ec.g.translate(960 + VIEW.dx, 510 + VIEW.dy); ec.g.scale(VIEW.scale, VIEW.scale); ec.g.translate(-960, -510);
  drawField(ec.g); drawDisplay(ec.g, DOTS10); ec.g.restore();
  headline(E8, HEAD.text, { x: HEAD.x, y: HEAD.y, size: HEAD.size, width: HEAD.width });
  fx.fadeIn(tl, E8, tEnd, 0.2);
  ctx.sfx('tick', tEnd + 0.1, { gain: 0.4 });
}
