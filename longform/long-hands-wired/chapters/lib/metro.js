// The metronome and the flat hands, shared by c1_wipers, c6_bridge and the thumbnail (long-hands-wired/BRIEF.md,
// "Shared stimulus: the metronome"). Everything here is a pure function of time: a phase schedule is built once
// from cue times, then phi(t) is evaluated analytically (constant frequency -> linear phase, linear frequency ramp ->
// quadratic phase). The dot sits at x = cx - A cos(phi): phi = 0 is the LEFT end, phi = pi the right end.
import { C } from '/engine/js/core.js';

export const M = { CX: 960, CY: 470, A: 400, DOT: 40, TILT: 22 };
const TAU = Math.PI * 2, DEG = Math.PI / 180;

// ---------------------------------------------------------------- phase schedule
// const S = schedule(tStart).to(0.8, tStart).hold(t1).to(2.8, t2).hold(t3).stopLeft(t3);
// to(f1, t1): frequency changes linearly from the current one to f1 by t1 (equal times = a jump, only from rest).
export function schedule(t0, phi0 = 0) {
  const segs = [];
  let tE = t0, fE = 0, pE = phi0;
  const S = {
    segs,
    get end() { return tE; }, get freq() { return fE; }, get phase() { return pE; },
    to(f1, t1) {
      if (t1 <= tE + 1e-6) { fE = f1; return S; }
      const T = t1 - tE, f0 = fE;
      segs.push({ t0: tE, t1, f0, f1, p0: pE });
      pE += TAU * (f0 * T + ((f1 - f0) * T) / 2); tE = t1; fE = f1;
      return S;
    },
    hold(t1) { return S.to(fE, t1); },
    // Keep the current frequency until the phase is `lead` radians short of (2k pi + at), then slow linearly to rest
    // exactly there (at = 0: the dot stops on the left end). Deceleration lasts lead / (pi f) s (0.57 s at 2.8 Hz).
    stopAt(tFrom, { lead = 1.6 * Math.PI, at = 0 } = {}) {
      S.hold(tFrom);
      if (fE <= 0) return S;
      const target = at - lead, d = (((target - pE) % TAU) + TAU) % TAU;
      S.hold(tE + d / (TAU * fE));
      return S.to(0, tE + lead / (Math.PI * fE));
    },
    phi(t) {
      if (!segs.length || t <= segs[0].t0) return phi0;
      for (const s of segs) if (t < s.t1) { const u = t - s.t0, T = s.t1 - s.t0; return s.p0 + TAU * (s.f0 * u + ((s.f1 - s.f0) * u * u) / (2 * T)); }
      return pE;
    },
    // Times at which phi = k pi (the ends of the swing), k > phi0 / pi. Bisection on the monotone phase.
    ends({ from = -Infinity, to = Infinity } = {}) {
      const out = [];
      if (!segs.length) return out;
      const ta = segs[0].t0;
      for (let k = Math.floor(phi0 / Math.PI + 1e-9) + 1; k * Math.PI <= pE + 1e-7; k++) {
        let lo = ta, hi = tE; const goal = k * Math.PI - 1e-7;
        for (let i = 0; i < 50; i++) { const mid = (lo + hi) / 2; if (S.phi(mid) >= goal) hi = mid; else lo = mid; }
        if (hi >= from && hi <= to) out.push({ t: hi, k });
      }
      return out;
    },
  };
  return S;
}

// Register a tick at every end of the swing (sound only; nothing on screen flashes).
export function ticks(ctx, S, { gain = 0.35, from, to, pitch = [3, 0] } = {}) {
  for (const { t, k } of S.ends({ from, to })) ctx.sfx('tick', t, { gain, pitch: pitch[k % 2] });
}

export const dotX = (phi, cx = M.CX, A = M.A) => cx - A * Math.cos(phi);
export const swing = (phi) => -Math.cos(phi);            // -1 (left end) .. +1 (right end)

// ---------------------------------------------------------------- sprites (pre-rendered once; no canvas filters)
let SH = null;
function shadowSprite() {
  if (SH) return SH;
  const r = 64, cv = document.createElement('canvas'); cv.width = cv.height = r * 2;
  const g = cv.getContext('2d'), gr = g.createRadialGradient(r, r, 0, r, r, r);
  gr.addColorStop(0, 'rgba(2,4,14,0.6)'); gr.addColorStop(0.5, 'rgba(2,4,14,0.34)'); gr.addColorStop(1, 'rgba(2,4,14,0)');
  g.fillStyle = gr; g.fillRect(0, 0, r * 2, r * 2); SH = cv; return cv;
}
export function softShadow(g, x, y, rx, ry, alpha = 1) {
  g.save(); g.globalAlpha *= alpha; g.drawImage(shadowSprite(), x - rx, y - ry, rx * 2, ry * 2); g.restore();
}

// ---------------------------------------------------------------- track and dot
export function drawTrack(g, { cx = M.CX, cy = M.CY, A = M.A, s = 1, alpha = 1 } = {}) {
  if (alpha <= 0) return;
  g.save(); g.globalAlpha *= alpha;
  g.strokeStyle = 'rgba(244,241,234,0.12)'; g.lineWidth = 6 * s; g.lineCap = 'round';
  g.beginPath(); g.moveTo(cx - A, cy); g.lineTo(cx + A, cy); g.stroke();
  g.fillStyle = 'rgba(244,241,234,0.22)';
  for (const x of [cx - A, cx + A]) { g.beginPath(); g.roundRect(x - 4 * s, cy - 18 * s, 8 * s, 36 * s, 4 * s); g.fill(); }
  g.restore();
}
export function drawDot(g, x, y, { s = 1, r = M.DOT, alpha = 1, color = C.sun } = {}) {
  if (alpha <= 0) return;
  g.save(); g.globalAlpha *= alpha;
  softShadow(g, x + 5 * s, y + 12 * s, r * 1.45 * s, r * 1.45 * s, 0.9);
  g.fillStyle = color; g.beginPath(); g.arc(x, y, r * s, 0, TAU); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.28)'; g.beginPath(); g.arc(x - r * 0.32 * s, y - r * 0.34 * s, r * 0.28 * s, 0, TAU); g.fill();
  g.restore();
}

