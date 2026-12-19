// Chapter 5 (Test 5 / 5): fold a paper 42 times (re-hook near 6:00).
// f1 a sheet folds twice (canvas), a zoomed side view stacks 1 -> 2 -> 4 layers, 0.1 MM bracket, FOLDS counter chip.
// f2 + hold5: 42 FOLDS: HOW THICK? with three option chips (pawn / house / mountain); thinkRing only in the hold.
// f3 the stack shoots off the top; space view, Earth to past the Moon, 400,000+ KM.
// f4 the growth ladder: a log camera that zooms out x1000 per step (mug, tall building, edge of space, the Moon).
// f5 YOUR GUT (straight, coral) vs DOUBLING (sun curve), the gap shaded. f6 studies over 50 YEARS, ABOUT 1 IN 3, the chart again.
// f7 2 4 8 16 on a squashed scale that crams into JUST "BIG"; the ladder again with THE LAST FEW FOLDS in coral.
import { C, el, svg, clamp, ease } from '/engine/js/core.js';
import { background, headline, label, keyPhrase, tag, card, thinkRing, Lobe, fx, stamp, figure, svgLayer, arrow, canvas2d } from '/engine/js/kit.js';
import { icon } from './lib/c_icons.js';

const PS = '#CFC9BC';
const io = ease.inOut;
const sm = (t, a, b) => io(clamp((t - a) / (b - a)));

// ---------------------------------------------------------------- canvas drawing helpers
function rrect(g, x, y, w, h, r) { r = Math.max(0, Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2)); g.beginPath(); g.roundRect(x, y, w, h, r); }

// the sheet (top view) folding: p1 = first fold (right half over the left), p2 = second fold (top half down)
function drawSheet(g, p1, p2, a) {
  const cx = 620, cy = 540, W = 560, H = 400;
  g.save(); g.globalAlpha = a;
  const e1 = io(clamp(p1)), e2 = io(clamp(p2));
  const ox = cx - W / 2 + (W / 4) * e1;
  const layers = 1 + (p1 >= 0.5 ? 1 : 0) + (p2 >= 0.5 ? 2 : 0);
  const th = 6 + layers * 3;
  const piece = (x, y, w, h, col) => {
    if (w < 0) { x += w; w = -w; } if (h < 0) { y += h; h = -h; }
    if (w < 0.5 || h < 0.5) return;
    g.fillStyle = 'rgba(3,5,16,.35)'; rrect(g, x + 10, y + th + 10, w, h, 6); g.fill();
    g.fillStyle = PS; rrect(g, x, y + th, w, h, 6); g.fill();
    g.fillStyle = col; rrect(g, x, y, w, h, 6); g.fill();
  };
  const front = (k) => { const v = Math.round(244 - 30 * k), u = Math.round(241 - 30 * k), w = Math.round(234 - 30 * k); return `rgb(${v},${u},${w})`; };
  if (p2 <= 0) {
    const top = cy - H / 2;
    piece(ox, top, W / 2, H, C.paper);
    const xc = ox + W / 2, w = (W / 2) * Math.cos(Math.PI * clamp(p1));
    if (w >= 0) piece(xc, top, w, H, front(1 - Math.cos(Math.PI * clamp(p1))));
    else piece(xc + w, top, -w, H, '#E6E0D3');
    if (p1 > 0.02) { g.strokeStyle = 'rgba(141,148,184,.8)'; g.lineWidth = 3; g.beginPath(); g.moveTo(xc, top + 8); g.lineTo(xc, top + H - 8); g.stroke(); }
  } else {
    const oy = cy - H / 2 + (H / 4) * e2, yc = oy + H / 2;
    piece(ox, yc, W / 2, H / 2, C.paper);
    const h = (H / 2) * Math.cos(Math.PI * clamp(p2));
    if (h >= 0) piece(ox, yc - h, W / 2, h, front(1 - Math.cos(Math.PI * clamp(p2))));
    else piece(ox, yc, W / 2, -h, '#E6E0D3');
    g.strokeStyle = 'rgba(141,148,184,.8)'; g.lineWidth = 3; g.beginPath(); g.moveTo(ox + 8, yc); g.lineTo(ox + W / 2 - 8, yc); g.stroke();
  }
  g.restore();
}

// zoomed side view: n layers (1, 2, 4), each new layer dropping in; bracket on the right
function drawStack(g, t, f1, f2, a) {
  const cx = 1330, base = 690, w = 380, h = 24, gap = 6;
  g.save(); g.globalAlpha = a;
  const drops = [[0, -1e9], [1, f1], [2, f2], [3, f2 + 0.06]];
  let top = base;
  for (const [k, at] of drops) {
    const p = clamp((t - at) / 0.35); if (p <= 0) continue;
    const y = base - (k + 1) * (h + gap) - (1 - io(p)) * 70;
    g.globalAlpha = a * p;
    g.fillStyle = 'rgba(3,5,16,.35)'; rrect(g, cx - w / 2 + 6, y + 8, w, h, 6); g.fill();
    g.fillStyle = PS; rrect(g, cx - w / 2, y + 5, w, h, 6); g.fill();
    g.fillStyle = C.paper; rrect(g, cx - w / 2, y, w, h - 5, 6); g.fill();
    if (p >= 1) top = Math.min(top, y);
  }
  g.globalAlpha = a;
  // bracket (cyan)
  const bx = cx + w / 2 + 34;
  g.strokeStyle = C.cyan; g.lineWidth = 6; g.lineCap = 'round';
  g.beginPath(); g.moveTo(bx - 14, top); g.lineTo(bx, top); g.lineTo(bx, base - gap + 4); g.lineTo(bx - 14, base - gap + 4); g.stroke();
  // table line
  g.fillStyle = 'rgba(244,241,234,.18)'; rrect(g, cx - w / 2 - 40, base + 4, w + 80, 6, 3); g.fill();
  g.restore();
}

