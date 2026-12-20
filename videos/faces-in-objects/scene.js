// Face pareidolia: faces in objects, and most people see them as male. Format "try-it".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1300):
//  1 hook     frame 0: "YOUR BRAIN FAKES FACES ALL OVER YOUR HOUSE" (captions off); a big wall socket fills the stage:
//             two slots and a round hole = a shocked face.
//  1b spot     "SPOT THE FACES" replaces the hook headline (captions off; learn 2026-12-20: claim, then the action).
//  2 list     "A socket. A house. A car. A sink.": the socket shrinks into the top-left tile of a 2x2 grid;
//             a house (windows + door), a car (headlights + grille) and a sink (taps + drain) pop in, one per word.
//  3 stare    "Every one of them is looking at you.": each tile bumps in turn.
//  4 mood     "That one even looks shocked.": the others dim, sun rings on the socket.
//  5 ask/pick "PICK FAST: MAN OR WOMAN?" (captions quiet) + a 1.6 s countdown ring in the middle of the grid.
//  6 reveal   "MOST PEOPLE SAY: MAN" (captions off); a cyan MAN tag pops under every object.
//  7 nocue    "NO HAIR. NO JAW." -> "STILL A MAN."; the tags pulse.
//  8 study    grid out; kicker "ONE STUDY · THOUSANDS OF PEOPLE"; 20 small object tiles; most get a cyan frame (man),
//             a few coral (woman); two bars (MAN long, WOMAN short) grow on "far more".
//  9 name     the socket comes back above; kicker + "FACE PAREIDOLIA" (captions off).
// 10 detect   a "face detector" tile (two cyan dots and a bar); a row of house, car, sink; on "fires" sun outlines snap
//             onto each object's eyes and mouth; the detector's dots and bar light up on "eyes" and "mouth". Lobe below.
// 12 idea     two panels: MISS A REAL FACE (a pawn) -> COSTLY; SEE A FAKE ONE (a socket) -> HARMLESS.
// 13 male     the detector tile, big: "NO CLUES" -> a MAN tag pops under it on "male". Lobe squints.
// 14 line     the 2x2 grid returns: "NOTHING IS WATCHING YOU." / "YOUR BRAIN DREW EVERY FACE." (captions off);
//             on "drew" sun outlines draw the eyes and mouth onto every object.
// 15 loop     "Look around.": back to frame 0 (big socket + hook headline).
import { background, headline, kicker, label, fx, Lobe, figure, place, C, svg, el, clamp, canvas } from '/engine/js/kit.js';

export const tail = 0.3;
export const thumbAt = 0;
export const thumb = { line: 'IT IS\n*STARING* AT YOU' };
export const captionPos = { y: 1300, yQuiet: 1292 };

const smooth = (x) => { const c = clamp(x); return c * c * (3 - 2 * c); };
const backOut = (x) => { const c = clamp(x), c1 = 1.7, c3 = c1 + 1; return 1 + c3 * Math.pow(c - 1, 3) + c1 * Math.pow(c - 1, 2); };
const easeIn = (x) => { const c = clamp(x); return c * c; };
const lerp = (a, b, p) => a + (b - a) * p;

// A keyframed state track: init {x, y, s, o}; segs [{t0, t1, to: {...}, ease}] in time order (from = the state before).
function track(init, segs) {
  return (t) => {
    let st = { ...init };
    for (const sg of segs) {
      const to = { ...st, ...sg.to };
      if (t >= sg.t1) { st = to; continue; }
      if (t > sg.t0) {
        const p = (sg.ease || smooth)((t - sg.t0) / (sg.t1 - sg.t0));
        const out = {};
        for (const k of Object.keys(st)) out[k] = lerp(st[k], to[k], p);
        return out;
      }
      return st;
    }
    return st;
  };
}