// ---------------------------------------------------------------- the flat hand (seen from the back, index finger up)
// (x, y) = palm centre. side 'L' (the viewer's left hand: index on its right) or 'R'. rot = finger tilt in degrees
// (+ = tip to the right). The forearm runs down out of the frame. Paper with shade bottom-right, soft contact shadow.
const PAPER = C.paper, SHADE = '#CFC9BC';
export const FINGER = { bx: 52, by: -74, len: 232, w: 54 };   // index base (hand px, L orientation) and size
function capsule(g, x1, y1, x2, y2, w) {
  g.lineCap = 'round'; g.lineWidth = w; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
}
export function drawHand(g, x, y, { s = 1, rot = 0, side = 'L', alpha = 1, shadow = true } = {}) {
  if (alpha <= 0) return;
  const m = side === 'L' ? 1 : -1, F = FINGER;
  g.save(); g.globalAlpha *= alpha;
  if (shadow) softShadow(g, x + 22 * s, y + 10 * s, 190 * s, 250 * s, 0.75);
  g.translate(x, y); g.scale(s, s); g.rotate(rot * DEG * 0.1);
  const parts = (dx, dy, col) => {
    g.save(); g.translate(dx, dy); g.fillStyle = col; g.strokeStyle = col;
    g.beginPath(); g.roundRect(-58, 30, 116, 460, 50); g.fill();                    // forearm
    g.beginPath(); g.roundRect(-90, -80, 180, 176, 46); g.fill();                   // palm (back of the hand)
    g.save(); g.translate(m * 92, -6); g.rotate(m * -0.32); g.beginPath(); g.ellipse(0, 0, 27, 50, 0, 0, TAU); g.fill(); g.restore();   // thumb
    g.restore();
  };
  parts(7, 7, SHADE); parts(0, 0, PAPER);
  // folded fingers (knuckles): shade crescent under each
  for (const [kx, ky, r] of [[8, -80, 27], [-34, -78, 26], [-70, -68, 22]]) {
    g.fillStyle = SHADE; g.beginPath(); g.arc(m * kx + 5, ky + 6, r, 0, TAU); g.fill();
    g.fillStyle = PAPER; g.beginPath(); g.arc(m * kx, ky, r, 0, TAU); g.fill();
  }
  // index finger, rotating at its knuckle
  g.save(); g.translate(m * F.bx, F.by); g.rotate(rot * DEG * 0.9);
  g.strokeStyle = SHADE; capsule(g, 6, 8, 6, -F.len + F.w / 2 + 8, F.w);
  g.strokeStyle = PAPER; capsule(g, 0, 0, 0, -F.len + F.w / 2, F.w);
  g.strokeStyle = 'rgba(207,201,188,0.9)'; g.lineWidth = 4;                          // two soft joint creases
  for (const yy of [-82, -150]) { g.beginPath(); g.moveTo(-12, yy); g.quadraticCurveTo(0, yy + 5, 12, yy); g.stroke(); }
  g.restore();
  g.restore();
}
// The fingertip's path: an arc around the knuckle with arrowheads at both ends (motion arcs).
export function drawSwingArc(g, x, y, { s = 1, side = 'L', alpha = 1, color = C.coral, span = 26, width = 9 } = {}) {
  if (alpha <= 0) return;
  const m = side === 'L' ? 1 : -1, F = FINGER, R = F.len + 46;
  g.save(); g.globalAlpha *= alpha; g.translate(x + m * F.bx * s, y + F.by * s); g.scale(s, s);
  g.strokeStyle = color; g.fillStyle = color; g.lineWidth = width; g.lineCap = 'round';
  const a1 = -Math.PI / 2 - span * DEG, a2 = -Math.PI / 2 + span * DEG;
  g.beginPath(); g.arc(0, 0, R, a1 + 0.05, a2 - 0.05); g.stroke();
  for (const [a, dir] of [[a1, -1], [a2, 1]]) {
    const hx = R * Math.cos(a), hy = R * Math.sin(a), tx = -Math.sin(a) * dir, ty = Math.cos(a) * dir, nx = Math.cos(a), ny = Math.sin(a), L = 26;
    g.beginPath(); g.moveTo(hx + tx * L * 0.7, hy + ty * L * 0.7); g.lineTo(hx - tx * L * 0.5 + nx * L * 0.62, hy - ty * L * 0.5 + ny * L * 0.62); g.lineTo(hx - tx * L * 0.5 - nx * L * 0.62, hy - ty * L * 0.5 - ny * L * 0.62); g.fill();
  }
  g.restore();
}

// Finger tilts for one phase: mode 0 = parallel (both follow the dot), shift = extra phase of the right hand
// (pi = mirror: both in, both out). amp scales the tilt (0 = upright).
export function tilts(phi, { shift = 0, amp = 1 } = {}) {
  return [M.TILT * amp * swing(phi), -M.TILT * amp * swing(phi + shift + Math.PI) ];
}
export const smooth = (t, a, b) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
