// Helpers shared by c3_swap and c5_keep (long-gradual-change): the still test panel, faceless pawns (svg and canvas),
// Lobe drawn on a canvas, and the flat test pictures (café, menu, classroom, lunch). Everything is a pure function of
// its arguments (no Math.random, no Date).
import { C, el, svg, clamp, lerp } from '/engine/js/core.js';
import { place, stageColors } from '/engine/js/kit.js';

const TAU = Math.PI * 2;
export const sm = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
export const backOut = (x, s = 1.7) => { x = clamp(x); const y = x - 1; return 1 + (s + 1) * y * y * y + s * y * y; };
export function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
function shadow(g, x, y, rx, ry, a = 0.35) { g.save(); g.fillStyle = `rgba(3,5,16,${a})`; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.fill(); g.restore(); }

// Opaque still panel (stage colours of p = 0: this video's stage never drifts), so nothing behind a test moves.
export function stillPanel(ctx, layer, tIn, tOut, { fadeIn = 0.5, fadeOut = 0.5 } = {}) {
  const sc = stageColors(0);
  const still = el('div', 'layer', { background: `radial-gradient(1500px 1000px at 50% 42%, ${sc.ink3} 0%, ${sc.ink2} 40%, ${sc.ink} 80%)` });
  still.appendChild(el('div', 'layer', { background: `radial-gradient(95% 95% at 50% 46%, transparent 52%, color-mix(in srgb, ${sc.ink0} 78%, transparent) 100%)` }));
  layer.appendChild(still); gsap.set(still, { autoAlpha: 0 });
  ctx.tl.to(still, { autoAlpha: 1, duration: fadeIn, ease: 'none' }, tIn);
  ctx.tl.to(still, { autoAlpha: 0, duration: fadeOut, ease: 'none' }, tOut);
  return still;
}

// ---------------------------------------------------------------- pawns
// A faceless pawn on a canvas: feet (bottom centre) at (x, y), height h. hair: 'short' | 'bun' | 'bob' | 'long' | null.
// head: head radius factor (1 = normal). scarf: colour or null.
export const SKIN = '#D9A27C';
export function pawn(g, x, y, h, { shirt = C.paper, hair = null, hairColor = '#2A1E1A', skin = SKIN, head = 1, headY = 0, scarf = null, arms = false } = {}) {
  const u = h / 220;                                    // pawn units: height 220
  const hr = 30 * head * u, hcY = y - 178 * u - headY * u - (head - 1) * 30 * u;
  g.save();
  // body (bell)
  g.fillStyle = shirt;
  g.beginPath(); g.moveTo(x - 66 * u, y); g.bezierCurveTo(x - 66 * u, y - 100 * u, x - 60 * u, y - 142 * u, x, y - 144 * u);
  g.bezierCurveTo(x + 60 * u, y - 142 * u, x + 66 * u, y - 100 * u, x + 66 * u, y); g.closePath(); g.fill();
  g.fillStyle = 'rgba(10,15,36,.18)';                   // shade on the right
  g.beginPath(); g.moveTo(x + 20 * u, y - 138 * u); g.bezierCurveTo(x + 52 * u, y - 128 * u, x + 66 * u, y - 80 * u, x + 66 * u, y); g.lineTo(x + 30 * u, y); g.bezierCurveTo(x + 40 * u, y - 70 * u, x + 36 * u, y - 116 * u, x + 20 * u, y - 138 * u); g.fill();
  if (scarf) {
    g.fillStyle = scarf; rr(g, x - 40 * u, y - 150 * u, 80 * u, 24 * u, 12 * u); g.fill();
    rr(g, x + 8 * u, y - 140 * u, 20 * u, 62 * u, 8 * u); g.fill();
    g.fillStyle = 'rgba(10,15,36,.2)'; g.fillRect(x + 8 * u, y - 110 * u, 20 * u, 6 * u); g.fillRect(x + 8 * u, y - 96 * u, 20 * u, 6 * u);
  }
  // hair behind the head
  g.fillStyle = hairColor;
  if (hair === 'bob') { rr(g, x - hr * 1.18, hcY - hr * 1.08, hr * 2.36, hr * 2.25, hr * 0.9); g.fill(); }
  if (hair === 'long') { rr(g, x - hr * 1.15, hcY - hr * 1.05, hr * 2.3, hr * 3.0, hr * 0.9); g.fill(); }
  if (hair === 'bun') { g.beginPath(); g.arc(x + hr * 0.05, hcY - hr * 1.22, hr * 0.5, 0, TAU); g.fill(); }
  // neck + head
  g.fillStyle = skin; g.fillRect(x - 11 * u, hcY + hr * 0.5, 22 * u, y - 136 * u - (hcY + hr * 0.5));
  g.beginPath(); g.ellipse(x, hcY, hr * 0.96, hr, 0, 0, TAU); g.fill();
  g.fillStyle = 'rgba(10,15,36,.12)'; g.beginPath(); g.ellipse(x + hr * 0.35, hcY + hr * 0.1, hr * 0.55, hr * 0.85, 0, 0, TAU); g.fill();
  // hair on top
  g.fillStyle = hairColor;
  if (hair) {                                           // a cap of hair over the top of the head, soft forehead line
    const low = hair === 'short' ? 0.25 : 0.05;
    g.beginPath(); g.moveTo(x - hr * 1.0, hcY + hr * low);
    g.arc(x, hcY - hr * 0.02, hr * 1.06, Math.PI * 0.94, Math.PI * 2.06);
    g.lineTo(x + hr * 1.0, hcY + hr * low);
    g.quadraticCurveTo(x + hr * 0.7, hcY - hr * 0.5, x, hcY - hr * 0.46);
    g.quadraticCurveTo(x - hr * 0.7, hcY - hr * 0.5, x - hr * 1.0, hcY + hr * low);
    g.fill();
  }
  if (arms) {                                           // forearms resting forward (for table scenes)
    g.fillStyle = shirt;
    rr(g, x - 92 * u, y - 46 * u, 70 * u, 34 * u, 16 * u); g.fill(); rr(g, x + 22 * u, y - 46 * u, 70 * u, 34 * u, 16 * u); g.fill();
    g.fillStyle = skin; g.beginPath(); g.arc(x - 96 * u, y - 29 * u, 15 * u, 0, TAU); g.fill(); g.beginPath(); g.arc(x + 96 * u, y - 29 * u, 15 * u, 0, TAU); g.fill();
  }
  g.restore();
  return { headX: x, headY: hcY, headR: hr, chestY: y - 80 * u };
}

