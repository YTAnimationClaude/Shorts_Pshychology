// Chapter 6 (Color 5 / 6): the green dot (a lilac-chaser style ring).
// A light-gray panel fades in, twelve soft lilac discs on a ring, one missing at a time, the gap stepping clockwise
// every 0.125 s (a pure function of time). Stare with nothing else moving. Then the ring freezes and two pickers show
// gray in the gap and lilac on a disc (no green anywhere); the panel fades out. Why: each gap leaves a green
// afterimage (drawn only inside a diagram marked "WHAT YOUR EYE ADDS"), the ghosts are stitched into one dot; the pink
// fades because nothing changes (a signal trace that dies away); Troxler 1804 and the tiny jumps of a staring eye.
import { C, el, svg, clamp, rng } from '/engine/js/core.js';
import { background, label, keyPhrase, tag, card, Lobe, fx, svgLayer, figure, canvas2d } from '/engine/js/kit.js';

// ---------------------------------------------------------------- stimulus constants (brief + research/05 section 2)
const GRAY = [180, 180, 180];            // #B4B4B4
const LILAC = [216, 143, 216];           // #D88FD8
const EYE_ADDS = [144, 217, 144];        // gray minus (lilac - gray): only ever drawn inside the labelled diagram
const CX = 960, CY = 540, RING = 400, N = 12, STEP = 0.125;
const DISC_R = 50, SIGMA = 20;           // 100 px core, Gaussian edge
const css = (c) => `rgb(${c[0]},${c[1]},${c[2]})`;
const hex = (c) => '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();