// ---------------------------------------------------------------- the objects (local coords, centre 0,0)
// Each returns { g, eyes: [[x, y, r], [x, y, r]], mouth: [x, y, rx, ry] } so the "face" can be outlined.
const DARK = '#23232E';
function drawSocket() {
  const g = svg('g', {});
  g.appendChild(svg('rect', { x: -112, y: -167, width: 240, height: 290, rx: 28, fill: 'rgba(3,5,16,.35)' }));
  g.appendChild(svg('rect', { x: -120, y: -175, width: 240, height: 290, rx: 28, fill: '#EDE7DA' }));
  for (const sy of [-150, 92]) {
    g.appendChild(svg('circle', { cx: 0, cy: sy, r: 10, fill: '#C9C0AC' }));
    g.appendChild(svg('line', { x1: -6, y1: sy - 3, x2: 6, y2: sy + 3, stroke: '#A39A86', 'stroke-width': 3, 'stroke-linecap': 'round' }));
  }
  g.appendChild(svg('rect', { x: -84, y: -122, width: 168, height: 192, rx: 46, fill: '#E0D8C6' }));
  g.appendChild(svg('rect', { x: -56, y: -96, width: 24, height: 62, rx: 7, fill: DARK }));
  g.appendChild(svg('rect', { x: 32, y: -96, width: 24, height: 62, rx: 7, fill: DARK }));
  g.appendChild(svg('path', { d: 'M-22 44 L-22 22 A22 22 0 0 1 22 22 L22 44 Z', fill: DARK }));
  return { g, eyes: [[-44, -65, 44], [44, -65, 44]], mouth: [0, 30, 38, 34] };
}
function drawHouse() {
  const g = svg('g', {});
  g.appendChild(svg('rect', { x: 86, y: -172, width: 34, height: 70, fill: '#A63F48' }));
  g.appendChild(svg('path', { d: 'M-172 -58 L0 -186 L172 -58 Z', fill: '#C8505A' }));
  g.appendChild(svg('rect', { x: -142, y: -62, width: 284, height: 192, fill: '#E8DCC8' }));
  g.appendChild(svg('rect', { x: -142, y: -62, width: 284, height: 14, fill: 'rgba(3,5,16,.12)' }));
  for (const wx of [-70, 70]) {
    g.appendChild(svg('rect', { x: wx - 38, y: -36, width: 76, height: 66, rx: 6, fill: '#2B3566', stroke: '#FFFFFF', 'stroke-width': 7 }));
    g.appendChild(svg('line', { x1: wx, y1: -36, x2: wx, y2: 30, stroke: '#FFFFFF', 'stroke-width': 5 }));
    g.appendChild(svg('line', { x1: wx - 38, y1: -3, x2: wx + 38, y2: -3, stroke: '#FFFFFF', 'stroke-width': 5 }));
  }
  g.appendChild(svg('path', { d: 'M-32 130 L-32 78 A32 32 0 0 1 32 78 L32 130 Z', fill: '#7A4A3A' }));
  g.appendChild(svg('circle', { cx: 18, cy: 104, r: 5, fill: '#F2C78A' }));
  return { g, eyes: [[-70, -3, 54], [70, -3, 54]], mouth: [0, 96, 46, 44] };
}
function drawCar() {
  const g = svg('g', {});
  g.appendChild(svg('rect', { x: -146, y: 58, width: 52, height: 72, rx: 14, fill: '#1A1D2C' }));
  g.appendChild(svg('rect', { x: 94, y: 58, width: 52, height: 72, rx: 14, fill: '#1A1D2C' }));
  g.appendChild(svg('path', { d: 'M-118 -28 L-86 -126 Q0 -142 86 -126 L118 -28 Z', fill: '#4456E0' }));
  g.appendChild(svg('path', { d: 'M-96 -38 L-70 -112 Q0 -124 70 -112 L96 -38 Z', fill: '#AFC2FF' }));
  g.appendChild(svg('rect', { x: -168, y: -34, width: 336, height: 124, rx: 42, fill: '#5468FF' }));
  for (const hx of [-102, 102]) {
    g.appendChild(svg('circle', { cx: hx, cy: 8, r: 32, fill: '#FFF4C8' }));
    g.appendChild(svg('circle', { cx: hx, cy: 8, r: 15, fill: '#FFE58A' }));
  }
  g.appendChild(svg('path', { d: 'M-62 38 Q0 74 62 38 L54 62 Q0 94 -54 62 Z', fill: '#1A1D2C' }));
  g.appendChild(svg('rect', { x: -168, y: 82, width: 336, height: 20, rx: 10, fill: '#B9C2E0' }));
  return { g, eyes: [[-102, 8, 46], [102, 8, 46]], mouth: [0, 60, 76, 36] };
}
function drawSink() {
  const g = svg('g', {});
  g.appendChild(svg('rect', { x: -170, y: -172, width: 340, height: 296, rx: 28, fill: '#C9D3E6' }));
  g.appendChild(svg('ellipse', { cx: 0, cy: 12, rx: 132, ry: 98, fill: '#F4F7FB' }));
  g.appendChild(svg('ellipse', { cx: 0, cy: 22, rx: 112, ry: 78, fill: '#DCE4F0' }));
  for (const tx of [-72, 72]) {
    g.appendChild(svg('circle', { cx: tx, cy: -128, r: 26, fill: '#8E9AB2' }));
    g.appendChild(svg('circle', { cx: tx, cy: -128, r: 11, fill: '#E8EDF5' }));
  }
  g.appendChild(svg('rect', { x: -15, y: -150, width: 30, height: 84, rx: 13, fill: '#A7B2C7' }));
  g.appendChild(svg('circle', { cx: 0, cy: -68, r: 11, fill: '#7D89A2' }));
  g.appendChild(svg('circle', { cx: 0, cy: 44, r: 19, fill: '#7D89A2' }));
  g.appendChild(svg('path', { d: 'M-12 44 L12 44 M0 32 L0 56', stroke: '#C6CEDD', 'stroke-width': 4, 'stroke-linecap': 'round' }));
  return { g, eyes: [[-72, -128, 40], [72, -128, 40]], mouth: [0, 44, 36, 36] };
}
const DRAW = [drawSocket, drawHouse, drawCar, drawSink];

