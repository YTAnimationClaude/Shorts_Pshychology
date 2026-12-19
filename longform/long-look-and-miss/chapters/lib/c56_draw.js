// Flat-vector pictures for c5_more and c6_key (long-look-and-miss): the desk (pens), the two kitchens (mug), the X-ray
// light box, the lung scan with the gorilla, the open fridge. Pure canvas drawing in stage px, no timing in here.
import { C, el } from '/engine/js/core.js';
import { stageColors } from '/engine/js/kit.js';
import { FIELD } from './search.js';

const D2R = Math.PI / 180;
export function scene(parent) { const n = el('div', 'layer'); parent.appendChild(n); return n; }

// The opaque still panel for the search tests (no motes, no grid): the fixed stage colours of background(ctx, {fixed: 0}).
export function stillPanel(parent) {
  const sc = stageColors(0);
  const still = el('div', 'layer', { background: `radial-gradient(1500px 1000px at 50% 42%, ${sc.ink3} 0%, ${sc.ink2} 40%, ${sc.ink} 80%)` });
  still.appendChild(el('div', 'layer', { background: `radial-gradient(95% 95% at 50% 46%, transparent 52%, color-mix(in srgb, ${sc.ink0} 78%, transparent) 100%)` }));
  parent.appendChild(still); gsap.set(still, { autoAlpha: 0 }); return still;
}

const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const shadow = (g, x, y, w, h, r, a = 0.28, dx = 8, dy = 12) => { g.fillStyle = `rgba(20,10,4,${a})`; rr(g, x + dx, y + dy, w, h, r); g.fill(); };
function fieldClip(g) { const { x, y, w, h, r } = FIELD; g.beginPath(); g.roundRect(x, y, w, h, r); g.clip(); }
// Draw fn(g) rotated by deg about (cx, cy).
function rot(g, cx, cy, deg, fn) { g.save(); g.translate(cx, cy); g.rotate(deg * D2R); fn(g); g.restore(); }

// ---------------------------------------------------------------- pens
// A pen centred on (0,0) along +x, length L, width w. capEnd: the +x end is a cap with a clip (capped pen);
// otherwise +x is the writing tip and the clip sits near the -x (button) end.
export function drawPenLocal(g, L, w, { body, dark, clip = '#C9CED6', tip = '#2B2B30', capped = false }) {
  const h = L / 2;
  if (capped) {
    // barrel
    g.fillStyle = body; rr(g, -h, -w / 2, L * 0.62, w, w * 0.45); g.fill();
    g.fillStyle = dark; g.fillRect(-h + 4, w * 0.12, L * 0.6, w * 0.38);
    // cap (a bit wider) with a rounded end, a band and a silver clip
    const c0 = -h + L * 0.58, cw = w * 1.18;
    g.fillStyle = dark; rr(g, c0, -cw / 2, L * 0.42, cw, [2, cw / 2, cw / 2, 2]); g.fill();
    g.fillStyle = body; g.fillRect(c0 + 6, -cw / 2 + 2, L * 0.34, cw * 0.38);
    g.fillStyle = '#C9CED6'; g.fillRect(c0, -cw / 2, 9, cw);
    g.fillStyle = clip; rr(g, c0 + 10, -cw / 2 - 7, L * 0.3, 8, 4); g.fill(); g.beginPath(); g.arc(c0 + 14, -cw / 2 - 3, 7, 0, 7); g.fill();
    return;
  }
  // tip cone at +x, body, button at -x, clip near the button
  g.fillStyle = body; rr(g, -h + 10, -w / 2, L * 0.8, w, w * 0.3); g.fill();
  g.fillStyle = dark; g.fillRect(-h + 14, w * 0.14, L * 0.78, w * 0.34);
  g.fillStyle = '#C9CED6'; g.beginPath(); g.moveTo(-h + 10 + L * 0.8, -w / 2); g.lineTo(h - 10, -w * 0.14); g.lineTo(h - 10, w * 0.14); g.lineTo(-h + 10 + L * 0.8, w / 2); g.closePath(); g.fill();
  g.fillStyle = tip; g.beginPath(); g.moveTo(h - 12, -w * 0.16); g.lineTo(h, 0); g.lineTo(h - 12, w * 0.16); g.closePath(); g.fill();
  g.fillStyle = dark; rr(g, -h, -w * 0.36, 16, w * 0.72, 5); g.fill();
  g.fillStyle = clip; rr(g, -h + 18, -w / 2 - 8, L * 0.32, 9, 4); g.fill();
}