// The same pawn as its own small svg (for crowds): kit figure shape + optional hair. Returns the svg.
export function pawnSvg(parent, { x, y, size = 80, color = C.paper, hair = null, hairColor = '#2A1E1A' } = {}) {
  const s = svg('svg', { width: size, height: size, viewBox: '0 0 100 100' }); s.style.overflow = 'visible';
  s.appendChild(svg('ellipse', { cx: 50, cy: 99, rx: 34, ry: 4.5, fill: 'rgba(3,5,16,.45)' }));
  const body = svg('path', { d: 'M12 98 C12 66 28 50 50 50 C72 50 88 66 88 98 Z', fill: color });
  const head = svg('circle', { cx: 50, cy: 27, r: 19, fill: color });
  s.append(body, head);
  if (hair === 'short') s.appendChild(svg('path', { d: 'M31 26 C31 10 69 10 69 26 C62 18 38 18 31 26 Z', fill: hairColor }));
  if (hair === 'bob') s.appendChild(svg('path', { d: 'M29 40 C26 6 74 6 71 40 L66 40 C66 22 34 22 34 40 Z', fill: hairColor }));
  if (hair === 'bun') { s.appendChild(svg('circle', { cx: 50, cy: 6, r: 8, fill: hairColor })); s.appendChild(svg('path', { d: 'M31 24 C33 8 67 8 69 24 C60 16 40 16 31 24 Z', fill: hairColor })); }
  parent.appendChild(s); place(s, x, y); s.body = body; s.head = head;
  s.setColor = (c) => { body.setAttribute('fill', c); head.setAttribute('fill', c); };
  return s;
}

