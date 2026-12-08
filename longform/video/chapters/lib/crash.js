// Shared scene for c2_scene and c5_questions: the 9-second "clip" the viewer watches and is later questioned about
// (misinformation effect, after Loftus). A small-town four-way intersection in a 3/4 view, drawn on one canvas
// inside a rounded "screen" card. draw(tClip) is a pure function of clip time (0..9 s), so any chapter can play,
// replay or freeze it.
//
//   const crash = makeCrash(world, { x: 960, y: 520, w: 1380, h: 736 });
//   ctx.onFrame((t) => crash.draw(clamp(t - cue('clip'), 0, 9)));
//   crash.at('sign')  -> { x, y } in card px (for overlays appended to crash.overlay)
//
// Contents (tested later, keep exactly): blue car from the left on the horizontal road, a YIELD sign at its corner
// (white downward triangle, thick red border, on a post), red car down the vertical road; the blue car does not yield
// and bumps the red car's side at t = 5.5 s; both stop, the red car is pushed a little sideways. No glass, no debris,
// nobody near the impact.
import { C, el, clamp } from '/engine/js/core.js';
import { card } from '/engine/js/kit.js';

export const CLIP = { dur: 9, impact: 5.5, brake: 5.1 };
export const SCENE = { w: 1464, h: 764 };

// layout (scene px)
const R = { hy: 400, hh: 180, vx: 730, vw: 180, walk: 30 };
const TOP = R.hy - R.hh / 2, BOT = R.hy + R.hh / 2, LEFT = R.vx - R.vw / 2, RIGHT = R.vx + R.vw / 2; // 310 490 640 820
const BLUE_Y = 445, RED_X = 685;
const CAR = { L: 132, W: 62 };
const SIGN = { x: 596, top: 494, side: 100, base: 626 };
const IMPACT_X = RED_X - CAR.W / 2; // blue front meets red's left side

const P = {
  ground: '#1B3350', grass: '#1F3B57', grassStripe: 'rgba(255,255,255,.025)', walk: '#33407A', curb: '#3F4D8C',
  road: '#161C3D', roadEdge: '#0F1430', mark: 'rgba(244,241,234,.34)', zebra: 'rgba(244,241,234,.40)',
  tree: '#2A6560', treeDark: '#1F4D4C', treeLite: '#3D857B', trunk: '#4B3F45',
  wall: '#3A4679', wallDark: '#2D3768', roof: '#4C5893', roofLite: '#5C69A6', win: 'rgba(160,170,214,.55)', door: '#252E5C',
};
export const CAR_PAL = {
  blue: { body: '#34BDE8', side: '#1A7EA4', lite: '#A3EFFF', roof: '#86E2FA', glass: '#12234D', head: '#FFF6DA', tail: '#A8302A' },
  red: { body: '#FF5A4E', side: '#B5352D', lite: '#FFB0A8', roof: '#FF8F85', glass: '#1A1D45', head: '#FFF6DA', tail: '#7E1F1A' },
  grey: { body: '#CFC9BC', side: '#8F8A80', lite: '#F4F1EA', roof: '#E6E1D6', glass: '#2A3060', head: '#FFF6DA', tail: '#6A6A70' },
  slate: { body: '#8D94B8', side: '#5D6488', lite: '#C2C7E0', roof: '#AAB0CF', glass: '#1E2552', head: '#FFF6DA', tail: '#6A6A70' },
};

const eo = (x) => 1 - Math.pow(1 - clamp(x), 3);

// ---------------------------------------------------------------- motion (pure functions of clip time)
export function carState(t) {
  // blue: steady 230 px/s, brakes a little too late (5.1 s), hits at 150 px/s, stops in 0.35 s
  let bx;
  if (t < CLIP.brake) bx = 511 - 230 * (CLIP.brake - t);
  else if (t < CLIP.impact) { const u = t - CLIP.brake; bx = 511 + 230 * u - 100 * u * u; }
  else { const u = Math.min(t - CLIP.impact, 0.35); bx = 587 + 150 * u - (150 / 0.35 / 2) * u * u; }
  // red: steady 190 px/s down its lane (it has the right of way), pushed sideways on impact
  let rx = RED_X, ry, ra = Math.PI / 2;
  if (t < CLIP.impact) ry = BLUE_Y - 190 * (CLIP.impact - t);
  else { const u = t - CLIP.impact; const p = eo(u / 0.5); rx = RED_X + 30 * p; ry = BLUE_Y + 18 * p; ra = Math.PI / 2 - 0.13 * eo(u / 0.6); }
  const u = t - CLIP.impact; const shake = u > 0 && u < 0.3 ? 3 * Math.sin(u * 70) * (1 - u / 0.3) : 0;
  return { blue: { x: bx, y: BLUE_Y, a: 0 }, red: { x: rx, y: ry, a: ra }, shake };
}