// ---------------------------------------------------------------- the desk (top-down), fills the field
export const PEN1 = { x: 560, y: 565, L: 270, w: 24, a: -25 };
export const PAPER = { x: 1440, y: 560, w: 280, h: 370, a: 7 };
export const PEN2 = { x: 1306, y: 566, L: 300, w: 18, a: 170 };
// ring centres for the reveal (visible parts)
export const PEN1_RING = { x: PEN1.x, y: PEN1.y, r: 155 };
export const PEN2_RING = { x: 1228, y: 582, r: 96 };

export function drawDesk(g) {
  g.save(); fieldClip(g);
  const { x, y, w, h } = FIELD;
  g.fillStyle = '#8B5E3C'; g.fillRect(x, y, w, h);
  // wood grain: long soft bands
  for (let i = 0; i < 14; i++) {
    const yy = y + 30 + i * 54 + (i % 3) * 7;
    g.fillStyle = i % 2 ? 'rgba(60,32,14,.16)' : 'rgba(255,220,180,.06)';
    g.beginPath(); g.ellipse(x + w / 2 + ((i * 137) % 300) - 150, yy, w * 0.62, 7 + (i % 4) * 3, 0, 0, 7); g.fill();
  }
  g.fillStyle = 'rgba(255,230,200,.05)'; g.fillRect(x, y, w, h * 0.45);   // light from the top-left

  // notebook
  rot(g, 420, 300, -6, (g) => {
    shadow(g, -125, -160, 250, 320, 14);
    g.fillStyle = '#3E6B7E'; rr(g, -125, -160, 250, 320, 14); g.fill();
    g.fillStyle = '#2F5566'; g.fillRect(-125, -160, 26, 320);
    g.fillStyle = '#1F2E36'; g.fillRect(84, -160, 12, 320);
    g.fillStyle = 'rgba(244,241,234,.85)'; rr(g, -70, -110, 130, 44, 6); g.fill();
  });
  // cable from the laptop to the top edge
  g.strokeStyle = '#3B3F47'; g.lineWidth = 11; g.lineCap = 'round';
  g.beginPath(); g.moveTo(1222, 395); g.bezierCurveTo(1300, 380, 1240, 250, 1320, 200); g.bezierCurveTo(1370, 170, 1350, 140, 1372, 100); g.stroke();
  // laptop (open, seen from above: base with keys, the lid foreshortened as a strip)
  shadow(g, 800, 225, 420, 340, 18);
  g.fillStyle = '#2A303B'; rr(g, 806, 222, 408, 66, 12); g.fill();
  g.fillStyle = '#3A4252'; g.fillRect(820, 232, 380, 12);
  g.fillStyle = '#A7AFB9'; rr(g, 800, 282, 420, 280, 16); g.fill();
  g.fillStyle = '#C3CAD2'; g.fillRect(806, 286, 408, 8);
  for (let r = 0; r < 5; r++) for (let c = 0; c < 13; c++) { g.fillStyle = '#6E7782'; rr(g, 826 + c * 28.5, 306 + r * 30, 23, 24, 4); g.fill(); }
  g.fillStyle = '#939BA6'; rr(g, 940, 466, 140, 80, 10); g.fill();
  // paper clips
  const clipAt = (cx, cy, a) => rot(g, cx, cy, a, (g) => { g.strokeStyle = '#C9CED6'; g.lineWidth = 5; g.beginPath(); g.roundRect(-22, -8, 44, 16, 8); g.stroke(); g.beginPath(); g.roundRect(-14, -3, 30, 7, 4); g.stroke(); });
  clipAt(880, 650, 20); clipAt(930, 610, -35); clipAt(1240, 200, 60);
  // phone
  rot(g, 760, 760, 12, (g) => { shadow(g, -56, -106, 112, 212, 18); g.fillStyle = '#1D2129'; rr(g, -56, -106, 112, 212, 18); g.fill(); g.fillStyle = '#2F3A4C'; rr(g, -48, -92, 96, 184, 10); g.fill(); });
  // glasses
  rot(g, 1030, 745, -8, (g) => {
    g.strokeStyle = '#3A2A22'; g.lineWidth = 9;
    g.fillStyle = 'rgba(200,225,240,.22)';
    for (const cx of [-58, 58]) { g.beginPath(); g.arc(cx, 0, 44, 0, 7); g.fill(); g.stroke(); }
    g.beginPath(); g.moveTo(-14, -6); g.quadraticCurveTo(0, -18, 14, -6); g.stroke();
    g.beginPath(); g.moveTo(-100, -10); g.lineTo(-106, -90); g.moveTo(100, -10); g.lineTo(106, -90); g.stroke();
  });
  // ruler
  rot(g, 1080, 850, -2, (g) => {
    shadow(g, -210, -22, 420, 44, 4, 0.22, 5, 7); g.fillStyle = '#D9C9A0'; g.fillRect(-210, -22, 420, 44);
    g.fillStyle = '#7A6A48'; for (let i = 0; i <= 40; i++) g.fillRect(-200 + i * 10, -22, 2, i % 5 ? 10 : 18);
  });
  // sticky notes
  rot(g, 340, 705, 8, (g) => { shadow(g, -60, -60, 120, 120, 4, 0.2, 5, 7); g.fillStyle = '#F2A7B5'; g.fillRect(-60, -60, 120, 120); g.fillStyle = 'rgba(80,30,40,.25)'; g.fillRect(-40, -20, 80, 6); g.fillRect(-40, 0, 60, 6); });
  rot(g, 480, 805, -10, (g) => { shadow(g, -60, -60, 120, 120, 4, 0.2, 5, 7); g.fillStyle = '#9FD3A8'; g.fillRect(-60, -60, 120, 120); });
  // plant pot (top-down)
  g.fillStyle = 'rgba(20,10,4,.28)'; g.beginPath(); g.arc(1568, 232, 74, 0, 7); g.fill();
  g.fillStyle = '#B8653F'; g.beginPath(); g.arc(1560, 222, 72, 0, 7); g.fill();
  g.fillStyle = '#4A3426'; g.beginPath(); g.arc(1560, 222, 56, 0, 7); g.fill();
  for (let i = 0; i < 9; i++) {
    const a = i * 0.7 + 0.3, len = 70 + (i % 3) * 16;
    g.fillStyle = i % 2 ? '#4E8A57' : '#6BA36F';
    g.beginPath(); g.ellipse(1560 + Math.cos(a) * len * 0.5, 222 + Math.sin(a) * len * 0.5, len * 0.55, 17, a, 0, 7); g.fill();
  }
  // pen 2 (navy, thinner), then the sheet of paper over most of it
  rot(g, PEN2.x, PEN2.y, PEN2.a, (g) => { g.fillStyle = 'rgba(20,10,4,.3)'; g.fillRect(-PEN2.L / 2 + 4, -PEN2.w / 2 + 6, PEN2.L, PEN2.w); drawPenLocal(g, PEN2.L, PEN2.w, { body: '#24346B', dark: '#1A2550', clip: '#C9CED6', capped: true }); });
  rot(g, PAPER.x, PAPER.y, PAPER.a, (g) => {
    shadow(g, -PAPER.w / 2, -PAPER.h / 2, PAPER.w, PAPER.h, 3, 0.25, 7, 9);
    g.fillStyle = '#F2EFE6'; g.fillRect(-PAPER.w / 2, -PAPER.h / 2, PAPER.w, PAPER.h);
    g.fillStyle = 'rgba(60,64,80,.28)';
    for (let i = 0; i < 12; i++) g.fillRect(-PAPER.w / 2 + 30, -PAPER.h / 2 + 40 + i * 26, (i % 4 === 3 ? 0.5 : 0.85) * (PAPER.w - 60), 7);
  });
  // pen 1 (sun yellow, in plain view)
  rot(g, PEN1.x, PEN1.y, PEN1.a, (g) => { g.fillStyle = 'rgba(20,10,4,.3)'; g.fillRect(-PEN1.L / 2 + 6, -PEN1.w / 2 + 8, PEN1.L - 10, PEN1.w); drawPenLocal(g, PEN1.L, PEN1.w, { body: C.sun, dark: '#D9A514', clip: '#B88A0E' }); });
  g.restore();
}