// the log ladder: V = metres shown between the ground (y 900) and y 120; Hs = stack height in metres
const GROUND = 900, SPAN = 780;
function drawLadder(g, { V, Hs, a, mug = 0, bld = 0, edge = 0, moon = 1, hl = 0, moonK = 1 }) {
  if (a <= 0.001) return;
  const s = SPAN / V, Y = (h) => GROUND - h * s;
  g.save(); g.globalAlpha = a;
  // ground
  const gr = g.createLinearGradient(0, GROUND, 0, 1080); gr.addColorStop(0, 'rgba(28,37,80,.95)'); gr.addColorStop(1, 'rgba(10,15,36,.4)');
  g.fillStyle = gr; g.fillRect(0, GROUND, 1920, 180);
  g.fillStyle = 'rgba(244,241,234,.35)'; g.fillRect(0, GROUND - 2, 1920, 4);
  // edge of space: a wide arc band
  const ye = Y(1e5);
  if (edge > 0 && ye > 60 && ye < GROUND - 3) {
    g.save(); g.globalAlpha = a * edge;
    const R = 4200;
    const band = g.createLinearGradient(0, ye, 0, GROUND); band.addColorStop(0, 'rgba(61,220,255,.22)'); band.addColorStop(1, 'rgba(61,220,255,.03)');
    g.fillStyle = band; g.beginPath(); g.arc(960, ye + R, R, Math.PI * 1.3, Math.PI * 1.7); g.lineTo(1920, GROUND); g.lineTo(0, GROUND); g.closePath(); g.fill();
    g.strokeStyle = C.cyan; g.lineWidth = 5; g.beginPath(); g.arc(960, ye + R, R, Math.PI * 1.3, Math.PI * 1.7); g.stroke();
    g.restore();
  }
  // mug (10 cm tall, 8.5 cm wide), right of the stack
  const icx = 1040;
  if (mug > 0) {
    const hp = 0.1 * s, wp = 0.085 * s;
    g.save(); g.globalAlpha = a * mug;
    if (hp < 9) { g.fillStyle = 'rgba(244,241,234,.75)'; g.beginPath(); g.arc(icx + 8, GROUND - 6, 5, 0, 7); g.fill(); }
    else {
      const x = icx, y = GROUND - hp;
      g.fillStyle = 'rgba(3,5,16,.35)'; g.beginPath(); g.ellipse(x + wp / 2 + wp * 0.05, GROUND + 4, wp * 0.6, Math.max(3, hp * 0.04), 0, 0, 7); g.fill();
      g.strokeStyle = PS; g.lineWidth = Math.max(2, wp * 0.09); g.beginPath(); g.ellipse(x + wp, y + hp * 0.45, wp * 0.22, hp * 0.22, 0, -Math.PI / 2, Math.PI / 2); g.stroke();
      g.fillStyle = C.paper; rrect(g, x, y, wp, hp, wp * 0.08); g.fill();
      g.fillStyle = PS; rrect(g, x + wp * 0.62, y, wp * 0.38, hp, wp * 0.08); g.fill();
      g.fillStyle = C.coral; g.fillRect(x, y + hp * 0.3, wp, hp * 0.16);
      g.fillStyle = '#C93A31'; g.fillRect(x + wp * 0.62, y + hp * 0.3, wp * 0.38, hp * 0.16);
    }
    g.restore();
  }
  // tall building (100 m x 36 m)
  if (bld > 0) {
    const hp = 100 * s, wp = 36 * s;
    g.save(); g.globalAlpha = a * bld;
    if (hp < 9) { g.fillStyle = 'rgba(141,148,184,.9)'; g.beginPath(); g.arc(icx + 24, GROUND - 6, 5, 0, 7); g.fill(); }
    else {
      const x = icx, y = GROUND - hp;
      g.fillStyle = '#5A628C'; g.fillRect(x, y, wp, hp);
      g.fillStyle = '#464E78'; g.fillRect(x + wp * 0.62, y, wp * 0.38, hp);
      g.fillStyle = '#6E77A3'; g.fillRect(x + wp * 0.35, y - hp * 0.05, wp * 0.3, hp * 0.05);
      const cols = 4, rows = 18, cw = wp / (cols * 2 + 1), rh = hp / (rows * 2 + 1);
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        g.fillStyle = (r * 7 + c * 3) % 5 === 0 ? 'rgba(255,210,63,.85)' : 'rgba(10,15,36,.55)';
        g.fillRect(x + cw * (1 + c * 2), y + rh * (1 + r * 2), cw, rh);
      }
    }
    g.restore();
  }
  // the Moon (drawn as an icon, not to scale)
  const ym = Y(3.844e8);
  if (moon > 0 && ym > -120) {
    const r = 64 * moonK, mx = 1250;
    g.save(); g.globalAlpha = a * moon;
    g.fillStyle = C.paper; g.beginPath(); g.arc(mx, ym, r, 0, 7); g.fill();
    g.fillStyle = PS; g.beginPath(); g.arc(mx + r * 0.25, ym + r * 0.25, r * 0.78, -0.3, Math.PI * 0.8); g.arc(mx, ym, r, Math.PI * 0.8, -0.3, true); g.fill();
    g.fillStyle = 'rgba(141,148,184,.55)';
    for (const [dx, dy, rr] of [[-0.3, -0.25, 0.2], [0.25, 0.1, 0.14], [-0.1, 0.35, 0.11]]) { g.beginPath(); g.arc(mx + dx * r, ym + dy * r, rr * r, 0, 7); g.fill(); }
    g.restore();
  }
  // the stack (sun column), with the coral highlight of the last folds
  const top = Math.max(-20, Y(Hs)), cw = 34, cx = 960;
  if (GROUND - top > 0.5) {
    g.fillStyle = 'rgba(3,5,16,.35)'; g.fillRect(cx - cw / 2 + 8, top + 6, cw, GROUND - top - 6);
    g.fillStyle = C.sun; g.fillRect(cx - cw / 2, top, cw, GROUND - top);
    g.fillStyle = '#FFE38A'; g.fillRect(cx - cw / 2, top, 7, GROUND - top);
    if (hl > 0) {
      const y30 = Math.min(GROUND - 4, Y(1e5 * 1.07));
      g.save(); g.globalAlpha = a * hl;
      g.fillStyle = C.coral; g.fillRect(cx - cw / 2, top, cw, y30 - top);
      g.fillStyle = '#FF8F85'; g.fillRect(cx - cw / 2, top, 7, y30 - top);
      g.restore();
    }
  }
  g.restore();
}

