// The flash-lag ring, shared by c1_lag, c6_now and the thumbnails (video4/BRIEF.md, "Shared stimulus").
// A sun dot circles the fixation cross clockwise, one lap every 1.2 s, on radius 290. A cyan dot flashes on radius 380
// for exactly 2 frames at 60 fps; in every frame where it exists it is drawn at the yellow dot's angle IN THAT FRAME,
// so the two are radially aligned in every flash frame. Everything is a pure function of time / frame number.
import { C } from '/engine/js/core.js';

export const FL = { CX: 960, CY: 520, R: 290, RF: 380, DOT: 34, LAP: 1.2, FPS: 60, FLASH_FRAMES: 2 };
const TAU = Math.PI * 2;

// Global 60 fps frame number of a chapter-local time (the renderer samples t = frame / fps - T0).
export const frameOf = (tLocal, T0 = 0) => Math.floor((tLocal + T0) * FL.FPS + 1e-4);
// Chapter-local time of a global frame.
export const timeOf = (frame, T0 = 0) => frame / FL.FPS - T0;
// Yellow angle (radians, 0 = 12 o'clock, growing clockwise) at ts seconds after the stimulus started.
export const yellowAngle = (ts) => (ts / FL.LAP) * TAU;
// Position on a ring for an angle (screen coordinates, clockwise).
export const onRing = (a, r, cx = FL.CX, cy = FL.CY) => [cx + r * Math.sin(a), cy - r * Math.cos(a)];

// Flash onsets (global frame numbers) from frame f0 (first flash exactly there) while the whole 2-frame window
// ends before frame f1. Gaps 80-96 frames (1.33-1.6 s: never two within 1.0 s, so at most 1 flash per second),
// which also moves each flash 40-120 degrees further round the ring than the last one.
export function flashSchedule(rand, f0, f1, { minGap = 80, maxGap = 96 } = {}) {
  const out = [];
  for (let f = f0; f + FL.FLASH_FRAMES <= f1; f += minGap + Math.floor(rand() * (maxGap - minGap + 1))) out.push(f);
  return out;
}
// The onset of the flash showing in global frame G, or -1.
export function flashAt(flashes, G) {
  for (const F of flashes) if (G >= F && G < F + FL.FLASH_FRAMES) return F;
  return -1;
}

// Soft contact shadow sprite for a dot (pre-rendered once; no canvas filters).
let SHADOW = null;
function shadowSprite() {
  if (SHADOW) return SHADOW;
  const r = 52, cv = document.createElement('canvas'); cv.width = cv.height = r * 2;
  const g = cv.getContext('2d'), gr = g.createRadialGradient(r, r, 0, r, r, r);
  gr.addColorStop(0, 'rgba(2,4,14,0.55)'); gr.addColorStop(0.55, 'rgba(2,4,14,0.32)'); gr.addColorStop(1, 'rgba(2,4,14,0)');
  g.fillStyle = gr; g.fillRect(0, 0, r * 2, r * 2); SHADOW = cv; return cv;
}

// One flat dot with a soft shadow. s = scale. alpha optional.
export function dot(g, x, y, color, s = 1, { alpha = 1, shadow = true, r = FL.DOT } = {}) {
  g.save(); g.globalAlpha = alpha;
  if (shadow) { const sh = shadowSprite(), k = (r / FL.DOT) * s; g.drawImage(sh, x + 4 * k - 52 * k, y + 8 * k - 52 * k, 104 * k, 104 * k); }
  g.fillStyle = color; g.beginPath(); g.arc(x, y, r * s, 0, TAU); g.fill();
  g.restore();
}

// The fixation cross: paper, two bars 44 x 8, centred.
export function cross(g, cx, cy, s = 1, color = C.paper) {
  g.fillStyle = color; g.fillRect(cx - 22 * s, cy - 4 * s, 44 * s, 8 * s); g.fillRect(cx - 4 * s, cy - 22 * s, 8 * s, 44 * s);
}

// Draw the ring. o: { cx, cy, s, ang (yellow angle), flash (bool: cyan at the yellow angle), track, alpha }.
export function drawRing(g, { cx = FL.CX, cy = FL.CY, s = 1, ang = 0, flash = false, track = true, crossOn = true, alpha = 1, yellow = true } = {}) {
  g.save(); g.globalAlpha = alpha;
  if (track) { g.strokeStyle = 'rgba(244,241,234,0.10)'; g.lineWidth = 4 * s; g.beginPath(); g.arc(cx, cy, FL.R * s, 0, TAU); g.stroke(); }
  if (crossOn) cross(g, cx, cy, s);
  if (yellow) { const [x, y] = onRing(ang, FL.R * s, cx, cy); dot(g, x, y, C.sun, s, { alpha }); }
  if (flash) { const [x, y] = onRing(ang, FL.RF * s, cx, cy); dot(g, x, y, C.cyan, s, { alpha }); }
  g.restore();
}
