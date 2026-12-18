// Chapter 6: phantom hands, the split brain, the ending.
// x1-x2: a face-less pawn at a table; the real arm draws a line while a dashed ghost arm circles; the line bends into a
// coral oval while the phantom moves and straightens while it is frozen. x3: Lobe, one plan, two hands.
// x4: the brain from above, crossed control, the bridge of fibres. x5: the bridge becomes a dashed gap (no surgery
// imagery). x6: each half sees its own box shape; other people's drawings bend toward each other, the patients' do not.
// x7: two pen dots start together, then drift out of step. x8: the bridge returns; one pair. x9: clap, catch, carry.
// x10: the ending echoes frame 0 of c1: hands + metronome speeding up, the fingers snap into the mirror pattern.
import { C, el, svg } from '/engine/js/core.js';
import { background, headline, label, keyPhrase, card, figure, Lobe, fx, svgLayer, arrow, canvas2d } from '/engine/js/kit.js';
import { schedule, ticks, dotX, drawTrack, drawDot, drawHand, drawSwingArc, tilts, smooth } from './lib/metro.js';

const TAU = Math.PI * 2;
const HOOK = { cx: 1320, gap: 160, y: 850, s: 0.82, ty: 410, A: 230, ds: 0.85 };   // same as c1 frame 0
const BR = { x: 960, y: 440 };                                                    // brain centre

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const world = ctx.layer('world', 10), cvl = ctx.layer('cv', 12), ui = ctx.layer('ui', 20);
  for (const l of [world, cvl, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const show = (n, at, d = 0.3) => tl.fromTo(n, { autoAlpha: 0 }, { autoAlpha: 1, duration: d, ease: 'none', immediateRender: false }, at);
  const hide = (n, at, d = 0.3) => tl.fromTo(n, { autoAlpha: 1 }, { autoAlpha: 0, duration: d, ease: 'none', immediateRender: false }, at);
  const kp = (text, a, b, { y = 150, size = 88 } = {}) => { const n = keyPhrase(world, text, { x: 960, y, size }); fx.in(tl, n, a); fx.out(tl, n, b); return n; };
  const lab = (text, x, y, a, b, color = C.cyan, size = 52, cls = 't-mono') => { const n = label(world, text, { x, y, size, color, cls }); fx.in(tl, n, a); if (b != null) fx.out(tl, n, b); return n; };
  const X = {}; for (const b of ['x1', 'x2', 'x3', 'x4', 'x5', 'x6', 'x7', 'x8', 'x9', 'x10']) X[b] = cue(b);
  const { g } = canvas2d(cvl);

  // ================================================================ x1-x2: the phantom arm
  const S1 = { a: 1 }, PH = { a: 0, arrow: 0 }, PS = { a: 0 }, BEND = { b: 0 };
  const scene = el('div', 'layer'); world.appendChild(scene);
  figure(scene, { x: 960, y: 470, size: 340 });
  const ts = svgLayer(scene);
  ts.appendChild(svg('rect', { x: 290, y: 622, width: 1360, height: 260, rx: 30, fill: 'rgba(2,4,14,.4)' }));
  ts.appendChild(svg('rect', { x: 280, y: 606, width: 1360, height: 250, rx: 30, fill: '#2B3468' }));
  ts.appendChild(svg('rect', { x: 280, y: 820, width: 1360, height: 44, rx: 18, fill: '#1E2550' }));
  ts.appendChild(svg('line', { x1: 312, y1: 610, x2: 1608, y2: 610, stroke: 'rgba(255,255,255,.18)', 'stroke-width': 4, 'stroke-linecap': 'round' }));
  const SG = schedule(cue('x1:move') - 0.3).to(0.75, cue('x1:move') + 0.3).hold(cue('x2:frozen') - 0.4).to(0, cue('x2:frozen') + 0.2)
    .hold(cue('x2:hand') - 0.3).to(0.75, cue('x2:hand') + 0.3).hold(X.x3);
  const SP = schedule(cue('x1:drew') - 0.05).to(0.85, cue('x1:drew') + 0.35).hold(X.x3);
  tl.to(PH, { a: 1, duration: 0.5, ease: 'none' }, cue('x1:still') - 0.1);
  tl.to(PH, { arrow: 1, duration: 0.3 }, cue('x1:move') - 0.1); tl.to(PH, { arrow: 0, duration: 0.3 }, cue('x2:frozen') - 0.3); tl.to(PH, { arrow: 1, duration: 0.3 }, cue('x2:hand') - 0.2);
  tl.to(PS, { a: 1, duration: 0.3 }, cue('x1:drew') - 0.3);
  tl.to(BEND, { b: 1, duration: 0.9, ease: 'power2.inOut' }, cue('x2:pulled') - 0.2);
  tl.to(BEND, { b: 0, duration: 0.7, ease: 'power2.inOut' }, cue('x2:normal') - 0.3);
  tl.to(BEND, { b: 1, duration: 0.9, ease: 'power2.inOut' }, cue('x2:pulled#2') - 0.2);
  tl.to(S1, { a: 0, duration: 0.3, ease: 'none' }, X.x3 - 0.35); fx.out(tl, scene, X.x3 - 0.35);
  ctx.sfx('swish', cue('x1:still') - 0.1, { gain: 0.35 }); ctx.sfx('pop', cue('x1:drew') - 0.2, { gain: 0.35 });
  ctx.sfx('rise', cue('x2:pulled') - 0.3, { gain: 0.25 }); ctx.sfx('drop', cue('x2:frozen'), { gain: 0.3 });
  const capsule = (x1, y1, x2, y2, w, col) => { g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); };
  const drawPhantomScene = (t) => {
    g.save(); g.globalAlpha = S1.a;
    // paper + trace
    const cx = 1240, cy = 742, ph = SP.phi(t), b = BEND.b;
    if (PS.a > 0) {
      g.save(); g.globalAlpha *= PS.a; g.translate(cx, cy); g.rotate(-0.05);
      g.fillStyle = 'rgba(2,4,14,.35)'; g.fillRect(-112, -112, 240, 248);
      g.fillStyle = C.paper; g.fillRect(-122, -124, 240, 248); g.restore();
      const pts = []; for (let k = 0; k <= 90; k++) { const q = ph - (k / 90) * 2.4 * Math.PI; if (q < 0) break; pts.push([cx + 46 * b * Math.sin(q), cy - 80 * Math.cos(q)]); }
      if (pts.length > 1) for (const [col, a] of [['#0A0F24', 1 - b], [C.coral, b]]) {
        if (a <= 0.01) continue; g.save(); g.globalAlpha *= PS.a * a; g.strokeStyle = col; g.lineWidth = 9; g.lineCap = 'round'; g.lineJoin = 'round';
        g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); g.restore();
      }
    }
    // real arm + pen
    const px = cx + 46 * b * Math.sin(ph), py = cy - 80 * Math.cos(ph), hx = px + 46, hy = py - 36;
    capsule(1068 + 6, 540 + 6, hx + 6, hy + 6, 66, '#CFC9BC'); capsule(1068, 540, hx, hy, 66, C.paper);
    capsule(hx, hy, px, py, 14, C.cyan);
    g.fillStyle = '#CFC9BC'; g.beginPath(); g.arc(hx + 5, hy + 6, 44, 0, TAU); g.fill();
    g.fillStyle = C.paper; g.beginPath(); g.arc(hx, hy, 44, 0, TAU); g.fill();
    // phantom arm: dashed, see-through, circling
    if (PH.a > 0) {
      const th = SG.phi(t), gx = 700 + 42 * Math.cos(th), gy = 760 + 28 * Math.sin(th);
      g.save(); g.globalAlpha *= PH.a;
      const ang = Math.atan2(gy - 540, gx - 852), nx = -Math.sin(ang) * 33, ny = Math.cos(ang) * 33;
      g.fillStyle = 'rgba(244,241,234,0.10)'; g.strokeStyle = 'rgba(244,241,234,0.85)'; g.lineWidth = 5; g.setLineDash([16, 12]);
      g.beginPath(); g.moveTo(852 + nx, 540 + ny); g.lineTo(gx + nx, gy + ny); g.lineTo(gx - nx, gy - ny); g.lineTo(852 - nx, 540 - ny); g.closePath(); g.fill(); g.stroke();
      g.beginPath(); g.arc(gx, gy, 44, 0, TAU); g.fillStyle = 'rgba(244,241,234,0.12)'; g.fill(); g.stroke();
      if (PH.arrow > 0) {
        g.globalAlpha = S1.a * PH.a * PH.arrow; g.strokeStyle = C.cyan; g.lineWidth = 7; g.setLineDash([14, 10]);
        g.beginPath(); g.ellipse(700, 760, 110, 74, 0, th - 4.2, th - 0.5); g.stroke(); g.setLineDash([]);
        const ea = th - 0.5, ex = 700 + 110 * Math.cos(ea), ey = 760 + 74 * Math.sin(ea), tx = -110 * Math.sin(ea), ty = 74 * Math.cos(ea), n = Math.hypot(tx, ty), ux = tx / n, uy = ty / n;
        g.fillStyle = C.cyan; g.beginPath(); g.moveTo(ex + ux * 22, ey + uy * 22); g.lineTo(ex - ux * 10 - uy * 16, ey - uy * 10 + ux * 16); g.lineTo(ex - ux * 10 + uy * 16, ey - uy * 10 - ux * 16); g.fill();
      }
      g.restore();
    }
    g.restore();
  };
  kp('Phantom *arm*', cue('x1:phantom') - 0.15, cue('x1:In') - 0.3);
  kp('*One* small study', cue('x1:In') - 0.1, X.x2 - 0.3);
  lab('PHANTOM ARM', 370, 700, cue('x1:phantom') - 0.1, X.x3 - 0.35);
  lab('REAL HAND', 1600, 700, cue('x1:real') - 0.15, cue('x2:pulled') - 0.3);
  lab('THE LINE BENT', 1600, 700, cue('x2:pulled') - 0.1, cue('x2:normal') - 0.3, C.coral);
  lab('FROZEN', 370, 790, cue('x2:frozen') - 0.1, cue('x2:A') - 0.3, C.paper, 48);
  lab('NORMAL LINE', 1600, 700, cue('x2:normal') - 0.1, cue('x2:A') - 0.3, C.paper);
  lab('THE LINE BENT', 1600, 700, cue('x2:pulled#2') - 0.1, X.x3 - 0.35, C.coral);
  kp('Phantom *moves*', X.x2 - 0.1, cue('x2:much') - 0.3);
  kp('Like *yours*', cue('x2:much') - 0.1, cue('x2:Those#2') - 0.3);
  kp('Phantom *frozen*', cue('x2:Those#2') - 0.1, cue('x2:A') - 0.3);
  kp("Doesn't exist. Still *pulls*.", cue('x2:A') - 0.1, X.x3 - 0.35);

  // ================================================================ x3: the plan
  const HI = { a: 0 };
  const lobe = Lobe(world, { x: 960, y: 410, size: 280 }); lobe.idle(ctx, { amp: 6 }); lobe.look(0, 0.6);
  fx.in(tl, lobe, X.x3 - 0.1); ctx.sfx('pop', X.x3, { gain: 0.4 });
  lobe.blink(tl, cue('x3:muscles')); lobe.lookTo(tl, cue('x3:plan') - 0.2, 0, 0.9); lobe.squint(tl, cue('x3:brain'), 0.5, 0.3);
  fx.out(tl, lobe, X.x4 - 0.35);
  tl.to(HI, { a: 1, duration: 0.35 }, X.x3 + 0.1); tl.to(HI, { a: 0, duration: 0.3 }, X.x4 - 0.35);
  kp('Not only *muscles*', cue('x3:only') - 0.2, cue('x3:A') - 0.3);
  kp('The leak is in the *plan*', cue('x3:A') - 0.1, X.x4 - 0.35);
  const pa = svgLayer(world);
  const p1 = arrow(pa, 960, 600, 735, 720, { color: C.coral, width: 12, bend: -0.15 }), p2 = arrow(pa, 960, 600, 1185, 720, { color: C.coral, width: 12, bend: 0.15 });
  for (const a of [p1, p2]) { gsap.set(a, { autoAlpha: 0 }); tl.set(a, { autoAlpha: 1 }, cue('x3:plan') - 0.25); fx.draw(tl, a.path, cue('x3:plan') - 0.25, 0.45); fx.out(tl, a, X.x4 - 0.35); }
  ctx.sfx('swish', cue('x3:plan') - 0.2, { gain: 0.4 });

  // ================================================================ x4: the promised people, the brain from above
  const grp = el('div', 'layer'); world.appendChild(grp);
  [[790, 0.9], [960, 1], [1130, 0.9]].forEach(([x, k], i) => figure(grp, { x, y: 430 + (1 - k) * 60, size: 240 * k, color: i === 1 ? C.paper : '#CFC9BC' }));
  const qc = card(grp, { x: 960, y: 620, w: 380, h: 260, fill: C.ink3, rim: 'rgba(120,140,255,.35)', rotate: -3 });
  qc.appendChild(el('div', 't-display', { position: 'absolute', left: 0, top: '22px', width: '380px', textAlign: 'center', fontSize: '200px', lineHeight: '1', color: C.sun }, '?'));
  fx.in(tl, grp, X.x4 - 0.1); ctx.sfx('pop', X.x4, { gain: 0.4 });
  tl.to(qc, { rotation: 3, y: '+=20', duration: 0.3, ease: 'back.out(3)' }, cue('x4:promised'));
  fx.out(tl, grp, cue('x4:Your') - 0.3);

  const brain = el('div', 'layer'); world.appendChild(brain);
  const bs = svgLayer(brain);
  const half = (side) => {
    const m = side === 'L' ? -1 : 1, cx = BR.x + m * 196;
    const fill = side === 'L' ? C.coral : '#E5463C', fold = side === 'L' ? '#C93A31' : '#B5322A';
    const d = `M${BR.x + m * 12} ${BR.y - 230} C${cx} ${BR.y - 270} ${cx + m * 190} ${BR.y - 200} ${cx + m * 186} ${BR.y - 20} C${cx + m * 180} ${BR.y + 170} ${cx + m * 60} ${BR.y + 262} ${BR.x + m * 12} ${BR.y + 236} Z`;
    const gg = svg('g', {}, [
      svg('path', { d, fill: 'rgba(2,4,14,.45)', transform: 'translate(10 18)' }),
      svg('path', { d, fill }),
      ...[[-140, 40], [-40, 70], [70, 50], [160, 30]].map(([dy, w]) => svg('path', { d: `M${BR.x + m * 60} ${BR.y + dy} q${m * w} ${-26} ${m * (w + 70)} ${6}`, fill: 'none', stroke: fold, 'stroke-width': 8, 'stroke-linecap': 'round', opacity: 0.7 })),
      svg('path', { d: `M${BR.x + m * 60} ${BR.y - 200} q${m * 60} ${-24} ${m * 110} ${-6}`, fill: 'none', stroke: '#FF8F85', 'stroke-width': 8, 'stroke-linecap': 'round', opacity: side === 'L' ? 0.8 : 0.4 }),
    ]);
    bs.appendChild(gg); return gg;
  };
  const hL = half('L'), hR = half('R');
  const fib = svg('g', {}); bs.appendChild(fib);
  const fibers = [];
  for (let i = 0; i < 15; i++) {
    const y = BR.y - 112 + i * 16, sag = 10 + Math.abs(i - 7) * 1.5;
    const p = svg('path', { d: `M${BR.x - 96} ${y} Q${BR.x} ${y + sag} ${BR.x + 96} ${y}`, fill: 'none', stroke: C.sun, 'stroke-width': 4, 'stroke-linecap': 'round', opacity: 0.9 });
    fib.appendChild(p); fibers.push(p);
  }
  const gap = svg('g', { stroke: 'rgba(244,241,234,.7)', 'stroke-width': 5, 'stroke-dasharray': '14 12', 'stroke-linecap': 'round' }, [
    svg('line', { x1: BR.x - 14, y1: BR.y - 130, x2: BR.x - 14, y2: BR.y + 130 }), svg('line', { x1: BR.x + 14, y1: BR.y - 130, x2: BR.x + 14, y2: BR.y + 130 })]);
  bs.appendChild(gap);
  for (const n of [hL, hR, fib, gap]) gsap.set(n, { autoAlpha: 0 });
  gsap.set(brain, { transformOrigin: `${BR.x}px ${BR.y}px` });
  tl.fromTo(hL, { autoAlpha: 0, scale: 0.7, svgOrigin: `${BR.x - 196} ${BR.y}` }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(1.6)', immediateRender: false }, cue('x4:two') - 0.15);
  tl.fromTo(hR, { autoAlpha: 0, scale: 0.7, svgOrigin: `${BR.x + 196} ${BR.y}` }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(1.6)', immediateRender: false }, cue('x4:halves') - 0.1);
  ctx.sfx('pop', cue('x4:two') - 0.1, { gain: 0.4 }); ctx.sfx('pop', cue('x4:halves') - 0.05, { gain: 0.4, pitch: 3 });
  tl.set(fib, { autoAlpha: 1 }, cue('x4:bridge') - 0.2);
  fibers.forEach((p, i) => fx.draw(tl, p, cue('x4:bridge') - 0.2 + i * 0.03, 0.45));
  ctx.sfx('shimmer', cue('x4:bridge') - 0.1, { gain: 0.3 });
  // crossed control: hands + cyan arrows (canvas hands, SVG arrows)
  const HX4 = { a: 0 };
  const xa = svgLayer(world);
  const c1 = arrow(xa, 850, 640, 1320, 770, { color: C.cyan, width: 9, bend: 0.12 }), c2 = arrow(xa, 1070, 640, 600, 770, { color: C.cyan, width: 9, bend: -0.12 });
  for (const a of [c1, c2]) { gsap.set(a, { autoAlpha: 0 }); tl.set(a, { autoAlpha: 1 }, cue('x4:opposite') - 0.2); fx.draw(tl, a.path, cue('x4:opposite') - 0.2, 0.5); fx.out(tl, a, X.x5 - 0.3); }
  tl.to(HX4, { a: 1, duration: 0.35 }, cue('x4:hand') - 0.2); tl.to(HX4, { a: 0, duration: 0.3 }, X.x5 - 0.3);
  ctx.sfx('swish', cue('x4:opposite') - 0.2, { gain: 0.4 });
  lab('100 MILLION+\nFIBERS', 315, 420, cue('x4:hundred') - 0.2, X.x5 - 0.3, C.sun);
  const cc = lab('CORPUS\nCALLOSUM', 1620, 420, cue('x4:corpus') - 0.15, cue('x5:cut') - 0.3);

  // ================================================================ x5: the bridge cut (a dashed gap, no surgery imagery)
  const MSG = { a: 0 }, BLK = svg('g', {}, [
    svg('path', { d: `M${BR.x - 230} ${BR.y + 150} L${BR.x - 52} ${BR.y + 150}`, stroke: C.sun, 'stroke-width': 10, 'stroke-linecap': 'round', fill: 'none' }),
    svg('path', { d: `M${BR.x - 74} ${BR.y + 128} L${BR.x - 50} ${BR.y + 150} L${BR.x - 74} ${BR.y + 172}`, stroke: C.sun, 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' }),
    svg('line', { x1: BR.x - 30, y1: BR.y + 112, x2: BR.x - 30, y2: BR.y + 188, stroke: C.paper, 'stroke-width': 12, 'stroke-linecap': 'round' }),
  ]);
  bs.appendChild(BLK); gsap.set(BLK, { autoAlpha: 0 });
  lab('severe epilepsy', 335, 400, cue('x5:severe') - 0.15, X.x6 - 0.3, C.cyan, 48, 't-body');
  lab('rare, last resort', 335, 480, cue('x5:rare') - 0.15, X.x6 - 0.3, C.cyan, 48, 't-body');
  tl.to(fib, { autoAlpha: 0, duration: 0.6, ease: 'power2.in' }, cue('x5:cut') - 0.1);
  show(gap, cue('x5:cut') + 0.3, 0.4); ctx.sfx('drop', cue('x5:cut'), { gain: 0.4 });
  lab('BRIDGE CUT', 1620, 420, cue('x5:cut') + 0.1, X.x6 - 0.3, C.coral, 56);
  show(BLK, cue('x5:stop') - 0.15, 0.25); hide(BLK, cue('x5:Afterwards') - 0.3, 0.25);
  tl.to(MSG, { a: 1, duration: 0.4 }, cue('x5:Afterwards') - 0.1); tl.to(MSG, { a: 0, duration: 0.3 }, X.x6 - 0.3);
  const drawMsgs = (t) => {
    g.save();
    for (let k = 0; k < 3; k++) for (const m of [-1, 1]) {
      const u = (((t - X.x5) / 1.3 + k / 3) % 1 + 1) % 1, x = BR.x + m * (230 - 205 * u), y = BR.y - 60 + k * 60;
      g.globalAlpha = MSG.a * Math.min(1, u * 5) * (1 - u) * 1.4; g.fillStyle = C.cyan; g.beginPath(); g.arc(x, y, 13, 0, TAU); g.fill();
    }
    g.restore();
  };

  // ================================================================ x6: each half its own shape
  tl.to(brain, { scale: 0.68, y: -20, duration: 0.7, ease: 'power3.inOut' }, X.x6 - 0.3);
  lab('2 PATIENTS', 960, 120, cue('x6:two') - 0.15, cue('x6:In#2') - 0.35, C.cyan, 56);
  const Ushape = (s, open, col, w = 12) => {   // a three-sided box; open = rotation in degrees (0 = open at the top)
    return svg('path', { d: `M${-s} ${-s} L${-s} ${s} L${s} ${s} L${s} ${-s}`, fill: 'none', stroke: col, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', transform: `rotate(${open})` });
  };
  const sCard = (x, open) => {
    const c = card(world, { x, y: 420, w: 260, h: 260, fill: C.ink3, rim: 'rgba(120,140,255,.35)', radius: 28 });
    const s = svgLayer(c, { w: 260, h: 260 }); const gg = svg('g', { transform: 'translate(130 130)' }, [Ushape(62, open, C.sun)]); s.appendChild(gg);
    return c;
  };
  const sc1 = sCard(380, 0), sc2 = sCard(1540, 90);
  fx.in(tl, sc1, cue('x6:box') - 0.2); fx.in(tl, sc2, cue('x6:shapes') - 0.15); ctx.sfx('pop', cue('x6:box') - 0.15, { gain: 0.4 }); ctx.sfx('pop', cue('x6:shapes') - 0.1, { gain: 0.4, pitch: 3 });
  const sa = svgLayer(world);
  const s1 = arrow(sa, 530, 420, 780, 420, { color: C.cyan, width: 9, bend: 0 }), s2 = arrow(sa, 1390, 420, 1140, 420, { color: C.cyan, width: 9, bend: 0 });
  for (const a of [s1, s2]) { gsap.set(a, { autoAlpha: 0 }); tl.set(a, { autoAlpha: 1 }, cue('x6:shown') - 0.2); fx.draw(tl, a.path, cue('x6:shown') - 0.2, 0.4); fx.out(tl, a, cue('x6:In#2') - 0.35); }
  tl.to(hL, { scale: 1.06, svgOrigin: `${BR.x - 196} ${BR.y}`, duration: 0.18, yoyo: true, repeat: 1 }, cue('x6:only') - 0.05);
  tl.to(hR, { scale: 1.06, svgOrigin: `${BR.x + 196} ${BR.y}`, duration: 0.18, yoyo: true, repeat: 1 }, cue('x6:own') - 0.05);
  fx.out(tl, sc1, cue('x6:In#2') - 0.35); fx.out(tl, sc2, cue('x6:In#2') - 0.35);
  tl.to(brain, { autoAlpha: 0, duration: 0.3 }, cue('x6:In#2') - 0.35);
  // the two drawing panels
  const dCard = (x, title, a) => {
    const c = card(world, { x, y: 560, w: 720, h: 500, fill: C.ink3, rim: 'rgba(120,140,255,.35)' });
    const s = svgLayer(c, { w: 720, h: 500 }); fx.in(tl, c, a); return { c, s };
  };
  const tOP = cue('x6:In#2') - 0.1, tPT = cue('x6:In#3') - 0.1;
  const op = dCard(540, 'OTHER PEOPLE', tOP), pt = dCard(1380, 'THE PATIENTS', tPT);
  lab('OTHER PEOPLE', 540, 228, tOP + 0.05, X.x7 - 0.35, C.cyan, 52);
  lab('THE PATIENTS', 1380, 228, tPT + 0.05, X.x7 - 0.35, C.cyan, 52);
  // ideal shapes faint behind, then the drawn ones
  const bentU = (s, open, lean, col) => {   // a box pulled toward the other hand's shape: rotated a little and bowed
    const b = s * 0.32;
    return svg('path', { d: `M${-s} ${-s} Q${-s - b * 0.4} 0 ${-s + b * 0.5} ${s} Q0 ${s + b} ${s - b * 0.3} ${s - b * 0.2} Q${s + b * 0.6} 0 ${s + b * 0.7} ${-s + b}`, fill: 'none', stroke: col, 'stroke-width': 12, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', transform: `rotate(${open + lean})` });
  };
  const place2 = (s, x, el2) => { const gg = svg('g', { transform: `translate(${x} 270)` }, [el2]); s.appendChild(gg); return el2; };
  place2(op.s, 200, Ushape(90, 0, 'rgba(244,241,234,.14)', 10)); place2(op.s, 520, Ushape(90, 90, 'rgba(244,241,234,.14)', 10));
  const ob1 = place2(op.s, 200, bentU(90, 0, 24, C.coral)), ob2 = place2(op.s, 520, bentU(90, 90, -24, C.coral));
  const pb1 = place2(pt.s, 200, Ushape(90, 0, C.sun)), pb2 = place2(pt.s, 520, Ushape(90, 90, C.sun));
  for (const [p, at] of [[ob1, cue('x6:drawings') - 0.1], [ob2, cue('x6:drawings') - 0.1], [pb1, cue('x6:patients#2') - 0.1], [pb2, cue('x6:patients#2') - 0.1]]) fx.draw(tl, p, at, 0.9);
  ctx.sfx('swish', cue('x6:drawings') - 0.1, { gain: 0.35 }); ctx.sfx('swish', cue('x6:patients#2') - 0.1, { gain: 0.35, pitch: 3 });
  kp('_Bent_ toward each other', cue('x6:bent') - 0.15, tPT - 0.3, { y: 920, size: 72 });
  kp('Each its *own*', cue('x6:drew#2') - 0.7, X.x7 - 0.35, { y: 920, size: 72 });
  for (const n of [op.c, pt.c]) fx.out(tl, n, X.x7 - 0.35);

  // ================================================================ x7: started together, then out of step
  const CI = { a: 0, y: 540, s: 1, top: 0 };
  const t7 = cue('x7:started') - 0.05, tD = cue('x7:drifted') - 0.3;
  const SC = schedule(t7).to(0.62, t7 + 0.35).hold(ctx.dur);
  const drift = (t) => { const u = Math.max(0, t - tD); return TAU * 0.085 * (u < 1 ? (u * u) / 2 : u - 0.5); };
  tl.to(CI, { a: 1, duration: 0.4 }, X.x7 - 0.1); tl.to(CI, { a: 0, duration: 0.3 }, X.x8 - 0.35);
  tl.to(CI, { y: 740, s: 0.62, duration: 0.6, ease: 'power3.inOut' }, cue('x7:Most') - 0.3);
  tl.to(CI, { top: 1, duration: 0.4 }, cue('x7:Most') - 0.1);
  const circ = (cx, cy, r, ang, a, col) => {
    g.save(); g.globalAlpha = a;
    g.strokeStyle = 'rgba(244,241,234,0.16)'; g.lineWidth = 6; g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.stroke();
    g.strokeStyle = col; g.globalAlpha = a * 0.5; g.lineWidth = 9; g.lineCap = 'round';
    const tail = Math.min(ang, 2.2); if (tail > 0.01) { g.beginPath(); g.arc(cx, cy, r, ang - tail - Math.PI / 2, ang - Math.PI / 2); g.stroke(); }
    g.globalAlpha = a; drawDot(g, cx + r * Math.sin(ang), cy - r * Math.cos(ang), { r: 24, color: col });
    g.restore();
  };
  const drawCircles = (t) => {
    const p = SC.phi(t), d = drift(t), s = CI.s, gp = 210 * s + 40;
    circ(960 - gp, CI.y, 150 * s, p, CI.a, C.sun); circ(960 + gp, CI.y, 150 * s, p + d, CI.a, d > 0.3 ? C.coral : C.sun);
    if (CI.top > 0) { circ(960 - gp, 330, 150 * s, p, CI.a * CI.top, C.sun); circ(960 + gp, 330, 150 * s, p, CI.a * CI.top, C.sun); }
  };
  lab('STARTED TOGETHER', 960, 170, cue('x7:started') - 0.15, cue('x7:But') - 0.3, C.cyan, 56);
  lab('3 PATIENTS', 960, 170, cue('x7:three') - 0.15, cue('x7:Most') - 0.35, C.cyan, 56);
  lab('OUT OF STEP', 960, 870, cue('x7:out') - 0.1, cue('x7:Most') - 0.35, C.coral, 56);
  lab('IN STEP', 400, 330, cue('x7:Most') + 0.1, X.x8 - 0.35, C.sun, 56);
  lab('OUT OF STEP', 400, 740, cue('x7:Most') + 0.1, X.x8 - 0.35, C.coral, 56);
  lab('MOST PEOPLE', 1560, 330, cue("x7:people's") - 0.05, X.x8 - 0.35, C.paper, 48, 't-body');
  lab('PATIENTS', 1560, 740, cue("x7:people's") + 0.05, X.x8 - 0.35, C.paper, 48, 't-body');
  ctx.sfx('pop', t7, { gain: 0.4 }); ctx.sfx('pop', t7 + 0.01, { gain: 0.3, pitch: 2 });

  // ================================================================ x8: the bridge rebuilt, one pair

  tl.fromTo(brain, { autoAlpha: 0, scale: 0.6, y: -60 }, { autoAlpha: 1, scale: 0.62, y: -60, duration: 0.4, ease: 'back.out(1.6)', immediateRender: false }, X.x8 - 0.15);
  tl.set(gap, { autoAlpha: 1 }, X.x8 - 0.15); tl.to(gap, { autoAlpha: 0, duration: 0.4 }, cue('x8:bridge') + 0.1);
  tl.set(fibers, { strokeDashoffset: 1 }, X.x8 - 0.2); tl.set(fib, { autoAlpha: 1 }, X.x8 - 0.2);
  fibers.forEach((p, i) => tl.to(p, { strokeDashoffset: 0, duration: 0.45, ease: 'power2.inOut' }, cue('x8:bridge') - 0.05 + i * 0.03));
  ctx.sfx('shimmer', cue('x8:bridge'), { gain: 0.35 });
  const HP = { a: 0, amp: 0 }, SW = schedule(X.x8).to(0.7, X.x8).hold(X.x9 + 1);
  tl.to(HP, { a: 1, duration: 0.35 }, cue('x8:hands') - 0.2); tl.to(HP, { amp: 1, duration: 0.6 }, (cue('x8:two') - 0.15) - 0.2); tl.to(HP, { a: 0, duration: 0.3 }, X.x9 - 0.35);
  const ya = svgLayer(world);
  const d1 = arrow(ya, 880, 560, 1210, 735, { color: C.cyan, width: 8, bend: 0.1 }), d2 = arrow(ya, 1040, 560, 710, 735, { color: C.cyan, width: 8, bend: -0.1 });
  for (const a of [d1, d2]) { gsap.set(a, { autoAlpha: 0 }); tl.set(a, { autoAlpha: 1 }, cue('x8:hands') - 0.1); fx.draw(tl, a.path, cue('x8:hands') - 0.1, 0.45); fx.out(tl, a, X.x9 - 0.35); }
  const k8 = keyPhrase(world, 'In time. *Bends* *your* *line.*', { x: 960, y: 140, size: 84 });
  gsap.set(k8, { autoAlpha: 1 }); gsap.set(k8.words, { autoAlpha: 0, y: 30 });
  tl.to(k8.words.slice(0, 2), { autoAlpha: 1, y: 0, duration: 0.3, stagger: 0.08, ease: 'back.out(1.6)' }, cue('x8:time') - 0.25);
  tl.to(k8.words.slice(2), { autoAlpha: 1, y: 0, duration: 0.3, stagger: 0.08, ease: 'back.out(1.6)' }, cue('x8:bends') - 0.15);
  fx.out(tl, k8, (cue('x8:two') - 0.15) - 0.3);
  kp('Not two *tools*', (cue('x8:two') - 0.15) - 0.05, (cue('x8:brain') - 0.2) - 0.3, { y: 140, size: 84 });
  kp('Run as a *pair*', (cue('x8:brain') - 0.2) - 0.1, X.x9 - 0.35, { y: 140, size: 84 });
  tl.to(brain, { scale: 0.68, duration: 0.16, yoyo: true, repeat: 1 }, cue('x8:pair') - 0.05);
  tl.to(brain, { autoAlpha: 0, duration: 0.3 }, X.x9 - 0.35);

  // ================================================================ x9: clap, catch, carry
  kp("That's what you *want*", cue("x9:that's") - 0.15, X.x10 - 0.35, { y: 220, size: 88 });
  const mute = 'rgba(244,241,234,.28)';
  const icon = (kind, col, acc) => {
    const parts = [];
    if (kind === 'clap') {
      parts.push(svg('rect', { x: 92, y: 96, width: 70, height: 170, rx: 35, fill: col, transform: 'rotate(14 127 181)' }));
      parts.push(svg('rect', { x: 178, y: 96, width: 70, height: 170, rx: 35, fill: col, transform: 'rotate(-14 213 181)' }));
      for (const [x1, y1, x2, y2] of [[96, 70, 76, 44], [130, 60, 128, 30], [244, 70, 264, 44], [210, 60, 212, 30]]) parts.push(svg('line', { x1, y1, x2, y2, stroke: acc, 'stroke-width': 9, 'stroke-linecap': 'round' }));
    } else if (kind === 'catch') {
      parts.push(svg('circle', { cx: 170, cy: 108, r: 50, fill: acc }));
      parts.push(svg('ellipse', { cx: 112, cy: 238, rx: 70, ry: 38, fill: col, transform: 'rotate(22 112 238)' }));
      parts.push(svg('ellipse', { cx: 228, cy: 238, rx: 70, ry: 38, fill: col, transform: 'rotate(-22 228 238)' }));
    } else {
      parts.push(svg('rect', { x: 90, y: 110, width: 160, height: 140, rx: 12, fill: acc }));
      parts.push(svg('rect', { x: 90, y: 160, width: 160, height: 14, fill: 'rgba(10,15,36,.25)' }));
      parts.push(svg('rect', { x: 52, y: 150, width: 56, height: 110, rx: 28, fill: col }));
      parts.push(svg('rect', { x: 232, y: 150, width: 56, height: 110, rx: 28, fill: col }));
    }
    return svg('g', {}, parts);
  };
  ['clap', 'catch', 'carry'].forEach((k, i) => {
    const x = 560 + i * 400, c = card(world, { x, y: 560, w: 340, h: 340, fill: C.ink3, rim: 'rgba(120,140,255,.35)' });
    const s = svgLayer(c, { w: 340, h: 340 }); s.appendChild(icon(k, mute, mute)); const lit = icon(k, C.paper, C.sun); s.appendChild(lit);
    gsap.set(lit, { autoAlpha: 0 });
    const tag2 = label(world, k.toUpperCase(), { x, y: 800, size: 52, color: C.cyan, cls: 't-mono' });
    fx.in(tl, c, cue('x9:Two') - 0.25 + i * 0.1, { dur: 0.32 }); gsap.set(tag2, { autoAlpha: 0 });
    const at = cue('x9:' + k) - 0.1;
    tl.to(lit, { autoAlpha: 1, duration: 0.2 }, at); tl.to(c, { scale: 1.08, duration: 0.25, ease: 'back.out(3)' }, at); fx.in(tl, tag2, at);
    ctx.sfx('pop', at, { pitch: i * 3, gain: 0.45 });
    fx.out(tl, c, X.x10 - 0.35); fx.out(tl, tag2, X.x10 - 0.35);
  });

  // ================================================================ x10: the ending echoes frame 0
  const E = { a: 0, arc: 0 };
  const ES = cue('x10:Parallel') - 0.15, SNAP = cue("x10:won't") - 0.08;
  const SE = schedule(ES).to(1.0, ES).hold(cue('x10:speed') - 0.2).to(2.6, cue("x10:won't") - 0.2).hold(ctx.dur + 1);
  ticks(ctx, SE, { to: ctx.dur - 0.3 });
  tl.to(E, { a: 1, duration: 0.45, ease: 'none' }, X.x10 - 0.2); tl.to(E, { arc: 1, duration: 0.2 }, SNAP);
  ctx.sfx('thud', SNAP + 0.05, { gain: 0.45 });
  const lobeE = Lobe(world, { x: 1745, y: 830, size: 170 }); lobeE.idle(ctx, { amp: 5 }); lobeE.look(-0.85, -0.55);
  fx.in(tl, lobeE, X.x10); lobeE.blink(tl, cue('x10:Parallel') + 0.4); lobeE.squint(tl, cue('x10:until') - 0.1, 3, 0.42);
  const HX = 540, HY = 470;
  const seq = [['One more\n*time*', 'x10:one', 'x10:Parallel'], ['*Parallel*', 'x10:Parallel', 'x10:speed'], ['Speed\n*up*', 'x10:speed', 'x10:until']];
  for (const [txt, a, b] of seq) { const h = headline(world, txt, { x: HX, y: HY, size: 150, width: 860, align: 'left' }); fx.words(tl, h, cue(a) - 0.2, { stagger: 0.08 }); fx.out(tl, h, cue(b) - 0.3); }
  const last = headline(world, "Until it\n*won't*", { x: HX, y: HY, size: 170, width: 860, align: 'left' });
  fx.words(tl, last, cue('x10:until') - 0.15, { stagger: 0.1 });

  // ================================================================ the canvas, every frame
  ctx.onFrame((t) => {
    g.clearRect(0, 0, 1920, 1080);
    if (S1.a > 0.001 && t < X.x3 + 0.2) drawPhantomScene(t);
    if (HI.a > 0.001) { drawHand(g, 735, 920, { s: 0.55, side: 'L', alpha: HI.a }); drawHand(g, 1185, 920, { s: 0.55, side: 'R', alpha: HI.a }); }
    if (HX4.a > 0.001) { drawHand(g, 600, 935, { s: 0.5, side: 'L', alpha: HX4.a }); drawHand(g, 1320, 935, { s: 0.5, side: 'R', alpha: HX4.a }); }
    if (MSG.a > 0.001) drawMsgs(t);
    if (CI.a > 0.001) drawCircles(t);
    if (HP.a > 0.001) { const r = tilts(SW.phi(t), { amp: HP.amp }); drawHand(g, 710, 925, { s: 0.55, side: 'L', alpha: HP.a, rot: r[0] }); drawHand(g, 1210, 925, { s: 0.55, side: 'R', alpha: HP.a, rot: r[1] }); }
    if (E.a > 0.001) {
      const p = SE.phi(t), amp = smooth(t, ES - 0.5, ES), shift = Math.PI * smooth(t, SNAP, SNAP + 0.22), r = tilts(p, { amp, shift });
      drawTrack(g, { cx: HOOK.cx, cy: HOOK.ty, A: HOOK.A, s: HOOK.ds, alpha: E.a });
      if (E.arc > 0) for (const [x, side] of [[HOOK.cx - HOOK.gap, 'L'], [HOOK.cx + HOOK.gap, 'R']]) drawSwingArc(g, x, HOOK.y, { s: HOOK.s, side, alpha: E.a * E.arc });
      drawHand(g, HOOK.cx - HOOK.gap, HOOK.y, { s: HOOK.s, side: 'L', rot: r[0], alpha: E.a });
      drawHand(g, HOOK.cx + HOOK.gap, HOOK.y, { s: HOOK.s, side: 'R', rot: r[1], alpha: E.a });
      drawDot(g, dotX(p, HOOK.cx, HOOK.A), HOOK.ty, { s: HOOK.ds, alpha: E.a });
    }
  });
}