// ---------------------------------------------------------------- drawing helpers
function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
function bodyPath(g, L, Wd) { g.beginPath(); g.roundRect(-L / 2, -Wd / 2, L, Wd, 18); }

// A flat car seen from above with a hint of 3/4 depth: soft shadow (light from top-left), side band below,
// a rim crescent on the top-left, roof, windshield and rear window, head and tail lights, wheels.
export function drawCar(g, x, y, ang, pal, s = 1) {
  const L = CAR.L, Wd = CAR.W;
  // soft contact shadow
  g.save(); g.translate(x + 9 * s, y + 13 * s); g.rotate(ang); g.scale(s, s);
  g.shadowColor = 'rgba(3,5,16,.6)'; g.shadowBlur = 18 * s; g.fillStyle = 'rgba(3,5,16,.34)';
  rr(g, -L / 2 - 2, -Wd / 2, L + 4, Wd + 2, 20); g.fill(); g.restore();
  // wheels + side band (offset straight down on screen)
  g.save(); g.translate(x, y + 7 * s); g.rotate(ang); g.scale(s, s);
  g.fillStyle = '#080B1A';
  for (const wx of [-40, 40]) for (const wy of [-1, 1]) { rr(g, wx - 15, wy * (Wd / 2) - 7, 30, 14, 5); g.fill(); }
  g.fillStyle = pal.side; bodyPath(g, L, Wd); g.fill(); g.restore();
  // rim light crescent, then the body
  g.save(); g.translate(x - 2.5 * s, y - 2.5 * s); g.rotate(ang); g.scale(s, s); g.fillStyle = pal.lite; bodyPath(g, L, Wd); g.fill(); g.restore();
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s);
  g.fillStyle = pal.body; bodyPath(g, L, Wd); g.fill();
  // hood and trunk creases
  g.fillStyle = 'rgba(0,0,0,.08)'; rr(g, 46, -Wd / 2 + 6, 16, Wd - 12, 6); g.fill(); rr(g, -L / 2 + 6, -Wd / 2 + 8, 12, Wd - 16, 5); g.fill();
  // mirrors
  g.fillStyle = pal.body; rr(g, 20, -Wd / 2 - 6, 9, 8, 3); g.fill(); rr(g, 20, Wd / 2 - 2, 9, 8, 3); g.fill();
  // glass
  g.fillStyle = pal.glass;
  g.beginPath(); g.moveTo(24, -Wd / 2 + 8); g.lineTo(44, -Wd / 2 + 12); g.quadraticCurveTo(48, 0, 44, Wd / 2 - 12); g.lineTo(24, Wd / 2 - 8); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(-30, -Wd / 2 + 8); g.lineTo(-44, -Wd / 2 + 13); g.quadraticCurveTo(-47, 0, -44, Wd / 2 - 13); g.lineTo(-30, Wd / 2 - 8); g.closePath(); g.fill();
  g.fillStyle = 'rgba(255,255,255,.22)'; g.beginPath(); g.moveTo(30, -Wd / 2 + 10); g.lineTo(36, -Wd / 2 + 11); g.lineTo(32, Wd / 2 - 18); g.lineTo(27, Wd / 2 - 18); g.closePath(); g.fill();
  // roof
  g.fillStyle = pal.roof; rr(g, -30, -Wd / 2 + 8, 56, Wd - 16, 12); g.fill();
  g.fillStyle = 'rgba(255,255,255,.18)'; rr(g, -24, -Wd / 2 + 11, 40, 6, 3); g.fill();
  // lights
  g.fillStyle = pal.head; rr(g, L / 2 - 7, -Wd / 2 + 7, 6, 13, 3); g.fill(); rr(g, L / 2 - 7, Wd / 2 - 20, 6, 13, 3); g.fill();
  g.fillStyle = pal.tail; rr(g, -L / 2 + 1, -Wd / 2 + 7, 5, 13, 2); g.fill(); rr(g, -L / 2 + 1, Wd / 2 - 20, 5, 13, 2); g.fill();
  g.restore();
}

