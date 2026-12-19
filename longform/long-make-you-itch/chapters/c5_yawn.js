// Chapter 5 (Test 5 / 6): yawns.
// y1 -> yawn1: still panel, a flat cartoon cat does one slow, big yawn across the hold (no Lobe, no tag).
// y2: "And another one": a cartoon dog beside it yawns the same way, slower. y3: the classic study (yawn screen vs
// smile screen, 20 pawns each). y4: the big study (328, 3 MIN, 2 IN 3). y5: myth chip + "not in this study", age.
// y6: mouth hidden (cat with a card), reading about yawning vs hiccups, the word "yawn" tally. y7: the count card.
// y8: see it / hear it -> do it.
import { C, el, svg } from '/engine/js/core.js';
import { background, place, label, keyPhrase, tag, card, figure, Lobe, fx, stamp, svgLayer, arrow, stageColors, stageProgress, canvas2d, bigNumber } from '/engine/js/kit.js';
import { countCard, drawScratchHand, drawArm, armPoint } from './lib/body.js';

const TAU = Math.PI * 2;
const sm = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const pr = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));

// one yawn: 0 before t0, eases open, holds, eases closed. Returns { o, lid, tilt }
function yawnAt(t, t0, { open = 2.2, hold = 1.5, close = 0.9 } = {}) {
  let o = 0;
  if (t > t0) {
    const u = t - t0;
    if (u < open) o = sm(u / open);
    else if (u < open + hold) o = 1;
    else o = 1 - sm((u - open - hold) / close);
  }
  // a quick blink 0.45 s after the yawn has closed
  const tb = t0 + open + hold + close + 0.45;
  const blink = t > tb && t < tb + 0.2 ? Math.sin(Math.PI * (t - tb) / 0.2) : 0;
  return { o, lid: Math.max(sm(pr(o, 0.35, 0.8)), blink), tilt: 0.2 * sm(o) };
}

// ---------------------------------------------------------------- the animals (flat, simple cartoon faces)
const CAT = { fur: '#A9AFC7', shade: '#8C92AE', light: '#E6E2D8', ear: '#D2C3CC', nose: '#5A4458' };
const DOG = { fur: '#D8B48A', shade: '#B8916A', light: '#F3E6D0', ear: '#8E6A4C', nose: '#2A2238' };
const MOUTH = '#3A1F2E', TONGUE = '#FF8F85', EYE = '#151A33';

function shadowEllipse(g, x, y, rx, ry, a = 0.45) {
  g.save(); g.translate(x, y); g.scale(1, ry / rx);
  const gr = g.createRadialGradient(0, 0, 0, 0, 0, rx);
  gr.addColorStop(0, `rgba(2,4,14,${a})`); gr.addColorStop(0.6, `rgba(2,4,14,${a * 0.6})`); gr.addColorStop(1, 'rgba(2,4,14,0)');
  g.fillStyle = gr; g.beginPath(); g.arc(0, 0, rx, 0, TAU); g.fill(); g.restore();
}
function ell(g, x, y, rx, ry, fill, rot = 0) { g.fillStyle = fill; g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, TAU); g.fill(); }

function body(g, P, wide) {
  const w = wide ? 135 : 122;
  const path = new Path2D(`M ${-w} 0 C ${-w - 14} -90 ${-w + 22} -200 -40 -238 L 40 -238 C ${w - 22} -200 ${w + 14} -90 ${w} 0 Z`);
  g.fillStyle = P.fur; g.fill(path);
  g.save(); g.clip(path); ell(g, 95, -30, 120, 170, P.shade); g.restore();
  ell(g, 0, -140, 58, 80, P.light);
  ell(g, -50, -10, 40, 20, P.light); ell(g, 50, -10, 40, 20, P.light);
}

