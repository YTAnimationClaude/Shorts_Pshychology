// Chapter 4 (Past 3 / 4): eye jumps, the stopped clock, the selfie camera.
// j1 a pair of eyes hopping over a page, "3 jumps a second". j2 before / during / after a jump: the smear you never see.
// j3 TEST on a still panel: two stars, the named one grows and brightens. j4-j5 one clean view, a black gap, "?".
// j6-j8 TEST (the stopped clock) on a still panel: a star on the left, a seconds counter on the right stepping once a
// second from cue('j6'), wrapping 9 -> 1, frozen at j8. j8 the first second hangs. j9 the study of 30: felt 1 s vs
// 0.8-0.9 s on screen. j10 the landing view stretched back over the jump. j11 a mirror (eyes never seen moving),
// j12 a selfie camera (late, so the eyes are seen gliding). j13 predicts / waits / edits -> "what you decide?".
import { C, el, svg } from '/engine/js/core.js';
import { background, place, headline, label, keyPhrase, tag, card, Lobe, fx, svgLayer, figure, arrow, stamp } from '/engine/js/kit.js';
import { stillPanel, star, eyePair } from './lib/c45_common.js';
import { sceneCanvases } from './lib/c45_scene.js';

// left-anchored text (x = left edge, y = vertical centre)
function lab(parent, text, x, y, { size = 52, color = C.paper, cls = 't-body', upper = true } = {}) {
  const n = el('div', cls, { fontSize: size + 'px', color, whiteSpace: 'pre', ...(upper ? {} : { textTransform: 'none' }) }, text);
  parent.appendChild(n); place(n, x, y); gsap.set(n, { xPercent: 0 }); return n;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const calm = ctx.layer('calm', 5), world = ctx.layer('world', 10), stim = ctx.layer('stim', 30), ui = ctx.layer('ui', 40);
  for (const l of [world, stim, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);

  const J = (id) => cue(id), E = (id) => ctx.beat(id).e;
  // test windows (still panel fully in before each test starts, out after it)
  const T1in = cue("j2:let's") + 0.15, T1out = cue('j4') - 0.75;
  const T2in = cue('j5:what') + 0.75, T2out = cue('j8') + 0.35;

  // ------------------------------------------------------------ tag (hidden during the tests)
  const tg = tag(ui, 'Past 3 / 4');
  tl.to(tg, { autoAlpha: 0, duration: 0.3 }, T1in - 0.4); tl.to(tg, { autoAlpha: 1, duration: 0.3 }, T1out + 0.4);
  tl.to(tg, { autoAlpha: 0, duration: 0.3 }, T2in - 0.4); tl.to(tg, { autoAlpha: 1, duration: 0.3 }, T2out + 0.5);

  stillPanel(ctx, calm, T1in, T1out, { fadeIn: 0.55, fadeOut: 0.6 });
  stillPanel(ctx, calm, T2in, T2out, { fadeIn: 0.55, fadeOut: 0.6 });

  // ============================================================ j1: eyes hop over a page
  const page = card(world, { x: 560, y: 650, w: 820, h: 400, fill: C.paper, radius: 30 });
  const pageSvg = svgLayer(world); world.appendChild(pageSvg);
  const R = ctx.rng('lines'); const LINES = [];
  for (let i = 0; i < 6; i++) {
    const y = 515 + i * 54, len = i === 5 ? 380 : 600 + R() * 110;
    pageSvg.appendChild(svg('rect', { x: 210, y: y - 9, width: len, height: 18, rx: 9, fill: 'rgba(10,15,36,.22)' }));
    LINES.push({ y, len });
  }
  const eyes = eyePair(world, { x: 560, y: 260, size: 1.15 });
  const target = svg('circle', { cx: 230, cy: 515, r: 17, fill: C.sun, stroke: '#D9A514', 'stroke-width': 5 }); pageSvg.appendChild(target);
  gsap.set([page, pageSvg, eyes], { autoAlpha: 0 });
  tl.to([page, pageSvg], { autoAlpha: 1, duration: 0.35 }, 0.05); fx.in(tl, eyes, 0.1);
  // fixation points in reading order, one jump every 1/3 s
  const pts = [];
  LINES.forEach((L) => { const n = L.len > 500 ? 4 : 3; for (let k = 0; k < n; k++) pts.push([230 + (k + 0.15 + R() * 0.3) * (L.len - 30) / n, L.y]); });
  const look = ([px, py]) => [Math.max(-1, Math.min(1, (px - 560) / 380)), 0.25 + (py - 515) / 270 * 0.75];
  eyes.look(...look(pts[0]));
  const jStart = cue('j1') + 0.15, jEnd = cue('j2') - 0.45;
  let k = 1;
  for (let t = jStart; t < jEnd && k < pts.length; t += 1 / 3, k++) {
    const [px, py] = pts[k];
    tl.to(target, { attr: { cx: px, cy: py }, duration: 0.05, ease: 'power2.inOut' }, t);
    eyes.lookTo(tl, t, ...look(pts[k]), 0.05);
  }
  const jump = keyPhrase(world, 'They *jump*', { x: 1400, y: 300, size: 110 });
  fx.in(tl, jump, cue('j1:jump') - 0.12); ctx.sfx('pop', cue('j1:jump') - 0.1, { gain: 0.5 });
  const three = headline(world, '*3* jumps\na second', { x: 1400, y: 540, size: 130, width: 760 });
  fx.words(tl, three, cue('j1:three') - 0.15, { stagger: 0.1 }); ctx.sfx('pop', cue('j1:three') - 0.1, { pitch: 3, gain: 0.5 });
  const few = label(world, 'each one over in a few\nhundredths of a second', { x: 1400, y: 770, size: 48, color: C.cyan, width: 760 });
  fx.in(tl, few, cue('j1:few') - 0.25);
  const j1out = cue('j2') - 0.3;
  for (const n of [jump, three, few, eyes]) fx.out(tl, n, j1out);
  tl.to([page, pageSvg], { autoAlpha: 0, duration: 0.22 }, j1out);

  // ============================================================ j2: before / during / after
  const SW = 480, SH = 290, { clean, smear } = sceneCanvases(SW, SH, 300);
  const mkScene = (x, cv) => {
    const c = card(world, { x, y: 430, w: SW, h: SH, fill: '#26306A', radius: 26 }); c.style.overflow = 'hidden';
    const a = document.createElement('canvas'); a.width = SW; a.height = SH; a.className = 'abs'; a.getContext('2d').drawImage(cv, 0, 0); c.appendChild(a); c.cv = a; return c;
  };
  const s1 = mkScene(380, clean), s2 = mkScene(960, clean), s3 = mkScene(1540, clean);
  const smearCv = document.createElement('canvas'); smearCv.width = SW; smearCv.height = SH; smearCv.className = 'abs'; smearCv.getContext('2d').drawImage(smear, 0, 0); s2.appendChild(smearCv);
  gsap.set(smearCv, { autoAlpha: 0 });
  const capA = label(world, 'BEFORE', { x: 380, y: 640, size: 52, color: C.cyan, cls: 't-display' });
  const capB = label(world, 'DURING A JUMP', { x: 960, y: 640, size: 52, color: C.coral, cls: 't-display' });
  const capC = label(world, 'AFTER', { x: 1540, y: 640, size: 52, color: C.cyan, cls: 't-display' });
  const j2s = svgLayer(world); const jArc = arrow(j2s, 470, 230, 1450, 230, { color: C.sun, width: 8, bend: -0.12 });
  fx.in(tl, s1, cue('j2:During') - 0.2); fx.in(tl, capA, cue('j2:During') - 0.1);
  fx.in(tl, s3, cue('j2:jump') - 0.15); fx.in(tl, capC, cue('j2:jump') - 0.05);
  fx.draw(tl, jArc.path, cue('j2:jump') - 0.1, 0.45); gsap.set(jArc.head, { opacity: 0 }); tl.to(jArc.head, { opacity: 1, duration: 0.1 }, cue('j2:jump') + 0.3);
  fx.in(tl, s2, cue('j2:picture') - 0.15); fx.in(tl, capB, cue('j2:picture') - 0.05);
  tl.to(smearCv, { autoAlpha: 1, duration: 0.45, ease: 'power1.inOut' }, cue('j2:smears') - 0.15); ctx.sfx('swish', cue('j2:smears') - 0.1, { gain: 0.5 });
  const strike = svg('g', { opacity: 0 }, [svg('line', { x1: 740, y1: 300, x2: 1180, y2: 560, stroke: C.coral, 'stroke-width': 14, 'stroke-linecap': 'round' }), svg('line', { x1: 1180, y1: 300, x2: 740, y2: 560, stroke: C.coral, 'stroke-width': 14, 'stroke-linecap': 'round' })]);
  j2s.appendChild(strike);
  const never = keyPhrase(world, 'You never *see* it', { x: 960, y: 820, size: 92 });
  fx.in(tl, never, cue('j2:never') - 0.12); tl.to(strike, { opacity: 1, duration: 0.2 }, cue('j2:smear') - 0.05); ctx.sfx('thud', cue('j2:smear'), { gain: 0.5 });
  const j2out = T1in - 0.45;
  for (const n of [s1, s2, s3, capA, capB, capC, never, j2s]) fx.out(tl, n, j2out);

  // ============================================================ j3 TEST: two stars, follow the words
  const sL = star(stim, { x: 360, y: 520, r: 60 }), sR = star(stim, { x: 1560, y: 520, r: 60 });
  gsap.set([sL, sR], { autoAlpha: 0 });
  tl.to([sL, sR], { autoAlpha: 0.7, duration: 0.3, ease: 'none' }, T1in + 0.55);
  const pick = (on, off, at) => {
    tl.to(on, { autoAlpha: 1, scale: 1.2, duration: 0.25, ease: 'power2.out' }, at);
    tl.to(off, { autoAlpha: 0.32, scale: 1, duration: 0.25, ease: 'power2.out' }, at);
  };
  pick(sL, sR, cue('j3:left') - 0.1); pick(sR, sL, cue('j3:right') - 0.1);
  pick(sL, sR, cue('j3:left#2') - 0.1); pick(sR, sL, cue('j3:right#2') - 0.1);
  pick(sL, sR, cue('j3:left#3') - 0.1);
  tl.to([sL, sR], { autoAlpha: 0, duration: 0.35, ease: 'none' }, T1out - 0.3);

  // ============================================================ j4-j5: one clean view, then the next; the gap
  const blurQ = keyPhrase(world, 'Any *blur*?', { x: 960, y: 260, size: 110 });
  fx.in(tl, blurQ, cue('j4:blur') - 0.15);
  const mini = card(world, { x: 960, y: 560, w: 480, h: 290, fill: '#26306A', radius: 26 }); mini.style.overflow = 'hidden';
  { const a = document.createElement('canvas'); a.width = SW; a.height = SH; a.className = 'abs'; a.getContext('2d').drawImage(smear, 0, 0); mini.appendChild(a); }
  fx.in(tl, mini, cue('j4:blur') - 0.1);
  const noX = svgLayer(world);
  const noXg = svg('g', { opacity: 0 }, [svg('line', { x1: 760, y1: 440, x2: 1160, y2: 680, stroke: C.coral, 'stroke-width': 14, 'stroke-linecap': 'round' }), svg('line', { x1: 1160, y1: 440, x2: 760, y2: 680, stroke: C.coral, 'stroke-width': 14, 'stroke-linecap': 'round' })]);
  noX.appendChild(noXg);
  fx.out(tl, blurQ, cue('j4:For') - 0.2);
  const almost = keyPhrase(world, 'Almost everyone: *no*', { x: 960, y: 260, size: 100 });
  fx.in(tl, almost, cue('j4:For') - 0.05); tl.to(noXg, { opacity: 1, duration: 0.2 }, cue('j4:no') - 0.05); ctx.sfx('thud', cue('j4:no'), { gain: 0.5 });
  fx.out(tl, almost, cue('j4:One') - 0.3);
  tl.to(mini, { y: '-=60', autoAlpha: 0, scale: 0.6, duration: 0.3, ease: 'power2.in' }, cue('j4:One') - 0.35); tl.to(noXg, { opacity: 0, duration: 0.2 }, cue('j4:One') - 0.35);

  // the strip: view A, a black gap, view B (on a time axis)
  const mkView = (parent, x, kind) => {
    const c = card(parent, { x, y: 450, w: 500, h: 300, fill: '#1A2148', radius: 24 });
    const s = svg('svg', { width: 500, height: 300, viewBox: '0 0 500 300' }); s.classList.add('abs');
    const st = (cx, on) => { const p = svg('path', { d: starPathLocal(cx, 150, 46), fill: C.sun, opacity: on ? 1 : 0.3 }); s.appendChild(p); };
    if (kind === 'L') { st(130, true); st(370, false); }
    if (kind === 'R') { st(130, false); st(370, true); }
    if (kind === 'S') { st(250, true); }
    c.appendChild(s);
    if (kind === '1') c.appendChild(el('div', 't-display abs', { left: 0, top: '40px', width: '500px', textAlign: 'center', fontSize: '220px', color: C.paper }, '1'));
    return c;
  };
  const vA = mkView(world, 560, 'L'), vB = mkView(world, 1360, 'R');
  const gap = el('div', '', { width: '220px', height: '300px', background: '#03050F', borderRadius: '18px' }); world.appendChild(gap); place(gap, 960, 450);
  const axis = svgLayer(world); const tArr = arrow(axis, 300, 690, 1640, 690, { color: 'rgba(244,241,234,.55)', width: 6, bend: 0 });
  const timeL = label(world, 'TIME', { x: 1730, y: 690, size: 52, color: C.mute, cls: 't-display' });
  fx.in(tl, vA, cue('j4:One') - 0.15); fx.in(tl, gap, cue('j4:then') - 0.2); fx.in(tl, vB, cue('j4:next') - 0.15);
  ctx.sfx('pop', cue('j4:One') - 0.1, { gain: 0.45 }); ctx.sfx('pop', cue('j4:next') - 0.1, { gain: 0.45, pitch: 3 });
  const oneView = keyPhrase(world, 'One view, then the *next*', { x: 960, y: 860, size: 84 });
  fx.in(tl, oneView, cue('j4:One') - 0.05); fx.out(tl, oneView, cue('j5:stitches') - 0.25);
  gsap.set([axis, timeL], { autoAlpha: 0 }); tl.to([axis, timeL], { autoAlpha: 1, duration: 0.3 }, cue('j4:next') + 0.2);
  // j5: the blur drops away (a small smear chip falls), the views are stitched, the gap stays
  const chip = card(world, { x: 960, y: 200, w: 240, h: 145, fill: '#26306A', radius: 16 }); chip.style.overflow = 'hidden';
  { const a = document.createElement('canvas'); a.width = 240; a.height = 145; a.className = 'abs'; a.getContext('2d').drawImage(smear, 0, 0, 240, 145); chip.appendChild(a); }
  fx.in(tl, chip, cue('j5:brain') - 0.1);
  tl.to(chip, { y: '+=140', rotation: 18, autoAlpha: 0, duration: 0.55, ease: 'power2.in' }, cue('j5:drops')); ctx.sfx('drop', cue('j5:drops') + 0.1, { gain: 0.5 });
  const stitchS = svgLayer(world);
  const stitch = svg('path', { d: 'M820 330 L860 380 L900 330 L940 380 L980 330 L1020 380 L1060 330 L1100 380 M820 520 L860 570 L900 520 L940 570 L980 520 L1020 570 L1060 520 L1100 570', fill: 'none', stroke: C.sun, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  stitchS.appendChild(stitch);
  fx.draw(tl, stitch, cue('j5:stitches') - 0.1, 0.6); ctx.sfx('swish', cue('j5:stitches'), { gain: 0.4 });
  const stitched = keyPhrase(world, '*Stitched* together', { x: 960, y: 860, size: 84 });
  fx.in(tl, stitched, cue('j5:stitches') - 0.05); fx.out(tl, stitched, cue('j5:gap') - 0.3);
  tl.to(stitch, { opacity: 0, duration: 0.3 }, cue('j5:leaves') - 0.1);
  // the gap on the time axis
  const brace = svg('path', { d: 'M850 730 L850 750 L1070 750 L1070 730', fill: 'none', stroke: C.coral, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0 }); axis.appendChild(brace);
  tl.to(brace, { opacity: 1, duration: 0.25 }, cue('j5:gap') - 0.1);
  tl.to(gap, { boxShadow: `0 0 0 8px ${C.coral}`, duration: 0.25 }, cue('j5:gap') - 0.1);
  const aGap = keyPhrase(world, 'A *gap*', { x: 960, y: 860, size: 92 });
  fx.in(tl, aGap, cue('j5:gap') - 0.1); ctx.sfx('pop', cue('j5:gap'), { gain: 0.5, pitch: -2 });
  const q = el('div', 't-display', { fontSize: '200px', color: C.sun }, '?'); world.appendChild(q); place(q, 960, 460);
  fx.in(tl, q, cue('j5:what') - 0.15); ctx.sfx('ding', cue('j5:what') - 0.1, { gain: 0.4 });
  const j5out = T2in - 0.4;
  for (const n of [vA, vB, gap, axis, timeL, aGap, q, stitchS]) fx.out(tl, n, j5out);

  // ============================================================ j6-j8 TEST: the stopped clock
  const J6 = cue('j6'), J8 = cue('j8');
  const sC = star(stim, { x: 300, y: 520, r: 60 });
  const counter = el('div', 't-display', { fontSize: '260px', color: C.paper, fontVariantNumeric: 'tabular-nums', width: '300px', textAlign: 'center', lineHeight: '1' }, '1');
  stim.appendChild(counter); place(counter, 1560, 520);
  gsap.set([sC, counter], { autoAlpha: 0 });
  tl.to([sC, counter], { autoAlpha: 1, duration: 0.3, ease: 'none' }, J6 - 0.3);
  let shown = '1';
  ctx.onFrame((t) => {
    const tt = Math.min(Math.max(t, J6), J8 - 1e-3);
    const v = String((Math.floor(tt - J6 + 1e-6) % 9) + 1);
    if (v !== shown) { counter.textContent = v; shown = v; }
  });
  tl.to([sC, counter], { autoAlpha: 0, duration: 0.35, ease: 'none' }, J8 + 0.1);

  // ============================================================ j8: the first second hangs
  const lobe = Lobe(world, { x: 1640, y: 740, size: 230 }); lobe.idle(ctx, { amp: 7 }); gsap.set(lobe, { autoAlpha: 0 });
  const track = el('div', 'layer'); world.appendChild(track);
  const tiles = ['1', '2', '3', '4'].map((d, i) => {
    const c = card(track, { x: 0, y: 440, w: 200, h: 220, fill: i === 0 ? '#3A2440' : C.ink3, radius: 22, rim: 'rgba(120,140,255,.35)' });
    c.appendChild(el('div', 't-display abs', { left: 0, top: '30px', width: '100%', textAlign: 'center', fontSize: '160px', color: i === 0 ? C.coral : C.paper }, d));
    return c;
  });
  // tile left edges: 1 is 200 wide at first, 2-4 follow with 20 px gaps; the first stretches to 420
  const st = { w: 200 };
  const lay = () => {
    let x = 960 - (st.w + 3 * 200 + 3 * 20) / 2;
    tiles.forEach((c, i) => { const w = i === 0 ? st.w : 200; c.style.width = w + 'px'; gsap.set(c, { x: x + w / 2 }); c.firstChild.style.width = w + 'px'; x += w + 20; });
  };
  lay();
  tiles.forEach((c, i) => fx.in(tl, c, cue('j8:first') - 0.2 + i * 0.08));
  tl.to(st, { w: 440, duration: 0.8, ease: 'power3.inOut', onUpdate: lay }, cue('j8:hang') - 0.1); ctx.sfx('rise', cue('j8:hang') - 0.1, { gain: 0.3 });
  const hangs = keyPhrase(world, 'The first one *hangs*', { x: 860, y: 760, size: 88 });
  fx.in(tl, hangs, cue('j8:hang') - 0.05); fx.out(tl, hangs, cue("j8:it's") - 0.25);
  fx.in(tl, lobe, cue("j8:it's") - 0.4); lobe.lookTo(tl, cue("j8:it's") - 0.3, -0.8, -0.3);
  const hard = keyPhrase(world, 'Hard to *catch*', { x: 860, y: 760, size: 88 });
  fx.in(tl, hard, cue('j8:hard') - 0.1); lobe.squint(tl, cue('j8:hard'), 0.8, 0.35);
  lobe.lookTo(tl, cue("j8:don't"), 0, 0); lobe.blink(tl, cue('j8:worry') + 0.1);
  const j8out = cue('j9') - 0.3;
  fx.out(tl, hard, j8out); tiles.forEach((c) => fx.out(tl, c, j8out)); fx.out(tl, lobe, j8out);

  // ============================================================ j9: the study of 30
  const pawns = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 10; c++) pawns.push(figure(world, { x: 960 + (c - 4.5) * 86, y: 290 + r * 104, size: 74, color: (r * 10 + c) % 7 === 3 ? '#CFC9BC' : C.paper }));
  pawns.forEach((p, i) => fx.in(tl, p, cue('j9:thirty') - 0.35 + i * 0.018, { dur: 0.3 }));
  ctx.sfx('pop', cue('j9:thirty') - 0.3, { gain: 0.5 });
  const p30 = keyPhrase(world, '*30* people', { x: 960, y: 680, size: 110 }); fx.in(tl, p30, cue('j9:thirty') - 0.1);
  const pOut = cue('j9:first') - 0.3; pawns.forEach((p) => fx.out(tl, p, pOut)); fx.out(tl, p30, pOut);
  const firstD = label(world, 'THE FIRST DIGIT', { x: 960, y: 190, size: 64, color: C.cyan, cls: 't-display' }); fx.in(tl, firstD, cue('j9:first') - 0.1);
  const X0 = 520, PX = 900;
  const bars = svgLayer(world);
  const barF = svg('rect', { x: X0, y: 395, width: PX, height: 76, rx: 14, fill: C.coral }); bars.appendChild(barF);
  const barS = svg('rect', { x: X0, y: 625, width: PX * 0.8, height: 76, rx: 14, fill: C.cyan }); bars.appendChild(barS);
  const barR = svg('rect', { x: X0 + PX * 0.8 - 14, y: 625, width: PX * 0.1 + 14, height: 76, rx: 14, fill: '#A3EFFF', opacity: 0.55 }); bars.insertBefore(barR, barS);
  const oneLine = svg('line', { x1: X0 + PX, y1: 360, x2: X0 + PX, y2: 740, stroke: 'rgba(244,241,234,.5)', 'stroke-width': 4, 'stroke-dasharray': '12 12' }); bars.appendChild(oneLine);
  for (const b of [barF, barS, barR]) { b.style.transformBox = 'fill-box'; b.style.transformOrigin = '0% 50%'; gsap.set(b, { scaleX: 0 }); }
  gsap.set(oneLine, { opacity: 0 });
  const lF = lab(world, 'FELT', X0, 335, { size: 52, color: C.coral, cls: 't-display' });
  const lS = lab(world, 'ON SCREEN', X0, 565, { size: 52, color: C.cyan, cls: 't-display' });
  const v1 = lab(world, '1 s', X0 + PX + 30, 433, { size: 80, cls: 't-display', upper: false });
  const v08 = lab(world, '0.8–0.9 s', X0 + PX * 0.9 + 30, 663, { size: 80, cls: 't-display', upper: false });
  fx.in(tl, lF, cue('j9:felt') - 0.2); tl.to(barF, { scaleX: 1, duration: 0.7, ease: 'power3.out' }, cue('j9:felt') - 0.1);
  fx.in(tl, v1, cue('j9:full') - 0.1); tl.to(oneLine, { opacity: 1, duration: 0.3 }, cue('j9:full')); ctx.sfx('pop', cue('j9:full'), { gain: 0.5 });
  fx.in(tl, lS, cue('j9:screen') - 0.2); tl.to(barS, { scaleX: 1, duration: 0.7, ease: 'power3.out' }, cue('j9:screen') - 0.1);
  tl.to(barR, { scaleX: 1, duration: 0.5, ease: 'power3.out' }, cue('j9:eight') - 0.2);
  fx.in(tl, v08, cue('j9:eight') - 0.1); ctx.sfx('pop', cue('j9:eight'), { gain: 0.5, pitch: 3 });
  const j9out = cue('j10') - 0.3;
  for (const n of [firstD, bars, lF, lS, v1, v08]) fx.out(tl, n, j9out);

  // ============================================================ j10: the landing view stretched back over the jump
  const wA = mkView(world, 560, 'S'), wB = mkView(world, 1360, '1');
  const gap2 = el('div', '', { width: '220px', height: '300px', background: '#03050F', borderRadius: '18px' }); world.appendChild(gap2); place(gap2, 960, 450);
  const fill = el('div', '', { width: '260px', height: '300px', background: '#2A2F63', borderRadius: '18px', overflow: 'hidden' });
  fill.appendChild(el('div', 't-display abs', { left: 0, top: '40px', width: '260px', textAlign: 'center', fontSize: '220px', color: 'rgba(244,241,234,.45)' }, '1'));
  world.appendChild(fill); place(fill, 970, 450); fill.style.transformOrigin = '100% 50%'; gsap.set(fill, { scaleX: 0, autoAlpha: 0 });
  const axis2 = svgLayer(world); arrow(axis2, 300, 690, 1640, 690, { color: 'rgba(244,241,234,.55)', width: 6, bend: 0 });
  const timeL2 = label(world, 'TIME', { x: 1730, y: 690, size: 52, color: C.mute, cls: 't-display' });
  const lbJ = label(world, 'JUMP', { x: 960, y: 760, size: 52, color: C.mute, cls: 't-display' });
  const lbL = label(world, 'LANDED', { x: 1360, y: 760, size: 52, color: C.sun, cls: 't-display' });
  const back = svgLayer(world); const bArr = arrow(back, 1300, 270, 880, 270, { color: C.coral, width: 9, bend: -0.18 });
  const backL = label(world, 'BACK IN TIME', { x: 1090, y: 150, size: 56, color: C.coral, cls: 't-display' });
  for (const n of [wA, gap2, axis2, timeL2, lbJ]) fx.in(tl, n, cue('j10') - 0.15);
  fx.in(tl, wB, cue('j10:landed') - 0.2); fx.in(tl, lbL, cue('j10:landed') - 0.1); ctx.sfx('pop', cue('j10:landed') - 0.1, { gain: 0.5 });
  tl.to(wB, { boxShadow: `0 34px 60px rgba(2,4,14,.5), 0 0 0 8px ${C.sun}`, duration: 0.25 }, cue('j10:landed'));
  gsap.set(bArr, { opacity: 0 }); tl.to(bArr, { opacity: 1, duration: 0.01 }, cue('j10:stretches') - 0.1); fx.draw(tl, bArr.path, cue('j10:stretches') - 0.1, 0.5);
  gsap.set(bArr.head, { opacity: 0 }); tl.to(bArr.head, { opacity: 1, duration: 0.1 }, cue('j10:stretches') + 0.35);
  fx.in(tl, backL, cue('j10:back') - 0.15);
  tl.to(fill, { autoAlpha: 1, scaleX: 1, duration: 0.9, ease: 'power3.inOut' }, cue('j10:back') - 0.1); ctx.sfx('whoosh', cue('j10:back') - 0.1, { gain: 0.45 });
  tl.to(lbJ, { color: C.coral, duration: 0.25 }, cue('j10:jump') - 0.1);
  const edits = keyPhrase(world, 'It edits your *past*', { x: 960, y: 880, size: 84 });
  fx.in(tl, edits, cue('j10:edits') - 0.12); ctx.sfx('pop', cue('j10:edits') - 0.1, { gain: 0.45, pitch: 2 });
  fx.pulse(tl, fill, cue('j10:gap') - 0.05, { scale: 1.06 });
  const j10out = cue('j11') - 0.3;
  for (const n of [wA, wB, gap2, fill, axis2, timeL2, lbJ, lbL, back, backL, edits]) fx.out(tl, n, j10out);

  // ============================================================ j11: the mirror
  const MX = 560, MY = 470, PHX = 1360;
  const headIn = (root, cx, cy, s, clipId, w, h) => {
    root.appendChild(svg('path', { d: `M${cx - 190 * s} ${cy + 330 * s} C${cx - 190 * s} ${cy + 170 * s} ${cx - 110 * s} ${cy + 120 * s} ${cx} ${cy + 120 * s} C${cx + 110 * s} ${cy + 120 * s} ${cx + 190 * s} ${cy + 170 * s} ${cx + 190 * s} ${cy + 330 * s} Z`, fill: '#CFC9BC', 'clip-path': `url(#${clipId})` }));
    root.appendChild(svg('ellipse', { cx, cy: cy - 20 * s, rx: 112 * s, ry: 128 * s, fill: '#CFC9BC' }));
  };
  const mir = svg('svg', { width: 460, height: 620, viewBox: '0 0 460 620' }); mir.style.overflow = 'visible';
  mir.appendChild(svg('clipPath', { id: 'c4mirclip' }, [svg('rect', { x: 22, y: 22, width: 416, height: 576, rx: 190 })]));
  mir.appendChild(svg('rect', { x: 8, y: 22, width: 460, height: 620, rx: 210, fill: 'rgba(3,5,16,.45)' }));
  mir.appendChild(svg('rect', { x: 0, y: 0, width: 460, height: 620, rx: 210, fill: '#B9B2A3' }));
  mir.appendChild(svg('rect', { x: 22, y: 22, width: 416, height: 576, rx: 190, fill: '#2B3A78' }));
  const sheen = svg('g', { 'clip-path': 'url(#c4mirclip)' }, [svg('path', { d: 'M40 260 L260 20 L330 20 L40 340 Z', fill: 'rgba(61,220,255,.22)' }), svg('path', { d: 'M40 420 L380 40 L420 40 L40 470 Z', fill: 'rgba(61,220,255,.14)' })]);
  mir.appendChild(sheen);
  const mirHead = svg('g', {}); headIn(mirHead, 230, 300, 1, 'c4mirclip'); mir.appendChild(mirHead);
  world.appendChild(mir); place(mir, MX, MY);
  const mEyes = eyePair(world, { x: MX, y: MY - 30, size: 0.62, gap: 110 });
  const mTarget = svgLayer(world); const mt = svg('circle', { cx: MX - 34, cy: MY - 30, r: 44, fill: 'none', stroke: C.sun, 'stroke-width': 6, opacity: 0 }); mTarget.appendChild(mt);
  const mirL = label(world, 'MIRROR', { x: MX, y: 840, size: 56, color: C.cyan, cls: 't-display' });
  const later = keyPhrase(world, 'Try it *later*', { x: 1360, y: 470, size: 100 });
  fx.in(tl, later, cue('j11:try') - 0.15); fx.out(tl, later, cue('j11:mirror') - 0.3);
  for (const n of [mir, mEyes, mTarget, mirL]) fx.in(tl, n, cue('j11:mirror') - 0.2);
  ctx.sfx('pop', cue('j11:mirror') - 0.15, { gain: 0.5 });
  // where you look jumps (the yellow ring); the eyes in the mirror never seem to move
  tl.to(mt, { opacity: 1, duration: 0.15 }, cue('j11:left') - 0.05);
  tl.to(mt, { attr: { cx: MX + 34 }, duration: 0.05 }, cue('j11:right') - 0.05);
  tl.to(mt, { attr: { cx: MX - 34 }, duration: 0.05 }, cue('j11:never') - 0.05);
  tl.to(mt, { attr: { cx: MX + 34 }, duration: 0.05 }, cue('j11:move') - 0.05);
  const nev = keyPhrase(world, 'Never see them *move*', { x: 1360, y: 470, size: 84 });
  fx.in(tl, nev, cue('j11:never') - 0.12); fx.out(tl, nev, cue('j12') - 0.2);
  tl.to(mt, { opacity: 0, duration: 0.2 }, cue('j12') - 0.2);

  // ============================================================ j12: the selfie camera (late, so the eyes are seen moving)
  const ph = svg('svg', { width: 360, height: 640, viewBox: '0 0 360 640' }); ph.style.overflow = 'visible';
  ph.appendChild(svg('clipPath', { id: 'c4phclip' }, [svg('rect', { x: 20, y: 20, width: 320, height: 600, rx: 36 })]));
  ph.appendChild(svg('rect', { x: 10, y: 22, width: 360, height: 640, rx: 54, fill: 'rgba(3,5,16,.45)' }));
  ph.appendChild(svg('rect', { x: 0, y: 0, width: 360, height: 640, rx: 54, fill: '#2E3550' }));
  ph.appendChild(svg('rect', { x: 20, y: 20, width: 320, height: 600, rx: 36, fill: '#3A4A8C' }));
  const phHead = svg('g', {}); headIn(phHead, 180, 330, 0.86, 'c4phclip'); ph.appendChild(phHead);
  ph.appendChild(svg('circle', { cx: 180, cy: 48, r: 12, fill: '#0A0F24' }));
  world.appendChild(ph); place(ph, PHX, MY);
  const pEyes = eyePair(world, { x: PHX, y: MY - 7, size: 0.55, gap: 110 });
  const phL = label(world, 'SELFIE CAMERA', { x: PHX, y: 840, size: 56, color: C.cyan, cls: 't-display' });
  for (const n of [ph, pEyes, phL]) fx.in(tl, n, cue('j12:selfie') - 0.2);
  ctx.sfx('pop', cue('j12:selfie') - 0.15, { gain: 0.5, pitch: 2 });
  // the phone's eyes glide visibly (a moment late)
  pEyes.lookTo(tl, cue('j12:see') - 0.05, -0.9, 0, 0.45, 'sine.inOut');
  pEyes.lookTo(tl, cue('j12:move') + 0.1, 0.9, 0, 0.45, 'sine.inOut');
  pEyes.lookTo(tl, cue('j12:reaches') + 0.15, -0.9, 0, 0.45, 'sine.inOut');
  pEyes.lookTo(tl, cue('j12:landed') + 0.1, 0.9, 0, 0.45, 'sine.inOut');
  // delay clock icon + LATE
  const dl = svg('svg', { width: 120, height: 120, viewBox: '-60 -60 120 120' }); dl.style.overflow = 'visible';
  dl.appendChild(svg('circle', { r: 50, fill: C.coral })); dl.appendChild(svg('circle', { r: 38, fill: C.paper }));
  const hand = svg('line', { x1: 0, y1: 0, x2: 0, y2: -28, stroke: C.ink, 'stroke-width': 7, 'stroke-linecap': 'round' }); dl.appendChild(hand);
  dl.appendChild(svg('line', { x1: 0, y1: 0, x2: 16, y2: 0, stroke: C.ink, 'stroke-width': 7, 'stroke-linecap': 'round' }));
  world.appendChild(dl); place(dl, PHX + 250, 230);
  const late = label(world, 'LATE', { x: PHX + 250, y: 340, size: 64, color: C.coral, cls: 't-display' });
  fx.in(tl, dl, cue('j12:moment') - 0.15); fx.in(tl, late, cue('j12:late') - 0.1); ctx.sfx('tick', cue('j12:late'), { gain: 0.5 });
  gsap.set(hand, { svgOrigin: '0 0' }); tl.fromTo(hand, { rotation: 0 }, { rotation: 300, duration: 1.4, ease: 'power2.inOut', immediateRender: false }, cue('j12:moment'));
  const hid = keyPhrase(world, 'No longer *hidden*', { x: 960, y: 850, size: 80 });
  fx.out(tl, mirL, cue('j12:brain#1') - 0.2); fx.out(tl, phL, cue('j12:brain#1') - 0.2);
  fx.in(tl, hid, cue('j12:hiding') - 0.3);
  const j12out = cue('j13') - 0.3;
  for (const n of [mir, mEyes, mTarget, mirL, ph, pEyes, phL, dl, late, hid]) fx.out(tl, n, j12out);

  // ============================================================ j13: predicts / waits / edits -> what you decide?
  const lobe2 = Lobe(world, { x: 960, y: 730, size: 270 }); lobe2.idle(ctx, { amp: 8, phase: 1 }); gsap.set(lobe2, { autoAlpha: 0 });
  fx.in(tl, lobe2, cue('j13') - 0.1); lobe2.lookTo(tl, cue('j13'), 0, -0.6);
  const row = el('div', 't-display', { fontSize: '120px', whiteSpace: 'nowrap', color: 'rgba(244,241,234,.28)' });
  const W3 = ['predicts', 'waits', 'edits'].map((w, i) => {
    if (i) row.appendChild(el('span', '', { display: 'inline-block', margin: '0 .35em', color: C.mute }, '·'));
    const n = el('span', '', { display: 'inline-block' }, w.toUpperCase()); row.appendChild(n); return n;
  });
  world.appendChild(row); place(row, 960, 330); fx.in(tl, row, cue('j13') - 0.05);
  W3.forEach((n, i) => { const c = ['predicts', 'waits', 'edits'][i]; tl.to(n, { color: C.sun, scale: 1.08, duration: 0.2 }, cue('j13:' + c) - 0.08); ctx.sfx('pop', cue('j13:' + c) - 0.05, { gain: 0.45, pitch: i * 2 }); });
  const dots = [];
  lobe2.lookTo(tl, cue('j13:predicts') - 0.1, -0.8, -0.6); lobe2.lookTo(tl, cue('j13:waits') - 0.1, 0, -0.7); lobe2.lookTo(tl, cue('j13:edits') - 0.1, 0.8, -0.6);
  lobe2.blink(tl, cue('j13:Which') - 0.1); lobe2.lookTo(tl, cue('j13:stranger'), 0, 0);
  const wOut = cue('j13:If') - 0.25; fx.out(tl, row, wOut);
  const seeLate = headline(world, 'What you see\nruns *late*', { x: 960, y: 300, size: 120, width: 1400 });
  fx.words(tl, seeLate, cue('j13:If'), { stagger: 0.08 }); fx.out(tl, seeLate, cue('j13:about') - 0.25);
  const decide = headline(world, 'What you *decide*?', { x: 960, y: 330, size: 160, width: 1600 });
  fx.words(tl, decide, cue('j13:about') - 0.1, { stagger: 0.12 }); ctx.sfx('rise', cue('j13:about') - 0.3, { gain: 0.35 });
  lobe2.surprise(tl, cue('j13:decide') - 0.05, 1.0); lobe2.lookTo(tl, cue('j13:decide'), 0, -0.7);
}

// star path in local coordinates (same shape as the test stars)
function starPathLocal(cx, cy, r, inner = 0.45) {
  let d = '';
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * inner : r; d += (i ? 'L' : 'M') + (cx + rr * Math.cos(a)).toFixed(1) + ' ' + (cy + rr * Math.sin(a)).toFixed(1) + ' '; }
  return d + 'Z';
}