// ---------------------------------------------------------------- the mug (same drawing and size everywhere)
export const MUG = { w: 64, h: 80 };
// (x, y) = the mug's bottom centre (body only; the handle sticks out to the right).
export function drawMug(g, x, y, s = 1) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const w = MUG.w, h = MUG.h;
  g.strokeStyle = '#2F8F8A'; g.lineWidth = 11; g.beginPath(); g.arc(w / 2 + 2, -h * 0.55, 17, -1.4, 1.4); g.stroke();
  g.fillStyle = '#2F8F8A'; rr(g, -w / 2, -h, w, h, [4, 4, 14, 14]); g.fill();
  g.fillStyle = '#237370'; rr(g, w * 0.18, -h, w * 0.32, h, [0, 4, 14, 0]); g.fill();
  g.fillStyle = '#F4F1EA'; g.fillRect(-w / 2, -h * 0.62, w, 17);
  g.fillStyle = '#5FB3AD'; g.fillRect(-w / 2 + 5, -h + 3, w * 0.22, h * 0.28);
  g.restore();
}

// ---------------------------------------------------------------- kitchens (front view), fill the field
const KC = { wall: '#D8CFBF', tile: '#C3B9A6', wood: '#9C6B45', woodD: '#7E5435', top: '#5F646D', topL: '#7A808A', floor: '#4D4038', fridge: '#DADDE1', fridgeD: '#B9BEC4' };
export const KIT = { top: 600 };   // counter top y
// Kitchen 1: mug on the counter. Kitchen 2: mug on the wall, high on the left; no mug on the counter.
export const MUG1 = { x: 905, y: 600 };
export const MUG2 = { x: 585, y: 330 };