// ---------------------------------------------------------------- Lobe on a canvas (for pictures)
const LOBE_D = 'M100 14 C132 6 166 22 176 52 C196 66 198 104 180 124 C178 152 152 172 124 166 C112 180 84 182 72 168 C44 172 20 152 22 124 C2 106 4 66 26 52 C34 22 68 6 100 14 Z';
let LOBE_P = null;
export function lobeCanvas(g, x, y, size, { dx = 0, dy = 0, lid = 0 } = {}) {
  if (!LOBE_P) LOBE_P = new Path2D(LOBE_D);
  const k = size / 200;
  g.save(); g.translate(x - 100 * k, y - 112 * k); g.scale(k, k);
  g.fillStyle = C.coral; g.fill(LOBE_P);
  g.strokeStyle = '#D93F3A'; g.globalAlpha = 0.55; g.lineWidth = 5.5; g.lineCap = 'round';
  for (const d of ['M100 16 C96 34 104 46 100 62', 'M52 44 C64 38 74 46 72 58', 'M148 44 C136 38 126 46 128 58', 'M30 112 C42 118 46 132 40 142', 'M170 112 C158 118 154 132 160 142']) g.stroke(new Path2D(d));
  g.globalAlpha = 0.8; g.strokeStyle = '#FF8A78'; g.lineWidth = 7; g.stroke(new Path2D('M44 58 C50 38 70 28 86 28'));
  g.globalAlpha = 1;
  for (const cx of [72, 128]) {
    g.save(); g.beginPath(); g.ellipse(cx, 100, 21, 25, 0, 0, TAU); g.clip();
    g.fillStyle = C.paper; g.fillRect(cx - 25, 70, 50, 60);
    g.fillStyle = C.ink; g.beginPath(); g.arc(cx + dx * 8, 100 + dy * 10, 10.5, 0, TAU); g.fill();
    g.fillStyle = C.paper; g.beginPath(); g.arc(cx + 4 + dx * 8, 95 + dy * 10, 3.2, 0, TAU); g.fill();
    if (lid > 0) { g.fillStyle = C.coral; g.fillRect(cx - 24, 72, 48, 56 * lid); }
    g.restore();
  }
  g.restore();
}

