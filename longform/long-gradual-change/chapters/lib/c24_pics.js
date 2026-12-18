// Shared parts for c2_flicker and c4_count (long-gradual-change): the three flat-vector test pictures (street with the
// tree, harbor with the sail, house front with the window), the picture card that shows version A, A' or the gray
// blank, the still panel, splashes, a stopwatch and small SVG helpers. Static drawings only; timing lives in the chapters.
// Picture space: 1280 x 720 (the test card, centred at (960, 500) on the stage: x 320-1600, y 140-860).
import { C, el, svg } from '/engine/js/core.js';
import { card, stageColors } from '/engine/js/kit.js';

export const PW = 1280, PH = 720;
const TAU = Math.PI * 2;

// ---------------------------------------------------------------- small canvas helpers
const circ = (g, x, y, r, f) => { g.fillStyle = f; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
const rect = (g, x, y, w, h, f, r = 0) => { g.fillStyle = f; g.beginPath(); if (r) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); g.fill(); };
const poly = (g, pts, f) => { g.fillStyle = f; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); };
const sky = (g, top, bot, h) => { const s = g.createLinearGradient(0, 0, 0, h); s.addColorStop(0, top); s.addColorStop(1, bot); g.fillStyle = s; g.fillRect(0, 0, PW, h); };
const cloud = (g, x, y, k, f) => { for (const [dx, dy, r] of [[-60, 10, 34], [-20, -8, 46], [30, 0, 40], [70, 14, 28]]) circ(g, x + dx * k, y + dy * k, r * k, f); rect(g, x - 70 * k, y + 8 * k, 150 * k, 34 * k, f, 17 * k); };

// ---------------------------------------------------------------- picture B: the street (change: the tree behind the right house)
export const TREE = { x: 1090, y: 250, r: 150 };   // ring target (picture px)
export function drawStreet(g, v) {
  sky(g, '#2F4170', '#6A82A8', 520);
  cloud(g, 200, 110, 1.0, '#8094B8'); cloud(g, 640, 76, 0.8, '#8094B8'); cloud(g, 860, 190, 0.6, '#7A8FB4');
  // far hills
  poly(g, [[0, 470], [0, 400], [180, 360], [380, 410], [560, 372], [760, 420], [940, 386], [1280, 430], [1280, 470]], '#3D5276');
  if (v === 0) {
    // the tree: trunk + canopy, standing behind the right house (only its top half shows above the roof)
    rect(g, 1076, 280, 34, 200, '#5A4130');
    for (const [x, y, r] of [[1090, 255, 112], [1004, 312, 82], [1176, 300, 86], [1092, 330, 96], [1040, 200, 70], [1150, 205, 66]]) circ(g, x, y, r, '#2F6B45');
    for (const [x, y, r] of [[1060, 220, 66], [1012, 292, 48], [1122, 180, 40]]) circ(g, x, y, r, '#3C8152');
  }
  // house 1 (left, warm brown, pitched roof)
  rect(g, 80, 330, 300, 240, '#8A5A44'); rect(g, 330, 330, 50, 240, '#764A37');
  poly(g, [[56, 336], [230, 214], [404, 336]], '#3F2C30'); poly(g, [[230, 214], [404, 336], [372, 336], [230, 236]], '#33232A');
  for (const [x, y] of [[118, 372], [262, 372]]) { rect(g, x, y, 76, 88, '#E3D3A3', 6); rect(g, x + 35, y, 6, 88, '#8A5A44'); }
  rect(g, 196, 470, 68, 100, '#3B2A2A', 6);
  // house 2 (middle, teal, flat roof)
  rect(g, 440, 290, 380, 280, '#2E6A70'); rect(g, 770, 290, 50, 280, '#285C62'); rect(g, 428, 274, 404, 26, '#203C47');
  for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) rect(g, 478 + c * 112, 326 + r * 104, 74, 74, '#CFE0DB', 6);
  // house 3 (right, ochre, pitched roof): the tree stands behind it
  rect(g, 900, 380, 320, 190, '#A8814F'); rect(g, 1170, 380, 50, 190, '#946F43');
  poly(g, [[876, 386], [1060, 286], [1244, 386]], '#563630'); poly(g, [[1060, 286], [1244, 386], [1212, 386], [1060, 306]], '#472C28');
  for (const x of [940, 1100]) { rect(g, x, 420, 74, 74, '#E3D3A3', 6); rect(g, x + 34, 420, 6, 74, '#A8814F'); }
  rect(g, 1028, 480, 58, 90, '#3B2A2A', 6);
  // bushes
  for (const [x, y, r] of [[100, 566, 34], [146, 560, 40], [400, 566, 30], [440, 562, 36], [860, 566, 32], [896, 560, 26]]) circ(g, x, y, r, '#3A7348');
  // sidewalk + road
  rect(g, 0, 570, PW, 40, '#525A74'); rect(g, 0, 610, PW, 110, '#232839');
  for (let x = 20; x < PW; x += 180) rect(g, x, 668, 90, 10, '#7E86A6', 5);
  // lamp post
  rect(g, 836, 330, 12, 270, '#161B30'); rect(g, 820, 596, 44, 14, '#161B30', 4); rect(g, 818, 314, 48, 22, '#161B30', 6); circ(g, 842, 346, 16, '#EADFB8');
  // car (muted blue), in front of the middle house
  g.fillStyle = 'rgba(5,8,20,.35)'; g.beginPath(); g.ellipse(560, 702, 170, 12, 0, 0, TAU); g.fill();
  rect(g, 400, 618, 320, 70, '#3E6C9C', 22); poly(g, [[470, 620], [512, 566], [628, 566], [676, 620]], '#355E89');
  poly(g, [[488, 618], [520, 578], [566, 578], [566, 618]], '#A8C3D8'); poly(g, [[578, 618], [578, 578], [622, 578], [656, 618]], '#A8C3D8');
  circ(g, 476, 690, 28, '#12172A'); circ(g, 650, 690, 28, '#12172A'); circ(g, 476, 690, 11, '#5A6280'); circ(g, 650, 690, 11, '#5A6280');
  rect(g, 704, 636, 14, 14, '#EADFB8', 4);
}