function mouth(g, o, { top = -58, rx0 = 18, rxk = 30, hk = 100, nose, light, jaw = true }) {
  if (o > 0.02) {
    const h = 6 + hk * o, rx = rx0 + rxk * o, cy = top + h / 2;
    if (jaw) ell(g, 0, cy + 10, rx + 26, h / 2 + 26, light);
    g.save(); g.beginPath(); g.ellipse(0, cy, rx, h / 2, 0, 0, TAU); g.fillStyle = MOUTH; g.fill(); g.clip();
    ell(g, 0, cy + h * 0.42, rx * 0.7, h * 0.26, TONGUE);
    g.restore();
    if (o > 0.25) {        // two small fangs
      const k = sm(pr(o, 0.25, 0.6));
      g.fillStyle = C.paper;
      for (const sx of [-1, 1]) { g.beginPath(); g.moveTo(sx * rx * 0.62 - 6, top + 3); g.lineTo(sx * rx * 0.62 + 6, top + 3); g.lineTo(sx * rx * 0.62, top + 3 + 15 * k); g.closePath(); g.fill(); }
    }
  }
  if (o < 0.15) {          // closed mouth: a small "w"
    g.save(); g.globalAlpha *= 1 - o / 0.15; g.strokeStyle = nose; g.lineWidth = 5; g.lineCap = 'round';
    g.beginPath(); g.moveTo(-24, top + 4); g.quadraticCurveTo(-12, top + 14, 0, top + 2); g.quadraticCurveTo(12, top + 14, 24, top + 4); g.stroke(); g.restore();
  }
}
function eyes(g, xs, y, lid, r = 14) {
  for (const x of xs) {
    if (lid < 0.7) {
      const k = 1 - 0.85 * (lid / 0.7);
      ell(g, x, y, r, r * 1.3 * k, EYE);
      if (k > 0.5) ell(g, x + r * 0.35, y - r * 0.45 * k, r * 0.3, r * 0.3, C.paper);
    } else {                                   // squeezed shut: a soft "^"
      g.save(); g.strokeStyle = EYE; g.lineWidth = 7; g.lineCap = 'round';
      g.beginPath(); g.moveTo(x - r * 1.3, y + 6); g.quadraticCurveTo(x, y - 10, x + r * 1.3, y + 6); g.stroke(); g.restore();
    }
  }
}

export function drawCat(g, x, y, { s = 1, o = 0, lid = 0, tilt = 0, alpha = 1, cover = 0, breathe = 0 } = {}) {
  if (alpha <= 0.001) return;
  const P = CAT;
  g.save(); g.globalAlpha *= alpha; g.translate(x, y); g.scale(s, s);
  shadowEllipse(g, 0, 2, 190, 26);
  g.save(); g.strokeStyle = P.shade; g.lineWidth = 30; g.lineCap = 'round';
  g.beginPath(); g.moveTo(100, -24); g.bezierCurveTo(210, -14, 236, -120, 176, -172); g.stroke(); g.restore();
  g.save(); g.scale(1, 1 + 0.015 * breathe + 0.04 * o); body(g, P, false); g.restore();
  // head (pivot at the neck)
  g.save(); g.translate(0, -232 - 22 * o); g.rotate(-tilt * 0.6); g.translate(0, -18 * o);
  for (const sx of [-1, 1]) {
    g.fillStyle = P.fur; g.beginPath(); g.moveTo(sx * 112, -120); g.lineTo(sx * 86, -222); g.lineTo(sx * 22, -176); g.closePath(); g.fill();
    g.fillStyle = P.ear; g.beginPath(); g.moveTo(sx * 94, -136); g.lineTo(sx * 82, -196); g.lineTo(sx * 44, -168); g.closePath(); g.fill();
  }
  const head = new Path2D(); head.ellipse(0, -95, 128, 106, 0, 0, TAU);
  g.fillStyle = P.fur; g.fill(head);
  g.save(); g.clip(head); ell(g, 70, -40, 110, 90, P.shade); g.restore();
  ell(g, -34, -48, 48, 36, P.light); ell(g, 34, -48, 48, 36, P.light);
  mouth(g, o, { top: -54, nose: P.nose, light: P.light });
  // nose
  g.fillStyle = P.nose; g.strokeStyle = P.nose; g.lineWidth = 6; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(-13, -76); g.lineTo(13, -76); g.lineTo(0, -62); g.closePath(); g.fill(); g.stroke();
  eyes(g, [-52, 52], -112, lid, 14);
  // whiskers
  g.save(); g.strokeStyle = 'rgba(244,241,234,.75)'; g.lineWidth = 3; g.lineCap = 'round';
  for (const sx of [-1, 1]) for (let k = 0; k < 3; k++) {
    g.beginPath(); g.moveTo(sx * 70, -54 + k * 12); g.quadraticCurveTo(sx * 120, -66 + k * 12 - 10 * o, sx * 165, -74 + k * 20 - 18 * o); g.stroke();
  }
  g.restore();
  if (cover > 0.001) {                              // a flat paper card held over the mouth
    g.save(); g.globalAlpha *= cover; g.translate(0, -26); g.rotate(-0.07);
    g.fillStyle = 'rgba(2,4,14,.35)'; g.beginPath(); g.roundRect(-104 + 8, -62 + 10, 208, 132, 14); g.fill();
    g.fillStyle = C.paper; g.beginPath(); g.roundRect(-104, -62, 208, 132, 14); g.fill();
    g.fillStyle = '#CFC9BC'; g.beginPath(); g.roundRect(-104, 46, 208, 24, [0, 0, 14, 14]); g.fill();
    g.restore();
  }
  g.restore();
  g.restore();
}