function tiles(g, x0, y0, x1, y1) {
  g.fillStyle = KC.tile;
  for (let x = x0; x <= x1; x += 58) g.fillRect(x, y0, 3, y1 - y0);
  for (let y = y0; y <= y1; y += 58) g.fillRect(x0, y, x1 - x0, 3);
}
function upper(g, x0, x1, y0 = 150, y1 = 360) {
  g.fillStyle = 'rgba(40,20,8,.25)'; g.fillRect(x0 + 6, y1, x1 - x0, 10);
  g.fillStyle = KC.wood; g.fillRect(x0, y0, x1 - x0, y1 - y0);
  const n = Math.max(1, Math.round((x1 - x0) / 160)), dw = (x1 - x0) / n;
  for (let i = 0; i < n; i++) { g.fillStyle = KC.woodD; g.fillRect(x0 + i * dw + 10, y0 + 12, dw - 20, y1 - y0 - 24); g.fillStyle = KC.wood; g.fillRect(x0 + i * dw + 18, y0 + 20, dw - 36, y1 - y0 - 40); g.fillStyle = '#E6E1D6'; rr(g, x0 + i * dw + (i % 2 ? 26 : dw - 34), y1 - 70, 8, 40, 4); g.fill(); }
}
function lower(g, x0, x1) {
  g.fillStyle = KC.wood; g.fillRect(x0, KIT.top + 24, x1 - x0, 850 - KIT.top - 24);
  const n = Math.max(1, Math.round((x1 - x0) / 170)), dw = (x1 - x0) / n;
  for (let i = 0; i < n; i++) { g.fillStyle = KC.woodD; g.fillRect(x0 + i * dw + 10, KIT.top + 40, dw - 20, 180); g.fillStyle = KC.wood; g.fillRect(x0 + i * dw + 18, KIT.top + 48, dw - 36, 164); g.fillStyle = '#E6E1D6'; rr(g, x0 + i * dw + dw / 2 - 30, KIT.top + 60, 60, 8, 4); g.fill(); }
  g.fillStyle = KC.top; g.fillRect(x0 - 8, KIT.top, x1 - x0 + 16, 24); g.fillStyle = KC.topL; g.fillRect(x0 - 8, KIT.top, x1 - x0 + 16, 6);
}
function windowAt(g, x0, y0, w, h) {
  g.fillStyle = '#EDE8DD'; g.fillRect(x0 - 14, y0 - 14, w + 28, h + 28);
  g.fillStyle = '#9FC9E0'; g.fillRect(x0, y0, w, h);
  g.fillStyle = '#BFDCEB'; g.beginPath(); g.moveTo(x0, y0 + h * 0.7); g.lineTo(x0 + w * 0.5, y0); g.lineTo(x0 + w * 0.75, y0); g.lineTo(x0, y0 + h); g.closePath(); g.fill();
  g.fillStyle = '#EDE8DD'; g.fillRect(x0 + w / 2 - 6, y0, 12, h); g.fillRect(x0, y0 + h / 2 - 6, w, 12);
  g.fillStyle = '#E2DBCC'; g.fillRect(x0 - 24, y0 + h + 10, w + 48, 16);
}
function fridge(g, x0, x1, handleRight) {
  g.fillStyle = 'rgba(30,20,10,.25)'; g.fillRect(x0 - 10, 150, 10, 740);
  g.fillStyle = KC.fridge; rr(g, x0, 150, x1 - x0, 760, 16); g.fill();
  g.fillStyle = KC.fridgeD; g.fillRect(x0, 420, x1 - x0, 8); g.fillRect(handleRight ? x0 : x1 - 14, 150, 14, 740);
  g.fillStyle = '#8D949C'; const hx = handleRight ? x1 - 40 : x0 + 28; rr(g, hx, 300, 12, 100, 6); g.fill(); rr(g, hx, 450, 12, 130, 6); g.fill();
}
function kettle(g, x, y, col, colD) {
  g.fillStyle = col; g.beginPath(); g.moveTo(x - 50, y); g.lineTo(x - 40, y - 90); g.quadraticCurveTo(x, y - 110, x + 40, y - 90); g.lineTo(x + 50, y); g.closePath(); g.fill();
  g.fillStyle = colD; g.beginPath(); g.moveTo(x + 10, y); g.lineTo(x + 18, y - 98); g.quadraticCurveTo(x + 34, y - 94, x + 40, y - 90); g.lineTo(x + 50, y); g.closePath(); g.fill();
  g.strokeStyle = '#3B3F47'; g.lineWidth = 10; g.beginPath(); g.arc(x, y - 100, 34, Math.PI * 1.1, Math.PI * 1.9); g.stroke();
  g.fillStyle = col; g.beginPath(); g.moveTo(x - 44, y - 60); g.lineTo(x - 82, y - 86); g.lineTo(x - 76, y - 74); g.lineTo(x - 46, y - 40); g.fill();
}
function jar(g, x, y, w, h, fill) {
  g.fillStyle = 'rgba(220,230,235,.55)'; rr(g, x - w / 2, y - h, w, h, 10); g.fill();
  g.fillStyle = fill; rr(g, x - w / 2 + 6, y - h * 0.7, w - 12, h * 0.7 - 6, 6); g.fill();
  g.fillStyle = '#6E5A48'; rr(g, x - w / 2 + 2, y - h - 14, w - 4, 18, 5); g.fill();
}
function board(g, x, y) { g.fillStyle = '#C89B6A'; rr(g, x - 70, y - 210, 140, 210, 24); g.fill(); g.fillStyle = '#A97E52'; g.beginPath(); g.arc(x, y - 175, 14, 0, 7); g.fill(); g.fillStyle = '#B38A5D'; g.fillRect(x + 30, y - 200, 20, 190); }
function toaster(g, x, y) { g.fillStyle = '#8E9AA6'; rr(g, x - 80, y - 110, 160, 110, 26); g.fill(); g.fillStyle = '#6F7B87'; g.fillRect(x - 50, y - 112, 36, 8); g.fillRect(x + 14, y - 112, 36, 8); g.fillStyle = '#3B3F47'; rr(g, x + 56, y - 70, 10, 30, 4); g.fill(); }
function bowl(g, x, y) {
  for (const [dx, dy, r, c] of [[-40, -60, 30, '#E0913A'], [8, -70, 32, '#8DB04A'], [44, -56, 28, '#E0913A'], [-8, -50, 26, '#C9503E']]) { g.fillStyle = c; g.beginPath(); g.arc(x + dx, y + dy, r, 0, 7); g.fill(); }
  g.fillStyle = '#E8E2D4'; g.beginPath(); g.moveTo(x - 90, y - 54); g.lineTo(x + 90, y - 54); g.quadraticCurveTo(x + 80, y, x, y); g.quadraticCurveTo(x - 80, y, x - 90, y - 54); g.fill();
}
function towel(g, x, y) { g.fillStyle = '#C9A46A'; g.fillRect(x - 34, y, 68, 130); g.fillStyle = '#E6E1D6'; g.fillRect(x - 34, y + 30, 68, 12); g.fillRect(x - 34, y + 90, 68, 12); }
function plant(g, x, y) { g.fillStyle = '#B8653F'; g.beginPath(); g.moveTo(x - 30, y - 56); g.lineTo(x + 30, y - 56); g.lineTo(x + 22, y); g.lineTo(x - 22, y); g.fill(); g.fillStyle = '#4E8A57'; for (const [dx, a] of [[-18, -0.5], [0, 0], [18, 0.5]]) { g.beginPath(); g.ellipse(x + dx, y - 92, 14, 40, a, 0, 7); g.fill(); } }