// ---------------------------------------------------------------- the harbor (change: the big sail of the left boat, paper <-> sun)
export const SAIL = { x: 410, y: 370, r: 175 };     // ring target
export const BOAT = { x: 330, y: 560 };             // hint arrow target (the boat's hull)
export function drawHarbor(g, v) {
  sky(g, '#34497A', '#7F93B6', 400);
  cloud(g, 760, 110, 0.9, '#8EA0C2'); cloud(g, 1110, 70, 0.7, '#8EA0C2');
  poly(g, [[0, 400], [0, 320], [140, 290], [300, 330], [470, 300], [640, 360], [700, 400]], '#3E5778');
  rect(g, 0, 396, PW, 324, '#2B5C71');
  const R = mkR(7);
  for (let i = 0; i < 26; i++) rect(g, 40 + R() * 1200, 430 + R() * 270, 40 + R() * 50, 6, '#3B7387', 3);
  // lighthouse on its rock (right)
  poly(g, [[1010, 470], [1050, 400], [1230, 396], [1270, 470]], '#3A4152');
  poly(g, [[1100, 410], [1116, 180], [1164, 180], [1180, 410]], '#E4DED2');
  poly(g, [[1104, 352], [1110, 300], [1170, 300], [1176, 352]], '#A4483F'); poly(g, [[1112, 244], [1116, 205], [1164, 205], [1168, 244]], '#A4483F');
  rect(g, 1104, 160, 72, 24, '#2A2F45', 6); rect(g, 1114, 128, 52, 34, '#EADFB8', 4); poly(g, [[1104, 130], [1140, 98], [1176, 130]], '#2A2F45');
  // pier (right, brown planks on posts)
  for (let x = 730; x < 1060; x += 64) rect(g, x, 500, 14, 80, '#4A3426');
  rect(g, 700, 478, 380, 26, '#7A5539'); for (let x = 712; x < 1080; x += 38) rect(g, x, 478, 4, 26, '#6A4830');
  // right boat (small, teal sail)
  poly(g, [[820, 590], [1010, 590], [990, 624], [840, 624]], '#5A3B2C'); rect(g, 912, 450, 7, 142, '#2A2F45');
  poly(g, [[922, 462], [922, 582], [1000, 582]], '#2F6F73'); poly(g, [[908, 480], [908, 582], [852, 582]], '#CFC9BC');
  // left boat: hull, mast, jib (paper), the big main sail (THE CHANGE)
  g.fillStyle = 'rgba(5,8,20,.3)'; g.beginPath(); g.ellipse(330, 618, 190, 12, 0, 0, TAU); g.fill();
  poly(g, [[150, 540], [520, 540], [480, 612], [190, 612]], '#7A4B36'); rect(g, 168, 556, 340, 10, '#5E3929');
  rect(g, 312, 130, 10, 414, '#3A2E28');
  poly(g, [[304, 190], [304, 526], [170, 526]], '#CFC9BC');
  poly(g, [[330, 140], [330, 526], [600, 526]], v === 0 ? '#F4F1EA' : '#FFD23F');
  poly(g, [[330, 140], [330, 526], [352, 526], [352, 180]], v === 0 ? '#DCD6CA' : '#D9A514');
  // buoy + gulls (static)
  circ(g, 640, 640, 14, '#B8573F'); rect(g, 636, 610, 8, 20, '#2A2F45');
  for (const [x, y, k] of [[600, 190, 1], [690, 150, 0.8], [860, 230, 0.9], [520, 260, 0.7]]) {
    g.strokeStyle = '#E4DED2'; g.lineWidth = 6 * k; g.lineCap = 'round'; g.lineJoin = 'round';
    g.beginPath(); g.moveTo(x - 22 * k, y - 8 * k); g.quadraticCurveTo(x - 10 * k, y - 14 * k, x, y); g.quadraticCurveTo(x + 10 * k, y - 14 * k, x + 22 * k, y - 8 * k); g.stroke();
  }
}