function tree(g, x, y, r) {
  g.fillStyle = 'rgba(3,5,16,.32)'; g.beginPath(); g.ellipse(x + r * 0.45, y + 3, r * 1.05, r * 0.34, 0, 0, 6.2832); g.fill();
  g.fillStyle = P.trunk; rr(g, x - 6, y - 30, 12, 32, 4); g.fill();
  const cy = y - 30 - r * 0.75;
  g.fillStyle = P.treeDark; g.beginPath(); g.arc(x + r * 0.1, cy + r * 0.12, r, 0, 6.2832); g.fill();
  g.fillStyle = P.tree; g.beginPath(); g.arc(x - r * 0.04, cy - r * 0.02, r * 0.93, 0, 6.2832); g.fill();
  g.fillStyle = P.treeLite; g.beginPath(); g.arc(x - r * 0.32, cy - r * 0.3, r * 0.42, 0, 6.2832); g.fill();
}

function house(g, x, y, w, d, hgt) {
  // footprint (x, y, w, d); wall height hgt; the roof is the top face shifted up by hgt
  g.fillStyle = 'rgba(3,5,16,.3)'; g.beginPath(); g.moveTo(x + w, y - hgt + 10); g.lineTo(x + w + 34, y + 20); g.lineTo(x + w + 34, y + d + 14); g.lineTo(x + 26, y + d + 14); g.lineTo(x, y + d); g.lineTo(x + w, y + d); g.closePath(); g.fill();
  g.fillStyle = P.wall; g.fillRect(x, y + d - hgt, w, hgt);
  g.fillStyle = P.wallDark; g.fillRect(x, y + d - 10, w, 10);
  g.fillStyle = P.win; const n = Math.max(2, Math.floor(w / 80));
  for (let i = 0; i < n; i++) { const wx = x + (w / n) * (i + 0.5) - 14; if (i === Math.floor(n / 2)) { g.fillStyle = P.door; rr(g, wx + 2, y + d - 52, 24, 44, 4); g.fill(); g.fillStyle = P.win; } else { rr(g, wx, y + d - hgt + 18, 28, 24, 4); g.fill(); } }
  g.fillStyle = P.roof; rr(g, x - 8, y - hgt - 8, w + 16, d + 16, 8); g.fill();
  g.fillStyle = P.roofLite; rr(g, x - 8, y - hgt - 8, w + 16, (d + 16) / 2, 8); g.fill();
  g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(x - 8, y - hgt - 8 + (d + 16) / 2 - 2, w + 16, 4);
}

function bench(g, x, y) {
  g.fillStyle = 'rgba(3,5,16,.3)'; g.beginPath(); g.ellipse(x + 10, y + 4, 44, 8, 0, 0, 6.2832); g.fill();
  g.fillStyle = '#4A3E3E'; g.fillRect(x - 30, y - 14, 6, 16); g.fillRect(x + 24, y - 14, 6, 16);
  g.fillStyle = '#7A6654'; rr(g, x - 38, y - 22, 76, 11, 4); g.fill();
  g.fillStyle = '#8C7660'; rr(g, x - 38, y - 40, 76, 9, 4); g.fill();
}

function mailbox(g, x, y) {
  g.fillStyle = 'rgba(3,5,16,.3)'; g.beginPath(); g.ellipse(x + 8, y + 3, 20, 6, 0, 0, 6.2832); g.fill();
  g.fillStyle = '#4A5180'; g.fillRect(x - 3, y - 30, 6, 32);
  g.fillStyle = '#5A66A0'; rr(g, x - 14, y - 52, 28, 26, [12, 12, 3, 3]); g.fill();
  g.fillStyle = 'rgba(0,0,0,.15)'; g.fillRect(x - 14, y - 32, 28, 6);
}

function lamp(g, x, y) {
  g.fillStyle = 'rgba(3,5,16,.3)'; g.beginPath(); g.ellipse(x + 8, y + 3, 14, 5, 0, 0, 6.2832); g.fill();
  g.fillStyle = '#6C7399'; rr(g, x - 3, y - 92, 6, 94, 3); g.fill();
  g.fillStyle = '#6C7399'; rr(g, x - 3, y - 94, 26, 6, 3); g.fill();
  g.fillStyle = '#D9D3C5'; rr(g, x + 14, y - 92, 16, 8, 3); g.fill();
}