export function drawKitchen(g, v) {
  g.save(); fieldClip(g);
  const { x, y, w, h } = FIELD;
  g.fillStyle = KC.wall; g.fillRect(x, y, w, h);
  g.fillStyle = '#E6DFD2'; g.fillRect(x, y, w, 20);
  g.fillStyle = KC.floor; g.fillRect(x, 850, w, 40);
  if (v === 1) {
    tiles(g, 260, 360, 1460, KIT.top);
    windowAt(g, 940, 190, 160, 190);
    upper(g, 290, 900); upper(g, 1140, 1440);
    lower(g, 260, 1460);
    fridge(g, 1468, 1660, false);
    kettle(g, 400, KIT.top, '#C9CDD3', '#A9AEB6');
    jar(g, 530, KIT.top, 64, 120, '#E4D3A8'); jar(g, 610, KIT.top, 64, 96, '#8A5A3B'); jar(g, 690, KIT.top, 64, 140, '#E0913A');
    board(g, 790, KIT.top);
    drawMug(g, MUG1.x, MUG1.y);
    bowl(g, 1060, KIT.top);
    toaster(g, 1300, KIT.top);
    plant(g, 1010, 396);
  } else {
    tiles(g, 460, 150, 1660, KIT.top);
    windowAt(g, 1330, 190, 170, 200);
    upper(g, 760, 1250);
    lower(g, 460, 1660);
    fridge(g, 262, 452, true);
    towel(g, 700, KIT.top + 34);
    toaster(g, 560, KIT.top);
    bowl(g, 800, KIT.top);
    board(g, 960, KIT.top);
    kettle(g, 1110, KIT.top, '#3C7E9A', '#2E6680');
    jar(g, 1260, KIT.top, 64, 130, '#8A5A3B'); jar(g, 1340, KIT.top, 64, 100, '#E4D3A8'); jar(g, 1420, KIT.top, 64, 120, '#9FBF7A');
    plant(g, 1560, KIT.top);
    drawMug(g, MUG2.x, MUG2.y);
  }
  g.restore();
}