export function drawDog(g, x, y, { s = 1, o = 0, lid = 0, tilt = 0, alpha = 1, breathe = 0 } = {}) {
  if (alpha <= 0.001) return;
  const P = DOG;
  g.save(); g.globalAlpha *= alpha; g.translate(x, y); g.scale(s, s);
  shadowEllipse(g, 0, 2, 200, 26);
  g.save(); g.strokeStyle = P.shade; g.lineWidth = 26; g.lineCap = 'round';
  g.beginPath(); g.moveTo(-110, -20); g.quadraticCurveTo(-190, -30, -196, -96); g.stroke(); g.restore();
  g.save(); g.scale(1, 1 + 0.015 * breathe + 0.04 * o); body(g, P, true); g.restore();
  g.save(); g.translate(0, -232 - 22 * o); g.rotate(tilt * 0.6); g.translate(0, -18 * o);
  const head = new Path2D(); head.ellipse(0, -100, 122, 110, 0, 0, TAU);
  g.fillStyle = P.fur; g.fill(head);
  g.save(); g.clip(head); ell(g, 70, -45, 105, 95, P.shade); g.restore();
  ell(g, 0, -42, 78, 56, P.light);
  mouth(g, o, { top: -40, rx0: 20, rxk: 34, hk: 112, nose: P.nose, light: P.light });
  ell(g, 0, -70, 25, 17, P.nose); ell(g, -7, -75, 7, 4, 'rgba(244,241,234,.5)');
  eyes(g, [-48, 48], -122, lid, 13);
  // floppy ears, swinging out a little with the head tilt
  for (const sx of [-1, 1]) { ell(g, sx * 116, -78, 36, 84, P.ear, -sx * (0.18 - 0.1 * o)); }
  g.restore();
  g.restore();
}