// chart: straight "gut" lines vs the doubling curve. st: { a, curve, shade, dots, lines: [[slope, p], ...] }
function drawChart(g, G, st) {
  if (st.a <= 0.001) return;
  const { X0, X1, YB, YT } = G, Wd = X1 - X0, Hd = YB - YT;
  const k = 12, top = 0.92, cy = (u) => YB - Hd * (Math.pow(2, k * u) - 1) / (Math.pow(2, k * top) - 1);
  const cap = YT - 40;
  g.save(); g.globalAlpha = st.a;
  g.strokeStyle = 'rgba(244,241,234,.55)'; g.lineWidth = 6; g.lineCap = 'round';
  g.beginPath(); g.moveTo(X0, YT - 50); g.lineTo(X0, YB); g.lineTo(X1 + 60, YB); g.stroke();
  g.beginPath(); g.moveTo(X1 + 40, YB - 16); g.lineTo(X1 + 62, YB); g.lineTo(X1 + 40, YB + 16); g.stroke();
  // shaded gap between the first line and the curve
  if (st.shade > 0 && st.lines.length) {
    const sl = st.lines[0].s, uMax = st.shade;
    g.fillStyle = 'rgba(255,210,63,.16)'; g.beginPath();
    let first = true;
    for (let u = 0; u <= uMax + 1e-6; u += 0.005) { const y = Math.max(cap, cy(u)); const x = X0 + u * Wd; if (first) { g.moveTo(x, y); first = false; } else g.lineTo(x, y); }
    for (let u = uMax; u >= 0; u -= 0.005) g.lineTo(X0 + u * Wd, YB - sl * Hd * u);
    g.closePath(); g.fill();
  }
  for (const { s: sl, p } of st.lines) {
    if (p <= 0) continue;
    g.strokeStyle = C.coral; g.lineWidth = st.thin ? 7 : 10;
    g.beginPath(); g.moveTo(X0, YB); g.lineTo(X0 + Wd * p, YB - sl * Hd * p); g.stroke();
  }
  if (st.dots > 0 && st.lines.length) {
    const sl = st.lines[0].s;
    for (let i = 1; i <= 8; i++) {
      const q = clamp(st.dots - (i - 1)); if (q <= 0) break;
      const u = i / 8.6; g.fillStyle = C.coral; g.beginPath(); g.arc(X0 + u * Wd, YB - sl * Hd * u, 13 * io(q), 0, 7); g.fill();
    }
  }
  if (st.curve > 0) {
    g.strokeStyle = C.sun; g.lineWidth = 11; g.beginPath();
    for (let u = 0; u <= st.curve + 1e-6; u += 0.004) { const y = cy(u); if (y < cap) break; const x = X0 + u * Wd; if (u === 0) g.moveTo(x, y); else g.lineTo(x, y); }
    g.stroke();
  }
  g.restore();
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const stim = ctx.layer('stim', 8), world = ctx.layer('world', 10), ui = ctx.layer('ui', 20);
  for (const l of [stim, world, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const show = (n, at, d = 0.3) => tl.fromTo(n, { autoAlpha: 0 }, { autoAlpha: 1, duration: d, ease: 'none', immediateRender: false }, at);
  const hide = (n, at, d = 0.3) => tl.fromTo(n, { autoAlpha: 1 }, { autoAlpha: 0, duration: d, ease: 'none', immediateRender: false }, at);
  const fade = (st, at, to, d = 0.35) => tl.to(st, { a: to, duration: d, ease: 'none' }, at);

  const H5 = ctx.beat('hold5'), F2 = cue('f2'), F3 = cue('f3'), F4 = cue('f4'), F5 = cue('f5'), F6 = cue('f6'), F7 = cue('f7');

  // ------------------------------------------------------------ tag
  const tg = tag(ui, 'Test 5 / 5'); gsap.set(tg, { autoAlpha: 0 });
  show(tg, cue('f1') - 0.1, 0.4); hide(tg, H5.s - 0.35); show(tg, H5.e + 0.05, 0.4);

  // ------------------------------------------------------------ canvas states
  const { g } = canvas2d(stim);
  const SHEET = { a: 0, p1: 0, p2: 0 }, STK = { a: 0 };
  const SHOOT = { a: 0, p: 0 }, SPACE = { a: 0, line: 0 };
  const LAD = { a: 0, mug: 0, bld: 0, edge: 0, moon: 1 };
  const END = { a: 0, hl: 0, moonK: 1 };
  const GA = { X0: 300, X1: 1460, YB: 820, YT: 190 };
  const CA = { a: 0, curve: 0, shade: 0, dots: 0, lines: [{ s: 0.3, p: 0 }] };
  const GB = { X0: 620, X1: 1300, YB: 600, YT: 300 };
  const CB = { a: 0, curve: 0, shade: 0, dots: 0, thin: true, lines: [{ s: 0.22, p: 0 }, { s: 0.32, p: 0 }, { s: 0.42, p: 0 }] };
  const CC = { a: 0, curve: 0, shade: 0, dots: 0, lines: [{ s: 0.3, p: 0 }] };
  const SQ = { a: 0, n: 0, wall: 0 };

  // the log camera (f4): [start, duration, target]
  const TW = cue('f4:Twenty'), TH = cue('f4:Thirty'), T12 = cue('f4:twelve');
  const VST = [[TW - 0.55, 1.3, 160], [TH - 0.55, 1.3, 1.6e5], [T12 - 0.25, 1.7, 5.6e8]];
  const HST = [[cue('f4:grow') - 0.1, 1.1, 0.1], [TW - 0.5, 1.25, 100], [TH - 0.5, 1.25, 1e5], [T12 - 0.15, 1.7, 4.4e8]];
  const logPath = (t, v0, steps) => { let L = Math.log(v0), prev = L; for (const [t0, d, v] of steps) { const lv = Math.log(v); L += (lv - prev) * io(clamp((t - t0) / d)); prev = lv; } return Math.exp(L); };
  const camV = (t) => logPath(t, 0.16, VST), stackH = (t) => logPath(t, 0.0004, HST);

  const SQX = (k) => 260 + 1400 * (1 - Math.exp(-k / 8)) / (1 - Math.exp(-42 / 8));
  const NUMT = ['Two', 'four', 'eight', 'sixteen'].map((w) => cue('f7:' + w));
  const MARCH = cue('f7:Somewhere') - 0.1;

  ctx.onFrame((t) => {
    g.clearRect(0, 0, 1920, 1080);
    if (SHEET.a > 0.001) drawSheet(g, SHEET.p1, SHEET.p2, SHEET.a);
    if (STK.a > 0.001) drawStack(g, t, cue('f1:half') + 0.05, cue('f1:again') + 0.05, STK.a);
    if (SHOOT.a > 0.001) {
      const h = 40 * Math.pow(60, io(SHOOT.p));
      g.save(); g.globalAlpha = SHOOT.a;
      g.fillStyle = 'rgba(244,241,234,.18)'; g.fillRect(700, 900, 520, 6);
      g.fillStyle = PS; g.fillRect(810, 900 - h, 300, h);
      g.fillStyle = C.paper; g.fillRect(810, 900 - h, 230, h);
      g.fillStyle = 'rgba(141,148,184,.35)';
      for (let y = 900 - 12; y > 900 - h && y > -10; y -= 12) g.fillRect(810, y, 300, 2);
      g.restore();
    }
    if (SPACE.a > 0.001) {
      g.save(); g.globalAlpha = SPACE.a;
      const r = ctx.rng('stars'); g.fillStyle = 'rgba(244,241,234,.7)';
      for (let i = 0; i < 90; i++) { const x = r() * 1920, y = r() * 1000, s = 1 + r() * 2.5; g.globalAlpha = SPACE.a * (0.3 + 0.5 * r()); g.fillRect(x, y, s, s); }
      g.globalAlpha = SPACE.a;
      // Earth
      g.fillStyle = '#1C9CC4'; g.beginPath(); g.arc(300, 860, 190, 0, 7); g.fill();
      g.fillStyle = C.mint; g.beginPath(); g.ellipse(250, 780, 70, 45, -0.5, 0, 7); g.fill(); g.beginPath(); g.ellipse(390, 870, 50, 70, 0.3, 0, 7); g.fill();
      g.fillStyle = 'rgba(163,239,255,.5)'; g.beginPath(); g.arc(300, 860, 190, Math.PI * 1.05, Math.PI * 1.55); g.arc(300, 860, 172, Math.PI * 1.55, Math.PI * 1.05, true); g.fill();
      // Moon
      const mx = 1560, my = 300, mr = 70;
      g.fillStyle = C.paper; g.beginPath(); g.arc(mx, my, mr, 0, 7); g.fill();
      g.fillStyle = 'rgba(141,148,184,.55)';
      for (const [dx, dy, rr] of [[-0.3, -0.25, 0.2], [0.25, 0.1, 0.14], [-0.1, 0.35, 0.11]]) { g.beginPath(); g.arc(mx + dx * mr, my + dy * mr, rr * mr, 0, 7); g.fill(); }
      // the stack: a sun line from Earth past the Moon
      const x0 = 430, y0 = 730, x1 = 1720, y1 = 140, p = io(SPACE.line);
      if (p > 0) { g.strokeStyle = C.sun; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + (x1 - x0) * p, y0 + (y1 - y0) * p); g.stroke(); }
      g.restore();
    }
    if (LAD.a > 0.001) drawLadder(g, { V: camV(t), Hs: stackH(t), a: LAD.a, mug: LAD.mug, bld: LAD.bld, edge: LAD.edge, moon: LAD.moon });
    drawChart(g, GA, CA); drawChart(g, GB, CB); drawChart(g, GA, CC);
    if (SQ.a > 0.001) {
      g.save(); g.globalAlpha = SQ.a;
      g.fillStyle = 'rgba(244,241,234,.85)'; rrect(g, 240, 633, 1440, 14, 7); g.fill();
      for (let k = 1; k <= 42; k++) {
        const at = k <= 4 ? NUMT[k - 1] : MARCH + (k - 5) * 0.045;
        const q = clamp((t - at) / 0.2); if (q <= 0) continue;
        g.fillStyle = C.coral; const x = SQX(k), hh = (k <= 4 ? 64 : 48) * io(q);
        g.fillRect(x - (k <= 4 ? 5 : 3), 640 - hh / 2, k <= 4 ? 10 : 6, hh);
      }
      if (SQ.wall > 0) {
        const x0 = SQX(13) - 10, x1 = 1700, hh = 150 * io(SQ.wall);
        g.fillStyle = 'rgba(255,90,78,.92)'; rrect(g, x0, 640 - hh / 2, (x1 - x0), hh, 18); g.fill();
      }
      g.restore();
    }
    if (END.a > 0.001) drawLadder(g, { V: 5.6e8, Hs: 4.4e8, a: END.a, mug: 1, bld: 1, edge: 1, moon: 1, hl: END.hl, moonK: END.moonK });
  });

  // ------------------------------------------------------------ f1: the sheet
  const last = keyPhrase(world, 'The *last* one', { x: 960, y: 520, size: 120 });
  fx.in(tl, last, cue('f1:Test') + 0.1); fx.out(tl, last, cue('f1:sheet') - 0.4);
  fade(SHEET, cue('f1:sheet') - 0.2, 1, 0.35); ctx.sfx('swish', cue('f1:sheet') - 0.2, { gain: 0.4 });
  fade(STK, cue('f1:tenth') - 0.3, 1, 0.3);
  const side = label(world, 'SIDE VIEW', { x: 1330, y: 470, size: 48, color: C.cyan });
  fx.in(tl, side, cue('f1:tenth') - 0.3);
  const thick = [['0.1 MM', 'f1:tenth', 'f1:half'], ['2 LAYERS', 'f1:twice', 'f1:again'], ['4 LAYERS', 'f1:four', null]].map(([txt, a, b]) => {
    const n = label(world, txt, { x: 1330, y: 780, size: 56, color: C.cyan });
    fx.in(tl, n, cue(a) - 0.15); if (b) fx.out(tl, n, cue(b) - 0.05);
    return n;
  });
  tl.to(SHEET, { p1: 1, duration: 0.8, ease: 'none' }, cue('f1:Fold') - 0.05); ctx.sfx('swish', cue('f1:Fold'), { gain: 0.45 });
  tl.to(SHEET, { p2: 1, duration: 0.8, ease: 'none' }, cue('f1:again') - 0.25); ctx.sfx('swish', cue('f1:again') - 0.2, { gain: 0.45 });
  ctx.sfx('pop', cue('f1:half') + 0.4, { gain: 0.35 }); ctx.sfx('pop', cue('f1:again') + 0.4, { gain: 0.35, pitch: 3 });
  // FOLDS counter chip
  const fc = card(world, { x: 960, y: 200, w: 380, h: 100, fill: '#1C2550', rim: 'rgba(120,140,255,.35)', radius: 24 });
  const fcT = el('div', 't-mono', { position: 'absolute', left: 0, top: '20px', width: '380px', textAlign: 'center', fontSize: '56px', color: C.paper }, 'FOLDS: 0');
  fc.appendChild(fcT); fx.in(tl, fc, cue('f1:sheet') - 0.1);
  const n1 = cue('f1:Fold') + 0.4, n2 = cue('f1:again') + 0.15;
  ctx.onFrame((t) => { const s = 'FOLDS: ' + (t < n1 ? 0 : t < n2 ? 1 : 2); if (fcT.textContent !== s) fcT.textContent = s; });
  fx.pulse(tl, fc, n1 - 0.05, { scale: 1.08 }); fx.pulse(tl, fc, n2 - 0.05, { scale: 1.08 });
  for (const n of [fc, side, thick[2]]) fx.out(tl, n, F2 - 0.3);
  fade(STK, F2 - 0.3, 0, 0.3);
  tl.to(SHEET, { a: 0, duration: 0.3, ease: 'none' }, cue('f2:forty') - 0.45);

  // ------------------------------------------------------------ f2: 42 folds, how thick?
  const q = headline(world, '*42* folds: how thick?', { x: 960, y: 270, size: 140, width: 1700 });
  gsap.set(q.words, { autoAlpha: 0 });
  const wIn = (ws, at) => tl.fromTo(ws, { autoAlpha: 0, y: 40, scale: 0.8 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.34, ease: 'back.out(1.6)', stagger: 0.1, immediateRender: false }, at);
  wIn(q.words.slice(0, 2), cue('f2:forty') - 0.2); wIn(q.words.slice(2), cue('f2:How') - 0.15);
  ctx.sfx('whoosh', cue('f2:forty') - 0.25, { gain: 0.4 });
  const nob = stamp(world, 'Nobody can', { x: 960, y: 580, size: 110, color: C.coral, rotate: -6 });
  fx.stamp(tl, nob, cue('f2:Nobody') - 0.05); ctx.sfx('thud', cue('f2:Nobody') + 0.12, { gain: 0.45 });
  fx.out(tl, nob, cue('f2:How') - 0.35);
  const opt = (txt, x, ic) => {
    const c = card(world, { x, y: 640, w: 460, h: 320, fill: C.paper, radius: 30 });
    if (ic === 'pawn') figure(c, { x: 230, y: 118, size: 160, color: C.ink3 }); else icon(c, ic, { x: 230, y: 118, size: 170 });
    c.appendChild(el('div', 't-display', { position: 'absolute', left: 0, top: '238px', width: '460px', textAlign: 'center', fontSize: '56px', color: C.ink }, txt));
    return c;
  };
  const opts = [['TALLER THAN YOU', 'pawn', 'Taller'], ['A HOUSE', 'house', 'house'], ['A MOUNTAIN', 'mountain', 'mountain']].map(([txt, ic, w], i) => {
    const c = opt(txt, 960 + (i - 1) * 490, ic); fx.in(tl, c, cue('f2:' + w) - 0.15); ctx.sfx('pop', cue('f2:' + w) - 0.1, { pitch: i * 2, gain: 0.5 });
    return c;
  });
  opts.forEach((c, i) => fx.pulse(tl, c, cue('f2:Pick') + i * 0.12, { scale: 1.05 }));
  tl.to(opts, { opacity: 0.4, duration: 0.3, ease: 'none' }, H5.s);
  const ring = thinkRing(world, { x: 960, y: 880, r: 40, width: 10 }); gsap.set(ring, { autoAlpha: 0 });
  show(ring, H5.s - 0.1, 0.2); ring.run(tl, H5.s, H5.e - H5.s); hide(ring, H5.e, 0.2);
  ctx.sfx('rise', H5.e - 1.8, { gain: 0.3 });
  for (const n of [q, ...opts]) fx.out(tl, n, F3 - 0.3);

  // ------------------------------------------------------------ f3: off the top, past the Moon
  tl.fromTo(SHOOT, { a: 0, p: 0 }, { a: 1, duration: 0.2, ease: 'none', immediateRender: false }, F3 - 0.15);
  tl.to(SHOOT, { p: 1, duration: 1.0, ease: 'none' }, F3 - 0.05); ctx.sfx('rise', F3 - 0.1, { gain: 0.4 });
  tl.to(SHOOT, { a: 0, duration: 0.3, ease: 'none' }, F3 + 0.9);
  fade(SPACE, F3 + 0.95, 1, 0.4);
  tl.to(SPACE, { line: 1, duration: 1.3, ease: 'none' }, cue('f3:make') - 0.1); ctx.sfx('whoosh', cue('f3:make'), { gain: 0.4 });
  const km = headline(world, '*400,000+* km', { x: 1100, y: 760, size: 170, width: 1100 });
  fx.in(tl, km, cue('f3:four') - 0.15); ctx.sfx('ding', cue('f3:four') - 0.1, { gain: 0.45 });
  const pm = label(world, 'PAST THE MOON', { x: 1500, y: 420, size: 56, color: C.cyan });
  fx.in(tl, pm, cue('f3:Moon') - 0.2);
  fx.out(tl, km, F4 - 0.35); fx.out(tl, pm, F4 - 0.35); fade(SPACE, F4 - 0.35, 0, 0.3);

  // ------------------------------------------------------------ f4: the growth ladder (log camera)
  fade(LAD, F4 - 0.15, 1, 0.35);
  const watch = keyPhrase(world, 'Watch it *grow*', { x: 960, y: 200, size: 96 });
  fx.in(tl, watch, F4 - 0.05); fx.out(tl, watch, cue('f4:Ten') - 0.3);
  // labels that ride the camera: [line1, line2, height m, in1, in2, out]
  const mkL = (l1, l2, h, in1, in2, out, c2 = C.sun) => {
    const box = el('div', 'abs', { left: '330px', top: 0, width: '560px', height: '0px' }); world.appendChild(box);
    const a = el('div', 't-display', { position: 'absolute', right: 0, top: '-196px', fontSize: '84px', color: C.paper, whiteSpace: 'nowrap' }, l1);
    const b = el('div', 't-display', { position: 'absolute', right: 0, top: '-108px', fontSize: '100px', color: c2, whiteSpace: 'nowrap' }, l2);
    box.append(a, b); gsap.set([a, b], { autoAlpha: 0 });
    fx.in(tl, a, in1); fx.in(tl, b, in2); fx.out(tl, a, out); fx.out(tl, b, out);
    ctx.onFrame((t) => { const y = GROUND - SPAN * h / camV(t); box.style.transform = `translate(0px, ${clamp(y, 290, 860).toFixed(1)}px)`; });
    return box;
  };
  mkL('10 FOLDS', '≈ 10 CM', 0.1, cue('f4:Ten') - 0.15, cue('f4:ten#2') - 0.15, TW - 0.6);
  tl.to(LAD, { mug: 1, duration: 0.3 }, cue('f4:mug') - 0.35); ctx.sfx('pop', cue('f4:mug') - 0.3, { gain: 0.4 });
  mkL('20 FOLDS', '≈ 100 M', 100, TW - 0.1, cue('f4:hundred') - 0.15, TH - 0.6);
  tl.to(LAD, { bld: 1, duration: 0.3 }, cue('f4:tall') - 0.3); ctx.sfx('pop', cue('f4:tall') - 0.25, { gain: 0.4, pitch: 2 });
  mkL('30 FOLDS', '≈ 100 KM', 1e5, TH - 0.1, cue('f4:hundred#2') - 0.15, T12 - 0.4);
  tl.to(LAD, { edge: 1, duration: 0.4 }, cue('f4:edge') - 0.3);
  const eos = label(world, 'EDGE OF SPACE', { x: 1460, y: 350, size: 56, color: C.cyan });
  fx.in(tl, eos, cue('f4:edge') - 0.2); fx.out(tl, eos, T12 - 0.4);
  mkL('12 MORE FOLDS', '= 42 FOLDS', 3.844e8, T12 - 0.1, cue('f4:Moon') - 0.2, F5 - 0.35);
  for (const [w, p] of [['f4:Twenty', 0], ['f4:Thirty', 2], ['f4:twelve', 4]]) ctx.sfx('whoosh', cue(w) - 0.5, { gain: 0.4, pitch: p });
  ctx.sfx('ding', cue('f4:Moon'), { gain: 0.45 });
  fade(LAD, F5 - 0.35, 0, 0.3);

  // ------------------------------------------------------------ f5: your gut adds, doubling doubles
  fade(CA, F5 - 0.1, 1, 0.35);
  const lab = (txt, x, y, color, size = 64, cls = 't-display') => label(world, txt, { x, y, size, color, cls });
  const fA = lab('FOLDS', 1440, 880, C.cyan, 52, 't-body');
  fx.in(tl, fA, F5);
  const house = icon(world, 'house', { x: GA.X0 + 0.42 * (GA.X1 - GA.X0), y: GA.YB - 0.3 * 0.42 * (GA.YB - GA.YT) - 58, size: 120 });
  const mtn = icon(world, 'mountain', { x: GA.X0 + 0.88 * (GA.X1 - GA.X0), y: GA.YB - 0.3 * 0.88 * (GA.YB - GA.YT) - 70, size: 150 });
  fx.in(tl, house, cue('f5:house') - 0.15); fx.in(tl, mtn, cue('f5:mountain') - 0.15);
  ctx.sfx('pop', cue('f5:house') - 0.1, { gain: 0.4 }); ctx.sfx('pop', cue('f5:mountain') - 0.1, { gain: 0.4, pitch: 3 });
  tl.to(CA.lines[0], { p: 1, duration: 0.8, ease: 'power2.inOut' }, cue('f5:adding') - 0.3);
  const gutA = lab('YOUR GUT', 1660, GA.YB - 0.3 * (GA.YB - GA.YT) - 10, C.coral);
  fx.in(tl, gutA, cue('f5:adding') + 0.3);
  tl.to(CA, { dots: 8, duration: 1.4, ease: 'none' }, cue('f5:little') - 0.1);
  for (let i = 0; i < 8; i += 2) ctx.sfx('tick', cue('f5:little') - 0.1 + i * 0.175, { gain: 0.25, pitch: i });
  tl.to(CA, { curve: 0.93, duration: 1.0, ease: 'power2.in' }, cue('f5:doubles') - 0.3); ctx.sfx('rise', cue('f5:doubles') - 0.3, { gain: 0.35 });
  const dblA = lab('DOUBLING', 1110, 240, C.sun);
  fx.in(tl, dblA, cue('f5:doubles') + 0.5);
  tl.to([house, mtn], { opacity: 0.35, duration: 0.3 }, cue('f5:doubles'));
  tl.to(CA, { shade: 0.93, duration: 0.8, ease: 'power2.inOut' }, cue('f5:everything') + 0.2);
  for (const n of [fA, house, mtn, gutA, dblA]) fx.out(tl, n, F6 - 0.3);
  fade(CA, F6 - 0.3, 0, 0.3);

  // ------------------------------------------------------------ f6: fifty years of guessing too low
  const tlS = svgLayer(world);
  const yrs = arrow(tlS, 620, 190, 1300, 190, { color: C.cyan, width: 8, bend: 0 }); gsap.set(yrs.head, { autoAlpha: 0 });
  fx.draw(tl, yrs.path, cue('f6:fifty') - 0.2, 0.6); tl.to(yrs.head, { autoAlpha: 1, duration: 0.1 }, cue('f6:fifty') + 0.35);
  const y50 = label(world, '50 YEARS', { x: 960, y: 138, size: 56, color: C.cyan });
  fx.in(tl, y50, cue('f6:fifty') - 0.1);
  const pawns = Array.from({ length: 9 }, (_, i) => {
    const p = figure(world, { x: 960 + (i - 4) * 170, y: 790, size: 130, color: C.paper });
    fx.in(tl, p, cue('f6:studies') - 0.15 + i * 0.06, { dur: 0.3 }); return p;
  });
  ctx.sfx('pop', cue('f6:studies') - 0.1, { gain: 0.35 });
  fade(CB, cue('f6:continue') - 0.2, 1, 0.3);
  tl.to(CB, { curve: 0.93, duration: 0.9, ease: 'power2.in' }, cue('f6:grow') - 0.2);
  CB.lines.forEach((ln, i) => tl.to(ln, { p: 1, duration: 0.5, ease: 'power2.out' }, cue('f6:guess') - 0.2 + i * 0.3));
  const low = label(world, 'FAR TOO LOW', { x: 1570, y: 545, size: 52, color: C.coral, cls: 't-body' });
  fx.in(tl, low, cue('f6:low') - 0.2);
  fade(CB, cue('f6:In') - 0.35, 0, 0.3);
  for (const n of [y50, low]) fx.out(tl, n, cue('f6:In') - 0.35); tl.to(tlS, { autoAlpha: 0, duration: 0.25 }, cue('f6:In') - 0.35);
  pawns.forEach((p, i) => tl.to(p, { y: 600, scale: 1.25, duration: 0.6, ease: 'power3.inOut' }, cue('f6:In') - 0.1 + i * 0.03));
  const surv = label(world, 'ONE LARGE SURVEY', { x: 960, y: 260, size: 56, color: C.cyan });
  fx.in(tl, surv, cue('f6:survey') - 0.2);
  const third = headline(world, 'About _1_ _in_ _3_', { x: 960, y: 850, size: 110, width: 1200 });
  fx.words(tl, third, cue('f6:about#2') - 0.1, { stagger: 0.08 });
  [1, 4, 7].forEach((i, j) => {
    const parts = [...pawns[i].querySelectorAll('path, circle')];
    tl.to(parts, { attr: { fill: C.coral }, duration: 0.25 }, cue('f6:third') - 0.1 + j * 0.12);
  });
  ctx.sfx('pop', cue('f6:third') - 0.05, { gain: 0.4, pitch: 4 });
  // "the same amount each step": a small even staircase over each coral pawn
  const stepS = svgLayer(world); const stairs = [];
  [1, 4, 7].forEach((i) => {
    const x = 960 + (i - 4) * 170, y = 430;
    const d = `M${x - 60} ${y + 30} l40 0 l0 -20 l40 0 l0 -20 l40 0 l0 -20`;
    const pth = svg('path', { d, fill: 'none', stroke: C.coral, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    stepS.appendChild(pth); stairs.push(pth);
  });
  stairs.forEach((p, j) => fx.draw(tl, p, cue('f6:same') - 0.3 + j * 0.1, 0.5));
  for (const n of [surv, third, ...pawns]) fx.out(tl, n, (cue('f6:straight') - 0.15) - 0.3);
  tl.to(stepS, { autoAlpha: 0, duration: 0.22 }, (cue('f6:straight') - 0.15) - 0.3);
  // the chart again
  fade(CC, (cue('f6:straight') - 0.15) - 0.1, 1, 0.3);
  tl.to(CC.lines[0], { p: 1, duration: 0.7, ease: 'power2.inOut' }, cue('f6:straight') - 0.15);
  const gutC = lab('YOUR GUT', 1660, GA.YB - 0.3 * (GA.YB - GA.YT) - 10, C.coral); fx.in(tl, gutC, cue('f6:line') - 0.1);
  tl.to(CC, { curve: 0.93, duration: 0.9, ease: 'power2.in' }, cue('f6:curves') - 0.4); ctx.sfx('rise', cue('f6:curves') - 0.4, { gain: 0.3 });
  const dblC = lab('DOUBLING', 1110, 240, C.sun); fx.in(tl, dblC, cue('f6:up') + 0.05);
  const fC = lab('FOLDS', 1440, 880, C.cyan, 52, 't-body'); fx.in(tl, fC, (cue('f6:straight') - 0.15));
  for (const n of [gutC, dblC, fC]) fx.out(tl, n, F7 - 0.3);
  fade(CC, F7 - 0.3, 0, 0.3);

  // ------------------------------------------------------------ f7: doubling meets the squashed scale
  fade(SQ, F7 - 0.05, 1, 0.3);
  const kp1 = keyPhrase(world, 'Your _squashed_ scale', { x: 960, y: 860, size: 92 });
  fx.in(tl, kp1, cue('f7:squashed') - 0.15); fx.out(tl, kp1, cue('f7:your#2') - 0.3);
  ['2', '4', '8', '16'].forEach((n, i) => {
    const nd = label(world, n, { x: 420 + i * 240, y: 360, size: 150, color: C.sun, cls: 't-display' });
    fx.in(tl, nd, NUMT[i] - 0.12); ctx.sfx('pop', NUMT[i] - 0.08, { pitch: i * 2, gain: 0.45 });
    fx.out(tl, nd, cue('f7:And#2') - 0.3);
  });
  const kp2 = keyPhrase(world, 'Your gut *follows*', { x: 960, y: 860, size: 92 });
  fx.in(tl, kp2, cue('f7:your#2') - 0.1); fx.out(tl, kp2, MARCH - 0.1);
  tl.to(SQ, { wall: 1, duration: 0.5, ease: 'back.out(1.4)' }, cue('f7:big') - 0.4);
  const big = label(world, 'JUST "BIG"', { x: 1470, y: 470, size: 120, color: C.coral, cls: 't-display' });
  fx.in(tl, big, cue('f7:big') - 0.15); ctx.sfx('thud', cue('f7:big'), { gain: 0.45 });
  fx.out(tl, big, cue('f7:And#2') - 0.3);
  fade(SQ, cue('f7:And#2') - 0.3, 0, 0.3);
  // the ladder again: the last few folds
  fade(END, cue('f7:And#2') - 0.1, 1, 0.35);
  tl.to(END, { hl: 1, duration: 0.4, ease: 'none' }, cue('f7:last') - 0.1);
  const brS = svgLayer(world);
  const br = svg('path', { d: `M905 ${GROUND - 6} L885 ${GROUND - 6} L885 290 L905 290`, fill: 'none', stroke: C.coral, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  brS.appendChild(br); fx.draw(tl, br, cue('f7:last') - 0.1, 0.5);
  const lf = headline(world, 'The last\nfew folds', { x: 600, y: 560, size: 110, width: 520, align: 'right', color: C.coral });
  fx.words(tl, lf, cue('f7:last') - 0.1, { stagger: 0.08 });
  tl.to(END, { moonK: 1.15, duration: 0.2, ease: 'power2.out', yoyo: true, repeat: 1 }, cue('f7:Moon') - 0.1);
  const lobe = Lobe(world, { x: 1640, y: 790, size: 170 }); lobe.idle(ctx, { amp: 5 }); lobe.look(-0.9, -0.6);
  fx.in(tl, lobe, cue('f7:feel') - 0.2); lobe.squint(tl, cue('f7:nothing') - 0.1, 0.8, 0.45);
}