// ---------------------------------------------------------------- X-ray film on a light box
export function drawLightBox(g, cx, cy, { spot2 = 1 } = {}) {
  const W = 620, H = 500;
  g.save(); g.translate(cx - W / 2, cy - H / 2);
  g.fillStyle = 'rgba(2,4,14,.45)'; rr(g, 14, 22, W, H, 22); g.fill();
  g.fillStyle = '#9AA6B2'; rr(g, 0, 0, W, H, 22); g.fill();
  g.fillStyle = '#E6F0F4'; rr(g, 20, 20, W - 40, H - 40, 12); g.fill();
  g.fillStyle = '#1B222C'; rr(g, 50, 44, W - 100, H - 88, 8); g.fill();
  // chest: two lung fields, spine, ribs
  g.fillStyle = '#2E3948';
  g.beginPath(); g.ellipse(W / 2 - 110, H / 2 + 6, 105, 165, 0.08, 0, 7); g.fill();
  g.beginPath(); g.ellipse(W / 2 + 110, H / 2 + 6, 105, 165, -0.08, 0, 7); g.fill();
  g.fillStyle = '#6B7684'; g.fillRect(W / 2 - 12, 60, 24, H - 120);
  g.strokeStyle = 'rgba(160,172,186,.55)'; g.lineWidth = 7;
  for (let i = 0; i < 6; i++) { const yy = 120 + i * 50; g.beginPath(); g.moveTo(W / 2 - 14, yy); g.quadraticCurveTo(W / 2 - 150, yy - 30, W / 2 - 215, yy + 30); g.stroke(); g.beginPath(); g.moveTo(W / 2 + 14, yy); g.quadraticCurveTo(W / 2 + 150, yy - 30, W / 2 + 215, yy + 30); g.stroke(); }
  // the two spots
  g.fillStyle = '#EEF2F5'; g.beginPath(); g.arc(W / 2 - 130, H / 2 - 50, 15, 0, 7); g.fill();
  g.globalAlpha = spot2; g.beginPath(); g.arc(W / 2 + 120, H / 2 + 80, 11, 0, 7); g.fill();
  g.restore();
}
export const SPOT1 = (cx, cy) => ({ x: cx - 130, y: cy - 50 });
export const SPOT2 = (cx, cy) => ({ x: cx + 120, y: cy + 80 });