// ---------------------------------------------------------------- the café (test 4), 1280 x 720
// variant 'A' (shot 1: short dark hair, blue shirt) or 'B' (shot 3: a bun, a taller rounder head, dark-teal shirt).
export const CAFE = { personX: 930, tableY: 470, shirtAt: { A: [930, 405], B: [930, 398] }, hairAt: { A: [930, 236], B: [932, 200] } };
export function drawCafe(g, variant = 'A', { lobeLid = 0, lobeDx = 0.75, bubbles = [] } = {}) {
  const Wd = 1280, Hd = 720;
  g.save();
  // wall + wainscot + floor
  g.fillStyle = '#7A5C45'; g.fillRect(0, 0, Wd, Hd);
  g.fillStyle = '#6A4E3A'; g.fillRect(0, 430, Wd, 290);
  g.fillStyle = '#5A4131'; g.fillRect(0, 430, Wd, 10);
  g.fillStyle = '#4A3528'; g.fillRect(0, 640, Wd, 80);
  // window behind (between the two), a street outside
  const wx = 470, wy = 56, ww = 340, wh = 300;
  g.fillStyle = '#3A2A20'; rr(g, wx - 16, wy - 16, ww + 32, wh + 32, 10); g.fill();
  g.fillStyle = '#9CCBDF'; g.fillRect(wx, wy, ww, wh);
  g.fillStyle = '#7FA7B9'; g.fillRect(wx, wy + 150, 120, 150); g.fillRect(wx + 210, wy + 110, 130, 190);
  g.fillStyle = '#6A90A2'; for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) g.fillRect(wx + 18 + j * 50, wy + 170 + i * 40, 26, 22);
  g.fillStyle = '#4F8A5A'; g.beginPath(); g.arc(wx + 165, wy + 200, 56, 0, TAU); g.fill(); g.fillStyle = '#3E3024'; g.fillRect(wx + 158, wy + 240, 14, 60);
  g.fillStyle = '#3A2A20'; g.fillRect(wx + ww / 2 - 7, wy, 14, wh); g.fillRect(wx, wy + wh / 2 - 7, ww, 14);
  // a wall shelf with cups (left, above Lobe)
  g.fillStyle = '#4A3528'; g.fillRect(30, 150, 230, 16);
  for (let i = 0; i < 3; i++) { const cx = 54 + i * 70; g.fillStyle = i % 2 ? '#E4DED2' : '#C9B79A'; rr(g, cx, 108, 44, 42, 8); g.fill(); }
  // pendant lamps
  for (const lx of [330, 1080]) {
    g.fillStyle = '#2E221A'; g.fillRect(lx - 2, 0, 4, 70);
    g.fillStyle = '#C9A76B'; g.beginPath(); g.moveTo(lx - 54, 112); g.quadraticCurveTo(lx, 40, lx + 54, 112); g.fill();
    g.fillStyle = '#F2E2B4'; g.beginPath(); g.ellipse(lx, 112, 54, 9, 0, 0, TAU); g.fill();
  }
  // a dark board on the right wall (no text) + a plant on the floor
  g.fillStyle = '#2F3B35'; rr(g, 1080, 170, 160, 200, 10); g.fill();
  g.fillStyle = 'rgba(244,241,234,.35)'; for (let i = 0; i < 5; i++) { rr(g, 1102, 200 + i * 32, i % 2 ? 90 : 116, 10, 5); g.fill(); }
  g.fillStyle = '#3E7A50'; for (const [a, b, r] of [[1190, 470, 52], [1150, 510, 44], [1228, 520, 40]]) { g.beginPath(); g.arc(a, b, r, 0, TAU); g.fill(); }
  g.fillStyle = '#B98A5E'; g.beginPath(); g.moveTo(1140, 560); g.lineTo(1240, 560); g.lineTo(1226, 650); g.lineTo(1154, 650); g.fill();
  // person's chair back
  g.fillStyle = '#3A2A20'; rr(g, CAFE.personX - 120, 300, 240, 30, 10); g.fill(); g.fillRect(CAFE.personX - 112, 300, 22, 180); g.fillRect(CAFE.personX + 90, 300, 22, 180);
  // Lobe (left) and the person (right)
  lobeCanvas(g, 330, 345, 300, { dx: lobeDx, dy: 0.1, lid: lobeLid });
  if (variant === 'A') pawn(g, CAFE.personX, 520, 330, { shirt: '#2F7FC0', hair: 'short', hairColor: '#2A1E1A' });
  else pawn(g, CAFE.personX, 520, 330, { shirt: '#1F6E6A', hair: 'bun', hairColor: '#2A1E1A', head: 1.18, headY: 10 });
  // table (in front)
  g.fillStyle = '#8A5E3C'; g.fillRect(250, 500, 40, 160); g.fillRect(990, 500, 40, 160);
  shadow(g, 640, 660, 420, 14, 0.3);
  g.fillStyle = '#A8764E'; rr(g, 150, CAFE.tableY, 980, 36, 12); g.fill();
  g.fillStyle = '#8A5E3C'; rr(g, 170, CAFE.tableY + 30, 940, 26, 10); g.fill();
  g.fillStyle = 'rgba(255,240,210,.18)'; g.fillRect(170, CAFE.tableY + 4, 940, 6);
  // cups + vase on the table
  const cup = (cx) => {
    g.fillStyle = '#E4DED2'; g.beginPath(); g.ellipse(cx, CAFE.tableY + 6, 52, 10, 0, 0, TAU); g.fill();
    g.strokeStyle = '#E4DED2'; g.lineWidth = 9; g.beginPath(); g.arc(cx + 34, CAFE.tableY - 32, 15, -1.4, 1.4); g.stroke();
    g.fillStyle = '#F4F1EA'; rr(g, cx - 34, CAFE.tableY - 56, 68, 60, 12); g.fill();
    g.fillStyle = '#CFC9BC'; g.fillRect(cx + 10, CAFE.tableY - 56, 24, 56);
    g.fillStyle = '#5A3A26'; g.beginPath(); g.ellipse(cx, CAFE.tableY - 56, 34, 7, 0, 0, TAU); g.fill();
  };
  cup(500); cup(790);
  g.fillStyle = '#4F7FA0'; rr(g, 626, CAFE.tableY - 70, 30, 72, 10); g.fill();
  g.strokeStyle = '#3E7A50'; g.lineWidth = 5; g.beginPath(); g.moveTo(641, CAFE.tableY - 70); g.lineTo(636, CAFE.tableY - 120); g.stroke();
  g.fillStyle = '#E8A0A0'; g.beginPath(); g.arc(636, CAFE.tableY - 124, 14, 0, TAU); g.fill();
  // speech bubbles
  for (const b of bubbles) bubble(g, b);
  g.restore();
}