function yieldSign(g) {
  const { x, top, side, base } = SIGN; const hgt = side * 0.866;
  g.fillStyle = 'rgba(3,5,16,.32)'; g.beginPath(); g.ellipse(x + 10, base + 3, 18, 5, 0, 0, 6.2832); g.fill();
  g.fillStyle = '#7D84A8'; rr(g, x - 4, top + 36, 8, base - top - 34, 3); g.fill();
  const tri = (inset) => { const t = inset * 2, s2 = side / 2 - inset * 1.732; g.beginPath(); g.moveTo(x - s2, top + inset); g.lineTo(x + s2, top + inset); g.lineTo(x, top + hgt - t); g.closePath(); };
  g.save(); g.translate(4, 5); g.fillStyle = 'rgba(3,5,16,.35)'; g.lineJoin = 'round'; tri(0); g.fill(); g.restore();
  g.lineJoin = 'round'; g.fillStyle = '#E8423A'; tri(0); g.fill();
  g.strokeStyle = '#E8423A'; g.lineWidth = 8; g.stroke();
  g.fillStyle = '#F4F1EA'; tri(15); g.fill();
}

function pedestrian(g, x, y, t) {
  const bob = Math.abs(Math.sin(t * 5.2)) * 2.2;
  g.fillStyle = 'rgba(3,5,16,.3)'; g.beginPath(); g.ellipse(x + 6, y + 2, 16, 5, 0, 0, 6.2832); g.fill();
  g.fillStyle = '#BDB7AB';
  g.beginPath(); g.moveTo(x - 14, y - bob); g.bezierCurveTo(x - 14, y - 22 - bob, x - 8, y - 28 - bob, x, y - 28 - bob); g.bezierCurveTo(x + 8, y - 28 - bob, x + 14, y - 22 - bob, x + 14, y - bob); g.closePath(); g.fill();
  g.beginPath(); g.arc(x, y - 38 - bob, 9.5, 0, 6.2832); g.fill();
}

function drawGround(g) {
  const { w, h } = SCENE;
  g.fillStyle = P.walk; g.fillRect(0, 0, w, h);
  // grass blocks (inside the sidewalks)
  const blocks = [[-40, -40, LEFT - R.walk + 40, TOP - R.walk + 40], [RIGHT + R.walk, -40, w - RIGHT - R.walk + 40, TOP - R.walk + 40],
    [-40, BOT + R.walk, LEFT - R.walk + 40, h - BOT - R.walk + 40], [RIGHT + R.walk, BOT + R.walk, w - RIGHT - R.walk + 40, h - BOT - R.walk + 40]];
  for (const [x, y, bw, bh] of blocks) {
    g.fillStyle = P.curb; rr(g, x - 3, y - 3, bw + 6, bh + 6, 30); g.fill();
    g.fillStyle = P.grass; rr(g, x, y, bw, bh, 28); g.fill();
    g.save(); rr(g, x, y, bw, bh, 28); g.clip(); g.fillStyle = P.grassStripe; for (let sx = x; sx < x + bw; sx += 64) g.fillRect(sx, y, 32, bh); g.restore();
  }
  // roads
  g.fillStyle = P.roadEdge; g.fillRect(0, TOP - 4, w, R.hh + 8); g.fillRect(LEFT - 4, 0, R.vw + 8, h);
  g.fillStyle = P.road; g.fillRect(0, TOP, w, R.hh); g.fillRect(LEFT, 0, R.vw, h);
  // centre dashes
  g.fillStyle = P.mark;
  for (let x = 10; x < LEFT - 50; x += 64) g.fillRect(x, R.hy - 3, 34, 6);
  for (let x = RIGHT + 60; x < w; x += 64) g.fillRect(x, R.hy - 3, 34, 6);
  for (let y = 8; y < TOP - 50; y += 64) g.fillRect(R.vx - 3, y, 6, 34);
  for (let y = BOT + 60; y < h; y += 64) g.fillRect(R.vx - 3, y, 6, 34);
  // crosswalks on all four arms
  g.fillStyle = P.zebra;
  for (let y = TOP + 10; y < BOT - 8; y += 26) { g.fillRect(LEFT - 46, y, 36, 13); g.fillRect(RIGHT + 10, y, 36, 13); }
  for (let x = LEFT + 10; x < RIGHT - 8; x += 26) { g.fillRect(x, TOP - 46, 13, 36); g.fillRect(x, BOT + 10, 13, 36); }
  // houses and back-row props (north of the road: drawn under the cars)
  house(g, 70, 96, 300, 90, 64);
  tree(g, 470, 236, 46);
  lamp(g, 600, 286);
  house(g, 1010, 70, 260, 96, 62);
  tree(g, 920, 230, 40);
  tree(g, 1380, 238, 50);
  mailbox(g, 870, 284);
}