// ---------------------------------------------------------------- the lung scan (a CT slice) and the gorilla
// The slice is centred on (cx, cy), radius R. Nodules: tiny paper dots. The gorilla: a dark gray silhouette, top right of
// the right-hand lung area (as the viewer sees it), one arm raised (waving).
export const NODULES = [[-150, -40], [-95, 60], [120, 70], [175, -10], [-60, -120]];
export const GORILLA = { dx: 118, dy: -92, s: 1 };
export function drawScan(g, cx, cy, R, { gorilla = 0, nodules = 1 } = {}) {
  g.save(); g.translate(cx, cy);
  g.fillStyle = '#1A1D22'; g.beginPath(); g.arc(0, 0, R, 0, 7); g.fill();
  g.fillStyle = '#3A3F47'; g.beginPath(); g.ellipse(0, 6, R * 0.9, R * 0.74, 0, 0, 7); g.fill();
  g.fillStyle = '#4C525C'; g.beginPath(); g.ellipse(0, 6, R * 0.84, R * 0.68, 0, 0, 7); g.fill();
  // lungs (light gray)
  g.fillStyle = '#B8BEC6';
  g.beginPath(); g.ellipse(-R * 0.42, -R * 0.02, R * 0.33, R * 0.5, 0.15, 0, 7); g.fill();
  g.beginPath(); g.ellipse(R * 0.42, -R * 0.02, R * 0.33, R * 0.5, -0.15, 0, 7); g.fill();
  // heart and spine
  g.fillStyle = '#5E6570'; g.beginPath(); g.ellipse(-R * 0.06, R * 0.22, R * 0.2, R * 0.17, 0.4, 0, 7); g.fill();
  g.fillStyle = '#D9DDE2'; g.beginPath(); g.arc(0, R * 0.52, R * 0.08, 0, 7); g.fill();
  // nodules
  g.fillStyle = '#F4F1EA'; g.globalAlpha = nodules;
  for (const [nx, ny] of NODULES) { g.beginPath(); g.arc((nx * R) / 300, (ny * R) / 300, 6 * R / 300, 0, 7); g.fill(); }
  g.globalAlpha = 1;
  if (gorilla > 0) { g.globalAlpha = gorilla; drawGorilla(g, (GORILLA.dx * R) / 300, (GORILLA.dy * R) / 300, R / 300); g.globalAlpha = 1; }
  g.restore();
}
// A flat gorilla silhouette centred on (x, y), about 84 x 96 px at s = 1, left arm raised.
export function drawGorilla(g, x, y, s = 1, color = '#2A2E35') {
  g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = color;
  g.beginPath(); g.ellipse(0, 10, 30, 34, 0, 0, 7); g.fill();          // body
  g.beginPath(); g.arc(0, -30, 15, 0, 7); g.fill();                     // head
  g.beginPath(); g.ellipse(-4, -40, 9, 6, 0, 0, 7); g.fill();          // brow
  g.lineCap = 'round'; g.strokeStyle = color; g.lineWidth = 13;
  g.beginPath(); g.moveTo(-22, -6); g.lineTo(-38, -30); g.lineTo(-34, -52); g.stroke();   // raised arm (waving)
  g.beginPath(); g.moveTo(24, -2); g.quadraticCurveTo(40, 20, 34, 44); g.stroke();       // other arm, knuckles down
  g.lineWidth = 14; g.beginPath(); g.moveTo(-14, 38); g.lineTo(-18, 52); g.moveTo(14, 38); g.lineTo(18, 52); g.stroke();  // legs
  g.restore();
}