// an open-oval "yawn" icon (no face): o 0..1
function drawYawnIcon(g, x, y, r, o) {
  const ry = r * (0.35 + 0.65 * o), rx = r * (0.78 - 0.12 * o);
  ell(g, x + 4, y + 6, rx + 8, ry + 8, 'rgba(2,4,14,.35)');
  ell(g, x, y, rx + r * 0.14, ry + r * 0.14, C.coral);
  g.save(); g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.fillStyle = MOUTH; g.fill(); g.clip();
  ell(g, x, y + ry * 0.75, rx * 0.72, ry * 0.42, TONGUE); g.restore();
}
function drawSmileIcon(g, x, y, r) {
  g.save(); g.strokeStyle = C.paper; g.lineWidth = r * 0.2; g.lineCap = 'round';
  g.beginPath(); g.arc(x, y - r * 0.35, r * 0.85, 0.2 * Math.PI, 0.8 * Math.PI); g.stroke(); g.restore();
}
const loopO = (t, per = 2.6) => 0.5 - 0.5 * Math.cos(TAU * t / per);

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const calm = ctx.layer('calm', 5), stim = ctx.layer('stim', 8), world = ctx.layer('world', 10), ui = ctx.layer('ui', 20);
  for (const l of [calm, stim, world, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const show = (n, at, d = 0.3) => tl.fromTo(n, { autoAlpha: 0 }, { autoAlpha: 1, duration: d, ease: 'none', immediateRender: false }, at);
  const hide = (n, at, d = 0.3) => tl.fromTo(n, { autoAlpha: 1 }, { autoAlpha: 0, duration: d, ease: 'none', immediateRender: false }, at);
  const R = (name) => ctx.rng(name);

  const Y1 = ctx.beat('y1'), YH = ctx.beat('yawn1');
  const DOGT = cue('y2:another') - 0.15;                         // the dog's yawn starts
  const DOGY = { open: 2.1, hold: 1.3, close: 0.9 };
  const PANEL_OUT = DOGT + DOGY.open + DOGY.hold + DOGY.close + 0.1;

  // ------------------------------------------------------------ still panel (y1 -> yawn1 -> y2 -> the dog's yawn)
  const sc = stageColors(stageProgress(ctx, ctx.T0 + 0.3));
  const panel = el('div', 'layer', { background: `radial-gradient(1500px 1000px at 50% 42%, ${sc.ink3} 0%, ${sc.ink2} 40%, ${sc.ink} 80%)` });
  panel.appendChild(el('div', 'layer', { background: `radial-gradient(95% 95% at 50% 46%, transparent 52%, color-mix(in srgb, ${sc.ink0} 78%, transparent) 100%)` }));
  calm.appendChild(panel); gsap.set(panel, { autoAlpha: 0 }); show(panel, 0, 0.5); hide(panel, PANEL_OUT, 0.6);
  const pb = el('div', 'abs', { left: '760px', top: '1004px', width: '400px', height: '6px', borderRadius: '3px', background: 'rgba(244,241,234,.12)' });
  const pf = el('div', 'abs', { left: 0, top: 0, width: '400px', height: '6px', borderRadius: '3px', background: 'rgba(255,210,63,.55)', transformOrigin: '0 50%' });
  pb.appendChild(pf); ui.appendChild(pb); gsap.set(pb, { autoAlpha: 0 }); gsap.set(pf, { scaleX: 0 });
  show(pb, YH.s - 0.3); tl.to(pf, { scaleX: 1, duration: YH.e - YH.s, ease: 'none' }, YH.s); hide(pb, YH.e + 0.1);

  // tag: before the hold, then from y3 on
  const t5 = tag(ui, 'Test 5 / 6'); gsap.set(t5, { autoAlpha: 0 });
  show(t5, 0.1, 0.4); hide(t5, YH.s - 0.6); show(t5, PANEL_OUT + 0.2, 0.4);

  // ------------------------------------------------------------ the animals (canvas, pure functions of t)
  const { g } = canvas2d(stim);
  const CATYAWN = YH.s + 0.6, CATY = { open: 2.4, hold: 1.6, close: 0.9 };
  const A = { cat: 0, catX: 960, catS: 1.25, dog: 0, cat2: 0, cover: 0 };
  // y1: the cat pops in; y2: the cat moves left and smaller, the dog slides in on the right
  tl.fromTo(A, { cat: 0 }, { cat: 1, duration: 0.45, ease: 'power2.out', immediateRender: false }, 0.25);
  tl.to(A, { catX: 640, catS: 1.05, duration: 0.8, ease: 'power3.inOut' }, cue('y2:another') - 0.9);
  tl.fromTo(A, { dog: 0 }, { dog: 1, duration: 0.4, ease: 'power2.out', immediateRender: false }, cue('y2:another') - 0.45);
  tl.to(A, { cat: 0, dog: 0, duration: 0.5, ease: 'none' }, PANEL_OUT);
  // y6: the cat again, mouth hidden behind a card
  const HID = cue('y6:hid') - 0.2;
  tl.fromTo(A, { cat2: 0 }, { cat2: 1, duration: 0.4, ease: 'power2.out', immediateRender: false }, HID);
  tl.fromTo(A, { cover: 0 }, { cover: 1, duration: 0.35, ease: 'back.out(1.6)', immediateRender: false }, cue('y6:mouth') - 0.25);
  tl.to(A, { cat2: 0, duration: 0.3, ease: 'none' }, cue('y6:In') - 0.35);
  const CAT2Y = cue('y6:yawning') - 0.1;
  ctx.onFrame((t) => {
    g.clearRect(0, 0, 1920, 1080);
    const br = Math.sin(t * 1.7);
    if (A.cat > 0.001) {
      const y = yawnAt(t, CATYAWN, CATY);
      drawCat(g, A.catX, 900, { s: A.catS, ...y, alpha: A.cat, breathe: br });
    }
    if (A.dog > 0.001) {
      const y = yawnAt(t, DOGT, DOGY);
      drawDog(g, 1300, 900, { s: 1.05, ...y, alpha: A.dog, breathe: Math.sin(t * 1.5 + 1) });
    }
    if (A.cat2 > 0.001) {
      const y = yawnAt(t, CAT2Y, { open: 1.6, hold: 3.0, close: 0.9 });
      drawCat(g, 640, 905, { s: 1.05, ...y, alpha: A.cat2, cover: A.cover, breathe: br });
    }
  });
  const dont = keyPhrase(world, "Don't *yawn*", { x: 960, y: 150, size: 96 });
  fx.in(tl, dont, cue('y1:don\'t') - 0.15); fx.out(tl, dont, YH.s - 0.4);
  ctx.sfx('pop', 0.3, { gain: 0.35 });

  // ------------------------------------------------------------ y3: the classic study
  const pawn = (parent, x, y, size, color) => {
    const f = figure(parent, { x, y, size, color }); f.parts = [...f.querySelectorAll('path, circle')]; return f;
  };
  const recolor = (f, at, color = C.coral) => tl.to(f.parts, { attr: { fill: color }, duration: 0.22, ease: 'power1.out' }, at);
  const screen = (parent, x, y, w, h, draw) => {
    const c = card(parent, { x, y, w, h, fill: '#0F1430', rim: 'rgba(120,140,255,.35)', radius: 22 });
    const { g: sg } = canvas2d(c, { w, h }); c.draw = (t) => { sg.clearRect(0, 0, w, h); draw(sg, t, w, h); }; return c;
  };
  const S1 = cue('y3:watched') - 0.2;
  const rowA = el('div', 'layer'), rowB = el('div', 'layer'); world.append(rowA, rowB);
  const scrA = screen(rowA, 330, 320, 300, 210, (sg, t, w, h) => drawYawnIcon(sg, w / 2, h / 2, 62, loopO(t)));
  const minA = label(rowA, '5 MIN', { x: 330, y: 478, size: 52, color: C.cyan, cls: 't-mono' });
  const scrB = screen(rowB, 330, 690, 300, 210, (sg, t, w, h) => drawSmileIcon(sg, w / 2, h / 2 + 20, 72));
  const gridA = [], gridB = [];
  for (let r = 0; r < 2; r++) for (let c = 0; c < 10; c++) {
    gridA.push(pawn(rowA, 600 + c * 76, 284 + r * 94, 80, C.paper));
    gridB.push(pawn(rowB, 600 + c * 76, 654 + r * 94, 80, C.paper));
  }
  const halfL = label(rowA, 'MORE THAN\nHALF', { x: 1560, y: 330, size: 76, color: C.coral, cls: 't-display', width: 480 });
  const fifthL = label(rowB, '1 IN 5', { x: 1560, y: 700, size: 76, color: C.coral, cls: 't-display' });
  for (const n of [scrA, minA, scrB, halfL, fifthL, ...gridA, ...gridB]) gsap.set(n, { autoAlpha: 0 });
  fx.in(tl, scrA, S1); ctx.sfx('swish', S1, { gain: 0.4 });
  fx.in(tl, minA, cue('y3:five') - 0.15);
  gridA.forEach((f, i) => fx.in(tl, f, cue('y3:video') - 0.2 + (i % 10) * 0.03 + Math.floor(i / 10) * 0.08, { dur: 0.3 }));
  // more than half: 11 of 20, in a pseudo-random order
  const rA = R('y3A'), orderA = gridA.map((f, i) => [rA(), i]).sort((a, b) => a[0] - b[0]).slice(0, 11).map((p) => p[1]);
  orderA.forEach((i, k) => recolor(gridA[i], cue('y3:yawned') - 0.1 + k * 0.05));
  fx.in(tl, halfL, cue('y3:yawned') + 0.2); ctx.sfx('pop', cue('y3:yawned'), { gain: 0.4 });
  fx.in(tl, scrB, cue('y3:compared') - 0.15); ctx.sfx('swish', cue('y3:compared') - 0.15, { gain: 0.35 });
  gridB.forEach((f, i) => fx.in(tl, f, cue('y3:compared') + 0.1 + (i % 10) * 0.03 + Math.floor(i / 10) * 0.08, { dur: 0.3 }));
  [2, 7, 13, 16].forEach((i, k) => recolor(gridB[i], cue('y3:one') - 0.05 + k * 0.06));
  fx.in(tl, fifthL, cue('y3:five#2') - 0.1); ctx.sfx('pop', cue('y3:five#2'), { gain: 0.35 });
  fx.pulse(tl, scrB, cue('y3:smiles') - 0.1, { scale: 1.06 });
  fx.out(tl, rowA, cue('y4') - 0.3); fx.out(tl, rowB, cue('y4') - 0.25);

  // ------------------------------------------------------------ y4: the big study
  const big = el('div', 'layer'); world.appendChild(big);
  const n328 = bigNumber(big, { x: 470, y: 390, size: 250, from: 0, to: 328 });
  const ppl = label(big, 'PEOPLE', { x: 470, y: 545, size: 56, color: C.paper, cls: 't-display' });
  const scr3 = screen(big, 380, 760, 220, 150, (sg, t, w, h) => drawYawnIcon(sg, w / 2, h / 2, 46, loopO(t + 0.8)));
  const min3 = label(big, '3 MIN', { x: 600, y: 760, size: 56, color: C.cyan, cls: 't-mono' });
  const crowd = [];
  for (let r = 0; r < 6; r++) for (let c = 0; c < 12; c++) crowd.push(pawn(big, 1000 + c * 64 + (r % 2) * 18, 250 + r * 82, 66, C.paper));
  const twoL = label(big, 'ABOUT 2 IN 3', { x: 1370, y: 800, size: 90, color: C.coral, cls: 't-display' });
  for (const n of [n328, ppl, scr3, min3, twoL, ...crowd]) gsap.set(n, { autoAlpha: 0 });
  fx.in(tl, n328, cue('y4:three') - 0.2); n328.count(tl, cue('y4:three') - 0.1, 1.3); ctx.sfx('rise', cue('y4:three') - 0.2, { gain: 0.25 });
  crowd.forEach((f, i) => fx.in(tl, f, cue('y4:bigger') - 0.1 + (i % 12) * 0.025 + Math.floor(i / 12) * 0.06, { dur: 0.3 }));
  fx.in(tl, ppl, cue('y4:people') - 0.15);
  fx.in(tl, scr3, cue('y4:three#2') - 0.2); fx.in(tl, min3, cue('y4:minute') - 0.15);
  const rC = R('y4crowd'), orderC = crowd.map((f, i) => [rC(), i]).sort((a, b) => a[0] - b[0]).slice(0, 48).map((p) => p[1]);
  orderC.forEach((i, k) => recolor(crowd[i], cue('y4:two') - 0.1 + k * 0.014));
  fx.in(tl, twoL, cue('y4:three#3') - 0.05); ctx.sfx('pop', cue('y4:three#3'), { gain: 0.4 });
  fx.out(tl, big, cue('y5') - 0.3);

  // ------------------------------------------------------------ y5: myth chip, not in this study; age
  const myth = card(world, { x: 960, y: 330, w: 980, h: 190, fill: C.ink3, rim: 'rgba(120,140,255,.35)', radius: 30 });
  myth.appendChild(el('div', 't-display', { position: 'absolute', left: 0, top: '44px', width: '980px', textAlign: 'center', fontSize: '104px', color: C.paper }, `YAWNS = CARING<span style="color:${C.sun}">?</span>`));
  const notIn = stamp(world, 'Not in this study', { x: 960, y: 600, size: 100, color: C.coral, rotate: -6 });
  gsap.set(myth, { autoAlpha: 0 });
  fx.in(tl, myth, cue('y5:catching') - 0.2); ctx.sfx('swish', cue('y5:catching') - 0.2, { gain: 0.4 });
  fx.pulse(tl, myth, cue('y5:caring') - 0.05, { scale: 1.05 });
  fx.stamp(tl, notIn, cue('y5:didn\'t') - 0.05); ctx.sfx('thud', cue('y5:didn\'t') + 0.12, { gain: 0.5 });
  fx.out(tl, myth, cue('y5:Age') - 0.3); fx.out(tl, notIn, cue('y5:Age') - 0.3);
  const age = el('div', 'layer'); world.appendChild(age);
  const ageL = label(age, `AGE: <span style="color:${C.sun}">A LITTLE</span>`, { x: 960, y: 210, size: 96, cls: 't-display' });
  const young = pawn(age, 740, 700, 280, C.paper);
  const old = pawn(age, 1180, 712, 256, '#CFC9BC');
  const cane = svgLayer(age);
  cane.appendChild(svg('path', { d: 'M1300 836 L1300 650 Q1300 618 1272 618', stroke: '#8D94B8', 'stroke-width': 14, fill: 'none', 'stroke-linecap': 'round' }));
  const yawnSvg = svgLayer(age);
  const mkOval = (cx, cy, rx, ry) => {
    const gg = svg('g', {}, [svg('ellipse', { cx, cy, rx: rx + 9, ry: ry + 9, fill: C.coral }), svg('ellipse', { cx, cy, rx, ry, fill: MOUTH }), svg('ellipse', { cx, cy: cy + ry * 0.6, rx: rx * 0.6, ry: ry * 0.3, fill: TONGUE })]);
    yawnSvg.appendChild(gg); return gg;
  };
  const ovY = mkOval(740, 430, 46, 58), ovO = mkOval(1180, 470, 26, 30);
  for (const n of [ageL, young, old, cane, ovY, ovO]) gsap.set(n, { autoAlpha: 0 });
  fx.in(tl, ageL, cue('y5:Age') - 0.15); ctx.sfx('pop', cue('y5:Age'), { gain: 0.35 });
  fx.in(tl, young, cue('y5:mattered') - 0.2); fx.in(tl, ovY, cue('y5:little') - 0.2);
  fx.in(tl, old, cue('y5:Older') - 0.2); tl.to(cane, { autoAlpha: 1, duration: 0.25 }, cue('y5:Older'));
  fx.in(tl, ovO, cue('y5:yawn') - 0.15);
  fx.pulse(tl, ovO, cue('y5:less') - 0.05, { scale: 0.85 });
  fx.out(tl, age, cue('y6') - 0.3);

  // ------------------------------------------------------------ y6: no face needed; reading; the word
  const faceSvg = svgLayer(world);
  const bigOval = svg('g', {}, [svg('ellipse', { cx: 960, cy: 470, rx: 128, ry: 158, fill: C.coral }), svg('ellipse', { cx: 960, cy: 470, rx: 108, ry: 138, fill: MOUTH }), svg('ellipse', { cx: 960, cy: 560, rx: 70, ry: 40, fill: TONGUE })]);
  faceSvg.appendChild(bigOval); gsap.set(bigOval, { autoAlpha: 0, svgOrigin: '960 470' });
  fx.in(tl, bigOval, cue('y6:face') - 0.4);
  const noFace = keyPhrase(world, 'No *face* needed', { x: 960, y: 800, size: 88 });
  fx.in(tl, noFace, cue('y6:face') - 0.2); fx.out(tl, noFace, HID - 0.15); fx.out(tl, bigOval, HID - 0.2);
  const hidL = label(world, 'MOUTH HIDDEN', { x: 1330, y: 400, size: 80, color: C.cyan, cls: 't-display' });
  const stillL = label(world, 'STILL SPREADS', { x: 1330, y: 560, size: 80, color: C.sun, cls: 't-display' });
  fx.in(tl, hidL, cue('y6:mouth') - 0.1); fx.in(tl, stillL, cue('y6:spread') - 0.15); ctx.sfx('pop', cue('y6:spread') - 0.1, { gain: 0.35 });
  fx.out(tl, hidL, cue('y6:In') - 0.35); fx.out(tl, stillL, cue('y6:In') - 0.35);

  const page = (x, word, pre, post) => {
    const c = card(world, { x, y: 450, w: 470, h: 520, fill: C.paper, radius: 20, rotate: x < 960 ? -2 : 2 });
    const bars = [[0.86, 0], [0.7, 0], [0.92, 0], [0.4, 1], [0.8, 0], [0.66, 0], [0.88, 0]];
    bars.forEach(([w, hasWord], i) => {
      const top = 52 + i * 62;
      if (hasWord) {
        c.appendChild(el('div', 'abs', { left: '44px', top: top + 'px', width: '90px', height: '14px', borderRadius: '7px', background: '#CFC9BC' }));
        const wd = el('div', 't-display abs', { left: '150px', top: top - 22 + 'px', padding: '6px 14px 0', borderRadius: '10px', fontSize: '56px', lineHeight: '56px', color: C.ink, background: C.sun }, word);
        c.appendChild(wd); c.word = wd;
      } else c.appendChild(el('div', 'abs', { left: '44px', top: top + 'px', width: Math.round(382 * w) + 'px', height: '14px', borderRadius: '7px', background: '#CFC9BC' }));
    });
    return c;
  };
  const pgA = page(620, 'YAWN'), pgB = page(1300, 'HICCUPS');
  const l310 = label(world, '3 IN 10', { x: 620, y: 810, size: 84, color: C.coral, cls: 't-display' });
  const l110 = label(world, '1 IN 10', { x: 1300, y: 810, size: 84, color: C.paper, cls: 't-display' });
  fx.in(tl, pgA, cue('y6:experiment') - 0.15); ctx.sfx('swish', cue('y6:experiment') - 0.15, { gain: 0.4 });
  fx.in(tl, l310, cue('y6:three') - 0.1);
  fx.pulse(tl, pgA.word, cue('y6:yawning#2') - 0.1, { scale: 1.12 });
  fx.in(tl, pgB, cue('y6:against') - 0.15); ctx.sfx('swish', cue('y6:against') - 0.15, { gain: 0.35 });
  fx.in(tl, l110, cue('y6:one') - 0.1);
  fx.pulse(tl, pgB.word, cue('y6:hiccups') - 0.1, { scale: 1.12 });
  for (const n of [pgA, pgB, l310, l110]) fx.out(tl, n, cue('y6:And#2') - 0.3);
  // the word "yawn": tally strokes
  const wordY = el('div', 't-display', { fontSize: '170px', color: C.paper, whiteSpace: 'nowrap' }, `&ldquo;<span style="color:${C.sun}">YAWN</span>&rdquo;`);
  world.appendChild(wordY); place(wordY, 960, 380);
  fx.in(tl, wordY, cue('y6:word') - 0.25); ctx.sfx('pop', cue('y6:yawn') - 0.1, { gain: 0.35 });
  const tal = svgLayer(world); const strokes = [];
  for (let i = 0; i < 15; i++) {
    const grp = Math.floor(i / 5), k = i % 5, x0 = 960 - 330 + grp * 250 + k * 34;
    const ln = k < 4 ? svg('line', { x1: x0, y1: 560, x2: x0, y2: 680, stroke: C.sun, 'stroke-width': 12, 'stroke-linecap': 'round' })
      : svg('line', { x1: x0 - 150, y1: 660, x2: x0 + 14, y2: 580, stroke: C.sun, 'stroke-width': 12, 'stroke-linecap': 'round' });
    tal.appendChild(ln); strokes.push(ln); gsap.set(ln, { autoAlpha: 0 });
    tl.fromTo(ln, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.08, ease: 'none', immediateRender: false }, cue('y6:heard') + i * 0.12);
  }
  fx.out(tl, wordY, cue('y7') - 0.3); fx.out(tl, tal, cue('y7') - 0.3);

  // ------------------------------------------------------------ y7: count it
  const cc = countCard(world, { x: 700, y: 400, tl, scale: 1.25 });
  fx.in(tl, cc.node, cue('y7') - 0.15); ctx.sfx('swish', cue('y7') - 0.15, { gain: 0.4 });
  cc.highlight('yawns', cue('y7:yawned') - 0.1); cc.highlight('yawns', cue('y7:count') - 0.1);
  const lobe = Lobe(world, { x: 1460, y: 440, size: 290 }); lobe.idle(ctx, { amp: 7 }); lobe.look(-0.9, -0.1);
  fx.in(tl, lobe, cue('y7') + 0.2); lobe.blink(tl, cue('y7:building')); lobe.squint(tl, cue('y7:good') - 0.1, 0.9, 0.42);
  const trio = el('div', 'layer'); world.appendChild(trio);
  const tri = [pawn(trio, 830, 720, 120, C.coral), pawn(trio, 960, 720, 120, C.coral), pawn(trio, 1090, 720, 120, C.paper)];
  const third = label(trio, "ABOUT 1 IN 3 DIDN'T", { x: 960, y: 860, size: 64, color: C.paper, cls: 't-display' });
  for (const n of [...tri, third]) gsap.set(n, { autoAlpha: 0 });
  tri.forEach((f, i) => fx.in(tl, f, cue('y7:About') - 0.2 + i * 0.08, { dur: 0.3 }));
  fx.in(tl, third, cue('y7:three') - 0.1); fx.pulse(tl, tri[2], cue('y7:didn\'t#2') - 0.1, { scale: 1.15 });
  lobe.lookTo(tl, cue('y7:About'), -0.6, 0.8);
  fx.out(tl, cc.node, cue('y8') - 0.3); fx.out(tl, trio, cue('y8') - 0.3);

  // ------------------------------------------------------------ y8: see it / hear it -> do it
  tl.to(lobe, { x: 1640, y: 760, scale: 0.62, duration: 0.7, ease: 'power3.inOut' }, cue('y8') - 0.3);
  lobe.lookTo(tl, cue('y8'), -0.4, -0.9); lobe.squint(tl, cue('y8:sure'), 0.8, 0.3);
  const qm = label(world, '?', { x: 1640, y: 520, size: 150, color: C.cyan, cls: 't-display' });
  fx.in(tl, qm, cue('y8:knows') - 0.1); fx.out(tl, qm, cue('y8:But') - 0.2);
  // icons: yawn oval ~ scratch hand
  const icons = el('div', 'layer'); world.appendChild(icons);
  const iconC = card(icons, { x: 960, y: 250, w: 640, h: 250, fill: C.ink3, rim: 'rgba(120,140,255,.35)', radius: 30 });
  const { g: ig } = canvas2d(iconC, { w: 640, h: 250 });
  gsap.set(iconC, { autoAlpha: 0 });
  fx.in(tl, iconC, cue('y8:spread#2') - 0.2); ctx.sfx('pop', cue('y8:itch') - 0.1, { gain: 0.35 });
  const IC0 = cue('y8:spread#2') - 0.4;
  ctx.onFrame((t) => {
    if (t < IC0 - 0.1) return;
    ig.clearRect(0, 0, 640, 250);
    drawYawnIcon(ig, 130, 125, 62, loopO(t));
    ig.save(); ig.strokeStyle = C.mute; ig.lineWidth = 10; ig.lineCap = 'round'; ig.beginPath();
    for (let i = 0; i <= 20; i++) { const x = 228 + i * 3.6, y = 125 + 9 * Math.sin(i / 20 * TAU); i ? ig.lineTo(x, y) : ig.moveTo(x, y); } ig.stroke(); ig.restore();
    drawArm(ig, 405, 190, { s: 0.28 });
    const ph = 0.5 - 0.5 * Math.cos(TAU * t / 0.9), p0 = armPoint(405, 190, 0.32 + 0.16 * ph, { s: 0.28 });
    drawScratchHand(ig, p0.x, p0.y - 4, { s: 0.3, phase: ph, shadow: false });
  });
  const seeL = label(icons, 'SEE IT', { x: 470, y: 560, size: 90, color: C.paper, cls: 't-display' });
  const hearL = label(icons, 'HEAR IT', { x: 470, y: 730, size: 90, color: C.paper, cls: 't-display' });
  const doL = label(icons, 'DO IT', { x: 1270, y: 645, size: 120, color: C.sun, cls: 't-display' });
  const arr = svgLayer(icons);
  const a1 = arrow(arr, 690, 560, 1080, 630, { color: C.sun, width: 10, bend: 0.05 });
  const a2 = arrow(arr, 720, 730, 1080, 665, { color: C.sun, width: 10, bend: -0.05 });
  for (const n of [seeL, hearL, doL, a1, a2]) gsap.set(n, { autoAlpha: 0 });
  fx.in(tl, seeL, cue('y8:see') - 0.15); fx.in(tl, hearL, cue('y8:hear') - 0.15);
  tl.to(a1, { autoAlpha: 1, duration: 0.01 }, cue('y8:body') - 0.2); fx.draw(tl, a1.path, cue('y8:body') - 0.2, 0.4);
  tl.to(a2, { autoAlpha: 1, duration: 0.01 }, cue('y8:body') - 0.1); fx.draw(tl, a2.path, cue('y8:body') - 0.1, 0.4);
  fx.in(tl, doL, cue('y8:do') - 0.15); ctx.sfx('ding', cue('y8:do') - 0.1, { gain: 0.35 });
  lobe.lookTo(tl, cue('y8:see'), -0.9, -0.2); lobe.lookTo(tl, cue('y8:do'), -0.9, 0.1); lobe.blink(tl, cue('y8:ready'));

  // screens: their icons are drawn every frame
  ctx.onFrame((t) => { if (t > S1 - 0.2 && t < cue('y4') + 0.1) { scrA.draw(t); scrB.draw(t); } if (t > cue('y4') - 0.5 && t < cue('y5') + 0.1) scr3.draw(t); });
}