// ---------------------------------------------------------------- picture C: house front (change: the big window on the left)
export const WIN = { x: 160, y: 196, w: 236, h: 292 };   // the window's rect (picture px)
export function drawHouse(g, v) {
  sky(g, '#34497A', '#6E86AC', 140);
  rect(g, 0, 140, PW, 520, '#3F4A66');   // the neighbours' walls
  rect(g, 60, 96, 1160, 560, '#A8745A'); rect(g, 1150, 96, 70, 560, '#946349');
  rect(g, 40, 80, 1200, 34, '#4A3236'); rect(g, 40, 112, 1200, 10, '#3A262A');
  // brick hints (static)
  const R = mkR(3);
  for (let i = 0; i < 22; i++) { const x = 80 + R() * 1060, y = 140 + R() * 480; if (x > WIN.x - 40 && x < WIN.x + WIN.w + 40 && y > WIN.y - 40 && y < WIN.y + WIN.h + 40) continue; rect(g, x, y, 46, 14, '#9A6A52', 3); }
  if (v === 0) {
    rect(g, WIN.x, WIN.y, WIN.w, WIN.h, '#E4DED2', 8);
    rect(g, WIN.x + 18, WIN.y + 18, WIN.w - 36, WIN.h - 44, '#34506F', 4);
    poly(g, [[WIN.x + 18, WIN.y + 18], [WIN.x + 90, WIN.y + 18], [WIN.x + 18, WIN.y + 120]], '#48668A');
    rect(g, WIN.x + WIN.w / 2 - 5, WIN.y + 18, 10, WIN.h - 44, '#E4DED2'); rect(g, WIN.x + 18, WIN.y + 120, WIN.w - 36, 10, '#E4DED2');
    rect(g, WIN.x - 14, WIN.y + WIN.h - 20, WIN.w + 28, 22, '#CFC9BC', 4);
  }
  rect(g, 0, 656, PW, 64, '#4E556E');   // ground
  // door + steps + lamp
  rect(g, 548, 330, 184, 300, '#E4DED2', 10); rect(g, 566, 348, 148, 282, '#2F6F73', 6);
  rect(g, 584, 370, 112, 110, '#296266', 6); rect(g, 584, 498, 112, 110, '#296266', 6); circ(g, 690, 500, 9, '#D9A514');
  rect(g, 520, 630, 240, 24, '#8D8A86'); rect(g, 496, 654, 288, 26, '#7A7774'); rect(g, 472, 680, 336, 40, '#686562');
  rect(g, 770, 360, 22, 40, '#2A2F45', 4); circ(g, 781, 352, 14, '#EADFB8');
  // balcony (upper right): door-window, slab, railing
  rect(g, 900, 150, 200, 200, '#E4DED2', 8); rect(g, 916, 166, 168, 184, '#34506F', 4); rect(g, 996, 166, 8, 184, '#E4DED2');
  rect(g, 860, 350, 280, 20, '#5A5F72'); for (let x = 872; x < 1136; x += 24) rect(g, x, 290, 6, 60, '#2A2F45'); rect(g, 860, 284, 280, 10, '#2A2F45');
  // flowers on the balcony
  for (const [x, c] of [[884, '#E07A8A'], [916, '#F0E6C8'], [948, '#E07A8A'], [1060, '#F0E6C8'], [1092, '#E07A8A'], [1124, '#C95F70']]) { circ(g, x, 272, 16, '#3A7348'); circ(g, x, 262, 11, c); }
  // lower right window
  rect(g, 900, 430, 200, 150, '#E4DED2', 8); rect(g, 914, 444, 172, 122, '#34506F', 4); rect(g, 996, 444, 8, 122, '#E4DED2');
  // flower pots by the door
  for (const x of [470, 812]) { poly(g, [[x - 34, 604], [x + 34, 604], [x + 24, 656], [x - 24, 656]], '#8A4B36'); for (const [dx, dy, c] of [[-20, -8, '#E07A8A'], [0, -22, '#F0E6C8'], [20, -8, '#E07A8A'], [-8, -2, '#3A7348'], [12, 0, '#3A7348']]) circ(g, x + dx, 600 + dy, 16, c); }
}