// ---------------------------------------------------------------- the open fridge (front view)
export const FRIDGE = { x: 520, y: 150, w: 540, h: 700 };
export const BUTTER = { x: 800, y: 470, w: 96, h: 44 };   // bottom centre on the middle shelf
const SH = [330, 490, 650];   // shelf tops (y)
export function drawFridge(g, { butter = 1, butterDx = 0, butterDy = 0 } = {}) {
  const { x, y, w, h } = FRIDGE;
  g.save();
  g.fillStyle = 'rgba(2,4,14,.45)'; rr(g, x + 14, y + 24, w, h, 24); g.fill();
  g.fillStyle = '#DADDE1'; rr(g, x, y, w, h, 24); g.fill();
  g.fillStyle = '#F3F6F7'; rr(g, x + 24, y + 24, w - 48, h - 48, 12); g.fill();
  g.fillStyle = 'rgba(255,250,220,.5)'; g.fillRect(x + 24, y + 24, w - 48, 30);   // the fridge light
  // the open door (to the left, seen at an angle)
  g.fillStyle = '#C9CDD3'; g.beginPath(); g.moveTo(x - 4, y + 6); g.lineTo(x - 180, y + 70); g.lineTo(x - 180, y + h - 70); g.lineTo(x - 4, y + h - 6); g.closePath(); g.fill();
  g.fillStyle = '#E4E7EA'; g.beginPath(); g.moveTo(x - 20, y + 40); g.lineTo(x - 160, y + 90); g.lineTo(x - 160, y + h - 90); g.lineTo(x - 20, y + h - 40); g.closePath(); g.fill();
  for (const [yy, items] of [[300, [['#6FA35A', 38, 120], ['#C98A3A', 30, 90]]], [480, [['#E8E2D4', 40, 110], ['#8A5A3B', 28, 80]]], [660, [['#6E8FB0', 34, 100]]]]) {
    let xx = x - 140;
    for (const [c, bw, bh] of items) { g.fillStyle = c; rr(g, xx, yy - bh, bw, bh, 8); g.fill(); xx += bw + 16; }
    g.fillStyle = '#B9BEC4'; g.fillRect(x - 160, yy, 140, 10);
  }
  // shelves
  for (const sy of SH) { g.fillStyle = 'rgba(160,190,205,.55)'; g.fillRect(x + 24, sy, w - 48, 9); }
  // top shelf: milk carton, jar, eggs
  g.fillStyle = '#F4F1EA'; g.fillRect(x + 60, SH[0] - 150, 80, 150); g.fillStyle = '#6E8FB0'; g.fillRect(x + 60, SH[0] - 100, 80, 40);
  g.fillStyle = '#F4F1EA'; g.beginPath(); g.moveTo(x + 60, SH[0] - 150); g.lineTo(x + 100, SH[0] - 180); g.lineTo(x + 140, SH[0] - 150); g.fill();
  jar(g, x + 210, SH[0], 70, 110, '#C9503E');
  g.fillStyle = '#B9BEC4'; rr(g, x + 290, SH[0] - 40, 190, 40, 6); g.fill();
  for (let i = 0; i < 5; i++) { g.fillStyle = '#EFE4CF'; g.beginPath(); g.ellipse(x + 310 + i * 36, SH[0] - 48, 15, 20, 0, 0, 7); g.fill(); }
  // middle shelf: a bottle, a cheese wedge, THE BUTTER in plain view, a jar
  g.fillStyle = '#5E8C5A'; rr(g, x + 50, SH[1] - 140, 56, 140, 12); g.fill(); g.fillRect(x + 66, SH[1] - 176, 24, 40);
  g.fillStyle = '#E7C66A'; g.beginPath(); g.moveTo(x + 130, SH[1]); g.lineTo(x + 230, SH[1]); g.lineTo(x + 230, SH[1] - 60); g.closePath(); g.fill();
  jar(g, x + 430, SH[1], 70, 100, '#9FBF7A');
  // bottom shelf: two boxes and a bowl
  g.fillStyle = '#8FA3B8'; rr(g, x + 60, SH[2] - 90, 150, 90, 8); g.fill();
  g.fillStyle = '#C98A3A'; rr(g, x + 240, SH[2] - 70, 110, 70, 8); g.fill();
  g.fillStyle = '#E8E2D4'; g.beginPath(); g.moveTo(x + 370, SH[2] - 50); g.lineTo(x + 480, SH[2] - 50); g.quadraticCurveTo(x + 470, SH[2], x + 425, SH[2]); g.quadraticCurveTo(x + 380, SH[2], x + 370, SH[2] - 50); g.fill();
  // drawers
  g.fillStyle = 'rgba(160,190,205,.35)'; rr(g, x + 40, SH[2] + 30, w - 80, h - (SH[2] - y) - 70, 10); g.fill();
  if (butter > 0) drawButter(g, BUTTER.x + butterDx, BUTTER.y + butterDy, butter);
  g.restore();
}
export function drawButter(g, x, y, a = 1) {
  const { w, h } = BUTTER;
  g.save(); g.globalAlpha = a;
  g.fillStyle = '#F2D27A'; rr(g, x - w / 2, y - h, w, h, 6); g.fill();
  g.fillStyle = '#FBE7A8'; g.fillRect(x - w / 2 + 4, y - h + 3, w - 8, 10);
  g.fillStyle = '#D9B45A'; g.fillRect(x + w / 2 - 18, y - h + 6, 12, h - 10);
  g.restore();
}
// A reaching arm with a mitten hand (paper), from the right edge to (hx, hy).
export function drawReach(g, hx, hy) {
  g.save();
  g.strokeStyle = '#CFC9BC'; g.lineWidth = 70; g.lineCap = 'round';
  g.beginPath(); g.moveTo(1980, hy + 120); g.quadraticCurveTo((hx + 1980) / 2, hy + 90, hx + 70, hy); g.stroke();
  g.strokeStyle = C.paper; g.lineWidth = 56;
  g.beginPath(); g.moveTo(1980, hy + 110); g.quadraticCurveTo((hx + 1980) / 2, hy + 80, hx + 70, hy - 6); g.stroke();
  g.fillStyle = C.paper; g.beginPath(); g.ellipse(hx + 26, hy - 10, 56, 42, -0.2, 0, 7); g.fill();
  g.beginPath(); g.ellipse(hx + 10, hy - 50, 18, 30, -0.6, 0, 7); g.fill();
  g.restore();
}