// sun outline of the face (eyes + mouth), hidden until drawn
function faceOutline(obj, { color = C.sun, width = 9 } = {}) {
  const g = svg('g', { fill: 'none', stroke: color, 'stroke-width': width, 'stroke-linecap': 'round', opacity: 0 });
  const parts = obj.eyes.map(([x, y, r]) => svg('circle', { cx: x, cy: y, r }));
  const [mx, my, rx, ry] = obj.mouth;
  parts.push(svg('ellipse', { cx: mx, cy: my, rx, ry }));
  for (const p of parts) g.appendChild(p);
  obj.g.appendChild(g);
  return { g, parts };
}

// a tile (rounded dark window) holding one object; everything inside one <g> placed by setState
function makeTile(root, kind, { w = 420, h = 400, scale = 0.98, dy = -14, radius = 40 } = {}) {
  const g = svg('g', {});
  g.appendChild(svg('rect', { x: -w / 2 - 12, y: -h / 2 - 12, width: w + 24, height: h + 24, rx: radius + 10, fill: 'rgba(84,104,255,.14)' }));
  g.appendChild(svg('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: radius, fill: C.ink3, stroke: C.line, 'stroke-width': 5 }));
  const obj = DRAW[kind]();
  obj.g.setAttribute('transform', `translate(0 ${dy}) scale(${scale})`);
  g.appendChild(obj.g);
  root.appendChild(g);
  let last = '';
  const set = ({ x, y, s, o }) => {
    const tr = `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${s.toFixed(4)})`;
    if (tr !== last) { g.setAttribute('transform', tr); last = tr; }
    g.setAttribute('opacity', clamp(o).toFixed(3));
  };
  return { g, obj, set };
}

// a cyan / coral word tag
function tag(parent, text, x, y, { color = C.cyan, size = 52 } = {}) {
  const n = el('div', 't-display', { fontSize: size + 'px', color: C.ink, background: color, padding: '6px 24px 2px', borderRadius: '40px', whiteSpace: 'nowrap', lineHeight: 1 }, text);
  parent.appendChild(n); place(n, x, y);
  return n;
}

// the "face detector" template: two dots and a bar
function makeDetector(root) {
  const g = svg('g', {});
  g.appendChild(svg('rect', { x: -160, y: -125, width: 320, height: 250, rx: 36, fill: C.ink3, stroke: C.line, 'stroke-width': 5 }));
  const dim = 'rgba(61,220,255,.28)';
  const e1 = svg('circle', { cx: -64, cy: -30, r: 28, fill: dim });
  const e2 = svg('circle', { cx: 64, cy: -30, r: 28, fill: dim });
  const m = svg('rect', { x: -66, y: 40, width: 132, height: 26, rx: 13, fill: dim });
  g.append(e1, e2, m);
  root.appendChild(g);
  let last = '';
  const set = ({ x, y, s, o }) => {
    const tr = `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${s.toFixed(4)})`;
    if (tr !== last) { g.setAttribute('transform', tr); last = tr; }
    g.setAttribute('opacity', clamp(o).toFixed(3));
  };
  return { g, e1, e2, m, set };
}

const GRID = [[290, 540], [750, 540], [290, 975], [750, 975]];
const F0 = { x: 540, y: 770, s: 1.9, o: 1 };

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const T = ctx.layer('text', 20);
  const S = canvas(L);
  const ST = canvas(T);
  const END = ctx.dur + tail;

  // ------------------------------------------------------------ times
  const tList = cue('list'), tSock = cue('list:socket') - 0.1;
  const tPop = [null, cue('list:house') - 0.1, cue('list:car') - 0.1, cue('list:sink') - 0.1];
  const tStare = cue('stare:every') - 0.1;
  const tMood = cue('mood:shocked') - 0.25;
  const tAsk = cue('ask') - 0.1;
  const tPick0 = cue('pick'), tPick1 = cue('pick.end');
  const tRev = cue('reveal');
  const tNo = cue('nocue'), tStill = cue('nocue:still') - 0.1;
  const tStudy = cue('study');
  const tName = cue('name');
  const tDet = cue('detect');
  const tIdea = cue('idea');
  const tMale = cue('male');
  const tLine = cue('line');
  const tLoop = cue('loop');

  // ------------------------------------------------------------ the four grid tiles
  const tiles = [0, 1, 2, 3].map((k) => makeTile(S, k));
  const outlines = tiles.map((t) => faceOutline(t.obj, { width: 10 }));
  const popSeg = (t0, x, y, s = 1) => [
    { t0: t0 - 0.001, t1: t0, to: { x, y, s: s * 0.7, o: 0 } },
    { t0, t1: t0 + 0.4, to: { x, y, s, o: 1 }, ease: backOut },
  ];
  const outSeg = (t0, d = 0.22) => [{ t0, t1: t0 + d, to: { o: 0 }, ease: easeIn }];
  const dimSeg = (t0, o, d = 0.25) => [{ t0, t1: t0 + d, to: { o } }];

  const trk = [];
  // socket: big at frame 0, into the grid on "socket"; back above the name; back in the grid; back big for the loop
  trk[0] = track(F0, [
    { t0: tSock, t1: tSock + 0.6, to: { x: GRID[0][0], y: GRID[0][1], s: 1 } },
    ...outSeg(tStudy - 0.15),
    ...popSeg(tName - 0.1, 540, 560, 1.12),
    ...outSeg(tDet - 0.2),
    ...popSeg(tLine - 0.08, GRID[0][0], GRID[0][1]),
    { t0: tLoop - 0.05, t1: tLoop + 0.5, to: { ...F0 } },
  ]);
  for (const k of [1, 2, 3]) {
    trk[k] = track({ x: GRID[k][0], y: GRID[k][1], s: 0.7, o: 0 }, [
      ...popSeg(tPop[k], GRID[k][0], GRID[k][1]),
      ...dimSeg(tMood, 0.32),
      ...dimSeg(tAsk, 1),
      ...outSeg(tStudy - 0.15 + k * 0.03),
      ...popSeg(tLine - 0.08 + k * 0.07, GRID[k][0], GRID[k][1]),
      ...outSeg(tLoop - 0.1),
    ]);
  }
  // bumps ("every one of them is looking at you"), the socket's "shocked" bump
  const bumps = [[], [], [], []];
  const stareStep = Math.max(0.2, (cue('stare.end') - tStare) / 4.4);
  [0, 1, 2, 3].forEach((k) => bumps[k].push(tStare + k * stareStep));
  bumps[0].push(cue('mood:shocked') - 0.1);
  [0, 1, 2, 3].forEach((k) => ctx.sfx('pop', tStare + k * stareStep, { gain: 0.3, pitch: 1 + k * 0.08 }));
  const bumpAt = (t, list) => list.reduce((a, b) => { const p = (t - b) / 0.34; return p > 0 && p < 1 ? a + 0.09 * Math.sin(Math.PI * p) : a; }, 0);

  // ------------------------------------------------------------ hook headline (frame 0)
  const h0 = headline(T, 'YOUR BRAIN *FAKES* *FACES*\nALL OVER YOUR HOUSE', { y: 236, size: 70 });
  const tSpot = cue('spot') - 0.1;
  const hSp = headline(T, 'SPOT THE *FACES*', { y: 236, size: 92 });
  gsap.set(hSp, { autoAlpha: 0 });
  fx.out(tl, h0, tSpot - 0.1);
  fx.words(tl, hSp, tSpot, { stagger: 0.1 });
  ctx.sfx('pop', tSpot, { gain: 0.35 });
  fx.out(tl, hSp, tSock - 0.05);
  ctx.sfx('whoosh', tSock, { gain: 0.5 });
  [1, 2, 3].forEach((k) => ctx.sfx('pop', tPop[k], { gain: 0.45, pitch: 1 + k * 0.1 }));

  // ------------------------------------------------------------ mood: rings on the socket
  const ringG = svg('g', { fill: 'none', stroke: C.sun, 'stroke-width': 9 });
  const r1 = svg('circle', { cx: GRID[0][0], cy: GRID[0][1], r: 230, opacity: 0 });
  ringG.appendChild(r1); ST.appendChild(ringG);
  tl.set(r1, { opacity: 1 }, tMood + 0.1);
  fx.draw(tl, r1, tMood + 0.1, 0.45);
  tl.to(r1, { opacity: 0, duration: 0.2 }, tAsk - 0.05);
  ctx.sfx('ding', cue('mood:shocked') - 0.1, { gain: 0.5 });

  // ------------------------------------------------------------ ask + countdown
  const hA = headline(T, '*PICK* *FAST:*\nMAN OR WOMAN?', { y: 236, size: 74 });
  gsap.set(hA, { autoAlpha: 0 });
  fx.words(tl, hA, tAsk, { stagger: 0.08 });
  ctx.sfx('rise', tAsk + 0.1, { gain: 0.35 });
  const cdBack = svg('circle', { cx: 520, cy: 757, r: 70, fill: C.ink, stroke: C.line, 'stroke-width': 5, opacity: 0 });
  ST.appendChild(cdBack);
  const cdG = svg('g', { opacity: 0 });
  ST.appendChild(cdG);
  const cd = (() => {
    const r = 48, circ = 2 * Math.PI * r;
    const tr = svg('circle', { cx: 520, cy: 757, r, fill: 'none', stroke: 'rgba(244,241,234,.14)', 'stroke-width': 11 });
    const fg = svg('circle', { cx: 520, cy: 757, r, fill: 'none', stroke: C.sun, 'stroke-width': 11, 'stroke-linecap': 'round', 'stroke-dasharray': circ, 'stroke-dashoffset': circ, transform: 'rotate(-90 520 757)' });
    cdG.append(tr, fg);
    return { set: (p) => fg.setAttribute('stroke-dashoffset', (circ * (1 - clamp(p))).toFixed(2)) };
  })();
  tl.to([cdBack, cdG], { opacity: 1, duration: 0.2 }, cue('ask:man') - 0.1);
  tl.to([cdBack, cdG], { opacity: 0, duration: 0.2 }, tRev - 0.1);
  ctx.sfx('tick', tPick0 + 0.5, { gain: 0.3 });
  ctx.sfx('tick', tPick0 + 1.0, { gain: 0.3 });

  // ------------------------------------------------------------ reveal: MAN tags
  fx.out(tl, hA, tRev - 0.15);
  const hR = headline(T, 'MOST PEOPLE SAY:\n~MAN~', { y: 236, size: 74 });
  gsap.set(hR, { autoAlpha: 0 });
  fx.words(tl, hR, tRev - 0.05, { stagger: 0.07 });
  const tags = GRID.map(([x, y], k) => tag(T, 'MAN', x, y + 158));
  tags.forEach((n, k) => { gsap.set(n, { autoAlpha: 0 }); fx.in(tl, n, cue('reveal:man') - 0.12 + k * 0.08); });
  ctx.sfx('ding', cue('reveal:man') - 0.12, { gain: 0.6 });
  ctx.sfx('thud', cue('reveal:man') + 0.1, { gain: 0.6 });

  // ------------------------------------------------------------ nocue
  fx.out(tl, hR, tNo - 0.15);
  const hN1 = headline(T, 'NO HAIR. NO JAW.', { y: 236, size: 80 });
  const hN2 = headline(T, 'STILL A ~MAN.~', { y: 236, size: 96 });
  gsap.set([hN1, hN2], { autoAlpha: 0 });
  fx.words(tl, hN1, tNo - 0.05, { stagger: 0.12 });
  ctx.sfx('pop', cue('nocue:hair') - 0.1, { gain: 0.35 });
  ctx.sfx('pop', cue('nocue:jaw') - 0.1, { gain: 0.35, pitch: 1.1 });
  fx.out(tl, hN1, tStill - 0.12);
  fx.words(tl, hN2, tStill, { stagger: 0.09 });
  tags.forEach((n, k) => fx.pulse(tl, n, cue('nocue:man') - 0.1 + k * 0.06, { scale: 1.16 }));
  ctx.sfx('thud', cue('nocue:man') - 0.05, { gain: 0.7 });

  // ------------------------------------------------------------ study: 20 small tiles, most MAN
  fx.out(tl, hN2, tStudy - 0.15);
  tags.forEach((n) => fx.out(tl, n, tStudy - 0.15));
  ctx.sfx('swish', tStudy - 0.15, { gain: 0.5 });
  const kS = kicker(T, 'ONE STUDY · THOUSANDS OF PEOPLE', { y: 330 });
  gsap.set(kS, { autoAlpha: 0 });
  fx.in(tl, kS, tStudy);
  const FEMALE = new Set([3, 9, 12, 18]);
  const ORDER = [1, 2, 0, 3, 2, 3, 1, 0, 3, 1, 0, 2, 1, 3, 2, 0, 2, 1, 0, 3];
  const minis = [];
  const miniG = svg('g', {});
  S.appendChild(miniG);
  for (let i = 0; i < 20; i++) {
    const col = i % 5, row = Math.floor(i / 5);
    const x = 156 + col * 192, y = 470 + row * 150;
    const g = svg('g', { transform: `translate(${x} ${y})` });
    const box = svg('rect', { x: -80, y: -66, width: 160, height: 132, rx: 22, fill: C.ink3, stroke: C.line, 'stroke-width': 6 });
    const obj = DRAW[ORDER[i]]();
    obj.g.setAttribute('transform', 'translate(0 2) scale(0.33)');
    g.append(box, obj.g);
    miniG.appendChild(g);
    minis.push({ g, box, female: FEMALE.has(i) });
  }
  const tM0 = tStudy + 0.05;
  minis.forEach((m, i) => {
    gsap.set(m.g, { opacity: 0 });
    tl.to(m.g, { opacity: 1, duration: 0.18 }, tM0 + i * 0.035);
  });
  ctx.sfx('shimmer', tM0, { gain: 0.35 });
  const tMale0 = cue('study:male') - 0.15;
  let j = 0;
  minis.forEach((m) => { if (!m.female) { tl.set(m.box, { attr: { stroke: C.cyan } }, tMale0 + (j++) * 0.04); } });
  const tFem0 = cue('study:female') - 0.15;
  j = 0;
  minis.forEach((m) => { if (m.female) { tl.set(m.box, { attr: { stroke: C.coral } }, tFem0 + (j++) * 0.06); } });
  ctx.sfx('pop', tMale0, { gain: 0.4 });
  ctx.sfx('pop', tFem0, { gain: 0.4, pitch: 0.9 });
  // two bars (no numbers): MAN long, WOMAN short
  const barRoot = el('div', '', { width: '940px', height: '170px' });
  T.appendChild(barRoot); place(barRoot, 540, 1100);
  const mkBar = (top, color, txt) => {
    const lb = el('div', 't-display abs', { left: '0px', top: top + 'px', width: '230px', fontSize: '50px', color, textAlign: 'right', lineHeight: '64px' }, txt);
    const tr = el('div', 'abs', { left: '256px', top: top + 14 + 'px', width: '660px', height: '36px', borderRadius: '18px', background: 'rgba(244,241,234,.08)' });
    const b = el('div', 'abs', { left: '256px', top: top + 14 + 'px', width: '0px', height: '36px', borderRadius: '18px', background: color });
    barRoot.append(lb, tr, b);
    return b;
  };
  const bM = mkBar(8, C.cyan, 'MAN'), bF = mkBar(92, C.coral, 'WOMAN');
  gsap.set(barRoot, { autoAlpha: 0 });
  fx.in(tl, barRoot, cue('study:seen') - 0.1, { y: 16 });
  tl.to(bM, { width: '640px', duration: 0.7, ease: 'power3.out' }, cue('study:far') - 0.15);
  tl.to(bF, { width: '160px', duration: 0.7, ease: 'power3.out' }, cue('study:far') + 0.05);
  ctx.sfx('rise', cue('study:far') - 0.2, { gain: 0.35 });
  ctx.sfx('thud', cue('study:female') - 0.05, { gain: 0.5 });

  // ------------------------------------------------------------ name
  for (const n of [kS, barRoot]) fx.out(tl, n, tName - 0.2);
  tl.to(miniG, { opacity: 0, duration: 0.22 }, tName - 0.2);
  ctx.sfx('whoosh', tName - 0.1, { gain: 0.55 });
  const kN = kicker(T, 'IT HAS A NAME', { y: 860 });
  const hNm = headline(T, 'FACE\n*PAREIDOLIA*', { y: 1035, size: 112 });
  gsap.set([kN, hNm], { autoAlpha: 0 });
  fx.in(tl, kN, cue('name:called') - 0.1);
  fx.words(tl, hNm, cue('name:face') - 0.1, { stagger: 0.14 });
  ctx.sfx('thud', cue('name:pareidolia') - 0.05, { gain: 0.6 });

  // ------------------------------------------------------------ detect: the face detector + a row of objects
  for (const n of [kN, hNm]) fx.out(tl, n, tDet - 0.2);
  const kD = kicker(T, 'YOUR FACE DETECTOR', { y: 318 });
  gsap.set(kD, { autoAlpha: 0 });
  fx.in(tl, kD, tDet - 0.05);
  const det = makeDetector(S);
  const detTrk = track({ x: 540, y: 490, s: 0.7, o: 0 }, [
    ...popSeg(tDet - 0.02, 540, 490, 1),
    { t0: tIdea - 0.2, t1: tIdea + 0.02, to: { o: 0 }, ease: easeIn },
    ...popSeg(tMale - 0.05, 540, 610, 1.35),
    ...outSeg(tLine - 0.2),
  ]);
  ctx.sfx('pop', tDet - 0.02, { gain: 0.45 });
  const lit = (n, at) => tl.set(n, { attr: { fill: C.cyan } }, at);
  lit(det.e1, cue('detect:eyes') - 0.12); lit(det.e2, cue('detect:eyes') - 0.02); lit(det.m, cue('detect:mouth') - 0.1);
  ctx.sfx('tick', cue('detect:eyes') - 0.12, { gain: 0.4 });
  ctx.sfx('tick', cue('detect:mouth') - 0.1, { gain: 0.4, pitch: 1.2 });
  const ROW = [[1, 220], [2, 540], [3, 860]];
  const rowTiles = ROW.map(([k]) => makeTile(S, k, { w: 300, h: 270, scale: 0.72, dy: -6, radius: 32 }));
  const rowOut = rowTiles.map((t) => faceOutline(t.obj, { width: 13 }));
  const tRow = cue('detect:fires') - 0.35;
  const rowTrk = ROW.map(([, x], i) => track({ x, y: 805, s: 0.7, o: 0 }, [
    ...popSeg(tRow + i * 0.1, x, 805, 1),
    ...outSeg(tIdea - 0.2),
  ]));
  const tAny = cue('detect:anything') - 0.15;
  rowOut.forEach((o, i) => {
    tl.set(o.g, { opacity: 1 }, tAny + i * 0.16);
    o.parts.forEach((p) => fx.draw(tl, p, tAny + i * 0.16, 0.3));
    ctx.sfx('pop', tAny + i * 0.16, { gain: 0.35, pitch: 1.1 + i * 0.1 });
  });
  const lobe = Lobe(T, { x: 540, y: 1092, size: 160 });
  gsap.set(lobe, { autoAlpha: 0 });
  lobe.idle(ctx);
  lobe.look(0, -1);
  fx.in(tl, lobe, cue('detect:brain') - 0.1, { from: 0.4 });
  lobe.lookTo(tl, tAny, -0.9, -0.4, 0.2);
  lobe.lookTo(tl, tAny + 0.35, 0.9, -0.4, 0.25);
  lobe.lookTo(tl, cue('detect:eyes') - 0.1, 0, -1, 0.2);

  // ------------------------------------------------------------ idea: miss a real face vs see a fake one
  fx.out(tl, kD, tIdea - 0.2);
  const kI = kicker(T, 'ONE LEADING IDEA', { y: 318 });
  gsap.set(kI, { autoAlpha: 0 });
  fx.in(tl, kI, tIdea - 0.05);
  const pL = el('div', '', { width: '420px', height: '470px', background: C.ink3, border: `4px solid ${C.line}`, borderRadius: '40px' });
  const pR = el('div', '', { width: '420px', height: '470px', background: C.ink3, border: `4px solid ${C.line}`, borderRadius: '40px' });
  L.append(pL, pR); place(pL, 300, 650); place(pR, 780, 650);
  const lL = headline(T, 'MISS A\nREAL FACE', { x: 300, y: 500, size: 50, width: 400 });
  const lR = headline(T, 'SEE A\nFAKE ONE', { x: 780, y: 500, size: 50, width: 400 });
  const pawn = figure(T, { x: 300, y: 675, size: 170, color: C.paper });
  const miniSock = svg('g', { transform: 'translate(780 682) scale(0.62)' });
  miniSock.appendChild(drawSocket().g);
  const sockWrap = canvas(T);
  sockWrap.appendChild(miniSock);
  const vL = headline(T, '_COSTLY_', { x: 300, y: 820, size: 70, width: 400 });
  const vR = headline(T, 'HARMLESS', { x: 780, y: 820, size: 66, width: 400, color: C.mint });
  const ideaNodes = [pL, pR, lL, lR, pawn, sockWrap, vL, vR];
  gsap.set(ideaNodes, { autoAlpha: 0 });
  fx.in(tl, pL, tIdea + 0.02);
  fx.in(tl, lL, tIdea + 0.08);
  fx.in(tl, pawn, cue('idea:missing') - 0.1);
  fx.in(tl, vL, cue('idea:costs') - 0.1);
  fx.in(tl, pR, cue('idea:face') - 0.1);
  fx.in(tl, lR, cue('idea:face') - 0.04);
  fx.in(tl, sockWrap, cue('idea:fake') - 0.1, { y: 0 });
  fx.in(tl, vR, cue('idea:one#2') - 0.05);
  ctx.sfx('pop', tIdea + 0.02, { gain: 0.4 });
  ctx.sfx('thud', cue('idea:costs') - 0.1, { gain: 0.6 });
  ctx.sfx('pop', cue('idea:face') - 0.1, { gain: 0.4, pitch: 1.1 });
  ctx.sfx('ding', cue('idea:one#2') - 0.05, { gain: 0.45 });
  lobe.lookTo(tl, cue('idea:missing'), -0.9, -0.8, 0.25);
  lobe.lookTo(tl, cue('idea:seeing'), 0.9, -0.8, 0.25);

  // ------------------------------------------------------------ male: no clues -> MAN
  for (const n of [...ideaNodes, kI]) fx.out(tl, n, tMale - 0.2);
  const kC = kicker(T, 'NO CLUES AT ALL', { y: 330 });
  gsap.set(kC, { autoAlpha: 0 });
  fx.in(tl, kC, cue('male:clues') - 0.15);
  // the detector's parts go back to dim for this beat, then a guess
  const dimC = 'rgba(61,220,255,.28)';
  tl.set([det.e1, det.e2, det.m], { attr: { fill: dimC } }, tMale - 0.06);
  tl.set([det.e1, det.e2, det.m], { attr: { fill: C.cyan } }, cue('male:guess') - 0.15);
  const tagM = tag(T, 'MAN', 540, 880, { size: 64 });
  gsap.set(tagM, { autoAlpha: 0 });
  fx.in(tl, tagM, cue('male:male') - 0.12);
  ctx.sfx('thud', cue('male:male') - 0.08, { gain: 0.7 });
  ctx.sfx('tick', cue('male:guess') - 0.15, { gain: 0.4 });
  lobe.lookTo(tl, tMale, 0, -1, 0.2);
  lobe.squint(tl, cue('male:guess') - 0.1, 0.5);

  // ------------------------------------------------------------ line: the grid again; the brain draws every face
  for (const n of [kC, tagM]) fx.out(tl, n, tLine - 0.2);
  fx.out(tl, lobe, tLine - 0.2);
  ctx.sfx('whoosh', tLine - 0.1, { gain: 0.55 });
  const hL1 = headline(T, 'NOTHING IS\n_WATCHING_ YOU.', { y: 228, size: 72 });
  const hL2 = headline(T, 'YOUR BRAIN DREW\n*EVERY* *FACE.*', { y: 1292, size: 64 });
  gsap.set([hL1, hL2], { autoAlpha: 0 });
  fx.words(tl, hL1, tLine + 0.05, { stagger: 0.08 });
  fx.words(tl, hL2, cue('line:your') - 0.08, { stagger: 0.08 });
  const tDrew = cue('line:drew') - 0.12;
  outlines.forEach((o, k) => {
    tl.set(o.g, { opacity: 1 }, tDrew + k * 0.12);
    o.parts.forEach((p) => fx.draw(tl, p, tDrew + k * 0.12, 0.32));
    tl.to(o.g, { opacity: 0, duration: 0.2 }, tLoop - 0.1);
  });
  ctx.sfx('shimmer', tDrew, { gain: 0.45 });
  ctx.sfx('thud', cue('line:face') - 0.05, { gain: 0.6 });

  // ------------------------------------------------------------ loop back to frame 0
  for (const n of [hL1, hL2]) fx.out(tl, n, tLoop - 0.12);
  ctx.sfx('whoosh', tLoop - 0.05, { gain: 0.55 });
  tl.fromTo(h0, { autoAlpha: 0, scale: 0.9, y: 236 }, { autoAlpha: 1, scale: 1, y: 236, duration: 0.35, immediateRender: false }, Math.min(tLoop + 0.25, END - 0.4));

  // ------------------------------------------------------------ per frame
  ctx.onFrame((t) => {
    tiles.forEach((tile, k) => {
      const st = trk[k](t);
      tile.set({ ...st, s: st.s * (1 + bumpAt(t, bumps[k])) });
    });
    det.set(detTrk(t));
    rowTiles.forEach((tile, i) => tile.set(rowTrk[i](t)));
    if (t >= tPick0 - 0.6 && t <= tRev + 0.2) cd.set((t - tPick0) / (tPick1 - tPick0));
    else cd.set(0);
  });
}