function mkR(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// ---------------------------------------------------------------- pre-rendered versions
// pics(draw) -> { A, B (canvases 1280 x 720), avg (hex: mean colour of A and B), diff (changed px) }
export function pics(draw) {
  const mk = (v) => { const c = document.createElement('canvas'); c.width = PW; c.height = PH; draw(c.getContext('2d'), v); return c; };
  const A = mk(0), B = mk(1);
  const da = A.getContext('2d').getImageData(0, 0, PW, PH).data, db = B.getContext('2d').getImageData(0, 0, PW, PH).data;
  let r = 0, gg = 0, b = 0, diff = 0;
  for (let i = 0; i < da.length; i += 4) {
    r += da[i] + db[i]; gg += da[i + 1] + db[i + 1]; b += da[i + 2] + db[i + 2];
    if (Math.abs(da[i] - db[i]) + Math.abs(da[i + 1] - db[i + 1]) + Math.abs(da[i + 2] - db[i + 2]) > 24) diff++;
  }
  const n = (da.length / 4) * 2, hx = (v) => Math.round(v / n).toString(16).padStart(2, '0');
  return { A, B, avg: '#' + hx(r) + hx(gg) + hx(b), diff, frac: diff / (PW * PH) };
}

// The picture card: a rounded card (shadow, fill = the blank colour) holding A and B; show('A' | 'B' | 'blank').
// Positioned with GSAP like any card (x, y, scale).
export function picCard(parent, P, { x = 960, y = 500, scale = 1 } = {}) {
  const c = card(parent, { x, y, w: PW, h: PH, fill: P.avg, radius: 24, rim: 'rgba(255,255,255,.16)' });
  c.style.overflow = 'hidden';
  gsap.set(c, { scale });
  const cv = (src) => { const k = document.createElement('canvas'); k.width = PW; k.height = PH; k.className = 'abs'; k.style.left = '0px'; k.style.top = '0px'; k.getContext('2d').drawImage(src, 0, 0); c.appendChild(k); return k; };
  const a = cv(P.A), b = cv(P.B);
  const over = document.createElement('canvas'); over.width = PW; over.height = PH; over.className = 'abs'; over.style.left = '0px'; over.style.top = '0px'; c.appendChild(over);
  c.over = over.getContext('2d');
  let cur = null;
  c.show = (s) => { if (s === cur) return; cur = s; a.style.visibility = s === 'A' ? 'visible' : 'hidden'; b.style.visibility = s === 'B' ? 'visible' : 'hidden'; };
  c.show('A');
  return c;
}
// picture px -> stage px for a card at (x, y, scale)
export const toStage = (px, py, { x = 960, y = 500, s = 1 } = {}) => [x + (px - PW / 2) * s, y + (py - PH / 2) * s];

// ---------------------------------------------------------------- still panel (opaque copy of the fixed stage, no motes/grid)
export function stillPanel(parent) {
  const sc = stageColors(0);
  const still = el('div', 'layer', { background: `radial-gradient(1500px 1000px at 50% 42%, ${sc.ink3} 0%, ${sc.ink2} 40%, ${sc.ink} 80%)` });
  still.appendChild(el('div', 'layer', { background: `radial-gradient(95% 95% at 50% 46%, transparent 52%, color-mix(in srgb, ${sc.ink0} 78%, transparent) 100%)` }));
  parent.appendChild(still); gsap.set(still, { autoAlpha: 0 });
  return still;
}

// ---------------------------------------------------------------- splashes (mudsplash test)
// An irregular flat blob with two droplets. Drawn on a canvas.
export function splash(g, x, y, r, color, R) {
  const n = 11, ph = R() * TAU, pts = [];
  for (let i = 0; i < n; i++) { const a = ph + (i / n) * TAU, rr = r * (0.62 + R() * 0.55); pts.push([x + rr * Math.cos(a), y + rr * Math.sin(a)]); }
  g.fillStyle = color; g.beginPath();
  const mid = (i) => { const a = pts[i % n], b = pts[(i + 1) % n]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; };
  const m0 = mid(n - 1); g.moveTo(m0[0], m0[1]);
  for (let i = 0; i < n; i++) { const m = mid(i); g.quadraticCurveTo(pts[i][0], pts[i][1], m[0], m[1]); }
  g.closePath(); g.fill();
  for (let j = 0; j < 2; j++) { const a = R() * TAU, d = r * (1.25 + R() * 0.4); g.beginPath(); g.arc(x + d * Math.cos(a), y + d * Math.sin(a), r * (0.16 + R() * 0.12), 0, TAU); g.fill(); }
}
// n splash specs (picture px) at least `gap` px from the rect `avoid` (blob + droplets included), inside the picture.
export function splashSet(R, n = 6, avoid = WIN, gap = 60) {
  const out = [];
  let guard = 0;
  while (out.length < n && guard++ < 500) {
    const r = 18 + R() * 16, reach = r * 2.0;
    const x = 50 + R() * (PW - 100), y = 50 + R() * (PH - 100);
    const dx = Math.max(avoid.x - x, 0, x - (avoid.x + avoid.w)), dy = Math.max(avoid.y - y, 0, y - (avoid.y + avoid.h));
    if (Math.hypot(dx, dy) < gap + reach) continue;
    if (out.some((o) => Math.hypot(o.x - x, o.y - y) < 120)) continue;
    out.push({ x, y, r, color: R() < 0.5 ? 'rgba(20,26,56,.85)' : 'rgba(228,222,210,.85)', seed: Math.floor(R() * 1e6) });
  }
  return out;
}
export function drawSplashes(g, list) { for (const s of list) splash(g, s.x, s.y, s.r, s.color, mkR(s.seed)); }

// ---------------------------------------------------------------- stopwatch (flat), as in video 4; set(p) fills 0..1 of the dial
export function stopwatch(root, cx, cy, r = 84) {
  const wedge = svg('path', { d: '', fill: C.sun, opacity: 0.9 });
  const hand = svg('line', { x1: cx, y1: cy, x2: cx, y2: cy - r * 0.78, stroke: C.ink, 'stroke-width': 8, 'stroke-linecap': 'round' });
  const g = svg('g', {}, [
    svg('ellipse', { cx: cx + 8, cy: cy + r + 16, rx: r * 0.85, ry: 10, fill: 'rgba(3,5,16,.4)' }),
    svg('rect', { x: cx - 16, y: cy - r - 30, width: 32, height: 26, rx: 6, fill: '#CFC9BC' }),
    svg('rect', { x: cx - 28, y: cy - r - 44, width: 56, height: 18, rx: 9, fill: C.paper }),
    svg('circle', { cx, cy, r: r + 12, fill: C.paper }),
    svg('circle', { cx, cy, r, fill: '#E6E1D6' }),
    wedge, hand,
    svg('circle', { cx, cy, r: 9, fill: C.ink }),
  ]);
  root.appendChild(g);
  g.wedge = wedge;
  g.set = (p) => {
    p = Math.max(0, Math.min(1, p));
    const a = -Math.PI / 2 + p * Math.PI * 2, rr = r * 0.92;
    const x = cx + rr * Math.cos(a), y = cy + rr * Math.sin(a);
    wedge.setAttribute('d', p <= 0 ? '' : p >= 0.999 ? `M${cx} ${cy - rr} A ${rr} ${rr} 0 1 1 ${cx - 0.01} ${cy - rr} Z` : `M${cx} ${cy} L${cx} ${cy - rr} A ${rr} ${rr} 0 ${p > 0.5 ? 1 : 0} 1 ${x.toFixed(1)} ${y.toFixed(1)} Z`);
    hand.setAttribute('x2', (cx + r * 0.78 * Math.cos(a)).toFixed(1)); hand.setAttribute('y2', (cy + r * 0.78 * Math.sin(a)).toFixed(1));
  };
  g.set(0);
  return g;
}

// A sun ring that draws on (stroke), for "here it is" moments. Returns the circle.
export function sunRing(root, x, y, r, { width = 9, color = C.sun } = {}) {
  const c = svg('circle', { cx: x, cy: y, r, fill: 'none', stroke: color, 'stroke-width': width, 'stroke-linecap': 'round', transform: `rotate(-90 ${x} ${y})` });
  root.appendChild(c); gsap.set(c, { opacity: 0 }); return c;
}
export function ringIn(tl, c, at, dur = 0.45) {
  c.setAttribute('pathLength', 1); c.style.strokeDasharray = 1; gsap.set(c, { strokeDashoffset: 1 });
  tl.to(c, { opacity: 1, duration: 0.05 }, at); return tl.to(c, { strokeDashoffset: 0, duration: dur, ease: 'power2.inOut' }, at);
}

// 60 fps global frame number of a chapter-local time (whole frames for time-critical stimuli)
export const frameOf = (ctx, t) => Math.floor((t + ctx.T0) * 60 + 1e-4);
// The flicker cycle (BRIEF): A 34 frames, blank 14, A' 34, blank 14 (96 frames = 1.6 s; 1.25 blanks per second)
export const FLICK = { a: 34, gap: 14 };
export function flickState(f) {
  const c = ((f % 96) + 96) % 96;
  if (c < 34) return 'A'; if (c < 48) return 'blank'; if (c < 82) return 'B'; return 'blank';
}