function drawFront(g) {
  const { w, h } = SCENE;
  // south of the road (in front of the cars)
  tree(g, 160, 668, 54);
  tree(g, 390, 728, 40);
  yieldSign(g);
  bench(g, 960, 568);
  tree(g, 1120, 690, 48);
  house(g, 1220, 600, 230, 120, 62);
  lamp(g, 870, 528);
  // screen vignette
  const v = g.createRadialGradient(w / 2, h * 0.45, h * 0.35, w / 2, h * 0.5, w * 0.62);
  v.addColorStop(0, 'rgba(6,9,28,0)'); v.addColorStop(1, 'rgba(6,9,28,.42)');
  g.fillStyle = v; g.fillRect(0, 0, w, h);
}

// ---------------------------------------------------------------- the clip card
export function makeCrash(parent, { x = 960, y = 520, w = 1500, h = 800, bezel = 18, radius = 40 } = {}) {
  const node = card(parent, { x, y, w, h, fill: '#0C1230', rim: 'rgba(150,165,255,.30)', radius });
  const pw = w - 2 * bezel, ph = h - 2 * bezel, k = pw / SCENE.w, ky = ph / SCENE.h;
  const screen = el('div', 'abs', { left: bezel + 'px', top: bezel + 'px', width: pw + 'px', height: ph + 'px', borderRadius: radius - bezel + 8 + 'px', overflow: 'hidden', background: P.walk });
  const cv = document.createElement('canvas'); cv.width = pw; cv.height = ph; cv.style.display = 'block'; screen.appendChild(cv);
  const gloss = el('div', 'abs', { left: 0, top: 0, width: pw + 'px', height: ph + 'px', background: 'linear-gradient(125deg, rgba(255,255,255,.07) 0%, rgba(255,255,255,0) 32%)' });
  screen.appendChild(gloss);
  const overlay = el('div', 'abs', { left: 0, top: 0, width: w + 'px', height: h + 'px' });
  node.append(screen, overlay);
  const mk = (fn) => { const c = document.createElement('canvas'); c.width = pw; c.height = ph; const cg = c.getContext('2d'); cg.scale(k, ky); fn(cg); return c; };
  const bg = mk(drawGround), front = mk(drawFront);
  const g = cv.getContext('2d');
  let last = null;
  const draw = (tc) => {
    const t = +clamp(tc, 0, CLIP.dur).toFixed(4);
    if (t === last) return; last = t;
    const s = carState(t);
    g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = P.grass; g.fillRect(0, 0, pw, ph);
    g.setTransform(1, 0, 0, 1, s.shake * k, -s.shake * 0.5 * k);
    g.drawImage(bg, 0, 0);
    g.setTransform(k, 0, 0, ky, s.shake * k, -s.shake * 0.5 * k);
    pedestrian(g, 1150 + 17 * t, 296, t);
    // draw the car further up the screen first (3/4 depth order)
    const cars = [[s.red, CAR_PAL.red], [s.blue, CAR_PAL.blue]].sort((a, b) => a[0].y - b[0].y);
    for (const [c, pal] of cars) if (c.x > -120 && c.x < SCENE.w + 120 && c.y > -120) drawCar(g, c.x, c.y, c.a, pal);
    g.setTransform(1, 0, 0, 1, s.shake * k, -s.shake * 0.5 * k);
    g.drawImage(front, 0, 0);
  };
  const pts = { sign: [SIGN.x, SIGN.top + 40], signTop: [SIGN.x, SIGN.top], signBase: [SIGN.x, SIGN.base], impact: [IMPACT_X, BLUE_Y], blue: [613, BLUE_Y], red: [715, BLUE_Y + 18] };
  const at = (name) => { const [sx, sy] = pts[name]; return { x: bezel + sx * k, y: bezel + sy * ky }; };
  draw(0);
  return { node, overlay, screen, draw, at, k, w, h };
}