// Radial profile of a disc of radius R blurred by a Gaussian of sigma s, normalised so the centre is exactly 1.
function discProfile(R, s) {
  const step = 0.5, maxD = R + 3.2 * s, out = [];
  const cells = [];
  for (let y = -R + 0.5; y < R; y += 1) for (let x = -R + 0.5; x < R; x += 1) if (x * x + y * y <= R * R) cells.push([x, y]);
  const k = 1 / (2 * s * s);
  for (let d = 0; d <= maxD + step; d += step) {
    let sum = 0;
    for (const [x, y] of cells) { const dx = x - d; sum += Math.exp(-(dx * dx + y * y) * k); }
    out.push(sum);
  }
  const f0 = out[0];
  return { step, maxD, v: out.map((x) => x / f0) };
}
// Pre-render ONE soft disc of a colour to a canvas (alpha from the profile, static ordered dither against banding).
function softDisc(color, scale = 1, prof) {
  const R = DISC_R * scale, ext = Math.ceil((DISC_R + 3.2 * SIGMA) * scale) + 1, S = ext * 2;
  const cv = document.createElement('canvas'); cv.width = S; cv.height = S;
  const g = cv.getContext('2d'); const img = g.createImageData(S, S); const d = img.data;
  const B = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const r = Math.hypot(x + 0.5 - ext, y + 0.5 - ext) / scale;
    const i = r / prof.step, i0 = Math.floor(i);
    let a = i0 + 1 < prof.v.length ? prof.v[i0] + (prof.v[i0 + 1] - prof.v[i0]) * (i - i0) : 0;
    a = clamp(a);
    let a8 = a * 255;
    if (a < 0.985) a8 = Math.floor(a8 + (B[y & 3][x & 3] + 0.5) / 16); else a8 = 255;
    const o = (y * S + x) * 4;
    d[o] = color[0]; d[o + 1] = color[1]; d[o + 2] = color[2]; d[o + 3] = clamp(a8, 0, 255);
  }
  g.putImageData(img, 0, 0);
  cv.ext = ext; return cv;
}
const discPos = (i, cx = CX, cy = CY, r = RING) => { const a = (i * Math.PI * 2) / N; return [cx + r * Math.sin(a), cy - r * Math.cos(a)]; };

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { fixed: 0 });
  const world = ctx.layer('world', 10), stim = ctx.layer('stim', 30), ui = ctx.layer('ui', 40);
  for (const l of [world, stim, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);

  const prof = discProfile(DISC_R, SIGMA);
  const lilac = softDisc(LILAC, 1, prof);
  const lilacS = softDisc(LILAC, 0.5, prof), ghostS = softDisc(EYE_ADDS, 0.5, prof), lilacM = softDisc(LILAC, 1.3, prof);

  // ------------------------------------------------------------ timing
  const tPanel = 0.05;                                   // panel fade in, 0.8 s
  const tDiscs = cue('p1:soft') - 0.35;                  // discs fade in, staggered
  const tGap = cue('p1:One') - 0.05;                     // the gap starts running
  // freeze at p6 with the gap at 10 o'clock (index 10): the first step of index 10 at or after p6 - 0.3
  const FROZEN = 10;
  let k = Math.ceil((cue('p6') - 0.3 - tGap) / STEP); while (((k % N) + N) % N !== FROZEN) k++;
  const tFreeze = tGap + k * STEP + STEP / 2;
  const PICK = (FROZEN + 6) % N;                         // a disc opposite the gap
  const tOut = cue('p7') - 0.5;                          // panel fade out, 0.8 s
  const stareA = cue('p2') - 0.05;                       // from here to the end of p5's pause nothing else changes

  // ------------------------------------------------------------ the stimulus panel: one full-frame canvas
  const { cv, g } = canvas2d(stim);
  const gapAt = (t) => (t < tGap ? -1 : Math.floor((Math.min(t, tFreeze) - tGap) / STEP) % N);
  ctx.onFrame((t) => {
    if (t > tOut + 1 || t < tPanel - 0.01) { if (cv.__clear !== true) { g.clearRect(0, 0, 1920, 1080); cv.__clear = true; } return; }
    cv.__clear = false;
    g.globalAlpha = 1; g.fillStyle = css(GRAY); g.fillRect(0, 0, 1920, 1080);
    const gap = gapAt(t);
    for (let i = 0; i < N; i++) {
      if (i === gap) continue;
      const a = clamp((t - (tDiscs + i * 0.05)) / 0.3);
      if (a <= 0) continue;
      const [x, y] = discPos(i);
      g.globalAlpha = a; g.drawImage(lilac, Math.round(x - lilac.ext), Math.round(y - lilac.ext));
    }
    g.globalAlpha = 1; g.fillStyle = '#000000';
    g.fillRect(CX - 11, CY - 2.5, 22, 5); g.fillRect(CX - 2.5, CY - 11, 5, 22);
  });
  gsap.set(stim, { autoAlpha: 0 });
  tl.to(stim, { autoAlpha: 1, duration: 0.8, ease: 'none' }, tPanel);
  tl.to(stim, { autoAlpha: 0, duration: 0.8, ease: 'none' }, tOut);

  // tag: ink on the gray panel during p1, cyan on the stage after the panel is gone
  const tagInk = tag(ui, 'Color 5 / 6', { color: '#3A3F55' }); fx.fadeIn(tl, tagInk, 0.5, 0.4); fx.fadeOut(tl, tagInk, stareA - 0.45, 0.4);
  const tagC = tag(ui, 'Color 5 / 6'); fx.fadeIn(tl, tagC, tOut + 0.9, 0.4);

  // text only before p2 (top, small, ink on gray)
  const top1 = label(stim, '12 SOFT PINK DOTS', { x: 1540, y: 900, size: 48, color: C.ink, cls: 't-mono' });
  fx.fadeIn(tl, top1, cue('p1:Twelve') - 0.1, 0.3); fx.fadeOut(tl, top1, cue('p1:gap') - 0.3, 0.25);
  const top2 = label(stim, 'GAP RUNS AROUND', { x: 1540, y: 900, size: 48, color: C.ink, cls: 't-mono' });
  fx.fadeIn(tl, top2, cue('p1:gap') - 0.05, 0.25); fx.fadeOut(tl, top2, stareA - 0.45, 0.4);
  ctx.sfx('shimmer', tDiscs, { gain: 0.25 });

  // ------------------------------------------------------------ p6: frozen ring, two pickers (gray in the gap, lilac on a disc)
  const pk = svgLayer(stim);
  const [gx, gy] = discPos(FROZEN), [dx, dy] = discPos(PICK);
  const BOX_W = 560, BOX_H = 96;
  const boxA = { x: 960, y: 395 }, boxB = { x: 960, y: 685 };
  const loupe = (x, y) => svg('circle', { cx: x, cy: y, r: 72, fill: 'none', stroke: C.ink, 'stroke-width': 8 });
  const lead = (x1, y1, x2, y2) => svg('line', { x1, y1, x2, y2, stroke: C.ink, 'stroke-width': 6, 'stroke-linecap': 'round' });
  const edge = (bx, by, px, py) => { const ang = Math.atan2(by - py, bx - px); return [px + 72 * Math.cos(ang), py + 72 * Math.sin(ang)]; };
  const [ax1, ay1] = edge(boxA.x - BOX_W / 2, boxA.y, gx, gy), [bx1, by1] = edge(boxB.x + BOX_W / 2, boxB.y, dx, dy);
  const pickA = svg('g', {}, [loupe(gx, gy), lead(ax1, ay1, boxA.x - BOX_W / 2, boxA.y)]);
  const pickB = svg('g', {}, [loupe(dx, dy), lead(bx1, by1, boxB.x + BOX_W / 2, boxB.y)]);
  pk.append(pickA, pickB);
  const readout = (b, c) => {
    const n = el('div', 'abs', { left: b.x - BOX_W / 2 + 'px', top: b.y - BOX_H / 2 + 'px', width: BOX_W + 'px', height: BOX_H + 'px', background: C.paper, borderRadius: '18px', boxShadow: '0 10px 24px rgba(10,15,36,.35)' });
    n.append(
      el('div', 'abs', { left: '22px', top: '18px', width: '60px', height: '60px', borderRadius: '10px', background: css(c), boxShadow: 'inset 0 0 0 3px rgba(10,15,36,.35)' }),
      el('div', 't-mono abs', { left: '104px', top: '16px', fontSize: '48px', lineHeight: '64px', color: C.ink, whiteSpace: 'pre' }, `R${c[0]} G${c[1]} B${c[2]}`),
    );
    stim.appendChild(n); return n;
  };
  const rA = readout(boxA, GRAY), rB = readout(boxB, LILAC);
  const pickAt = Math.max(tFreeze + 0.1, cue('p6:green') - 0.1), pickBt = Math.max(pickAt + 0.5, cue('p6:Not') - 0.15);
  for (const [n, at] of [[pickA, pickAt], [rA, pickAt + 0.1], [pickB, pickBt], [rB, pickBt + 0.1]]) { gsap.set(n, { autoAlpha: 0 }); tl.to(n, { autoAlpha: 1, duration: 0.25 }, at); }
  ctx.sfx('tick', pickAt, { gain: 0.4 }); ctx.sfx('tick', pickBt, { gain: 0.4, pitch: 3 });
  const noG = keyPhrase(stim, 'No *green*', { x: 960, y: 540, size: 96 });
  fx.in(tl, noG, cue('p6:no') - 0.1); ctx.sfx('thud', cue('p6:no'), { gain: 0.35 });

  // ------------------------------------------------------------ p7: what your eye adds (diagram)
  const p7 = cue('p7'), p7in = p7 + 0.2, p7out = cue('p8') - 0.3;
  const head = label(world, 'WHAT YOUR EYE ADDS', { x: 960, y: 150, size: 52, color: C.coral, cls: 't-mono' });
  fx.in(tl, head, p7in); fx.out(tl, head, p7out);
  const MC = { x: 560, y: 560, s: 600 };
  const mcard = card(world, { x: MC.x, y: MC.y, w: MC.s, h: MC.s, fill: css(GRAY), radius: 36, rim: 'rgba(255,255,255,.4)' });
  const mini = canvas2d(mcard, { w: MC.s, h: MC.s });
  fx.in(tl, mcard, p7in, { dur: 0.45 }); fx.out(tl, mcard, p7out);
  const MSTEP = 0.25, mR = 210, mC = MC.s / 2;
  const tM0 = p7in, tGhost = cue('p7:afterimage') - 0.3, tStitch = cue('p7:stitches') - 0.2;
  ctx.onFrame((t) => {
    if (t < p7 - 0.1 || t > p7out + 0.5) return;
    const m = mini.g; m.clearRect(0, 0, MC.s, MC.s);
    const step = Math.floor((t - tM0) / MSTEP), gap = ((step % N) + N) % N;
    const st = clamp((t - tStitch) / 0.8);                  // 0 ghosts .. 1 one smooth dot
    const gh = clamp((t - tGhost) / 0.4) * (1 - st);
    for (let i = 0; i < N; i++) {
      if (i === gap) continue;
      const [x, y] = discPos(i, mC, mC, mR);
      m.globalAlpha = 1 - 0.65 * st; m.drawImage(lilacS, Math.round(x - lilacS.ext), Math.round(y - lilacS.ext));
    }
    // ghosts in the places just left
    [0.85, 0.45, 0.18].forEach((a, j) => {
      if (gh <= 0 || step - 1 - j < 0) return;
      const [x, y] = discPos((((step - 1 - j) % N) + N) % N, mC, mC, mR);
      m.globalAlpha = a * gh; m.drawImage(ghostS, Math.round(x - ghostS.ext), Math.round(y - ghostS.ext));
    });
    // stitched: one dot running smoothly just behind the gap
    if (st > 0) {
      const pos = (t - tM0) / MSTEP - 1, ang = (pos * Math.PI * 2) / N;
      const x = mC + mR * Math.sin(ang), y = mC - mR * Math.cos(ang);
      m.globalAlpha = 0.9 * st; m.drawImage(ghostS, x - ghostS.ext, y - ghostS.ext);
    }
    m.globalAlpha = 1; m.fillStyle = '#000'; m.fillRect(mC - 7, mC - 2, 14, 4); m.fillRect(mC - 2, mC - 7, 4, 14);
  });
  // equation: gray - pink = what your eye adds
  const EQ_Y = 430, TS = 150;
  const tile = (x, c) => { const n = el('div', '', { width: TS + 'px', height: TS + 'px', borderRadius: '24px', background: css(c), boxShadow: '0 16px 30px rgba(2,4,14,.45), inset 3px 3px 0 rgba(255,255,255,.35)' }); world.appendChild(n); n.classList.add('abs'); gsap.set(n, { x: x - TS / 2, y: EQ_Y - TS / 2 }); return n; };
  const op = (x, s) => label(world, s, { x, y: EQ_Y, size: 110, color: C.paper, cls: 't-display' });
  const eq = [tile(1080, GRAY), op(1230, '−'), tile(1380, LILAC), op(1530, '='), tile(1680, EYE_ADDS)];
  const eqL = [label(world, 'GRAY', { x: 1080, y: EQ_Y + 125, size: 48, color: C.cyan, cls: 't-mono' }), label(world, 'PINK', { x: 1380, y: EQ_Y + 125, size: 48, color: C.cyan, cls: 't-mono' }), label(world, 'GREEN', { x: 1680, y: EQ_Y + 125, size: 48, color: C.cyan, cls: 't-mono' })];
  const eqAt = [cue('p7:gray') - 0.25, cue('p7:taken') - 0.1, cue('p7:Pink#2') - 0.15, cue('p7:looks') - 0.1, cue('p7:green') - 0.15];
  eq.forEach((n, i) => { fx.in(tl, n, eqAt[i]); fx.out(tl, n, p7out); });
  [0, 2, 4].forEach((j, i) => { fx.in(tl, eqL[i], eqAt[j] + 0.1); fx.out(tl, eqL[i], p7out); });
  ctx.sfx('pop', eqAt[2], { gain: 0.4 }); ctx.sfx('pop', eqAt[0], { gain: 0.35, pitch: 2 }); ctx.sfx('ding', eqAt[4] + 0.1, { gain: 0.4 });
  const faint = keyPhrase(world, 'A faint *afterimage*', { x: 1380, y: 760, size: 84 });
  fx.in(tl, faint, cue('p7:faint') - 0.15); fx.out(tl, faint, cue('p7:One') - 0.25);
  const ghostK = keyPhrase(world, 'Ghost after *ghost*', { x: 1380, y: 760, size: 84 });
  fx.in(tl, ghostK, cue('p7:One') - 0.1); fx.out(tl, ghostK, cue('p7:stitches') - 0.25);
  const oneDot = keyPhrase(world, 'One *moving* dot', { x: 1380, y: 760, size: 84 });
  fx.in(tl, oneDot, cue('p7:stitches') - 0.1); fx.out(tl, oneDot, p7out);
  ctx.sfx('whoosh', cue('p7:stitches'), { gain: 0.35 });

  // ------------------------------------------------------------ p8: the pink fades because nothing changes
  const p8 = cue('p8'), p8out = cue('p9') - 0.3;
  const SC = { x: 560, y: 470, s: 520 };
  const scard = card(world, { x: SC.x, y: SC.y, w: SC.s, h: SC.s, fill: css(GRAY), radius: 36, rim: 'rgba(255,255,255,.4)' });
  const blobC = canvas2d(scard, { w: SC.s, h: SC.s });
  fx.in(tl, scard, p8 - 0.1, { dur: 0.45 }); fx.out(tl, scard, p8out);
  const seeL = label(world, 'WHAT YOU SEE', { x: SC.x, y: SC.y + SC.s / 2 + 55, size: 48, color: C.cyan, cls: 't-mono' });
  fx.in(tl, seeL, p8 + 0.1); fx.out(tl, seeL, p8out);
  const SP = { x: 1330, y: 470, w: 760, h: 440 };
  const scope = card(world, { x: SP.x, y: SP.y, w: SP.w, h: SP.h, fill: C.ink3, radius: 30, rim: 'rgba(120,140,255,.35)' });
  scope.appendChild(el('div', 't-mono abs', { left: '34px', top: '26px', fontSize: '48px', color: C.cyan, letterSpacing: '.08em' }, 'SIGNAL'));
  scope.appendChild(el('div', 'abs', { left: '40px', top: SP.h - 70 + 'px', width: SP.w - 80 + 'px', height: '4px', background: C.line }));
  const trace = canvas2d(scope, { w: SP.w, h: SP.h });
  fx.in(tl, scope, p8 + 0.15, { dur: 0.45 }); fx.out(tl, scope, p8out);
  // two changes: the blob appears (on "pink"), then jumps to a new place (on "change"); each gives a burst that dies away
  const tOn = cue('p8:pink') - 0.05, tOn2 = cue('p8:change') - 0.05, tStop = cue('p8:reporting') + 0.2;
  const tauS = Math.max(0.5, (tStop - tOn2) / 4.5);
  const tT0 = p8 - 0.2, tT1 = tStop + 0.6;                       // the pen crosses the scope between these
  const burst = (u) => (u < 0 ? 0 : (1 - Math.exp(-u / 0.07)) * Math.exp(-u / tauS));
  const sig = (t) => (t < tOn2 ? burst(t - tOn) : burst(t - tOn2));
  const sigMax = burst(0.07 * Math.log(1 + tauS / 0.07));
  const BA = [180, 250], BB = [340, 270];
  ctx.onFrame((t) => {
    if (t < p8 - 0.2 || t > p8out + 0.4) return;
    // blob: what you see fades as the signal dies (never below a trace of itself)
    const b = blobC.g; b.clearRect(0, 0, SC.s, SC.s);
    if (t >= tOn) {
      const t0 = t < tOn2 ? tOn : tOn2, [bx, by] = t < tOn2 ? BA : BB;
      const seen = t < t0 + 0.3 ? Math.max(t0 === tOn ? 0 : 0.12, clamp((t - t0) / 0.15)) : 0.12 + 0.88 * clamp(sig(t) / sigMax);
      b.globalAlpha = seen; b.drawImage(lilacM, Math.round(bx - lilacM.ext), Math.round(by - lilacM.ext));
    }
    // trace
    const tg = trace.g; tg.clearRect(0, 0, SP.w, SP.h);
    const x0 = 40, x1 = SP.w - 40, base = SP.h - 70, amp = 260;
    const now = Math.min(t, tT1); if (now <= tT0) return;
    tg.strokeStyle = C.sun; tg.lineWidth = 9; tg.lineJoin = 'round'; tg.lineCap = 'round'; tg.beginPath();
    const n = 180;
    for (let i = 0; i <= n; i++) {
      const tt = tT0 + ((now - tT0) * i) / n;
      const x = x0 + ((tt - tT0) / (tT1 - tT0)) * (x1 - x0), y = base - 4 - amp * sig(tt) / sigMax;
      i ? tg.lineTo(x, y) : tg.moveTo(x, y);
    }
    tg.stroke();
    const px = x0 + ((now - tT0) / (tT1 - tT0)) * (x1 - x0), py = base - 4 - amp * sig(now) / sigMax;
    tg.fillStyle = C.sun; tg.beginPath(); tg.arc(px, py, 11, 0, 6.2832); tg.fill();
  });
  const nothing = keyPhrase(world, 'Nothing *changes*', { x: 960, y: 860, size: 88 });
  fx.in(tl, nothing, cue('p8:nothing') - 0.15); fx.out(tl, nothing, cue('p8:responds') - 0.3);
  const resp = keyPhrase(world, 'Responds to *change*', { x: 960, y: 860, size: 88 });
  fx.in(tl, resp, cue('p8:responds') - 0.1); fx.out(tl, resp, cue('p8:stops') - 0.25);
  ctx.sfx('pop', tOn, { gain: 0.4 }); ctx.sfx('pop', tOn2, { gain: 0.45, pitch: 3 });
  const stops = keyPhrase(world, '*Stops* reporting', { x: 960, y: 860, size: 88 });
  fx.in(tl, stops, cue('p8:stops') - 0.1); fx.out(tl, stops, p8out);
  ctx.sfx('drop', cue('p8:stops'), { gain: 0.3 });

  // ------------------------------------------------------------ p9: Troxler, 1804; the eye is never still
  const p9 = cue('p9'), p9out = cue('p10') - 0.3, p9b = cue('p9:You') - 0.25;
  const doc = figure(world, { x: 1380, y: 470, size: 300, color: C.cyan });
  fx.in(tl, doc, cue('p9:doctor') - 0.2); fx.out(tl, doc, p9b);
  const year = label(world, '1804', { x: 620, y: 330, size: 72, color: C.cyan, cls: 't-mono' });
  const name = label(world, 'Troxler', { x: 620, y: 460, size: 170, color: C.paper, cls: 't-display' });
  fx.in(tl, name, cue('p9:Troxler') - 0.2); fx.in(tl, year, cue('p9:eighteen') - 0.15);
  ctx.sfx('pop', cue('p9:Troxler') - 0.15, { gain: 0.45 }); ctx.sfx('tick', cue('p9:eighteen') - 0.1, { gain: 0.35 });
  const fading = keyPhrase(world, 'This *fading*', { x: 620, y: 640, size: 84 });
  fx.in(tl, fading, cue('p9:fading') - 0.15);
  for (const n of [year, name, fading]) fx.out(tl, n, p9b);
  // the eye (front view) with tiny jumps, and its position trace
  const EY = { x: 640, y: 500 };
  const eyeS = svgLayer(world);
  const almond = 'M-380 0 C-250 -230 250 -230 380 0 C250 230 -250 230 -380 0 Z';
  const clipE = svg('clipPath', { id: 'c6eye' }, [svg('path', { d: almond })]);
  const iris = svg('g', {}, [svg('circle', { r: 125, fill: '#1C9CC4' }), svg('circle', { r: 125, fill: 'none', stroke: '#167C9C', 'stroke-width': 14 }), svg('circle', { r: 54, fill: C.ink }), svg('circle', { cx: -30, cy: -36, r: 17, fill: C.paper })]);
  const eyeG = svg('g', { transform: `translate(${EY.x} ${EY.y})` }, [svg('defs', {}, [clipE]),
    svg('ellipse', { cx: 0, cy: 205, rx: 330, ry: 18, fill: 'rgba(3,5,16,.4)' }),
    svg('path', { d: almond, fill: C.paper }), svg('g', { 'clip-path': 'url(#c6eye)' }, [iris]),
    svg('path', { d: 'M-380 0 C-250 -230 250 -230 380 0', fill: 'none', stroke: '#CFC9BC', 'stroke-width': 14 })]);
  eyeS.appendChild(eyeG);
  gsap.set(eyeS, { autoAlpha: 0 });
  tl.fromTo(eyeS, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out', immediateRender: false }, p9b + 0.15);
  tl.to(eyeS, { autoAlpha: 0, duration: 0.25, ease: 'power2.in' }, p9out);
  // fixational jumps: a precomputed list (seeded), position is a pure function of t
  const R = rng(7), jumps = []; const tJ0 = cue('p9:never') - 0.1;
  { let t = tJ0, p = [0, 0]; while (t < ctx.dur) { const ang = R() * Math.PI * 2, d = 7 + R() * 7; let q = [p[0] + d * Math.cos(ang), p[1] + d * Math.sin(ang)]; const m = Math.hypot(q[0], q[1]); if (m > 14) q = [q[0] * 9 / m, q[1] * 9 / m]; jumps.push({ t, from: p, to: q }); p = q; t += 0.42 + R() * 0.38; } }
  const eyePos = (t) => {
    if (t < tJ0) return [0, 0];
    let j = jumps[0]; for (const x of jumps) { if (x.t <= t) j = x; else break; }
    const u = clamp((t - j.t) / 0.045), e = u * u * (3 - 2 * u);
    const drift = [1.6 * Math.sin(t * 2.1), 1.2 * Math.cos(t * 1.7)];
    return [j.from[0] + (j.to[0] - j.from[0]) * e + drift[0], j.from[1] + (j.to[1] - j.from[1]) * e + drift[1]];
  };
  const TP = { x: 1460, y: 500, w: 560, h: 440 };
  const tcard = card(world, { x: TP.x, y: TP.y, w: TP.w, h: TP.h, fill: C.ink3, radius: 30, rim: 'rgba(120,140,255,.35)' });
  tcard.appendChild(el('div', 't-mono abs', { left: '30px', top: '24px', fontSize: '48px', color: C.cyan, letterSpacing: '.04em' }, 'WHERE IT POINTS'));
  const tc = canvas2d(tcard, { w: TP.w, h: TP.h });
  fx.in(tl, tcard, cue('p9:never') - 0.25, { dur: 0.45 }); tl.to(tcard, { autoAlpha: 0, duration: 0.25 }, p9out);
  const TX = TP.w / 2, TY = TP.h / 2 + 34, TK = 7;
  ctx.onFrame((t) => {
    if (t < p9b - 0.1 || t > p9out + 0.4) return;
    const [ex, ey] = eyePos(t);
    iris.setAttribute('transform', `translate(${ex.toFixed(2)} ${ey.toFixed(2)})`);
    const c = tc.g; c.clearRect(0, 0, TP.w, TP.h);
    c.strokeStyle = 'rgba(244,241,234,.18)'; c.lineWidth = 3; c.beginPath(); c.moveTo(TX - 150, TY); c.lineTo(TX + 150, TY); c.moveTo(TX, TY - 150); c.lineTo(TX, TY + 150); c.stroke();
    if (t < tJ0) return;
    c.strokeStyle = C.sun; c.lineWidth = 8; c.lineJoin = 'round'; c.lineCap = 'round'; c.beginPath();
    const from = Math.max(tJ0, t - 3.0), n = Math.max(2, Math.round((t - from) * 90));
    for (let i = 0; i <= n; i++) { const tt = from + ((t - from) * i) / n; const [x, y] = eyePos(tt); i ? c.lineTo(TX + x * TK, TY + y * TK) : c.moveTo(TX + x * TK, TY + y * TK); }
    c.stroke();
    c.fillStyle = C.sun; c.beginPath(); c.arc(TX + ex * TK, TY + ey * TK, 13, 0, 6.2832); c.fill();
  });
  const still = keyPhrase(world, 'Never *still*', { x: 960, y: 860, size: 88 });
  fx.in(tl, still, cue('p9:never') - 0.15); fx.out(tl, still, cue('p9:tiny') - 0.25);
  const jumpsK = keyPhrase(world, 'Tiny *jumps*', { x: 960, y: 860, size: 88 });
  fx.in(tl, jumpsK, cue('p9:tiny') - 0.1); fx.out(tl, jumpsK, p9out);
  const fresh = label(world, 'REFRESH', { x: 1460, y: 790, size: 48, color: C.mint, cls: 't-mono' });
  fx.in(tl, fresh, cue('p9:refresh') - 0.1); fx.out(tl, fresh, p9out);

  // ------------------------------------------------------------ p10: five colours that weren't there; the next one
  const p10 = cue('p10');
  const lobe = Lobe(world, { x: 960, y: 380, size: 300 }); lobe.idle(ctx); lobe.look(0, 0.3);
  fx.in(tl, lobe, p10 - 0.2, { dur: 0.45 });
  lobe.blink(tl, p10 + 1.2); lobe.lookTo(tl, cue('p10:next'), 0.9, 0.6); lobe.surprise(tl, cue('p10:few'), 0.6);
  const slots = [0, 1, 2, 3, 4, 5].map((i) => {
    const x = 960 + (i - 2.5) * 150;
    const n = el('div', 't-display', { width: '118px', height: '118px', borderRadius: '24px', background: C.ink3, boxShadow: `inset 0 0 0 5px ${C.line}`, color: C.mute, fontSize: '84px', lineHeight: '124px', textAlign: 'center' }, i === 5 ? '?' : '');
    world.appendChild(n); n.classList.add('abs'); gsap.set(n, { x: x - 59, y: 680 - 59 });
    fx.in(tl, n, p10 + 0.05 + i * 0.05, { dur: 0.3 });
    return n;
  });
  slots.slice(0, 5).forEach((n, i) => { const at = cue('p10:five') - 0.1 + i * 0.09; tl.to(n, { background: C.sun, boxShadow: 'inset 0 0 0 5px #D9A514', duration: 0.15 }, at); ctx.sfx('tick', at, { gain: 0.3, pitch: i }); });
  tl.to(slots[5], { color: C.sun, duration: 0.2 }, cue('p10:next') - 0.1); fx.pulse(tl, slots[5], cue('p10:next') - 0.1, { scale: 1.2, dur: 0.4 });
  ctx.sfx('rise', cue('p10:next') - 0.1, { gain: 0.3 });
  const five = keyPhrase(world, '*Five* colors', { x: 960, y: 870, size: 88 });
  fx.in(tl, five, cue('p10:five') - 0.15); fx.out(tl, five, cue('p10:next') - 0.25);
  const few = keyPhrase(world, 'Seen by a *few*', { x: 960, y: 870, size: 88 });
  fx.in(tl, few, cue('p10:seen') - 0.15);
}
