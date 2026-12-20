// Chapter 5: test 5, our own 24 s film of two triangles, a circle and a box with a door (modelled on Heider & Simmel, not
// their film); the "bully" labels (s2); 33 of 34 (s3); what looks alive (s4); test 6, the wolfpack (w1-w3).
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, label, keyPhrase, tag, headline, Lobe, fx, svgLayer, canvas2d, thinkRing, figure, card } from '/engine/js/kit.js';
import { track, headingAt, triangle, sstep, prng } from './lib/walker.js';

const HOUSE = { x: 920, y: 360, w: 520, h: 400, door: [500, 620] };
const BT = track([[0, 1250, 560], [1.5, 1320, 470], [3, 1200, 640], [4.0, 1010, 560], [4.6, 970, 560], [5.4, 830, 560], [6.2, 720, 545], [6.6, 765, 548],
  [7.0, 700, 540], [7.4, 755, 552], [7.8, 690, 540], [9.0, 770, 560], [10.0, 880, 560], [10.8, 1010, 560], [12, 1150, 470], [13, 1330, 520], [14, 1210, 670],
  [15, 1060, 630], [16, 1160, 480], [17, 1300, 560], [18, 1010, 560], [18.6, 990, 560], [19.5, 1200, 560], [20.5, 1000, 520], [21.5, 1310, 650], [22.5, 995, 570], [24, 1160, 560]]);
const ST = track([[0, -100, 640], [2, 450, 640], [3, 560, 610], [4.8, 600, 600], [5.6, 560, 620], [6.2, 610, 560], [6.6, 560, 570], [7.0, 625, 545],
  [7.4, 520, 560], [8, 440, 610], [9, 500, 650], [10, 560, 600], [12, 640, 560], [13.5, 790, 500], [14.6, 870, 470], [15.5, 850, 455], [16.5, 790, 520],
  [17.5, 700, 560], [19, 600, 600], [20.5, 400, 620], [22, 150, 600], [24, -220, 620]]);
const CI = track([[0, -200, 560], [2, 380, 560], [3, 480, 520], [5, 440, 500], [6, 380, 470], [7, 560, 430], [8, 780, 455], [9, 890, 530], [9.6, 1000, 560],
  [10.5, 1150, 610], [11.5, 1330, 450], [12.5, 1350, 670], [13.5, 1120, 690], [14.5, 1000, 600], [15.2, 990, 560], [16, 880, 560], [17, 760, 560],
  [18, 640, 560], [19.5, 520, 580], [21, 300, 600], [22.5, 100, 580], [24, -220, 580]]);
