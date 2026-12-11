// c4_jump helpers: a small flat landscape (pre-rendered) and its horizontal smear (pre-rendered motion streaks).
import { C } from '/engine/js/core.js';

function drawScene(g, w, h) {
  g.fillStyle = '#26306A'; g.fillRect(0, 0, w, h);
  g.fillStyle = C.sun; g.beginPath(); g.arc(w * 0.76, h * 0.3, h * 0.13, 0, 6.2832); g.fill();
  g.fillStyle = '#3A4A8C'; g.beginPath(); g.moveTo(0, h * 0.72); g.quadraticCurveTo(w * 0.28, h * 0.42, w * 0.6, h * 0.7); g.lineTo(w, h * 0.62); g.lineTo(w, h); g.lineTo(0, h); g.fill();
  g.fillStyle = '#1C9CC4'; g.beginPath(); g.moveTo(0, h * 0.86); g.quadraticCurveTo(w * 0.5, h * 0.66, w, h * 0.84); g.lineTo(w, h); g.lineTo(0, h); g.fill();
  // house
  g.fillStyle = C.paper; g.fillRect(w * 0.2, h * 0.5, w * 0.16, h * 0.24);
  g.fillStyle = C.coral; g.beginPath(); g.moveTo(w * 0.18, h * 0.51); g.lineTo(w * 0.28, h * 0.36); g.lineTo(w * 0.38, h * 0.51); g.fill();
  g.fillStyle = '#26306A'; g.fillRect(w * 0.255, h * 0.6, w * 0.05, h * 0.14);
  // tree
  g.fillStyle = '#8B7BFF'; g.beginPath(); g.arc(w * 0.52, h * 0.5, h * 0.1, 0, 6.2832); g.fill();
  g.fillStyle = '#CFC9BC'; g.fillRect(w * 0.51, h * 0.56, w * 0.02, h * 0.14);
}

// Returns { clean, smear } canvases of w x h.
export function sceneCanvases(w, h, smearPx = 300) {
  const clean = document.createElement('canvas'); clean.width = w; clean.height = h; drawScene(clean.getContext('2d'), w, h);
  // wide source so the smear has picture to pull in from the sides
  const wide = document.createElement('canvas'); wide.width = w + smearPx * 2; wide.height = h;
  const wg = wide.getContext('2d');
  wg.drawImage(clean, smearPx, 0);
  wg.save(); wg.translate(smearPx, 0); wg.scale(-1, 1); wg.drawImage(clean, 0, 0); wg.restore();
  wg.save(); wg.translate(smearPx + w * 2, 0); wg.scale(-1, 1); wg.drawImage(clean, 0, 0); wg.restore();
  const smear = document.createElement('canvas'); smear.width = w; smear.height = h; const sg = smear.getContext('2d');
  // exact horizontal box blur (width 2 * 0.9 * smearPx) computed in floats with prefix sums
  const src = wg.getImageData(0, 0, wide.width, h).data, out = sg.createImageData(w, h), o = out.data;
  const half = Math.round(smearPx * 0.9), WW = wide.width, pre = new Float64Array((WW + 1) * 3);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < WW; x++) for (let c = 0; c < 3; c++) pre[(x + 1) * 3 + c] = pre[x * 3 + c] + src[(y * WW + x) * 4 + c];
    for (let x = 0; x < w; x++) {
      const x0 = x + smearPx - half, x1 = x + smearPx + half + 1, n = x1 - x0, k = (y * w + x) * 4;
      for (let c = 0; c < 3; c++) o[k + c] = (pre[x1 * 3 + c] - pre[x0 * 3 + c]) / n;
      o[k + 3] = 255;
    }
  }
  sg.putImageData(out, 0, 0);
  return { clean, smear };
}
