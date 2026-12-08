// Chapter 8: the end. One last test (pillow), the warned-in-advance study, then Experiment 5: the background
// has been drifting from ink navy to deep plum since 0:00. The reveal puts 0:00 next to now, then the video
// ends on a living frame for YouTube's end screen (Lobe left third, the right two thirds kept clear).
import { W, H, C, el, svg } from '/engine/js/core.js';
import { background, place, headline, label, keyPhrase, tag, card, thinkRing, Lobe, fx, svgLayer, stamp, figure, arrow, wordmark, stageColors, lerp } from '/engine/js/kit.js';

const WORDS = ['Bed', 'Rest', 'Awake', 'Tired', 'Dream', 'Wake', 'Snooze', 'Blanket', 'Doze', 'Slumber', 'Snore', 'Nap', 'Peace', 'Yawn', 'Drowsy'];

// A miniature of the stage at progress p, built with the same recipe as background(): base radial gradient
// (ink3 -> ink2 -> ink), the two colour glows, the dot grid and the vignette, scaled by k.
function miniStage(parent, p, { w, h, radius = 40, k = 0.5, tg = 0 } = {}) {
  const c = stageColors(p);
  const glow = (col) => `radial-gradient(closest-side, ${col} 0%, color-mix(in srgb, ${col} 60%, transparent) 22%, color-mix(in srgb, ${col} 20%, transparent) 55%, transparent 100%)`;
  const n = el('div', '', { width: w + 'px', height: h + 'px', borderRadius: radius + 'px', overflow: 'hidden', background: c.ink,
    boxShadow: '0 40px 70px rgba(2,3,10,.6), 0 8px 0 rgba(2,3,10,.35), inset 0 0 0 5px rgba(244,241,234,.55)' });
  // the panel shows the stage centred on its middle: offset so stage (960, 540) lands on the panel centre
  const ox = w / 2 - 960 * k, oy = h / 2 - 540 * k;
  const base = el('div', 'abs', { left: ox + 'px', top: oy + 'px', width: W * k + 'px', height: H * k + 'px', transform: 'none', background: `radial-gradient(${1500 * k}px ${1000 * k}px at 50% 42%, ${c.ink3} 0%, ${c.ink2} 40%, ${c.ink} 80%)` });
  const under = el('div', 'abs', { left: 0, top: 0, width: w + 'px', height: h + 'px', background: c.ink });
  const g1 = el('div', 'abs', { width: 1500 * k + 'px', height: 1500 * k + 'px', opacity: 0.17, background: glow(c.glowA) });
  const g2 = el('div', 'abs', { width: 1300 * k + 'px', height: 1300 * k + 'px', opacity: 0.11, background: glow(c.glowB) });
  g1.style.transform = `translate(${(ox + k * (-420 + 150 * Math.sin(tg * 0.11))).toFixed(1)}px, ${(oy + k * (-520 + 90 * Math.cos(tg * 0.09))).toFixed(1)}px)`;
  g2.style.transform = `translate(${(ox + k * (1010 + 140 * Math.cos(tg * 0.1))).toFixed(1)}px, ${(oy + k * (260 + 110 * Math.sin(tg * 0.13))).toFixed(1)}px)`;
  const dots = el('div', 'abs', { width: w + 'px', height: h + 'px', opacity: 0.42, backgroundSize: `${60 * k}px ${60 * k}px`, backgroundImage: `radial-gradient(${c.line} ${2.2 * k}px, transparent ${2.6 * k}px)` });
  const vig = el('div', 'abs', { width: w + 'px', height: h + 'px', background: `radial-gradient(95% 95% at 50% 46%, transparent 52%, color-mix(in srgb, ${c.ink0} 78%, transparent) 100%)` });
  const rim = el('div', 'abs', { width: w + 'px', height: h + 'px', borderRadius: radius + 'px', boxShadow: 'inset 0 0 0 4px rgba(244,241,234,.5), inset 4px 4px 0 6px rgba(255,255,255,.06)' });
  n.append(under, base, g1, g2, dots, vig, rim); n.rim = rim;
  parent.appendChild(n); place(n, 0, 0);
  return n;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const world = ctx.layer('world', 10), ui = ctx.layer('ui', 20);

  const lobe = Lobe(world, { x: 1500, y: 560, size: 340 }); lobe.idle(ctx);
  const eyeLids = [...lobe.querySelectorAll('rect')]; // [left, right] lids, for the wink

  // ------------------------------------------------------------ e1: one last test
  const t4 = tag(ui, 'Experiment 4 / 5'); fx.fadeIn(tl, t4, 0.2, 0.4); fx.fadeOut(tl, t4, cue('e5') - 0.3);
  fx.in(tl, lobe, 0.25, { dur: 0.5 });
  tl.to(lobe.state, { lid: 0.32, dx: -0.15, dy: 0.05, duration: 0.3, onUpdate: lobe.apply }, 0.4); // confident, half-lidded
  const h1 = headline(world, 'One last *test*', { x: 720, y: 420, size: 190, width: 1200, align: 'left' });
  fx.words(tl, h1, cue('e1:One') - 0.2, { stagger: 0.13 }); ctx.sfx('pop', cue('e1:test') - 0.1, { gain: 0.6 });
  const k1 = keyPhrase(world, 'You know the *trick* now', { x: 720, y: 650, size: 92 }); gsap.set(k1, { xPercent: 0, x: 120 });
  fx.in(tl, k1, cue('e1:know') - 0.15);
  lobe.lookTo(tl, cue('e1:know'), -0.6, 0.2);
  tl.to(lobe.state, { lid: 0, duration: 0.2, onUpdate: lobe.apply }, cue('e1:easy'));
  lobe.blink(tl, cue('e1:easy') + 0.3);
  fx.out(tl, h1, cue('e2') - 0.3); fx.out(tl, k1, cue('e2') - 0.26);

  // ------------------------------------------------------------ e2: the question card (as in chapter 1)
  tl.to(lobe, { x: 1560, y: 640, scale: 0.8, duration: 0.6, ease: 'power3.inOut' }, cue('e2') - 0.3);
  const n15 = headline(world, '*15* words', { x: 800, y: 500, size: 200, width: 1100 });
  fx.in(tl, n15, cue('e2:fifteen') - 0.15); ctx.sfx('pop', cue('e2:fifteen') - 0.1, { gain: 0.5 }); fx.out(tl, n15, cue('e2:Was') - 0.3);
  const qEnd = ctx.beat('e2').e, think = cue('e3') - qEnd - 0.15;
  const qc = card(world, { x: 800, y: 500, w: 1000, h: 440, fill: C.ink3, rim: 'rgba(120,140,255,.35)' });
  qc.append(el('div', 't-mono', { position: 'absolute', left: '56px', top: '44px', fontSize: '34px', letterSpacing: '.18em', color: C.cyan }, 'WAS THIS WORD ON THE LIST?'),
    el('div', 't-display', { position: 'absolute', left: 0, top: '130px', width: '1000px', textAlign: 'center', fontSize: '210px', color: C.paper }, 'Pillow<span style="color:' + C.sun + '">?</span>'));
  fx.in(tl, qc, cue('e2:Was') - 0.15); ctx.sfx('swish', cue('e2:Was') - 0.15, { gain: 0.5 });
  const ring = thinkRing(world, { x: 800, y: 830, r: 40, width: 10 }); gsap.set(ring, { autoAlpha: 0 });
  tl.to(ring, { autoAlpha: 1, duration: 0.15 }, qEnd + 0.02); ring.run(tl, qEnd + 0.05, think); tl.to(ring, { autoAlpha: 0, duration: 0.15 }, qEnd + 0.05 + think);
  lobe.lookTo(tl, cue('e2:Was'), -0.9, 0.1);

  // ------------------------------------------------------------ e3: No. The list again, and a ghost that finds no slot
  const no = stamp(world, 'No', { x: 1130, y: 640, size: 120, color: C.cyan, rotate: -8 }); fx.stamp(tl, no, cue('e3:No') - 0.05); ctx.sfx('thud', cue('e3:No') + 0.12, { gain: 0.55 });
  lobe.surprise(tl, cue('e3:No'), 0.5);
  fx.out(tl, no, cue('e3:never') + 0.35); fx.out(tl, qc, cue('e3:never') + 0.35);
  tl.to(lobe, { x: 1680, y: 600, scale: 0.6, duration: 0.6, ease: 'power3.inOut' }, cue('e3:never') + 0.2);
  const grid = el('div', 'layer'); world.appendChild(grid);
  const GX = (c) => 330 + c * 265, GY = (r) => 230 + r * 175; const cells = [];
  WORDS.forEach((w, i) => {
    const col = i % 5, row = Math.floor(i / 5);
    const n = label(grid, w, { x: GX(col), y: GY(row), size: 64, cls: 't-display' }); cells.push(n);
    fx.in(tl, n, cue('e3:never') + 0.45 + i * 0.035, { dur: 0.3 });
  });
  const gl = cue('e3:never') + 0.9; // ghost start
  const ghost = el('div', 't-display', { fontSize: '66px', color: C.coral, padding: '2px 32px 0', border: `5px dashed ${C.coral}`, borderRadius: '22px', whiteSpace: 'nowrap', background: 'rgba(255,90,78,.08)' }, 'Pillow');
  grid.appendChild(ghost); place(ghost, 860, 780);
  fx.in(tl, ghost, gl - 0.1); ctx.sfx('swish', gl, { gain: 0.4 });
  lobe.lookTo(tl, gl, -0.7, 0.4);
  // try a slot between Tired and Dream: rejected
  const tries = [[GX(3) - 132, GY(0) + 87], [GX(1) + 132, GY(1) + 87], [GX(2), GY(2) + 100]];
  tries.forEach(([x, y], i) => {
    const at = gl + 0.4 + i * 0.75;
    tl.to(ghost, { x, y, duration: 0.42, ease: 'power3.inOut' }, at);
    tl.to(ghost, { rotation: 6, duration: 0.05, yoyo: true, repeat: 3, ease: 'sine.inOut' }, at + 0.42);
    ctx.sfx('tick', at + 0.42, { gain: 0.35, pitch: -4 - i });
    lobe.lookTo(tl, at + 0.1, (x - 1680) / 1400, (y - 600) / 500, 0.3);
  });
  const fadeAt = gl + 0.4 + 3 * 0.75;
  tl.to(ghost, { y: '+=50', autoAlpha: 0, scale: 0.7, duration: 0.45, ease: 'power2.in' }, fadeAt - 0.2); ctx.sfx('drop', fadeAt + 0.1, { gain: 0.5 });
  const normal = keyPhrase(world, "That's *normal*", { x: 860, y: 820, size: 88 }); fx.in(tl, normal, cue("e4:that's") - 0.1);
  lobe.lookTo(tl, cue("e4:that's"), -0.4, 0.1); lobe.blink(tl, cue('e4:normal') + 0.3);
  fx.out(tl, grid, cue('e4:In') - 0.35, { y: 0 }); fx.out(tl, normal, cue('e4:In') - 0.3);

  // ------------------------------------------------------------ e4: warned in advance, about half still fell for it
  const grp = el('div', 'layer'); world.appendChild(grp);
  const wl = label(grp, 'Warned in advance', { x: 860, y: 200, size: 56, color: C.cyan, weight: 700 });
  fx.in(tl, wl, cue('e4:warned') - 0.15);
  const PX = (i) => 500 + (i % 5) * 180, PY = (i) => (i < 5 ? 430 : 680);
  const pawns = [], badges = [];
  const sv = svgLayer(grp);
  for (let i = 0; i < 10; i++) {
    const f = figure(grp, { x: PX(i), y: PY(i), size: 150, color: C.paper }); pawns.push(f);
    fx.in(tl, f, cue('e4:study') - 0.15 + i * 0.05, { dur: 0.32 });
    const b = el('div', 't-display', { width: '52px', height: '52px', borderRadius: '14px', background: C.cyan, color: C.ink, fontSize: '44px', textAlign: 'center', lineHeight: '58px' }, '!');
    grp.appendChild(b); place(b, PX(i) + 58, PY(i) - 70); badges.push(b);
    fx.in(tl, b, cue('e4:warned') + i * 0.04, { dur: 0.28, from: 0.3, y: 10 });
  }
  ctx.sfx('pop', cue('e4:study') - 0.1, { gain: 0.4 }); ctx.sfx('pop', cue('e4:warned'), { pitch: 3, gain: 0.45 });
  lobe.lookTo(tl, cue('e4:study'), -0.85, 0.15);
  const fell = [0, 2, 3, 6, 9];
  fell.forEach((i, j) => {
    const at = cue('e4:still') + j * 0.16;
    tl.to(pawns[i].querySelectorAll('path, circle'), { fill: C.coral, duration: 0.18 }, at);
    tl.to(pawns[i], { scale: 1.08, duration: 0.12, yoyo: true, repeat: 1 }, at);
    tl.to(badges[i], { autoAlpha: 0, duration: 0.15 }, at);
    ctx.sfx('tick', at, { gain: 0.35, pitch: j });
  });
  lobe.squint(tl, cue('e4:fell'), 1.0, 0.4);
  const half = label(grp, `still fell for it about <span style="color:${C.sun}">half</span> the time`, { x: 860, y: 880, size: 54 });
  fx.in(tl, half, cue('e4:about') - 0.15);
  fx.out(tl, grp, cue('e5') - 0.3, { y: 0 });

  // ------------------------------------------------------------ e5: experiment 5 started when the video did
  const t5 = tag(ui, 'Experiment 5 / 5'); fx.fadeIn(tl, t5, cue('e5:experiment') - 0.1, 0.4); fx.fadeOut(tl, t5, cue('e9') - 0.4);
  tl.to(lobe, { x: 960, y: 480, scale: 1, duration: 0.8, ease: 'power3.inOut' }, cue('e5') - 0.2);
  lobe.lookTo(tl, cue('e5'), 0, 0);
  const k5 = keyPhrase(world, 'It started when the video *did*', { x: 960, y: 840, size: 84 });
  fx.in(tl, k5, cue('e5:started') - 0.15);
  lobe.lookTo(tl, cue('e5:started'), -0.9, -0.7, 0.35);
  lobe.lookTo(tl, cue('e5:video'), 0.9, -0.6, 0.4);
  lobe.lookTo(tl, cue('e5:did') + 0.3, 0.8, 0.8, 0.35);
  lobe.blink(tl, cue('e5:did') + 0.85);
  fx.out(tl, k5, cue('e6') - 0.2);

  // ------------------------------------------------------------ e6: this background has been changing
  const sweepL = el('div', 'layer'); world.appendChild(sweepL); sweepL.style.zIndex = -1;
  const band = el('div', 'abs', { width: '900px', height: '2200px', top: '-560px', background: 'linear-gradient(90deg, transparent 0%, rgba(255,240,250,.07) 35%, rgba(255,240,250,.12) 50%, rgba(255,240,250,.07) 65%, transparent 100%)' });
  sweepL.appendChild(band); gsap.set(band, { x: -1100, rotation: 14 });
  tl.to(band, { x: 2200, duration: 1.8, ease: 'power2.inOut' }, cue('e6:background') - 0.3);
  ctx.sfx('shimmer', cue('e6:background') - 0.2, { gain: 0.45 });
  const sv6 = svgLayer(world);
  const halo = svg('circle', { cx: 960, cy: 490, r: 240, fill: 'none', stroke: C.paper, 'stroke-width': 5, opacity: 0 }); sv6.appendChild(halo);
  const halo2 = svg('circle', { cx: 960, cy: 490, r: 240, fill: 'none', stroke: C.paper, 'stroke-width': 4, opacity: 0 }); sv6.appendChild(halo2);
  [[halo, 0], [halo2, 0.45]].forEach(([h, d]) => tl.fromTo(h, { attr: { r: 250 }, opacity: 0.45 }, { attr: { r: 1150 }, opacity: 0, duration: 1.8, ease: 'power2.out', immediateRender: false }, cue('e6:changing') - 0.1 + d));
  const arrowsDef = [[730, 330, 380, 170], [1190, 330, 1540, 170], [730, 650, 380, 790], [1190, 650, 1540, 790]];
  const arrs = arrowsDef.map(([x1, y1, x2, y2], i) => { const a = arrow(sv6, x1, y1, x2, y2, { color: C.sun, width: 9, bend: i % 2 ? -0.15 : 0.15 }); gsap.set(a, { opacity: 0 }); return a; });
  arrs.forEach((a, i) => { const at = cue('e6:has') + i * 0.1; tl.set(a, { opacity: 1 }, at); fx.draw(tl, a.path, at, 0.4); fx.draw(tl, a.head, at + 0.32, 0.15); });
  ctx.sfx('whoosh', cue('e6:has') - 0.05, { gain: 0.4 });
  lobe.lookTo(tl, cue('e6:background'), -0.9, -0.8, 0.3); lobe.lookTo(tl, cue('e6:has'), 0.9, -0.8, 0.3);
  lobe.lookTo(tl, cue('e6:slowly'), 0.9, 0.8, 0.3); lobe.lookTo(tl, cue('e6:changing'), -0.9, 0.8, 0.3);
  const k6 = keyPhrase(world, 'Slowly *changing*', { x: 960, y: 860, size: 88 }); fx.in(tl, k6, cue('e6:slowly') - 0.15);
  tl.to(arrs, { opacity: 0, duration: 0.25 }, cue('e7') - 0.35); fx.out(tl, k6, cue('e7') - 0.3);
  ctx.sfx('rise', cue('e7') - 1.6, { gain: 0.45 });

  // ------------------------------------------------------------ e7: THE REVEAL (0:00 next to now)
  tl.to(lobe, { x: 960, y: 838, scale: 0.55, duration: 0.7, ease: 'power3.inOut' }, cue('e7') - 0.55);
  lobe.lookTo(tl, cue('e7') - 0.2, 0, -0.8);
  const pair = el('div', 'layer'); world.appendChild(pair); pair.style.transformOrigin = '960px 440px';
  const PW = 760, PH = 560;
  const mkPanel = (p, x, txt, tg) => {
    const pn = miniStage(pair, p, { w: PW, h: PH, radius: 40, k: 0.5, tg });
    gsap.set(pn, { x, y: 440 });
    const lab = el('div', 't-mono', { position: 'absolute', left: '34px', top: '30px', fontSize: '52px', fontWeight: 700, letterSpacing: '.06em', color: C.paper, background: 'rgba(3,5,16,.45)', padding: '6px 22px', borderRadius: '16px' }, txt);
    pn.appendChild(lab); return pn;
  };
  const pL = mkPanel(0, 530, '0:00', 1), pR = mkPanel(1, 1390, 'Now', ctx.T0 + cue('e7:now'));
  fx.in(tl, pL, cue('e7:This') - 0.1, { dur: 0.5, from: 0.8 }); ctx.sfx('swish', cue('e7:This') - 0.1, { gain: 0.5 });
  lobe.lookTo(tl, cue('e7:This'), -0.9, -0.7, 0.3);
  tl.to(lobe.state, { wide: 1, duration: 0.2, ease: 'back.out(3)', onUpdate: lobe.apply }, cue('e7:started'));
  fx.in(tl, pR, cue('e7:And') - 0.05, { dur: 0.5, from: 0.8 }); ctx.sfx('ding', cue('e7:this#2'), { gain: 0.6 });
  lobe.lookTo(tl, cue('e7:this#2'), 0.9, -0.7, 0.3);
  // slide together: the edges touch at x 960
  const slideAt = cue('e7:now') + 0.45;
  tl.to(pL, { x: 580, duration: 0.6, ease: 'power3.inOut' }, slideAt); tl.to(pR, { x: 1340, duration: 0.6, ease: 'power3.inOut' }, slideAt);
  ctx.sfx('thud', slideAt + 0.5, { gain: 0.4 });
  lobe.lookTo(tl, slideAt + 0.3, 0, -0.9, 0.3);
  // then make room: the pair shrinks up, Lobe steps aside
  const roomAt = cue('e8:like') - 0.2;
  tl.to(pair, { scale: 0.84, y: -30, duration: 0.7, ease: 'power3.inOut' }, roomAt);
  tl.to(lobe, { x: 1660, y: 800, scale: 0.72, duration: 0.7, ease: 'power3.inOut' }, roomAt);
  tl.to(lobe.state, { wide: 0, duration: 0.3, onUpdate: lobe.apply }, roomAt);
  lobe.lookTo(tl, roomAt + 0.3, -0.8, -0.6);
  const k7 = keyPhrase(world, 'Easy to *miss*', { x: 860, y: 840, size: 88 }); fx.in(tl, k7, cue('e8:easy') - 0.15);
  tl.to(pR, { scale: 1.04, duration: 0.18, yoyo: true, repeat: 1 }, cue('e8:now') - 0.05);
  tl.to(pL, { scale: 1.04, duration: 0.18, yoyo: true, repeat: 1 }, cue('e8:then') - 0.05);
  lobe.lookTo(tl, cue('e8:now') - 0.05, -0.2, -0.6); lobe.lookTo(tl, cue('e8:then') - 0.05, -0.9, -0.6);
  fx.out(tl, pair, cue('e8:Then#2') - 0.4, { y: -30 }); fx.out(tl, k7, cue('e8:Then#2') - 0.35);

  // ------------------------------------------------------------ e8: then was never saved
  const mem = el('div', 'layer'); world.appendChild(mem);
  const CW = 520, CH = 340;
  const empty = el('div', '', { width: CW + 'px', height: CH + 'px', borderRadius: '34px', border: `6px dashed rgba(244,241,234,.55)`, overflow: 'hidden' });
  mem.appendChild(empty); place(empty, 590, 400);
  const guess = el('div', 'abs', { width: CW + 'px', height: CH + 'px', background: `radial-gradient(70% 80% at 45% 40%, ${stageColors(0.6).ink3}, ${stageColors(0.6).ink} 90%)`, opacity: 0 });
  const q = el('div', 't-display abs', { width: CW + 'px', top: '90px', textAlign: 'center', fontSize: '150px', color: C.mute }, '?');
  empty.append(guess, q);
  const full = miniStage(mem, 1, { w: CW, h: CH, radius: 34, k: 0.34, tg: ctx.T0 + cue('e8:Then#2') });
  gsap.set(full, { x: 1230, y: 400 });
  const mini = Lobe(full, { x: CW / 2, y: CH / 2 + 10, size: 150, shadow: true }); mini.look(0.3, 0);
  const l0 = label(mem, '0:00', { x: 590, y: 625, size: 52, cls: 't-mono', weight: 700 });
  const lN = label(mem, 'Now', { x: 1230, y: 625, size: 52, cls: 't-mono', weight: 700 });
  fx.in(tl, empty, cue('e8:Then#2') - 0.2); fx.in(tl, l0, cue('e8:Then#2') - 0.1);
  fx.in(tl, full, cue('e8:Then#2') - 0.05); fx.in(tl, lN, cue('e8:Then#2'));
  ctx.sfx('pop', cue('e8:Then#2') - 0.15, { gain: 0.5 });
  const k8 = keyPhrase(world, '*Then* was never saved', { x: 900, y: 820, size: 88 }); fx.in(tl, k8, cue('e8:never') - 0.15);
  lobe.lookTo(tl, cue('e8:Then#2'), -0.9, -0.5);
  tl.to(q, { autoAlpha: 0, duration: 0.25 }, cue('e8:best') - 0.2);
  tl.to(guess, { opacity: 0.9, duration: 0.5 }, cue('e8:best') - 0.15);
  const bg = el('div', 't-display', { fontSize: '76px', color: C.coral, whiteSpace: 'nowrap', padding: '4px 30px 0', border: `5px dashed ${C.coral}`, borderRadius: '22px', background: 'rgba(10,8,30,.55)' }, 'Best guess');
  mem.appendChild(bg); place(bg, 590, 400, { rotation: -4 }); fx.in(tl, bg, cue('e8:best') - 0.1); ctx.sfx('pop', cue('e8:best') - 0.05, { pitch: -3, gain: 0.5 });
  lobe.squint(tl, cue('e8:guess'), 0.8, 0.4);
  fx.out(tl, mem, cue('e9') - 0.35, { y: 0 }); fx.out(tl, k8, cue('e9') - 0.3);

  // ------------------------------------------------------------ e9: 15 words. No sleep. No pillow.
  tl.to(lobe, { x: 1620, y: 560, scale: 0.8, duration: 0.6, ease: 'power3.inOut' }, cue('e9') - 0.3);
  lobe.lookTo(tl, cue('e9:Fifteen') - 0.2, -0.9, -0.5);
  const lines = [
    { t: '*15* words.', y: 290, at: cue('e9:Fifteen') - 0.15, strike: false },
    { t: 'No sleep.', y: 500, at: cue('e9:No') - 0.12, strike: true, w: 'sleep.', cue: cue('e9:sleep') },
    { t: 'No pillow.', y: 710, at: cue('e9:No#2') - 0.12, strike: true, w: 'pillow.', cue: cue('e9:pillow') },
  ];
  const nodes = lines.map((L, i) => {
    const n = headline(world, L.t, { x: 780, y: L.y, size: 170, width: 1100, align: 'left' });
    fx.in(tl, n, L.at, { dur: 0.36 }); ctx.sfx('pop', L.at + 0.05, { pitch: i * 2, gain: 0.55 });
    lobe.lookTo(tl, L.at, -0.9, -0.5 + i * 0.45, 0.2);
    if (L.strike) {
      const span = n.words[n.words.length - 1]; span.style.position = 'relative';
      const bar = el('div', 'abs', { left: '-6%', top: '40%', width: '108%', height: '16px', borderRadius: '8px', background: C.coral, transformOrigin: '0 50%' });
      span.appendChild(bar); gsap.set(bar, { scaleX: 0 });
      tl.to(bar, { scaleX: 1, duration: 0.28, ease: 'power3.out' }, L.cue + 0.15);
      tl.to(span, { color: C.mute, duration: 0.25 }, L.cue + 0.2);
      ctx.sfx('swish', L.cue + 0.15, { gain: 0.35, pitch: i });
    }
    return n;
  });
  lobe.blink(tl, cue('e9:pillow') + 0.5);
  nodes.forEach((n, i) => fx.out(tl, n, cue('e10') - 0.35 + i * 0.05));

  // ------------------------------------------------------------ e10: your version of it
  tl.to(lobe, { x: 960, y: 470, scale: 1.15, duration: 0.8, ease: 'power3.inOut' }, cue('e10') - 0.3);
  lobe.lookTo(tl, cue('e10'), 0, 0, 0.3);
  // slow blink on "Well"
  tl.to(lobe.state, { lid: 1, duration: 0.22, ease: 'power2.in', onUpdate: lobe.apply }, cue('e10:Well'))
    .to(lobe.state, { lid: 0, duration: 0.35, ease: 'power2.out', onUpdate: lobe.apply }, cue('e10:Well') + 0.42);
  const k10 = keyPhrase(world, '*Your* version of it', { x: 960, y: 850, size: 96 }); fx.in(tl, k10, cue('e10:Your') - 0.15);
  ctx.sfx('pop', cue('e10:Your') - 0.1, { gain: 0.5 });
  // wink (right eye only, driven directly; no lookTo runs during it)
  const wink = cue('e10:of');
  tl.to(eyeLids[1], { attr: { height: 56 }, duration: 0.12, ease: 'power2.in' }, wink).to(eyeLids[1], { attr: { height: 0 }, duration: 0.2, ease: 'power2.out' }, wink + 0.32);
  ctx.sfx('tick', wink + 0.05, { gain: 0.4, pitch: 5 });

  // ------------------------------------------------------------ tail: living end frame (right two thirds left clear)
  const tail = ctx.beat('e10').e;
  fx.out(tl, k10, tail + 0.25);
  tl.to(lobe, { x: 420, y: 460, scale: 1, duration: 1.1, ease: 'power3.inOut' }, tail + 0.3);
  lobe.lookTo(tl, tail + 0.4, 0.4, 0, 0.4);
  const wm = wordmark(ui, { x: 420, y: 760, size: 56 }); fx.fadeIn(tl, wm, tail + 1.2, 0.6);
  // two faint dashed placeholders where the end-screen cards will sit, pulsing very slowly
  const ph = [[1400, 385], [1400, 685]].map(([x, y]) => {
    const n = el('div', '', { width: '660px', height: '250px', borderRadius: '30px', border: '4px dashed rgba(244,241,234,.5)' });
    world.appendChild(n); place(n, x, y); n.style.opacity = 0; return n;
  });
  ctx.onFrame((t) => {
    const a = Math.max(0, Math.min(1, (t - tail - 1.4) / 1.2));
    ph.forEach((n, i) => { n.style.opacity = (a * (0.22 + 0.1 * Math.sin((t - tail) * 1.1 - i * 1.2))).toFixed(3); });
  });
  // Lobe lives: looks at the cards, back to the viewer, blinks
  const b0 = tail + 1.5;
  lobe.lookTo(tl, b0 + 0.6, 0.9, -0.3, 0.4); lobe.blink(tl, b0 + 2.0);
  lobe.lookTo(tl, b0 + 3.0, 0.9, 0.5, 0.4); lobe.lookTo(tl, b0 + 4.6, 0, 0, 0.4);
  lobe.blink(tl, b0 + 5.6); lobe.lookTo(tl, b0 + 6.8, 0.8, 0.1, 0.4); lobe.blink(tl, ctx.dur - 0.8);
}