const DOOR = (u) => { // open fraction
  const o1 = sstep((u - 4.3) / 0.4) * (1 - sstep((u - 10.9) / 0.4));
  const o2 = sstep((u - 14.5) / 0.4) * (1 - sstep((u - 16.6) / 0.4));
  return Math.max(o1, o2);
};
const HITS = [18.6, 20.5, 21.5, 22.5];
function drawFilm(g, u, alpha = 1, { tags = 0 } = {}) {
  let sx = 0, sy = 0;
  for (const h of HITS) { const k = u - h; if (k > 0 && k < 0.5) { const a = (1 - k / 0.5) * 9; sx += a * Math.sin(k * 60); sy += a * Math.cos(k * 47); } }
  g.save(); g.globalAlpha = alpha;
  // house: walls with a door gap on the left wall
  const H = HOUSE, x0 = H.x + sx, y0 = H.y + sy, x1 = x0 + H.w, y1 = y0 + H.h;
  g.strokeStyle = '#CFC9BC'; g.lineWidth = 14; g.lineCap = 'round';
  g.beginPath(); g.moveTo(x0, H.door[0] + sy); g.lineTo(x0, y0); g.lineTo(x1, y0); g.lineTo(x1, y1); g.lineTo(x0, y1); g.lineTo(x0, H.door[1] + sy); g.stroke();
  // door, hinged at the top of the gap, swings outward (left)
  const ang = DOOR(u) * 1.35;
  const dl = H.door[1] - H.door[0];
  g.strokeStyle = C.cyan; g.lineWidth = 12;
  g.beginPath(); g.moveTo(x0, H.door[0] + sy); g.lineTo(x0 - Math.sin(ang) * dl, H.door[0] + sy + Math.cos(ang) * dl); g.stroke();
  // characters
  const [bx, by] = BT.at(u), [tx, ty] = ST.at(u), [cx, cy] = CI.at(u);
  triangle(g, bx, by, 150, headingAt(BT, u, Math.PI), C.paper, alpha);
  triangle(g, tx, ty, 88, headingAt(ST, u, 0), C.sun, alpha);
  g.globalAlpha = alpha; g.fillStyle = C.cyan; g.beginPath(); g.arc(cx, cy, 34, 0, Math.PI * 2); g.fill();
  g.restore();
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const world = ctx.layer('world', 10), stim = ctx.layer('stim', 20), lobeL = ctx.layer('lobe', 30), ui = ctx.layer('ui', 40);
  for (const l of [world, stim, lobeL, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const cv = canvas2d(stim);
  const F0 = cue('film') - 0.1, FD = 24;
  const PREV_IN = cue('s1:triangles') - 0.2;
  const FREEZE = 6.65;                                 // the still used for s2's labels (the big triangle at the small one)
  const S2_OUT = cue('s3') - 0.4;
  ctx.onFrame((t) => {
    const g = cv.g; g.clearRect(0, 0, 1920, 1080);
    // s1: the cast, standing still before the film
    if (t < F0) {
      const a = sstep((t - PREV_IN) / 0.4); if (a <= 0) return;
      g.save(); g.globalAlpha = a;
      g.strokeStyle = '#CFC9BC'; g.lineWidth = 14; g.lineCap = 'round';
      const H = HOUSE; g.beginPath(); g.moveTo(H.x, H.door[0]); g.lineTo(H.x, H.y); g.lineTo(H.x + H.w, H.y); g.lineTo(H.x + H.w, H.y + H.h); g.lineTo(H.x, H.y + H.h); g.lineTo(H.x, H.door[1]); g.stroke();
      g.strokeStyle = C.cyan; g.lineWidth = 12; g.beginPath(); g.moveTo(H.x, H.door[0]); g.lineTo(H.x, H.door[1]); g.stroke();
      g.restore();
      triangle(g, 1250, 560, 150, Math.PI, C.paper, sstep((t - cue('s1:triangles')) / 0.3) * a);
      triangle(g, 450, 640, 88, 0, C.sun, sstep((t - cue('s1:triangles') - 0.2) / 0.3) * a);
      g.globalAlpha = sstep((t - cue('s1:circle')) / 0.3) * a; g.fillStyle = C.cyan; g.beginPath(); g.arc(380, 560, 34, 0, Math.PI * 2); g.fill(); g.globalAlpha = 1;
      return;
    }
    const u = Math.min(t - F0, FD);
    if (t < cue('s2') - 0.1) { drawFilm(g, u, 1); return; }
    const a = 1 - sstep((t - S2_OUT) / 0.3);
    if (a > 0) drawFilm(g, FREEZE, a * (0.55 + 0.45 * sstep((t - cue('s2')) / 0.4)));
  });
  const tg = tag(ui, 'TEST 5 / 6');
  fx.fadeIn(tl, tg, 0.1, 0.3); fx.fadeOut(tl, tg, F0 - 0.2, 0.2);
  const film = headline(ui, 'A short *film*', { x: 960, y: 170, size: 100 });
  fx.in(tl, film, cue('s1:film') - 0.15); fx.out(tl, film, cue('s1:sum') - 0.3);
  const one = keyPhrase(ui, 'Sum it up in *one* sentence', { x: 960, y: 170, size: 88 });
  fx.in(tl, one, cue('s1:sum') - 0.15); fx.out(tl, one, F0 - 0.15);
  // film progress bar (thin, bottom)
  const bar = el('div', 'abs', { left: '660px', top: '990px', width: '600px', height: '8px', borderRadius: '4px', background: 'rgba(244,241,234,.16)' });
  const barF = el('div', 'abs', { left: '0px', top: '0px', width: '600px', height: '8px', borderRadius: '4px', background: C.sun, transformOrigin: '0 50%' });
  bar.appendChild(barF); ui.appendChild(bar);
  gsap.set(bar, { autoAlpha: 0 }); tl.to(bar, { autoAlpha: 0.8, duration: 0.2 }, F0);
  tl.fromTo(barF, { scaleX: 0 }, { scaleX: 1, duration: FD, ease: 'none', immediateRender: false }, F0); tl.to(bar, { autoAlpha: 0, duration: 0.2 }, F0 + FD);
  ctx.sfx('whoosh', F0 + 5.2, { gain: 0.25 }); for (const h of HITS) ctx.sfx('thud', F0 + h, { gain: 0.35 });

  // s2: the story the viewer told, then what was drawn
  const q = headline(ui, 'What *happened*?', { x: 960, y: 170, size: 100 });
  fx.in(tl, q, cue('s2') - 0.1); fx.out(tl, q, cue('s2:bully') - 0.3);
  const [bx, by] = BT.at(FREEZE), [sx, sy] = ST.at(FREEZE), [cx, cy] = CI.at(FREEZE);
  const lb = label(ui, 'A BULLY', { x: bx + 40, y: by - 150, size: 72, color: C.coral, cls: 't-display' });
  const ll = label(ui, 'THE LITTLE ONES', { x: (sx + cx) / 2 - 60, y: Math.min(sy, cy) - 150, size: 60, color: C.coral, cls: 't-display' });
  const lg = label(ui, 'GOT AWAY', { x: 360, y: 820, size: 60, color: C.coral, cls: 't-display' });
  fx.in(tl, lb, cue('s2:bully') - 0.15); fx.in(tl, ll, cue('s2:little') - 0.15); fx.in(tl, lg, cue('s2:away') - 0.15);
  const notalone = label(ui, "YOU'RE NOT ALONE", { x: 960, y: 170, size: 72, color: C.paper, cls: 't-display' });
  fx.in(tl, notalone, cue('s2:alone') - 0.15); fx.out(tl, notalone, cue('s2:draw') - 0.3);
  fx.out(tl, lb, cue('s2:drew') - 0.25); fx.out(tl, ll, cue('s2:drew') - 0.2); fx.out(tl, lg, cue('s2:drew') - 0.2);
  const ld = label(ui, 'A BIG TRIANGLE', { x: bx + 40, y: by - 150, size: 64, color: C.cyan, cls: 't-display' });
  const lf = label(ui, 'MOVING FAST', { x: bx + 40, y: by + 140, size: 56, color: C.cyan, cls: 't-display' });
  const ls = label(ui, 'TWO SMALLER SHAPES', { x: (sx + cx) / 2 - 40, y: Math.min(sy, cy) - 150, size: 56, color: C.cyan, cls: 't-display' });
  fx.in(tl, ld, cue('s2:big#2') - 0.15); fx.in(tl, lf, cue('s2:fast') - 0.15); fx.in(tl, ls, cue('s2:smaller') - 0.15);
  [ld, lf, ls].forEach((n) => fx.out(tl, n, S2_OUT));
  ctx.sfx('pop', cue('s2:bully') - 0.1, { gain: 0.4 }); ctx.sfx('swish', cue('s2:drew') - 0.2, { gain: 0.35 });

  // s3: Heider and Simmel, 33 of 34
  const who = label(ui, 'FRITZ HEIDER & MARIANNE SIMMEL', { x: 960, y: 170, size: 64, color: C.paper, cls: 't-display' });
  const yr = label(ui, '1944', { x: 960, y: 250, size: 56, color: C.cyan });
  fx.in(tl, yr, cue('s3:nineteen') - 0.1); fx.in(tl, who, cue('s3:Fritz') - 0.15);
  fx.out(tl, who, cue('s3:group') - 0.3); fx.out(tl, yr, cue('s3:group') - 0.3);
  const pawns = [];
  for (let i = 0; i < 34; i++) { const r = Math.floor(i / 17), c = i % 17; pawns.push(figure(world, { x: 330 + c * 79, y: 520 + r * 150, size: 84, color: C.paper })); }
  pawns.forEach((p, i) => fx.in(tl, p, cue('s3:group') - 0.2 + i * 0.025, { dur: 0.3 }));
  const story = (cue('s3:thirtythree') - 0.1);
  pawns.forEach((p, i) => { if (i !== 25) tl.to(p.querySelectorAll('path, circle'), { fill: C.sun, duration: 0.25 }, story + i * 0.02); });
  // keep the shadow ellipses dark: recolour only the body (path) and head (circle)
  const n33 = headline(ui, '*33* of *34*', { x: 960, y: 230, size: 100 });
  fx.in(tl, n33, cue('s3:thirtythree') - 0.15); fx.out(tl, n33, cue('s3:Only') - 0.25);
  const onl = label(ui, 'ONLY 1: SHAPES MOVING', { x: 960, y: 230, size: 72, color: C.paper, cls: 't-display' });
  fx.in(tl, onl, cue('s3:Only') - 0.1); fx.out(tl, onl, cue('s4') - 0.3);
  tl.to(pawns[25], { scale: 1.25, duration: 0.3, ease: 'back.out(2)' }, cue('s3:Only'));
  pawns.forEach((p, i) => fx.out(tl, p, cue('s4') - 0.35 + (i % 17) * 0.01));
  ctx.sfx('shimmer', story, { gain: 0.35 });

  // s4: dozens of new animations, then three cues to animacy
  const grid = el('div', 'layer'); world.appendChild(grid);
  const R = prng('films');
  for (let i = 0; i < 24; i++) {
    const r = Math.floor(i / 8), c = i % 8;
    const k = card(grid, { x: 330 + c * 180, y: 420 + r * 150, w: 150, h: 120, fill: C.ink3, rim: 'rgba(120,140,255,.35)', radius: 14 });
    const s = svgLayer(k, { w: 150, h: 120 });
    s.append(svg('path', { d: `M${30 + R() * 30} ${30 + R() * 50} l34 16 l-34 16 Z`, fill: C.paper }), svg('circle', { cx: 90 + R() * 30, cy: 40 + R() * 40, r: 12, fill: R() > 0.5 ? C.sun : C.cyan }));
  }
  gsap.set(grid, { autoAlpha: 0 }); tl.to(grid, { autoAlpha: 1, duration: 0.35 }, cue('s4:dozens') - 0.2); tl.to(grid, { autoAlpha: 0, duration: 0.3 }, cue('s4:alive') - 0.4);
  const dz = label(ui, 'DOZENS OF NEW FILMS', { x: 960, y: 170, size: 72, color: C.cyan, cls: 't-display' });
  fx.in(tl, dz, cue('s4:dozens') - 0.1); fx.out(tl, dz, cue('s4:stories') + 0.3);
  const st2 = label(ui, 'STILL: STORIES', { x: 960, y: 880, size: 72, color: C.sun, cls: 't-display' });
  fx.in(tl, st2, cue('s4:stories') - 0.15); fx.out(tl, st2, cue('s4:alive') - 0.4);
  const al = headline(ui, 'What looks *alive*?', { x: 960, y: 170, size: 100 });
  fx.in(tl, al, cue('s4:alive') - 0.2); fx.out(tl, al, cue('w1') - 0.4);
  const CUE3 = [['s4:starts', 'STARTS BY ITSELF'], ['s4:speeds', 'SPEEDS UP, SLOWS, TURNS'], ['s4:goal', 'HEADS FOR A GOAL']];
  const ac = canvas2d(stim);
  const cl = CUE3.map(([c, n], i) => { const l = label(ui, n, { x: 1180, y: 380 + i * 200, size: 60, color: C.paper, cls: 't-display' }); fx.in(tl, l, cue(c) - 0.12); ctx.sfx('tick', cue(c) - 0.1, { gain: 0.3 }); return l; });
  cl.forEach((l, i) => fx.out(tl, l, cue('w1') - 0.4 + i * 0.03));
  const T3 = CUE3.map(([c]) => cue(c) - 0.12), A_OUT = cue('w1') - 0.4;
  ctx.onFrame((t) => {
    const g = ac.g; g.clearRect(0, 0, 1920, 1080);
    const a = 1 - sstep((t - A_OUT) / 0.3);
    if (a <= 0 || t < T3[0]) return;
    // 1: a dot that sits, then sets off by itself (loops)
    { const k = ((t - T3[0]) % 3), x = 360 + 280 * sstep((k - 1.0) / 1.2); g.globalAlpha = a * sstep((t - T3[0]) / 0.3); g.fillStyle = C.sun; g.beginPath(); g.arc(x, 380, 22, 0, Math.PI * 2); g.fill(); }
    // 2: a dot that speeds up, slows and turns
    if (t > T3[1]) { const k = (t - T3[1]) % 4; const p = k / 4; const x = 360 + 300 * p, y = 580 + 60 * Math.sin(p * 9) * Math.sin(p * 3.1); g.globalAlpha = a * sstep((t - T3[1]) / 0.3); g.fillStyle = C.sun; g.beginPath(); g.arc(x + 30 * Math.sin(k * 4), y, 22, 0, Math.PI * 2); g.fill(); }
    // 3: a dot heading for a goal ring
    if (t > T3[2]) { const k = (t - T3[2]) % 3; const x = 360 + 250 * sstep(k / 2), y = 780 - 40 * Math.sin(Math.PI * sstep(k / 2)); g.globalAlpha = a * sstep((t - T3[2]) / 0.3);
      g.strokeStyle = C.cyan; g.lineWidth = 6; g.beginPath(); g.arc(640, 780, 34, 0, Math.PI * 2); g.stroke(); g.fillStyle = C.sun; g.beginPath(); g.arc(x, y, 22, 0, Math.PI * 2); g.fill(); }
    g.globalAlpha = 1;
  });

  // ------------------------------------------------------------ test 6: the wolfpack
  const W0 = cue('w1') - 0.2, SIDE = cue('w2:sideways') - 0.15, WOUT = cue('w3:study') - 0.4, WEND = ctx.dur - 0.6;
  const wc = canvas2d(stim);
  const RD = prng('darts');
  const darts = Array.from({ length: 9 }, (_, i) => ({ x: 360 + (i % 3) * 600 + RD() * 300, y: 260 + Math.floor(i / 3) * 230 + RD() * 120, f: [0.21 + RD() * 0.2, 0.17 + RD() * 0.2, 0.3 + RD() * 0.2], ph: [RD() * 6, RD() * 6, RD() * 6] }));
  const discAt = (t) => [960 + 380 * Math.sin(t * 0.33), 560 + 190 * Math.sin(t * 0.51 + 1)];
  ctx.onFrame((t) => {
    const g = wc.g; g.clearRect(0, 0, 1920, 1080);
    const a = sstep((t - W0) / 0.35) * (1 - 0.7 * sstep((t - WOUT) / 0.3)) * (1 - sstep((t - WEND) / 0.3));
    if (a <= 0) return;
    const [dx, dy] = discAt(t);
    const side = sstep((t - SIDE) / 0.3);
    for (const d of darts) {
      const x = d.x + 110 * Math.sin(t * d.f[0] * 2 + d.ph[0]) + 50 * Math.sin(t * d.f[2] * 3 + d.ph[2]);
      const y = d.y + 90 * Math.sin(t * d.f[1] * 2 + d.ph[1]) + 40 * Math.cos(t * d.f[2] * 2.4 + d.ph[0]);
      const toward = Math.atan2(dy - y, dx - x);
      triangle(g, x, y, 74, toward + side * Math.PI / 2, C.paper, a);
    }
    g.globalAlpha = a; g.fillStyle = C.sun; g.beginPath(); g.arc(dx, dy, 40, 0, Math.PI * 2); g.fill(); g.globalAlpha = 1;
  });
  const tg6 = tag(ui, 'TEST 6 / 6');
  fx.fadeIn(tl, tg6, cue('w1') - 0.1, 0.3); fx.fadeOut(tl, tg6, cue('hold6') - 0.2, 0.2); fx.fadeIn(tl, tg6, cue('w2') - 0.1, 0.2); fx.fadeOut(tl, tg6, WOUT, 0.25);
  const wq = headline(ui, 'Are they *after* it?', { x: 960, y: 110, size: 92 });
  fx.in(tl, wq, cue('w1:after') - 0.2); fx.out(tl, wq, cue('hold6') - 0.1);
  const r6 = thinkRing(ui, { x: 1780, y: 960, r: 44, width: 10 });
  gsap.set(r6, { autoAlpha: 0 }); tl.to(r6, { autoAlpha: 1, duration: 0.2 }, cue('hold6') - 0.1); r6.run(tl, cue('hold6'), 4); tl.to(r6, { autoAlpha: 0, duration: 0.2 }, ctx.beat('hold6').e);
  const pack = keyPhrase(ui, 'A *pack*, closing in', { x: 960, y: 110, size: 92 });
  fx.in(tl, pack, cue('w2:pack') - 0.15); fx.out(tl, pack, SIDE - 0.2);
  const sd = headline(ui, 'Now: pointing *sideways*', { x: 960, y: 110, size: 92 });
  fx.in(tl, sd, SIDE); fx.out(tl, sd, cue('w3:gone') + 0.6);
  ctx.sfx('swish', SIDE, { gain: 0.4 });
  const gone = keyPhrase(ui, 'The hunt is *gone*', { x: 960, y: 110, size: 92 });
  fx.in(tl, gone, cue('w3:gone') + 0.7); fx.out(tl, gone, WOUT);
  const wolf = headline(ui, 'The *wolfpack* effect', { x: 960, y: 440, size: 120 });
  fx.in(tl, wolf, cue('w3:wolfpack') - 0.2);
  const kept = label(ui, 'PEOPLE KEPT THEIR DISC AWAY FROM DARTS POINTING AT IT', { x: 960, y: 600, size: 48, color: C.cyan, cls: 't-display', width: 1400 });
  fx.in(tl, kept, cue('w3:study') - 0.1); fx.out(tl, kept, cue('w3:researchers') - 0.3);
  const lobe = Lobe(lobeL, { x: 960, y: 760, size: 220 }); lobe.idle(ctx); lobe.look(0, -0.6);
  fx.in(tl, lobe, cue('w3:study') - 0.2); lobe.lookTo(tl, cue('w3:darts') - 0.1, -0.8, -0.2); lobe.lookTo(tl, cue('w3:random') - 0.1, 0.8, -0.2); lobe.squint(tl, cue('w3:wolfpack'), 0.8, 0.35);
}
