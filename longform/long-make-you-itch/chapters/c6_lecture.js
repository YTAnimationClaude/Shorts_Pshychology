// Chapter 6: the twist (the itch lecture), Test 6 / 6 (try to tickle yourself), the mechanism, the ending.
// l1 the sealed "MY GUESS" envelope again; l2 a lecture hall from the back (itchy pictures, then calm ones, a "TV"
// camera); l3 scratch marks in the audience, two bars, a questionnaire; l4 the hall's screen becomes this video (four
// tiles); l5 the envelope opens next to the count card; t1 -> tickle1 still panel: one palm, a finger stroking it;
// t2 your finger vs a machine; t3 the 1/5 s delay; l6 the key diagram (prediction down, signals up, attention);
// l6b two dials; l7 a hand on its way to the head; l8 the ending echoes frame 0 (arm + ants, then the head's glows).
import { C, el, svg } from '/engine/js/core.js';
import { background, label, keyPhrase, headline, tag, card, figure, Lobe, fx, svgLayer, arrow, stageColors, stageProgress, canvas2d, camera, kicker } from '/engine/js/kit.js';
import { drawArm, armPoint, drawAnt, drawHead, HEAD, drawGlow, countCard, drawScratchHand, softShadow } from './lib/body.js';
import { drawPalm, handPoints, drawFinger, SLEEVE, SLEEVE2 } from './lib/hands.js';

const TAU = Math.PI * 2;
const SHADE = '#CFC9BC';
const sm = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const pr = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const HOOKARM = { x: 1240, y: 560, s: 0.74, rot: -0.14 };   // frame-0 arm of c1 (the ending echoes it)