// a speech bubble: { x, y (bottom tip), side: -1 tail left | 1 tail right, icon, k (0..1 pop), a (alpha) }
export function bubble(g, { x, y, side = 1, icon = 'dots', k = 1, a = 1 }) {
  if (a <= 0.001 || k <= 0.001) return;
  g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(k, k);
  const w = 150, h = 104, bx = side > 0 ? -w + 34 : -34, by = -h - 26;
  g.fillStyle = 'rgba(3,5,16,.25)'; rr(g, bx + 6, by + 8, w, h, 28); g.fill();
  g.fillStyle = C.paper; rr(g, bx, by, w, h, 28); g.fill();
  g.beginPath(); g.moveTo(side > 0 ? -18 : 18, by + h - 2); g.lineTo(0, 0); g.lineTo(side > 0 ? 14 : -14, by + h - 2); g.fill();
  const cx = bx + w / 2, cy = by + h / 2;
  g.fillStyle = '#2A3463'; g.strokeStyle = '#2A3463'; g.lineCap = 'round';
  if (icon === 'dots') for (let i = -1; i <= 1; i++) { g.beginPath(); g.arc(cx + i * 32, cy, 11, 0, TAU); g.fill(); }
  if (icon === 'wave') {                                 // a small raised hand + motion arcs
    rr(g, cx - 22, cy - 6, 34, 36, 10); g.fill();
    for (let i = 0; i < 4; i++) { rr(g, cx - 22 + i * 9, cy - 30, 7, 30, 3.5); g.fill(); }
    rr(g, cx + 8, cy + 2, 18, 9, 4); g.fill();
    g.lineWidth = 5; g.beginPath(); g.arc(cx - 6, cy, 46, -1.0, -0.35); g.stroke(); g.beginPath(); g.arc(cx - 6, cy, 46, -Math.PI + 0.35, -Math.PI + 1.0); g.stroke();
  }
  if (icon === 'cup') {
    rr(g, cx - 28, cy - 14, 48, 40, 9); g.fill(); g.lineWidth = 7; g.beginPath(); g.arc(cx + 22, cy + 4, 11, -1.4, 1.4); g.stroke();
    g.lineWidth = 5; for (const sx of [-14, 2]) { g.beginPath(); g.moveTo(cx + sx, cy - 22); g.quadraticCurveTo(cx + sx + 8, cy - 32, cx + sx, cy - 42); g.stroke(); }
  }
  if (icon === 'sun') { g.beginPath(); g.arc(cx, cy, 18, 0, TAU); g.fill(); g.lineWidth = 6; for (let i = 0; i < 8; i++) { const an = i * Math.PI / 4; g.beginPath(); g.moveTo(cx + Math.cos(an) * 27, cy + Math.sin(an) * 27); g.lineTo(cx + Math.cos(an) * 37, cy + Math.sin(an) * 37); g.stroke(); } }
  if (icon === 'note') { g.beginPath(); g.ellipse(cx - 12, cy + 18, 14, 11, -0.4, 0, TAU); g.fill(); g.lineWidth = 7; g.beginPath(); g.moveTo(cx, cy + 16); g.lineTo(cx, cy - 30); g.lineTo(cx + 22, cy - 20); g.stroke(); }
  g.restore();
}