// a pointing hand, fingertip at (x, y), the index finger along +x towards the hand (rot turns it around the tip)
function drawPointer(g, x, y, { s = 1, rot = 0, alpha = 1, flip = false } = {}) {
  if (alpha <= 0) return;
  g.save(); g.globalAlpha *= alpha;
  softShadow(g, x + Math.cos(rot) * 170 * s + 20 * s, y + Math.sin(rot) * 170 * s + 40 * s, 190 * s, 90 * s, 0.5);
  g.translate(x, y); g.rotate(rot); g.scale(flip ? -s : s, s);
  const shape = (col, dx, dy) => {
    g.save(); g.translate(dx, dy); g.fillStyle = col; g.strokeStyle = col; g.lineCap = 'round';
    g.lineWidth = 46; g.beginPath(); g.moveTo(23, 0); g.lineTo(175, 0); g.stroke();                    // index finger
    g.beginPath(); g.roundRect(140, -42, 175, 156, 54); g.fill();                                      // fist
    g.lineWidth = 42; g.beginPath(); g.moveTo(170, 38); g.lineTo(196, 44); g.stroke();                 // curled finger tips
    g.beginPath(); g.moveTo(176, 80); g.lineTo(200, 84); g.stroke();
    g.restore();
  };
  shape(SHADE, 6, 7); shape(C.paper, 0, 0);
  g.fillStyle = 'rgba(207,201,188,0.95)'; g.beginPath(); g.roundRect(168, 56, 60, 8, 4); g.fill();        // a crease
  g.fillStyle = '#E6E0D3'; g.beginPath(); g.roundRect(8, -19, 38, 16, 8); g.fill();                     // nail
  g.lineCap = 'round'; g.strokeStyle = SHADE; g.lineWidth = 36; g.beginPath(); g.moveTo(160, -30); g.lineTo(240, -46); g.stroke();   // thumb
  g.strokeStyle = C.paper; g.lineWidth = 32; g.beginPath(); g.moveTo(156, -34); g.lineTo(236, -50); g.stroke();
  g.fillStyle = SLEEVE2; g.beginPath(); g.roundRect(296, -64, 560, 196, 40); g.fill();                  // sleeve
  g.fillStyle = SLEEVE; g.beginPath(); g.roundRect(296, -64, 64, 196, [40, 12, 12, 40]); g.fill();
  g.restore();
}
// a simple flat robot arm with a soft round tip at (x, y), arm going up-right
function drawRobot(g, x, y, { s = 1, alpha = 1 } = {}) {
  if (alpha <= 0) return;
  g.save(); g.globalAlpha *= alpha; g.translate(x, y); g.scale(s, s);
  softShadow(g, 60, 40, 160, 60, 0.45);
  g.lineCap = 'round';
  const seg = (x1, y1, x2, y2, w, c1, c2) => { g.strokeStyle = c2; g.lineWidth = w; g.beginPath(); g.moveTo(x1 + 4, y1 + 6); g.lineTo(x2 + 4, y2 + 6); g.stroke(); g.strokeStyle = c1; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); };
  seg(40, -10, 230, -70, 44, '#A3A9C4', '#6A7194');
  seg(230, -70, 380, -330, 56, '#A3A9C4', '#6A7194');
  g.fillStyle = '#6A7194'; g.beginPath(); g.arc(234, -66, 38, 0, TAU); g.fill();
  g.fillStyle = '#C3C8DC'; g.beginPath(); g.arc(230, -70, 30, 0, TAU); g.fill();
  g.fillStyle = '#6A7194'; g.beginPath(); g.roundRect(14, -34, 52, 48, 12); g.fill();
  g.fillStyle = '#E6E2D8'; g.beginPath(); g.arc(0, 0, 30, 0, TAU); g.fill();                         // soft tip
  g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.arc(-9, -10, 10, 0, TAU); g.fill();
  g.restore();
}
// a flat beetle (screen picture of the itchy half): cute, dark, simple
function drawBeetle(g, x, y, { s = 1, t = 0 } = {}) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const step = Math.sin(t * TAU * 1.5) * 4;
  g.strokeStyle = '#151A33'; g.lineWidth = 5; g.lineCap = 'round';
  for (const sd of [-1, 1]) for (const [lx, k] of [[-22, 0], [0, 1], [22, 0]]) {
    const sw = (k ? step : -step) * sd;
    g.beginPath(); g.moveTo(lx, sd * 20); g.lineTo(lx + sw - 6, sd * 44); g.lineTo(lx + sw - 16, sd * 56); g.stroke();
  }
  g.fillStyle = '#151A33';
  g.beginPath(); g.ellipse(-6, 0, 46, 36, 0, 0, TAU); g.fill();
  g.beginPath(); g.ellipse(46, 0, 18, 16, 0, 0, TAU); g.fill();
  g.lineWidth = 3; for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(60, sd * 6); g.quadraticCurveTo(76, sd * 12, 80, sd * 26); g.stroke(); }
  g.strokeStyle = '#2A3468'; g.lineWidth = 3; g.beginPath(); g.moveTo(-50, 0); g.lineTo(36, 0); g.stroke();
  g.fillStyle = 'rgba(244,241,234,.25)'; g.beginPath(); g.ellipse(-18, -16, 16, 7, -0.2, 0, TAU); g.fill();
  g.restore();
}
function drawFlower(g, x, y, r) {
  g.fillStyle = C.paper; for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; g.beginPath(); g.ellipse(x + Math.cos(a) * r, y + Math.sin(a) * r, r * 0.8, r * 0.55, a, 0, TAU); g.fill(); }
  g.fillStyle = C.sun; g.beginPath(); g.arc(x, y, r * 0.55, 0, TAU); g.fill();
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const calm = ctx.layer('calm', 5), stim = ctx.layer('stim', 8), world = ctx.layer('world', 10), ui = ctx.layer('ui', 20);
  for (const l of [calm, stim, world, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const show = (n, at, d = 0.3) => tl.fromTo(n, { autoAlpha: 0 }, { autoAlpha: 1, duration: d, ease: 'none', immediateRender: false }, at);
  const hide = (n, at, d = 0.3) => tl.fromTo(n, { autoAlpha: 1 }, { autoAlpha: 0, duration: d, ease: 'none', immediateRender: false }, at);
  const hidden = (...ns) => { for (const n of ns) gsap.set(n, { autoAlpha: 0 }); };
  const RIM = 'rgba(120,140,255,.35)';

  // ------------------------------------------------------------ l1: the sealed guess (same look as c1)
  const mkEnvelope = (x, y, rot) => {
    const env = card(world, { x, y, w: 560, h: 360, fill: C.paper, rotate: rot });
    const es = svgLayer(env, { w: 560, h: 360 });
    const flapShut = svg('g', {}, [
      svg('path', { d: 'M0 0 L280 210 L560 0 Z', fill: SHADE }),
      svg('path', { d: 'M0 0 L280 196 L560 0 Z', fill: '#E9E4D9' }),
    ]);
    const seal = svg('g', {}, [
      svg('circle', { cx: 286, cy: 206, r: 50, fill: '#C93A31' }), svg('circle', { cx: 280, cy: 198, r: 50, fill: C.coral }),
      svg('circle', { cx: 280, cy: 198, r: 28, fill: '#FF8F85', opacity: 0.6 }),
    ]);
    es.append(svg('path', { d: 'M0 360 L280 170 L560 360 Z', fill: '#E6E1D6' }), flapShut, seal);
    env.flapShut = flapShut; env.seal = seal; return env;
  };
  const env1 = mkEnvelope(700, 500, -4);
  const mg = label(world, 'MY GUESS', { x: 700, y: 790, size: 64, color: C.cyan, cls: 't-mono', weight: 700 });
  const lobe1 = Lobe(world, { x: 1420, y: 500, size: 300 }); lobe1.idle(ctx, { amp: 6 }); lobe1.look(-0.9, 0.1);
  hidden(env1, mg, lobe1);
  fx.in(tl, env1, 0.15); fx.in(tl, mg, 0.35); fx.in(tl, lobe1, 0.25); ctx.sfx('swish', 0.15, { gain: 0.4 });
  tl.to(env1, { rotation: 3, duration: 0.3, ease: 'back.out(3)' }, cue('l1:guess') - 0.1);
  lobe1.squint(tl, cue('l1:guess'), 1.0, 0.5); fx.pulse(tl, env1, cue('l1:numbers') - 0.05, { scale: 1.06 });
  lobe1.lookTo(tl, cue("l1:Here's") - 0.1, 0.4, -0.5); lobe1.blink(tl, cue('l1:comes'));
  for (const n of [env1, mg, lobe1]) fx.out(tl, n, cue('l2') - 0.3);

  // ------------------------------------------------------------ l2-l4: the lecture hall (one layer + camera)
  const hall = el('div', 'layer'); world.appendChild(hall); const cam = camera(hall);
  hidden(hall);
  const HS = { x: 960, y: 280, w: 620, h: 340 };                 // the hall's screen
  const hs = svgLayer(hall);
  hs.append(
    svg('rect', { x: 360, y: 466, width: 1200, height: 60, rx: 14, fill: '#1C2550' }),
    svg('rect', { x: 360, y: 466, width: 1200, height: 8, rx: 4, fill: '#2A3468' }),
  );
  const scr = card(hall, { x: HS.x, y: HS.y, w: HS.w + 24, h: HS.h + 24, fill: '#2A3468', rim: RIM, radius: 18 });
  const { g: hg } = canvas2d(hall);
  const speaker = figure(hall, { x: 1440, y: 390, size: 150, color: C.cyan });
  const rows = [[6, 600, 82], [7, 700, 98], [8, 812, 114], [9, 936, 130]];
  const aud = [];
  rows.forEach(([n, y, size], r) => {
    for (let i = 0; i < n; i++) {
      const x = 960 + (i - (n - 1) / 2) * size * 1.3 + (r % 2 ? size * 0.2 : 0);
      aud.push({ x, y, size, f: figure(hall, { x, y, size, color: r === 3 ? C.paper : r === 2 ? '#E8E3D8' : r === 1 ? '#DAD5CA' : SHADE }) });
    }
  });
  // the TV camera on a tripod
  const camG = svgLayer(hall);
  const tvcam = svg('g', {}, [
    svg('path', { d: 'M1700 600 L1650 760 M1700 600 L1750 760 M1700 600 L1700 760', stroke: '#8D94B8', 'stroke-width': 10, 'stroke-linecap': 'round', fill: 'none' }),
    svg('rect', { x: 1630, y: 530, width: 140, height: 80, rx: 14, fill: '#3A4475' }),
    svg('rect', { x: 1584, y: 548, width: 54, height: 44, rx: 8, fill: '#2A3468' }),
    svg('circle', { cx: 1584, cy: 570, r: 18, fill: '#151A33' }),
    svg('circle', { cx: 1748, cy: 546, r: 7, fill: C.coral }),
  ]);
  camG.appendChild(tvcam);
  const tvL = label(hall, 'TV CAMERAS', { x: 1700, y: 460, size: 52, color: C.cyan, cls: 't-mono', weight: 700 });
  const half1 = label(hall, 'FIRST HALF:\nITCHY', { x: 360, y: 250, size: 64, color: C.paper, cls: 't-display', width: 460 });
  const half2 = label(hall, 'SECOND HALF:\nRELAXING', { x: 360, y: 250, size: 64, color: C.paper, cls: 't-display', width: 460 });
  half1.style.lineHeight = half2.style.lineHeight = '1.05';
  const ger = label(hall, 'GERMANY', { x: 360, y: 110, size: 52, color: C.cyan, cls: 't-mono', weight: 700 });
  hidden(speaker, tvcam, tvL, half1, half2, ger);
  const L2 = cue('l2');
  fx.fadeIn(tl, hall, L2 - 0.2, 0.4);
  aud.forEach((a, i) => fx.in(tl, a.f, L2 - 0.1 + i * 0.025, { dur: 0.3 }));
  fx.in(tl, ger, cue('l2:Germany') - 0.15);
  fx.in(tl, speaker, cue('l2:lecture') - 0.2); ctx.sfx('pop', cue('l2:lecture') - 0.15, { gain: 0.35 });
  fx.out(tl, ger, cue('l2:The') - 0.3);
  fx.in(tl, half1, cue('l2:first') - 0.15); fx.out(tl, half1, cue('l2:second') - 0.3);
  fx.in(tl, half2, cue('l2:second') - 0.1); fx.out(tl, half2, cue('l2:cameras') - 0.3);
  tl.to(tvcam, { autoAlpha: 1, duration: 0.3 }, cue('l2:cameras') - 0.2); fx.in(tl, tvL, cue('l2:filmed') - 0.15);
  ctx.sfx('pop', cue('l2:cameras') - 0.1, { gain: 0.35 });
  fx.out(tl, tvL, cue('l3') - 0.3); tl.to(tvcam, { autoAlpha: 0, duration: 0.25 }, cue('l3') - 0.3);

  // screen modes: 0 blank, 1 itchy (beetle + ants), 2 calm (a hand with a flower)
  const SCR = { itchy: 0, calm: 0, on: 0 };
  tl.to(SCR, { on: 1, duration: 0.3 }, cue('l2:lecture') - 0.1);
  tl.to(SCR, { itchy: 1, duration: 0.35 }, cue('l2:itchy') - 0.15);
  tl.to(SCR, { itchy: 0, calm: 1, duration: 0.35 }, cue('l2:second') - 0.1);
  tl.to(SCR, { calm: 0, itchy: 1, duration: 0.3 }, cue('l3') - 0.1);             // l3: "during the itchy half"
  tl.to(SCR, { itchy: 0, calm: 1, duration: 0.3 }, cue('l3:clearly') - 0.1);
  const IT0 = cue('l3') - 0.1, IT1 = cue('l3:clearly') - 0.1, CA1 = cue('l3:Afterwards');
  const rMark = ctx.rng('marks'); const marks = aud.map(() => ({ r: rMark(), d: rMark() * 1.2, side: rMark() < 0.5 ? -1 : 1, ph: rMark() * 6 }));
  const HL = { a: 1 };
  ctx.onFrame((t) => {
    hg.clearRect(0, 0, 1920, 1080);
    const x0 = HS.x - HS.w / 2, y0 = HS.y - HS.h / 2;
    hg.save(); hg.beginPath(); hg.rect(x0, y0, HS.w, HS.h); hg.clip();
    hg.fillStyle = '#0F1430'; hg.fillRect(x0, y0, HS.w, HS.h);
    if (SCR.on > 0.001) {
      hg.globalAlpha = SCR.on;
      if (SCR.itchy > 0.001) {
        hg.save(); hg.globalAlpha *= SCR.itchy; hg.fillStyle = '#E3DDCF'; hg.fillRect(x0, y0, HS.w, HS.h);
        drawBeetle(hg, x0 + 210 + 10 * Math.sin(t * 0.7), y0 + 170, { s: 1.5, t });
        for (let k = 0; k < 3; k++) { const u = ((t * 40 + k * 140) % 300); drawAnt(hg, x0 + 360 + u * 0.6, y0 + 80 + k * 90 + 10 * Math.sin(t + k), { s: 1.8, dir: 0.3 * Math.sin(t + k), t: t + k }); }
        hg.restore();
      }
      if (SCR.calm > 0.001) {
        hg.save(); hg.globalAlpha *= SCR.calm; hg.fillStyle = '#BFE3EA'; hg.fillRect(x0, y0, HS.w, HS.h);
        drawPalm(hg, x0 + 300, y0 + 250, { s: 0.55, side: 'L' }); drawFlower(hg, x0 + 305, y0 + 222, 18);
        hg.restore();
      }
    }
    hg.restore();
    // scratch marks in the audience: many during the itchy half, few during the calm half
    if (t > IT0 && t < CA1 + 0.5) {
      aud.forEach((a, i) => {
        const M = marks[i];
        const share = t < IT1 ? 0.72 : 0.16;
        if (M.r > share) return;
        const on = sm(pr(t, (t < IT1 ? IT0 : IT1) + M.d * 0.8, (t < IT1 ? IT0 : IT1) + M.d * 0.8 + 0.25)) * (1 - sm(pr(t, CA1, CA1 + 0.4)));
        if (on <= 0.01) return;
        const k = a.size / 100, hx = a.x + M.side * 26 * k, hy = a.y - 50 * k;
        const w = Math.sin((t + M.ph) * TAU * 1.6);
        hg.save(); hg.globalAlpha = on;
        hg.fillStyle = C.paper; hg.beginPath(); hg.ellipse(hx + M.side * 8 * k, hy - 22 * k + w * 4 * k, 11 * k, 13 * k, 0, 0, TAU); hg.fill();
        hg.strokeStyle = SHADE; hg.lineWidth = 4 * k; hg.lineCap = 'round';
        for (const j of [1, 2]) { hg.beginPath(); hg.arc(hx + M.side * 8 * k, hy - 22 * k, (18 + j * 10) * k, M.side > 0 ? -0.9 : Math.PI - 0.5, M.side > 0 ? 0.5 : Math.PI + 0.9); hg.globalAlpha = on * (0.55 + 0.35 * Math.abs(w)) / j; hg.stroke(); }
        hg.restore();
      });
    }
  });

  // ------------------------------------------------------------ l3: bars, questionnaire, "nobody touched them"
  cam.to(tl, cue('l3') - 0.25, { x: 1605, y: 520, scale: 0.62 }, 0.7, 'power3.inOut');
  const barBox = el('div', 'layer'); world.appendChild(barBox); hidden(barBox);
  const mkBar = (x, hFull, color, text) => {
    const base = 760;
    const b = el('div', 'abs', { left: x - 80 + 'px', top: base - hFull + 'px', width: '160px', height: hFull + 'px', background: color, borderRadius: '18px 18px 0 0', transformOrigin: '50% 100%' });
    barBox.appendChild(b); gsap.set(b, { scaleY: 0 });
    label(barBox, text, { x, y: base + 80, size: 52, color: C.paper, cls: 't-display', width: 300 }).style.lineHeight = '1.05';
    return b;
  };
  barBox.appendChild(el('div', 'abs', { left: '1170px', top: '760px', width: '560px', height: '5px', background: C.line, borderRadius: '3px' }));
  const bI = mkBar(1310, 420, C.coral, 'ITCHY\nHALF'), bR = mkBar(1590, 150, '#8D94B8', 'RELAXING\nHALF');
  show(barBox, cue('l3:audience') - 0.2);
  tl.to(bI, { scaleY: 1, duration: 0.7, ease: 'power3.out' }, cue('l3:scratched') - 0.1);
  tl.to(bR, { scaleY: 1, duration: 0.6, ease: 'power3.out' }, cue('l3:more') - 0.05);
  ctx.sfx('rise', cue('l3:scratched') - 0.1, { gain: 0.25 });
  hide(barBox, cue('l3:Afterwards') - 0.3, 0.25);
  const q = card(world, { x: 1450, y: 470, w: 560, h: 520, fill: C.paper, radius: 24, rotate: 2 });
  q.appendChild(el('div', 't-display', { position: 'absolute', left: 0, top: '50px', width: '560px', textAlign: 'center', fontSize: '72px', color: C.ink }, 'HOW ITCHY?'));
  for (let i = 0; i < 2; i++) q.appendChild(el('div', 'abs', { left: '60px', top: 160 + i * 34 + 'px', width: 440 - i * 120 + 'px', height: '14px', borderRadius: '7px', background: SHADE }));
  const qs = svgLayer(q, { w: 560, h: 520 });
  qs.appendChild(svg('line', { x1: 80, y1: 330, x2: 480, y2: 330, stroke: SHADE, 'stroke-width': 8, 'stroke-linecap': 'round' }));
  for (let i = 0; i < 5; i++) qs.appendChild(svg('circle', { cx: 80 + i * 100, cy: 330, r: 26, fill: C.paper, stroke: '#8D94B8', 'stroke-width': 6 }));
  const tick = svg('path', { d: 'M360 330 L378 352 L412 302', fill: 'none', stroke: C.coral, 'stroke-width': 12, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  qs.appendChild(tick);
  q.appendChild(el('div', 't-body abs', { left: '40px', top: '400px', width: '160px', textAlign: 'center', fontSize: '48px', color: '#6A7194' }, 'LOW'));
  q.appendChild(el('div', 't-body abs', { left: '360px', top: '400px', width: '160px', textAlign: 'center', fontSize: '48px', color: C.coral }, 'HIGH'));
  hidden(q);
  fx.in(tl, q, cue('l3:Afterwards') - 0.15); ctx.sfx('swish', cue('l3:Afterwards') - 0.15, { gain: 0.4 });
  fx.draw(tl, tick, cue('l3:itchier') - 0.1, 0.35); ctx.sfx('tick', cue('l3:itchier'), { gain: 0.5 });
  const nob = keyPhrase(world, 'Nobody *touched* them', { x: 1440, y: 870, size: 72 });
  fx.in(tl, nob, cue('l3:Nobody') - 0.15);
  fx.out(tl, q, cue('l4') - 0.35); fx.out(tl, nob, cue('l4') - 0.35);

  // ------------------------------------------------------------ l4: the screen becomes this video
  const L4 = cue('l4');
  cam.to(tl, L4 - 0.3, { x: 960, y: 290, scale: 2 }, 0.75, 'power3.inOut');
  tl.to(speaker, { autoAlpha: 0, duration: 0.2 }, L4 - 0.3);
  const ov = card(world, { x: 960, y: 520, w: (HS.w + 24) * 2, h: (HS.h + 24) * 2, fill: '#2A3468', rim: RIM, radius: 36 });
  const ovIn = el('div', 'abs', { left: '24px', top: '24px', width: HS.w * 2 + 'px', height: HS.h * 2 + 'px', background: '#0F1430', borderRadius: '6px' });
  ov.appendChild(ovIn); hidden(ov);
  tl.to(ov, { autoAlpha: 1, duration: 0.2, ease: 'none' }, L4 + 0.45);
  tl.to(hall, { autoAlpha: 0, duration: 0.01 }, L4 + 0.66);
  const TW = 560, TH = 290;
  const tiles = [0, 1, 2, 3].map((i) => {
    const x = 24 + 20 + (i % 2) * (TW + 40), y = 24 + 30 + Math.floor(i / 2) * (TH + 40);
    const c = el('div', 'abs', { left: x + 'px', top: y + 'px', width: TW + 'px', height: TH + 'px', borderRadius: '18px', background: '#E3DDCF', overflow: 'hidden' });
    ov.appendChild(c); const { g: cg } = canvas2d(c, { w: TW, h: TH }); c.g = cg; gsap.set(c, { autoAlpha: 0 }); return c;
  });
  const itchW = el('div', 't-display', { position: 'absolute', left: 0, top: '70px', width: TW + 'px', textAlign: 'center', fontSize: '170px', color: C.coral }, 'ITCH');
  tiles[3].appendChild(itchW); tiles[3].style.background = '#1C2550';
  ['l4:scratching', 'l4:ants', 'l4:pin', 'l4:itch'].forEach((c, i) => { fx.in(tl, tiles[i], cue(c) - 0.15, { dur: 0.3, from: 0.85, y: 0 }); ctx.sfx('pop', cue(c) - 0.1, { gain: 0.35, pitch: i * 2 }); });
  fx.pulse(tl, itchW, cue('l4:again') - 0.05, { scale: 1.12 }); fx.pulse(tl, itchW, cue('l4:again#2') - 0.05, { scale: 1.12 });
  const tenL = label(world, 'ABOUT 10 MINUTES', { x: 960, y: 908, size: 52, color: C.cyan, cls: 't-mono', weight: 700 });
  hidden(tenL); fx.in(tl, tenL, cue('l4:ten') - 0.15);
  const T4 = L4 + 0.3;
  ctx.onFrame((t) => {
    if (t < T4 || t > cue('l5') + 0.2) return;
    let g = tiles[0].g; g.clearRect(0, 0, TW, TH);
    drawArm(g, 150, 170, { s: 0.42 });
    const ph = 0.5 - 0.5 * Math.cos(TAU * t / 0.9), p = armPoint(150, 170, 0.3 + 0.3 * ph, { s: 0.42 });
    drawScratchHand(g, p.x, p.y - 4, { s: 0.42, phase: ph });
    g = tiles[1].g; g.clearRect(0, 0, TW, TH);
    drawArm(g, 150, 160, { s: 0.42 });
    for (let k = 0; k < 3; k++) { const u = 0.08 + ((t * 0.09 + k * 0.28) % 0.8), q2 = armPoint(150, 160, u, { s: 0.42, v: [-0.3, 0.25, 0][k] }); drawAnt(g, q2.x, q2.y, { s: 1.1, dir: q2.a, t: t + k }); }
    g = tiles[2].g; g.clearRect(0, 0, TW, TH);
    drawFinger(g, 220, 70, { s: 0.42 });
    const px = 330 + 70 * (0.5 + 0.5 * Math.cos(TAU * t / 2.4));
    g.strokeStyle = SHADE; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(px, 100); g.lineTo(px + 170, 100); g.stroke();
    g.fillStyle = C.sun; g.beginPath(); g.arc(px + 176, 100, 16, 0, TAU); g.fill();
  });
  fx.out(tl, ov, cue('l5') - 0.3); fx.out(tl, tenL, cue('l5') - 0.3);

  // ------------------------------------------------------------ l5: the envelope opens
  const L5 = cue('l5');
  const envB = card(world, { x: 620, y: 700, w: 600, h: 300, fill: '#D9D3C6', radius: 18, rotate: -2 });
  const flap = svgLayer(envB, { w: 600, h: 300 }); flap.appendChild(svg('path', { d: 'M0 0 L300 -190 L600 0 Z', fill: '#E9E4D9' }));
  const letter = card(world, { x: 620, y: 470, w: 560, h: 420, fill: C.paper, radius: 14, rotate: -2 });
  const lines = [['AT LEAST <span style="color:#FF5A4E">1</span> SCRATCH', 'l5:least'], ['MAYBE MORE', 'l5:maybe'], ['POSSIBLY A <span style="color:#C99A00">YAWN</span>', 'l5:possibly']];
  const lineEls = lines.map(([txt], i) => { const d = el('div', 't-display abs', { left: '30px', top: 50 + i * 92 + 'px', width: '500px', textAlign: 'center', fontSize: '58px', color: C.ink, whiteSpace: 'nowrap' }, txt); letter.appendChild(d); return d; });
  const envF = svgLayer(world);
  const front = svg('g', { transform: 'rotate(-2 620 700)' }, [
    svg('path', { d: 'M320 550 L620 720 L920 550 L920 850 L320 850 Z', fill: '#EDE8DD' }),
    svg('path', { d: 'M320 850 L620 690 L920 850 Z', fill: '#E3DDD0' }),
  ]);
  envF.appendChild(front);
  hidden(envB, letter, front, ...lineEls);
  fx.in(tl, envB, L5 - 0.15); tl.to(front, { autoAlpha: 1, duration: 0.2 }, L5 - 0.1); ctx.sfx('swish', L5 - 0.15, { gain: 0.4 });
  tl.fromTo(letter, { autoAlpha: 1, y: 700 }, { y: 470, duration: 0.6, ease: 'power3.out', immediateRender: false }, cue('l5:guess') - 0.1);
  lines.forEach(([, c], i) => { fx.in(tl, lineEls[i], cue(c) - 0.2, { dur: 0.3 }); ctx.sfx('pop', cue(c) - 0.15, { gain: 0.35, pitch: i * 2 }); });
  const cc = countCard(world, { x: 1390, y: 460, tl });
  const yc = label(world, 'YOUR COUNT', { x: 1390, y: 290, size: 52, color: C.cyan, cls: 't-mono', weight: 700 });
  hidden(cc.node, yc);
  fx.in(tl, cc.node, cue('l5:count') - 0.2); fx.in(tl, yc, cue('l5:count') - 0.1);
  cc.highlight('scratches', cue('l5:scratch') - 0.1); cc.highlight('yawns', cue('l5:yawn') - 0.1);
  const lobe5 = Lobe(world, { x: 1640, y: 790, size: 190 }); lobe5.idle(ctx, { amp: 5 }); lobe5.look(-0.9, -0.4); hidden(lobe5);
  fx.in(tl, lobe5, L5 + 0.1); lobe5.squint(tl, cue('l5:Did') - 0.1, 1.0, 0.5); lobe5.lookTo(tl, cue('l5:Did') - 0.1, -0.2, -0.6);
  for (const n of [envB, letter, front, cc.node, yc, lobe5]) fx.out(tl, n, cue('t1') - 0.3);

  // ------------------------------------------------------------ t1 -> tickle1: try to tickle yourself
  const T1 = cue('t1'), TK = ctx.beat('tickle1'), PIN = cue('t1:Run') - 0.45, POUT = cue('t2') - 0.3;
  const t6 = tag(ui, 'Test 6 / 6'); hidden(t6);
  show(t6, T1 - 0.1, 0.4); hide(t6, PIN - 0.1); show(t6, POUT + 0.2, 0.4); hide(t6, cue('l6') - 0.4);
  const lobeT = Lobe(world, { x: 960, y: 450, size: 300 }); lobeT.idle(ctx, { amp: 6 }); lobeT.look(0, 0); hidden(lobeT);
  fx.in(tl, lobeT, T1 - 0.05);
  const pred = keyPhrase(world, 'Your brain *predicts*', { x: 960, y: 780, size: 96 });
  fx.in(tl, pred, cue('t1:predicts') - 0.15); fx.out(tl, pred, cue('t1:Try') - 0.25);
  const tick6 = keyPhrase(world, 'Tickle *yourself*', { x: 960, y: 780, size: 96 });
  fx.in(tl, tick6, cue('t1:tickle') - 0.15);
  lobeT.squint(tl, cue('t1:yourself'), 0.6, 0.4);
  fx.out(tl, tick6, PIN - 0.1); fx.out(tl, lobeT, PIN - 0.1);
  {
    const sc = stageColors(stageProgress(ctx, ctx.T0 + PIN));
    const p = el('div', 'layer', { background: `radial-gradient(1500px 1000px at 50% 42%, ${sc.ink3} 0%, ${sc.ink2} 40%, ${sc.ink} 80%)` });
    p.appendChild(el('div', 'layer', { background: `radial-gradient(95% 95% at 50% 46%, transparent 52%, color-mix(in srgb, ${sc.ink0} 78%, transparent) 100%)` }));
    calm.appendChild(p); hidden(p); show(p, PIN, 0.5); hide(p, POUT, 0.5);
    const pb = el('div', 'abs', { left: '760px', top: '1004px', width: '400px', height: '6px', borderRadius: '3px', background: 'rgba(244,241,234,.12)' });
    const pf = el('div', 'abs', { left: 0, top: 0, width: '400px', height: '6px', borderRadius: '3px', background: 'rgba(255,210,63,.55)', transformOrigin: '0 50%' });
    pb.appendChild(pf); ui.appendChild(pb); hidden(pb); gsap.set(pf, { scaleX: 0 });
    show(pb, TK.s - 0.3); tl.to(pf, { scaleX: 1, duration: TK.e - TK.s, ease: 'none' }, TK.s); hide(pb, TK.e + 0.1);
  }
  const tyL = label(ui, 'TICKLE YOURSELF', { x: 960, y: 120, size: 56, color: C.cyan, cls: 't-mono', weight: 700 });
  hidden(tyL); show(tyL, PIN + 0.2, 0.4); hide(tyL, PIN + 2.6, 0.6);
  const { g } = canvas2d(stim);
  const TKD = { a: 0 };
  tl.fromTo(TKD, { a: 0 }, { a: 1, duration: 0.5, ease: 'none', immediateRender: false }, PIN);
  tl.to(TKD, { a: 0, duration: 0.4, ease: 'none' }, POUT);
  const PALM = { x: 860, y: 600, s: 1.05 };
  const strokeX = (t, t0, per, cx, amp) => { const u = Math.max(0, t - t0); return cx + amp * -Math.cos(TAU * u / (2 * per)); };   // one pass per `per` s
  const ST0 = cue('t1:Run') + 0.1;

  // ------------------------------------------------------------ t2: your finger vs a machine
  const mkPanel = (x, title, tColor) => {
    const c = card(world, { x, y: 430, w: 700, h: 560, fill: C.ink3, rim: RIM, radius: 30 });
    const { g: cg } = canvas2d(c, { w: 700, h: 560 }); c.g = cg;
    c.appendChild(el('div', 't-display abs', { left: '40px', top: '34px', fontSize: '60px', color: tColor, whiteSpace: 'nowrap' }, title));
    const track = el('div', 'abs', { left: '600px', top: '140px', width: '50px', height: '380px', borderRadius: '25px', background: 'rgba(2,4,14,.45)', overflow: 'hidden' });
    const fill = el('div', 'abs', { left: 0, top: 0, width: '50px', height: '380px', background: C.coral, transformOrigin: '50% 100%' });
    track.appendChild(fill); c.appendChild(track); gsap.set(fill, { scaleY: 0 }); c.fill = fill;
    return c;
  };
  const pF = mkPanel(560, 'YOUR FINGER', C.paper), pM = mkPanel(1360, 'A MACHINE', C.paper);
  hidden(pF, pM);
  const T2 = cue('t2');
  fx.in(tl, pF, T2 - 0.1); tl.to(pF.fill, { scaleY: 0.22, duration: 0.6, ease: 'power3.out' }, cue('t2:barely') - 0.05);
  fx.in(tl, pM, cue('t2:machine') - 0.25); ctx.sfx('swish', cue('t2:machine') - 0.25, { gain: 0.4 });
  tl.to(pM.fill, { scaleY: 0.82, duration: 0.7, ease: 'power3.out' }, cue('t2:machine') + 0.1); ctx.sfx('rise', cue('t2:machine'), { gain: 0.25 });
  fx.pulse(tl, pF, cue('t2:own') - 0.1, { scale: 1.04 });
  const lobe2 = Lobe(world, { x: 960, y: 845, size: 170 }); lobe2.idle(ctx, { amp: 4 }); lobe2.look(-0.8, -0.6); hidden(lobe2);
  fx.in(tl, lobe2, cue('t2:Your') - 0.2);
  const pa = svgLayer(world);
  const parr = arrow(pa, 880, 820, 470, 600, { color: C.coral, width: 11, bend: -0.2 });
  const dial = svg('g', {}, [svg('circle', { cx: 640, cy: 790, r: 42, fill: C.ink3, stroke: C.coral, 'stroke-width': 7 }), svg('line', { x1: 620, y1: 790, x2: 660, y2: 790, stroke: C.coral, 'stroke-width': 9, 'stroke-linecap': 'round' })]);
  pa.appendChild(dial); hidden(parr, dial);
  tl.to(parr, { autoAlpha: 1, duration: 0.01 }, cue('t2:knew') - 0.1); fx.draw(tl, parr.path, cue('t2:knew') - 0.1, 0.5);
  lobe2.lookTo(tl, cue('t2:where') - 0.1, -1, -0.4); lobe2.blink(tl, cue('t2:land'));
  fx.in(tl, dial, cue('t2:turned') - 0.15); ctx.sfx('tick', cue('t2:down') - 0.05, { gain: 0.5 });
  tl.to(pF.fill, { scaleY: 0.1, duration: 0.5, ease: 'power2.inOut' }, cue('t2:down') - 0.1);
  for (const n of [pF, pM, lobe2, parr, dial]) fx.out(tl, n, cue('t3') - 0.3);
  ctx.onFrame((t) => {
    if (t < T2 - 0.3 || t > cue('t3') + 0.1) return;
    for (const [P, robot] of [[pF, false], [pM, true]]) {
      const cg = P.g; cg.clearRect(0, 0, 700, 560);
      drawPalm(cg, 280, 420, { s: 0.52, side: 'L' });
      const x = strokeX(t, T2, 1.2, 290, 55), y = 400;
      if (robot) drawRobot(cg, x, y, { s: 0.75 }); else drawPointer(cg, x, y, { s: 0.4, rot: 0.3 });
    }
  });

  // ------------------------------------------------------------ t3: the delay
  const T3 = cue('t3');
  const tlS = svgLayer(world);
  const lineG = svg('g', {}, [
    svg('line', { x1: 300, y1: 520, x2: 1320, y2: 520, stroke: 'rgba(244,241,234,.25)', 'stroke-width': 8, 'stroke-linecap': 'round' }),
    svg('path', { d: 'M560 440 L560 420 L1060 420 L1060 440', fill: 'none', stroke: C.sun, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
  ]);
  tlS.appendChild(lineG);
  const dly = label(world, 'DELAY', { x: 810, y: 640, size: 96, color: C.sun, cls: 't-display' });
  const fifth = label(world, '1/5 SECOND', { x: 810, y: 350, size: 64, color: C.cyan, cls: 't-mono', weight: 700 });
  // meter on the right: rises to the machine's level
  const mt = el('div', 'abs', { left: '1610px', top: '240px', width: '60px', height: '520px', borderRadius: '30px', background: 'rgba(2,4,14,.45)', overflow: 'hidden' });
  const mf = el('div', 'abs', { left: 0, top: 0, width: '60px', height: '520px', background: C.coral, transformOrigin: '50% 100%' });
  mt.appendChild(mf); world.appendChild(mt); gsap.set(mf, { scaleY: 0.12 });
  const mline = el('div', 'abs', { left: '1580px', top: 240 + 520 * 0.18 + 'px', width: '120px', height: '0px', borderTop: `6px dashed ${C.cyan}` });
  world.appendChild(mline);
  const mlab = label(world, 'MACHINE', { x: 1640, y: 180, size: 52, color: C.cyan, cls: 't-mono', weight: 700 });
  hidden(lineG, dly, fifth, mt, mline, mlab);
  const TL = { a: 0, dot: -1, touch: 0 };
  tl.fromTo(TL, { a: 0 }, { a: 1, duration: 0.4, ease: 'none', immediateRender: false }, T3 - 0.1);
  tl.to(lineG, { autoAlpha: 1, duration: 0.3 }, T3);
  fx.in(tl, mt, T3 + 0.1); tl.to(mline, { autoAlpha: 1, duration: 0.3 }, T3 + 0.3); fx.in(tl, mlab, T3 + 0.3);
  fx.in(tl, dly, cue('t3:delay') - 0.15); ctx.sfx('pop', cue('t3:delay') - 0.1, { gain: 0.4 });
  fx.in(tl, fifth, cue('t3:fifth') - 0.15);
  tl.fromTo(TL, { dot: 0 }, { dot: 1, duration: cue('t3:touch') - cue('t3:movement') + 0.2, ease: 'none', immediateRender: false }, cue('t3:movement') - 0.1);
  tl.to(TL, { touch: 1, duration: 0.25, ease: 'power2.out' }, cue('t3:touch') - 0.05);
  tl.to(mf, { scaleY: 0.82, duration: 0.9, ease: 'power3.out' }, cue('t3:tickled') - 0.2); ctx.sfx('rise', cue('t3:tickled') - 0.2, { gain: 0.3 });
  fx.pulse(tl, mlab, cue("t3:machine's") - 0.1);
  for (const n of [lineG, dly, fifth, mt, mline, mlab]) fx.out(tl, n, cue('l6') - 0.3);
  tl.to(TL, { a: 0, duration: 0.25 }, cue('l6') - 0.3);

  // ------------------------------------------------------------ l6: the key diagram
  const L6 = cue('l6');
  const lobe6 = Lobe(world, { x: 960, y: 225, size: 190 }); lobe6.idle(ctx, { amp: 4 }); lobe6.look(0, 0.8); hidden(lobe6);
  const ARM6 = { x: 700, y: 700, s: 0.85 };
  const idea = label(world, 'ONE LEADING IDEA', { x: 960, y: 420, size: 56, color: C.cyan, cls: 't-mono', weight: 700 });
  hidden(idea);
  fx.in(tl, lobe6, L6 - 0.05); fx.in(tl, idea, cue('l6:leading') - 0.15); fx.out(tl, idea, cue('l6:Your') - 0.2);
  const D = { arm: 0, sig: 0, bright: 0, spot: 0 };
  tl.to(D, { arm: 1, duration: 0.45, ease: 'none' }, cue('l6:skin') - 0.4);
  tl.to(D, { sig: 1, duration: 0.5, ease: 'none' }, cue('l6:signals') - 0.2);
  const dg = svgLayer(world);
  const parr6 = arrow(dg, 870, 330, 780, 610, { color: C.coral, width: 12, bend: 0.25 });
  hidden(parr6);
  tl.to(parr6, { autoAlpha: 1, duration: 0.01 }, cue('l6:predicts') - 0.15); fx.draw(tl, parr6.path, cue('l6:predicts') - 0.15, 0.5);
  ctx.sfx('whoosh', cue('l6:predicts') - 0.15, { gain: 0.35 });
  const keyP = keyPhrase(world, 'Your brain *predicts* your skin', { x: 960, y: 905, size: 76 });
  fx.in(tl, keyP, cue('l6:predicts') - 0.1);
  lobe6.lookTo(tl, cue('l6:predicts'), -0.5, 0.9);
  const noisy = label(world, 'SMALL, NOISY', { x: 1440, y: 470, size: 56, color: C.cyan, cls: 't-mono', weight: 700 });
  hidden(noisy); fx.in(tl, noisy, cue('l6:small') - 0.15); fx.out(tl, noisy, cue('l6:When') - 0.3);
  tl.to(parr6.path, { attr: { 'stroke-width': 20 }, duration: 0.4 }, cue('l6:leans') - 0.1);
  tl.to(parr6.head, { attr: { 'stroke-width': 20 }, duration: 0.4 }, cue('l6:leans') - 0.1);
  lobe6.squint(tl, cue('l6:expects') - 0.1, 0.6, 0.35);
  const seeL = label(world, 'SEE A SCRATCH', { x: 330, y: 300, size: 52, color: C.paper, cls: 't-display' });
  const hearL = label(world, 'HEAR "ITCH"', { x: 330, y: 400, size: 52, color: C.paper, cls: 't-display' });
  hidden(seeL, hearL);
  fx.in(tl, seeL, cue('l6:see') - 0.15); fx.in(tl, hearL, cue('l6:hear') - 0.15);
  fx.pulse(tl, parr6, cue('l6:ready') - 0.1, { scale: 1.03 });
  tl.to(D, { spot: 1, duration: 0.6, ease: 'power2.out' }, cue('l6:attention') - 0.3); ctx.sfx('shimmer', cue('l6:attention') - 0.2, { gain: 0.3 });
  tl.to(D, { bright: 1, duration: 0.6, ease: 'power2.out' }, cue('l6:always') - 0.4);
  for (const n of [lobe6, parr6, keyP, seeL, hearL]) fx.out(tl, n, cue('l6b') - 0.3);
  tl.to(D, { arm: 0, sig: 0, spot: 0, duration: 0.3 }, cue('l6b') - 0.3);
  const SPOT = armPoint(ARM6.x, ARM6.y, 0.42, { s: ARM6.s });
  const rS = ctx.rng('sig'); const SIG = Array.from({ length: 14 }, () => ({ x: (rS() - 0.5) * 200, ph: rS(), sp: 0.35 + rS() * 0.25, j: rS() * 6 }));

  // ------------------------------------------------------------ l6b: two dials
  const dials = el('div', 'layer'); world.appendChild(dials); hidden(dials);
  const ds = svgLayer(dials);
  const mkDial = (cx, cy, color) => {
    const r = 190;
    ds.appendChild(svg('path', { d: `M${cx - r} ${cy} A${r} ${r} 0 0 1 ${cx + r} ${cy}`, fill: 'none', stroke: 'rgba(244,241,234,.16)', 'stroke-width': 30, 'stroke-linecap': 'round' }));
    const arcP = svg('path', { d: `M${cx - r} ${cy} A${r} ${r} 0 0 1 ${cx + r} ${cy}`, fill: 'none', stroke: color, 'stroke-width': 30, 'stroke-linecap': 'round', opacity: 0.85 });
    ds.appendChild(arcP);
    const needle = svg('g', {}, [svg('line', { x1: cx, y1: cy, x2: cx, y2: cy - r + 40, stroke: C.paper, 'stroke-width': 14, 'stroke-linecap': 'round' }), svg('circle', { cx, cy, r: 24, fill: C.paper })]);
    ds.appendChild(needle); gsap.set(needle, { svgOrigin: `${cx} ${cy}`, rotation: 0 });
    for (const [sx, s] of [[-1, '−'], [1, '+']]) { const n = label(dials, s, { x: cx + sx * r, y: cy + 70, size: 72, color: C.mute, cls: 't-display' }); }
    arcP.setAttribute('pathLength', 1); arcP.style.strokeDasharray = '0.5 1'; return { needle, arcP };
  };
  const dA = mkDial(560, 560, C.cyan), dB = mkDial(1360, 560, C.coral);
  const dAL = label(dials, 'YOUR OWN FINGER', { x: 560, y: 750, size: 64, color: C.cyan, cls: 't-display' });
  const dBL = label(dials, 'A SCRATCH YOU SAW', { x: 1360, y: 750, size: 64, color: C.coral, cls: 't-display' });
  const pd = keyPhrase(dials, '*Prediction*', { x: 960, y: 180, size: 96 });
  hidden(dAL, dBL);
  show(dials, cue('l6b') - 0.2);
  fx.in(tl, dAL, cue('l6b:down') - 0.6);
  tl.to(dA.needle, { rotation: -72, duration: 0.7, ease: 'back.out(1.6)' }, cue('l6b:down') - 0.15);
  tl.to(dA.arcP, { strokeDasharray: '0.1 1', duration: 0.7, ease: 'power2.out' }, cue('l6b:down') - 0.15);
  ctx.sfx('tick', cue('l6b:down'), { gain: 0.45 });
  fx.pulse(tl, dAL, cue('l6b:palm') - 0.1, { scale: 1.06 });
  fx.in(tl, dBL, cue('l6b:up') - 0.6);
  tl.to(dB.needle, { rotation: 72, duration: 0.7, ease: 'back.out(1.6)' }, cue('l6b:up') - 0.15);
  tl.to(dB.arcP, { strokeDasharray: '0.9 1', duration: 0.7, ease: 'power2.out' }, cue('l6b:up') - 0.15);
  ctx.sfx('tick', cue('l6b:up'), { gain: 0.45, pitch: 3 });
  fx.pulse(tl, dBL, cue('l6b:saw') - 0.1, { scale: 1.06 });
  hide(dials, cue('l7') - 0.3, 0.25);

  // ------------------------------------------------------------ l7: the hand is already on its way
  const L7 = cue('l7');
  const H7 = { a: 0, hand: 0, glow: 0, x: 1250, y: 480 };
  tl.to(H7, { a: 1, duration: 0.4, ease: 'none' }, L7 - 0.15);
  tl.to(H7, { glow: 1, duration: 0.8, ease: 'power2.out' }, cue('l7:enough') - 0.3);
  tl.to(H7, { hand: 1, duration: cue('l7:way') + 0.35 - (cue('l7:your') - 0.2), ease: 'power2.inOut' }, cue('l7:your') - 0.2);
  tl.to(H7, { a: 0, duration: 0.25, ease: 'none' }, cue('l8') - 0.25);
  const arcS = svgLayer(world);
  const motion = svg('path', { d: 'M420 1000 Q520 420 1150 330', fill: 'none', stroke: 'rgba(244,241,234,.45)', 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-dasharray': '4 26' });
  arcS.appendChild(motion); hidden(motion);
  tl.to(motion, { autoAlpha: 1, duration: 0.3 }, cue('l7:hand') - 0.4); tl.to(motion, { autoAlpha: 0, duration: 0.25 }, cue('l8') - 0.25);
  const onWay = keyPhrase(world, 'Already on its *way*', { x: 600, y: 200, size: 84 });
  fx.in(tl, onWay, cue('l7:already') - 0.15); fx.out(tl, onWay, cue('l8') - 0.25);
  const feelIt = keyPhrase(world, 'You *feel* it', { x: 600, y: 200, size: 84 });
  fx.in(tl, feelIt, cue('l7:feel') - 0.15); fx.out(tl, feelIt, cue('l7:already') - 0.3);
  const qB = (u) => { const a = 1 - u; return { x: a * a * 420 + 2 * a * u * 520 + u * u * 1150, y: a * a * 1000 + 2 * a * u * 420 + u * u * 330 }; };

  // ------------------------------------------------------------ l8: the ending echoes frame 0
  const L8 = cue('l8');
  const E = { arm: 0, head: 0, g: [0, 0, 0] };
  tl.fromTo(E, { arm: 0 }, { arm: 1, duration: 0.35, ease: 'none', immediateRender: false }, L8 - 0.2);
  tl.to(E, { arm: 0, duration: 0.45, ease: 'none' }, cue('l8:Or') - 0.2);
  tl.to(E, { head: 1, duration: 0.45, ease: 'none' }, cue('l8:Or') - 0.1);
  ['l8:scalp', 'l8:nose', 'l8:neck'].forEach((c, i) => { tl.to(E.g, { [i]: 1, duration: 0.6, ease: 'power2.out' }, cue(c) - 0.2); ctx.sfx('shimmer', cue(c) - 0.15, { gain: 0.22, pitch: i * 2 }); });
  const endH = headline(world, 'This video\nmade you\n*itch*', { x: 540, y: 420, size: 165, width: 860, align: 'left' });
  hidden(endH); fx.words(tl, endH, L8 - 0.2, { stagger: 0.08 });
  const lobe8 = Lobe(world, { x: 1690, y: 820, size: 170 }); lobe8.idle(ctx, { amp: 5 }); lobe8.look(-0.75, -0.65); lobe8.lid(0.42); hidden(lobe8);
  fx.in(tl, lobe8, L8 - 0.1);
  lobe8.lookTo(tl, cue('l8:scalp') - 0.2, -0.8, -0.9); lobe8.lookTo(tl, cue('l8:nose') - 0.2, -0.9, -0.5); lobe8.lookTo(tl, cue('l8:neck') - 0.2, -0.7, -0.2);
  const ANTS = [{ u0: 0.10, v: -0.30, sp: 46, ph: 0.0 }, { u0: 0.42, v: 0.22, sp: 40, ph: 1.7 }, { u0: 0.70, v: -0.05, sp: 44, ph: 3.1 }];
  const antAt = (A, t) => {
    const len = 760 * HOOKARM.s, span = 0.86;
    const raw = A.u0 + (A.sp * t) / len;
    const u = 0.06 + (((raw - 0.06) % span) + span) % span;
    const fade = Math.min(1, (u - 0.06) / 0.06, (0.92 - u) / 0.06);
    const v = A.v + 0.16 * Math.sin(t * 0.9 + A.ph), dv = 0.16 * 0.9 * Math.cos(t * 0.9 + A.ph);
    const p = armPoint(HOOKARM.x, HOOKARM.y, u, { s: HOOKARM.s, rot: HOOKARM.rot, v });
    return { ...p, dir: HOOKARM.rot + Math.atan2(dv * 60 * HOOKARM.s, A.sp), a: Math.max(0, fade) };
  };

  // ------------------------------------------------------------ the shared stimulus canvas
  ctx.onFrame((t) => {
    g.clearRect(0, 0, 1920, 1080);
    if (TKD.a > 0.001) {                              // tickle1: one palm, a finger stroking across it
      drawPalm(g, PALM.x, PALM.y, { s: PALM.s, side: 'L', alpha: TKD.a });
      const x = strokeX(t, ST0, 1.2, PALM.x + 10, 70), y = PALM.y - 30 + 8 * Math.sin(TAU * Math.max(0, t - ST0) / 2.4);
      drawPointer(g, x, y, { s: 0.72, rot: 0.3, alpha: TKD.a });
    }
    if (TL.a > 0.001) {                               // t3: move -> gap -> touch
      g.save(); g.globalAlpha = TL.a;
      drawPointer(g, 330, 540, { s: 0.4, rot: -0.1, flip: true });
      drawPalm(g, 1330, 560, { s: 0.36, side: 'L' });
      if (TL.touch > 0) drawGlow(g, 1330, 545, 70 * TL.touch, { alpha: TL.touch * 0.9 });
      if (TL.dot >= 0 && TL.dot < 1) {
        const x = 380 + (1300 - 380) * TL.dot;
        g.fillStyle = C.sun; g.beginPath(); g.arc(x, 520, 16, 0, TAU); g.fill();
      }
      g.restore();
    }
    if (D.arm > 0.001) {                              // l6: arm, signals, attention
      if (D.spot > 0.001) {
        g.save(); g.globalAlpha = 0.16 * D.spot; g.fillStyle = C.sun;
        g.beginPath(); g.moveTo(940, 320); g.lineTo(980, 320); g.lineTo(SPOT.x + 170, SPOT.y + 10); g.lineTo(SPOT.x - 170, SPOT.y + 10); g.closePath(); g.fill(); g.restore();
      }
      drawArm(g, ARM6.x, ARM6.y, { s: ARM6.s, alpha: D.arm });
      if (D.spot > 0.001) drawGlow(g, SPOT.x, SPOT.y, 150, { alpha: 0.35 * D.spot });
      if (D.sig > 0.001) for (const S of SIG) {
        const u = (t * S.sp + S.ph) % 1;
        const x = SPOT.x + S.x * (1 - 0.6 * u) + 7 * Math.sin(t * 5 + S.j), y = SPOT.y - 20 - u * 300;
        const a = D.sig * Math.sin(Math.PI * u) * (0.35 + 0.6 * D.bright);
        g.fillStyle = C.sun; g.globalAlpha = a; g.beginPath(); g.arc(x, y, 6 + 4 * D.bright, 0, TAU); g.fill(); g.globalAlpha = 1;
      }
    }
    if (H7.a > 0.001) {                               // l7: head + hand on its way
      drawHead(g, H7.x, H7.y, { s: 0.9, alpha: H7.a });
      const sp = { x: H7.x + HEAD.scalp.x * 0.9, y: H7.y + HEAD.scalp.y * 0.9 };
      if (H7.glow > 0) drawGlow(g, sp.x, sp.y, 80, { alpha: H7.a * H7.glow * (0.8 + 0.2 * Math.sin(t * TAU * 0.4)) });
      const p = qB(0.05 + 0.95 * H7.hand);
      drawScratchHand(g, p.x - 40 * (1 - H7.hand), p.y + 40, { s: 0.75, rot: Math.PI + 0.5, alpha: H7.a * sm(pr(H7.hand, 0, 0.15)), phase: 0.3 });
    }
    if (E.arm > 0.001) {
      drawArm(g, HOOKARM.x, HOOKARM.y, { s: HOOKARM.s, rot: HOOKARM.rot, alpha: E.arm });
      for (const A of ANTS) { const p = antAt(A, t); drawAnt(g, p.x, p.y, { s: 1.3, dir: p.dir, t: t + A.ph, alpha: E.arm * p.a }); }
    }
    if (E.head > 0.001) {
      drawHead(g, 1240, 470, { s: 0.95, alpha: E.head });
      ['scalp', 'nose', 'neck'].forEach((k, i) => {
        if (E.g[i] <= 0.001) return;
        const br = 0.8 + 0.2 * Math.sin((t - i * 0.7) * TAU * 0.4);
        drawGlow(g, 1240 + HEAD[k].x * 0.95, 470 + HEAD[k].y * 0.95, 70 * (0.92 + 0.08 * br), { alpha: E.head * E.g[i] * br });
      });
    }
  });
}