// the menu close-up (shot 2), 1280 x 720: flat lines, a coffee icon, prices as dots
export function drawMenu(g) {
  g.save();
  g.fillStyle = '#A8764E'; g.fillRect(0, 0, 1280, 720);
  g.fillStyle = 'rgba(90,58,38,.35)'; for (let i = 0; i < 9; i++) g.fillRect(0, 30 + i * 84, 1280, 6);
  g.translate(640, 372); g.rotate(-0.035);
  shadow(g, 18, 330, 420, 22, 0.35);
  g.fillStyle = '#CFC9BC'; rr(g, -400, -330, 800, 660, 22); g.fill();
  g.fillStyle = '#F4F1EA'; rr(g, -400, -330, 790, 650, 22); g.fill();
  g.fillStyle = '#2A3463'; rr(g, -330, -282, 650, 70, 16); g.fill();
  // coffee icon in the header
  g.fillStyle = '#F4F1EA'; rr(g, -40, -268, 52, 42, 9); g.fill(); g.strokeStyle = '#F4F1EA'; g.lineWidth = 7; g.beginPath(); g.arc(14, -248, 11, -1.4, 1.4); g.stroke();
  // rows: item bar, dot leaders, price dots
  for (let i = 0; i < 6; i++) {
    const y = -160 + i * 78, len = [210, 260, 180, 240, 200, 150][i];
    g.fillStyle = 'rgba(10,15,36,.55)'; rr(g, -320, y - 13, len, 26, 13); g.fill();
    g.fillStyle = 'rgba(10,15,36,.25)'; for (let x = -300 + len; x < 190; x += 26) { g.beginPath(); g.arc(x, y, 4, 0, TAU); g.fill(); }
    g.fillStyle = '#B8743E'; for (let k = 0; k < 2 + (i % 2); k++) { g.beginPath(); g.arc(230 + k * 30, y, 11, 0, TAU); g.fill(); }
    g.fillStyle = 'rgba(10,15,36,.18)'; rr(g, -320, y + 20, len * 0.7, 10, 5); g.fill();
  }
  g.restore();
}

// ---------------------------------------------------------------- the classroom film (s7), 1280 x 720
// who: 'A' (orange jacket, short hair) or 'B' (green top, long hair); px = pawn x; sit 0 (standing) .. 1 (seated);
// zoom: 1 (wide) or > 1 (closer view centred on the desk).
export const DESK_X = 470;
export function drawClass(g, { who = 'A', px = DESK_X, sit = 0, zoom = 1, step = 0 } = {}) {
  g.save();
  g.fillStyle = '#5E6E80'; g.fillRect(0, 0, 1280, 720);
  if (zoom !== 1) { g.translate(640, 360); g.scale(zoom, zoom); g.translate(-DESK_X - 60, -420); }
  g.fillStyle = '#5E6E80'; g.fillRect(-200, -200, 1700, 1100);
  g.fillStyle = '#7A6450'; g.fillRect(-200, 540, 1700, 600);
  g.fillStyle = '#6A5644'; g.fillRect(-200, 540, 1700, 8);
  // board, windows, door
  g.fillStyle = '#3A2A20'; rr(g, 280, 70, 560, 250, 10); g.fill(); g.fillStyle = '#2F4A3E'; g.fillRect(296, 86, 528, 218);
  g.fillStyle = 'rgba(244,241,234,.3)'; rr(g, 330, 130, 220, 10, 5); g.fill(); rr(g, 330, 170, 300, 10, 5); g.fill(); rr(g, 330, 210, 160, 10, 5); g.fill();
  g.fillStyle = '#3A4A5C'; rr(g, 40, 90, 170, 230, 8); g.fill(); g.fillStyle = '#A9D3E6'; g.fillRect(54, 104, 142, 202); g.fillStyle = '#3A4A5C'; g.fillRect(118, 104, 14, 202); g.fillRect(54, 198, 142, 12);
  g.fillStyle = '#4A3528'; rr(g, 1010, 200, 190, 345, 8); g.fill(); g.fillStyle = '#8A5E3C'; g.fillRect(1024, 214, 162, 331); g.fillStyle = '#E4DED2'; g.beginPath(); g.arc(1050, 390, 9, 0, TAU); g.fill();
  // back row of desks (smaller)
  for (const x of [170, 400, 630, 860]) { g.fillStyle = '#5A4131'; g.fillRect(x - 60, 410, 120, 12); g.fillRect(x - 52, 422, 10, 60); g.fillRect(x + 42, 422, 10, 60); g.fillStyle = '#3A2A20'; rr(g, x - 40, 360, 80, 50, 6); g.fill(); }
  // front row: chair backs, then the pawn, then the desks in front
  const front = [DESK_X - 260, DESK_X, DESK_X + 260];
  for (const x of front) { g.fillStyle = '#3A2A20'; rr(g, x - 66, 400, 132, 24, 8); g.fill(); g.fillRect(x - 60, 400, 14, 160); g.fillRect(x + 46, 400, 14, 160); }
  const bob = Math.abs(Math.sin(step * Math.PI)) * 8;
  const feet = 600 + 34 * sit - bob;
  g.save(); if (sit > 0) { g.beginPath(); g.rect(-400, -400, 2400, 988); g.clip(); }
  if (who === 'A') pawn(g, px, feet, 250, { shirt: '#C2773A', hair: 'short', hairColor: '#3A2618' });
  else pawn(g, px, feet, 250, { shirt: '#4E8A4A', hair: 'long', hairColor: '#D8B070' });
  g.restore();
  for (const x of front) {
    g.fillStyle = '#A8764E'; rr(g, x - 100, 500, 200, 22, 6); g.fill();
    g.fillStyle = '#8A5E3C'; g.fillRect(x - 92, 522, 184, 66);
    g.fillStyle = '#6A4630'; g.fillRect(x - 92, 584, 16, 46); g.fillRect(x + 76, 584, 16, 46);
  }
  g.restore();
}

// ---------------------------------------------------------------- the lunch film (s8), 1280 x 720
export const LUNCH = { plates: [[470, 470], [810, 470]], scarf: [400, 372] };
export function drawLunch(g, shot = 1) {
  g.save();
  g.fillStyle = '#6C7A5A'; g.fillRect(0, 0, 1280, 720);
  g.fillStyle = '#5C6A4C'; g.fillRect(0, 420, 1280, 300);
  g.fillStyle = '#3A2A20'; rr(g, 520, 60, 260, 200, 8); g.fill(); g.fillStyle = '#B9DCEA'; g.fillRect(534, 74, 232, 172); g.fillStyle = '#3A2A20'; g.fillRect(643, 74, 14, 172);
  g.fillStyle = '#E4DED2'; rr(g, 120, 90, 150, 110, 8); g.fill(); g.fillStyle = '#C98E6A'; g.beginPath(); g.moveTo(140, 180); g.lineTo(190, 120); g.lineTo(250, 180); g.fill();
  g.fillStyle = '#2E221A'; g.fillRect(958, 0, 4, 80); g.fillStyle = '#C9A76B'; g.beginPath(); g.moveTo(910, 122); g.quadraticCurveTo(960, 56, 1010, 122); g.fill();
  pawn(g, 400, 560, 330, { shirt: '#8C6BB0', hair: 'bob', hairColor: '#2A1E1A', scarf: shot === 1 ? '#E0892F' : null });
  pawn(g, 880, 560, 330, { shirt: '#C9B79A', hair: 'short', hairColor: '#6A4630' });
  g.fillStyle = '#8A5E3C'; g.fillRect(220, 520, 36, 160); g.fillRect(1024, 520, 36, 160);
  g.fillStyle = '#E4DED2'; rr(g, 160, 486, 960, 38, 10); g.fill(); g.fillStyle = '#CFC9BC'; rr(g, 180, 518, 920, 22, 8); g.fill();
  for (const [x, y] of LUNCH.plates) {
    g.fillStyle = shot === 1 ? '#3E7FB8' : '#D2503F'; g.beginPath(); g.ellipse(x, y + 10, 92, 22, 0, 0, TAU); g.fill();
    g.fillStyle = shot === 1 ? '#5E9BD0' : '#E8735F'; g.beginPath(); g.ellipse(x, y + 8, 64, 14, 0, 0, TAU); g.fill();
    g.fillStyle = '#5E9A4E'; g.beginPath(); g.ellipse(x - 14, y + 2, 26, 10, 0, 0, TAU); g.fill(); g.fillStyle = '#E2B04A'; g.beginPath(); g.ellipse(x + 20, y + 4, 18, 8, 0, 0, TAU); g.fill();
  }
  g.fillStyle = '#F4F1EA'; rr(g, 620, 430, 40, 64, 8); g.fill();
  g.restore();
}

// draw a picture function into a new offscreen canvas
export function offscreen(w, h, fn) { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d')); return c; }
