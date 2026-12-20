// Chapter 5 (Test 5 / 6): garden-path sentences, eye regressions, "While Anna dressed the baby", good-enough reading.
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, label, keyPhrase, tag, headline, Lobe, fx, svgLayer, canvas2d, card, figure } from '/engine/js/kit.js';
import { stillPanel, chip, box, drawRing } from './lib/parts.js';

const HORSE = 'THE HORSE RACED PAST THE BARN FELL.';

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { fixed: 0 });
  const world = ctx.layer('world', 10), lobeL = ctx.layer('lobe', 15), calm = ctx.layer('calm', 25), stim = ctx.layer('stim', 30), ui = ctx.layer('ui', 40);
  for (const l of [world, lobeL, calm, stim, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const tg = tag(ui, 'Test 5 / 6'); fx.fadeIn(tl, tg, 0.15, 0.3); fx.fadeOut(tl, tg, cue('g1:read') - 0.3);
  const panel = stillPanel(calm);
  const S = el('div', 'layer'); stim.appendChild(S);
  const panelIn = (at) => tl.to(panel, { autoAlpha: 1, duration: 0.35, ease: 'none' }, at);
  const panelOut = (at) => tl.to(panel, { autoAlpha: 0, duration: 0.4, ease: 'none' }, at);

  // ------------------------------------------------------------ e1: The old man the boat.
  panelIn(cue('g1:read') - 0.35);
  const s1 = headline(S, 'The old man the boat.', { x: 960, y: 420, size: 160, width: 1700 });
  fx.fadeIn(tl, s1, cue('g1:read') - 0.15, 0.2);
  panelOut(cue('g2:many') - 0.2);
  tl.to(tg, { autoAlpha: 1, duration: 0.3 }, cue('g2:many')); fx.fadeOut(tl, tg, cue('g3') - 0.3);
  const ann = svgLayer(world);
  const ul = (x1, x2, y, col) => { const p = svg('path', { d: `M${x1} ${y} L${x2} ${y}`, stroke: col, 'stroke-width': 12, 'stroke-linecap': 'round', fill: 'none' }); ann.appendChild(p); return p; };
  // words of s1 (approx. x ranges measured on the still: THE OLD MAN | THE BOAT.)
  const u1 = ul(305, 1055, 505, C.coral); gsap.set(u1, { opacity: 0 });
  tl.to(u1, { opacity: 1, duration: 0.25 }, cue('g2:old') - 0.15);
  const lPer = label(world, 'A PERSON?', { x: 916, y: 600, size: 60, color: C.coral, cls: 't-display' }); fx.in(tl, lPer, cue('g2:person') - 0.15);
  const pawn = figure(world, { x: 916, y: 770, size: 150, color: C.paper }); fx.in(tl, pawn, cue('g2:person') - 0.1);
  const qBoat = label(world, '?', { x: 1630, y: 300, size: 200, color: C.coral, cls: 't-display' }); fx.in(tl, qBoat, cue('g2:stall') - 0.15);
  ctx.sfx('brake', cue('g2:stall') - 0.15, { gain: 0.4 });
  const G2b = cue('g2:read#2') - 0.3;
  [u1, lPer, pawn, qBoat].forEach((n) => fx.out(tl, n, G2b));
  const u2 = ul(305, 752, 505, C.cyan), u3 = ul(778, 1055, 505, C.sun); gsap.set([u2, u3], { opacity: 0 });
  tl.to(u2, { opacity: 1, duration: 0.25 }, cue('g2:old#2') - 0.1); tl.to(u3, { opacity: 1, duration: 0.25 }, cue('g2:man#2') - 0.1);
  const lOld = label(world, 'OLD PEOPLE', { x: 528, y: 600, size: 60, color: C.cyan, cls: 't-display' }); fx.in(tl, lOld, cue('g2:meaning') - 0.1);
  const lMan = label(world, 'CREW', { x: 916, y: 600, size: 60, color: C.sun, cls: 't-display' }); fx.in(tl, lMan, cue('g2:crew') - 0.15);
  const crew = [0, 1, 2].map((i) => { const f = figure(world, { x: 418 + i * 110, y: 780, size: 120, color: C.cyan }); fx.in(tl, f, cue('g2:crew') - 0.1 + i * 0.07); return f; });
  const boat = box(world, 1360, 810, 520, 160); const bs = svgLayer(boat, { w: 520, h: 160 });
  bs.append(svg('path', { d: 'M20 40 L500 40 L430 140 L90 140 Z', fill: C.paper }), svg('rect', { x: 250, y: 0, width: 14, height: 40, fill: '#CFC9BC' }));
  fx.in(tl, boat, cue('g2:boat#2') - 0.15);
  const G3 = cue('g3') - 0.35;
  [s1, u2, u3, lOld, lMan, ...crew, boat].forEach((n) => fx.out(tl, n, G3));

  // ------------------------------------------------------------ e2: the horse
  const lTry = label(world, 'TRY THIS ONE', { x: 960, y: 480, size: 72, color: C.cyan, cls: 't-display' }); fx.in(tl, lTry, cue('g3') - 0.1); fx.out(tl, lTry, cue('e2') - 0.4);
  panelIn(cue('e2') - 0.4);
  const s2 = headline(S, 'The horse raced past\nthe barn fell.', { x: 960, y: 440, size: 150, width: 1700 });
  fx.fadeIn(tl, s2, cue('e2') - 0.15, 0.2);
  panelOut(cue('g4') + 0.3);
  tl.to(s2, { y: 300, scale: 0.75, duration: 0.6, ease: 'power3.inOut' }, cue('g4:means') - 0.3);
  const fixd = headline(world, 'The horse ~(that~ ~was)~ raced past the barn *fell* down.', { x: 960, y: 620, size: 76, width: 1800 });
  fx.in(tl, fixd, cue('g4:horse') - 0.2);
  const G4b = cue('g4:these') - 0.3;
  fx.out(tl, s2, G4b); fx.out(tl, fixd, G4b);
  const kGP = keyPhrase(world, '*Garden-path* sentences', { x: 960, y: 230, size: 116 });
  fx.in(tl, kGP, cue('g4:gardenpath') - 0.15); fx.out(tl, kGP, cue('g4:your') - 0.35);
  const path = svgLayer(world); const pp = svg('path', { d: 'M300 860 C520 860 560 560 820 600 C1080 640 1060 860 1300 820 C1480 790 1500 520 1640 470', stroke: C.sun, 'stroke-width': 18, fill: 'none', 'stroke-linecap': 'round', 'stroke-dasharray': '1' });
  path.appendChild(pp); fx.draw(tl, pp, cue('g4:lead') - 0.1, 1.4); fx.out(tl, path, cue('g4:your') - 0.35);
  ctx.sfx('wipe', cue('g4:lead') - 0.1, { gain: 0.3 });
  // word by word, then back up
  const wb = el('div', 'layer'); world.appendChild(wb);
  const WX = [420, 690, 960, 1230, 1500];
  const blks = WX.map((x) => { const b = el('div', 'abs', { left: x - 110 + 'px', top: '470px', width: '220px', height: '64px', borderRadius: '32px', background: 'rgba(244,241,234,.35)' }); wb.appendChild(b); return b; });
  fx.in(tl, wb, cue('g4:your') - 0.2, { from: 0.95 });
  tl.to(blks, { backgroundColor: 'rgba(244,241,234,.92)', duration: 0.2, stagger: 0.35 }, cue('g4:word') - 0.1);
  const arr = svgLayer(wb);
  const fwd = svg('path', { d: 'M330 590 L1380 590', stroke: C.cyan, 'stroke-width': 10, fill: 'none', 'stroke-linecap': 'round' });
  const back = svg('path', { d: 'M1500 440 Q1100 300 700 440', stroke: C.coral, 'stroke-width': 12, fill: 'none', 'stroke-linecap': 'round' });
  const head = svg('path', { d: 'M700 440 L740 402 M700 440 L752 452', stroke: C.coral, 'stroke-width': 12, fill: 'none', 'stroke-linecap': 'round' });
  arr.append(fwd, back, head); gsap.set(head, { opacity: 0 });
  fx.draw(tl, fwd, cue('g4:word') - 0.1, 1.6);
  tl.to(blks[4], { backgroundColor: C.coral, duration: 0.2 }, cue('g4:turns') - 0.1);
  fx.draw(tl, back, cue('g4:back') - 0.25, 0.4); tl.to(head, { opacity: 1, duration: 0.1 }, cue('g4:back') + 0.1);
  const lWait = label(wb, 'WORD BY WORD', { x: 960, y: 680, size: 56, color: C.cyan, cls: 't-mono' }); fx.in(tl, lWait, cue('g4:picks') - 0.1);
  const lBack = label(wb, 'BACK UP', { x: 1100, y: 300, size: 64, color: C.coral, cls: 't-display' }); fx.in(tl, lBack, cue('g4:back'));
  ctx.sfx('brake', cue('g4:turns') - 0.1, { gain: 0.35 }); ctx.sfx('swish', cue('g4:back') - 0.2, { gain: 0.35 });
  fx.out(tl, wb, cue('g5') - 0.35);

  // ------------------------------------------------------------ g5: eye tracking: the regression (canvas, mono)
  const lNm = label(world, 'LYN FRAZIER + KEITH RAYNER', { x: 960, y: 200, size: 56, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lNm, cue('g5:lyn') - 0.1);
  const kW = keyPhrase(world, 'Watch it *happen*', { x: 960, y: 420, size: 120 }); fx.in(tl, kW, cue('g5') - 0.1); fx.out(tl, kW, cue('g5:lyn') - 0.35);
  const FS = 72, CW = FS * 0.6, X0 = 960 - HORSE.length * CW / 2, Y = 540;
  const wordX = []; { let i = 0; for (const w of HORSE.split(' ')) { wordX.push(X0 + (i + w.length / 2) * CW); i += w.length + 1; } }
  const ec = canvas2d(world);
  const E0 = cue('g5:read') - 0.2, EB = cue('g5:broke') - 0.1, EJ = cue('g5:jumped') - 0.1, EOUT = cue('g6') - 0.35;
  const FIXW = [0, 1, 2, 3, 5, 6];   // the eyes skip the second THE
  ctx.onFrame((t) => {
    const g = ec.g; g.clearRect(0, 0, 1920, 1080);
    if (t < E0 || t > EOUT + 0.3) return;
    const a = clamp((t - E0) / 0.3) * (1 - clamp((t - EOUT) / 0.3));
    g.save(); g.globalAlpha = a; g.font = `700 ${FS}px JBMono`; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let i = 0; i < HORSE.length; i++) { g.fillStyle = C.paper; g.fillText(HORSE[i], X0 + (i + 0.5) * CW, Y); }
    const k = Math.min(FIXW.length - 1, Math.floor((t - (E0 + 0.6)) / 0.4));
    for (let i = 0; i <= k && t > E0 + 0.6; i++) {
      const x = wordX[FIXW[i]];
      if (i > 0) { const xp = wordX[FIXW[i - 1]]; g.strokeStyle = 'rgba(61,220,255,.7)'; g.lineWidth = 6; g.beginPath(); g.moveTo(xp, Y - 70); g.quadraticCurveTo((xp + x) / 2, Y - 140, x, Y - 70); g.stroke(); }
      g.fillStyle = C.cyan; g.beginPath(); g.arc(x, Y - 70, 14, 0, Math.PI * 2); g.fill();
    }
    drawRing(g, wordX[6], Y, t, EB, { rx: 130, ry: 70, color: C.coral, w: 8 });
    if (t > EJ) {   // regression: back from FELL to RACED
      const u = clamp((t - EJ) / 0.5), x1 = wordX[6], x2 = wordX[2];
      g.strokeStyle = C.coral; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath();
      for (let s = 0; s <= 40 * u; s++) { const v = s / 40, x = x1 + (x2 - x1) * v, y = Y + 80 + 120 * Math.sin(Math.PI * v); s === 0 ? g.moveTo(x, y) : g.lineTo(x, y); }
      g.stroke();
      if (u >= 1) { g.fillStyle = C.coral; g.beginPath(); g.arc(x2, Y + 80, 16, 0, Math.PI * 2); g.fill(); }
    }
    g.restore();
  });
  const lRB = label(world, 'JUMPED BACK', { x: 960, y: 800, size: 64, color: C.coral, cls: 't-display' }); fx.in(tl, lRB, cue('g5:back') - 0.05);
  ctx.sfx('brake', EB, { gain: 0.35 }); ctx.sfx('swish', EJ, { gain: 0.4 });
  [lNm, lRB].forEach((n) => fx.out(tl, n, EOUT));

  // ------------------------------------------------------------ e3: Anna
  const lLast = label(world, 'LAST ONE', { x: 960, y: 480, size: 72, color: C.cyan, cls: 't-display' }); fx.in(tl, lLast, cue('g6') - 0.1); fx.out(tl, lLast, cue('g6:read') - 0.3);
  panelIn(cue('g6:read') - 0.35);
  const s3 = headline(S, 'While Anna dressed the baby\nplayed in the crib.', { x: 960, y: 360, size: 116, width: 1760 });
  fx.fadeIn(tl, s3, cue('g6:read') - 0.15, 0.2);
  const q = headline(S, 'Did Anna dress the baby?', { x: 960, y: 660, size: 96, width: 1700, color: C.sun });
  fx.fadeIn(tl, q, cue('g6:answer') - 0.15, 0.2);
  const yes = chip(S, 'YES', { x: 800, y: 830, w: 240, h: 110, size: 72, color: C.paper }), no = chip(S, 'NO', { x: 1120, y: 830, w: 240, h: 110, size: 72, color: C.paper });
  fx.fadeIn(tl, yes, cue('g6:answer') - 0.15, 0.2); fx.fadeIn(tl, no, cue('g6:answer') - 0.15, 0.2);
  panelOut(cue('g7:but') - 0.2);
  fx.pulse(tl, yes, cue('g7:yes') - 0.1, { scale: 1.2, dur: 0.4 });
  tl.to(yes.lastChild, { color: C.coral, duration: 0.2 }, cue('g7:yes') - 0.1);
  const lMany = label(world, 'MANY READERS', { x: 800, y: 908, size: 48, color: C.coral, cls: 't-mono' }); fx.in(tl, lMany, cue('g7:many') - 0.1);
  const G7b = cue('g7:again') + 0.2;
  [q, yes, no, lMany].forEach((n) => fx.out(tl, n, G7b));
  // the two readings: Anna dressed herself / the baby played
  const anna = figure(world, { x: 620, y: 720, size: 200, color: C.cyan }); const lA = label(world, 'ANNA DRESSED HERSELF', { x: 620, y: 880, size: 52, color: C.cyan, cls: 't-display' });
  const baby = figure(world, { x: 1300, y: 740, size: 140, color: C.sun }); const lB = label(world, 'THE BABY PLAYED', { x: 1300, y: 880, size: 52, color: C.sun, cls: 't-display' });
  fx.in(tl, anna, cue('g7:herself') - 0.3); fx.in(tl, lA, cue('g7:herself') - 0.2);
  fx.in(tl, baby, cue('g7:played') - 0.3); fx.in(tl, lB, cue('g7:played') - 0.2);
  const never = keyPhrase(world, '_Never_ says it', { x: 960, y: 620, size: 100 });
  fx.in(tl, never, cue('g7:never') - 0.15); ctx.sfx('thud', cue('g7:never') - 0.15, { gain: 0.4 });
  const G7c = cue('g7:comma') - 0.4;
  [anna, lA, baby, lB, never].forEach((n) => fx.out(tl, n, G7c));
  fx.out(tl, s3, G7c);
  const s3c = headline(world, 'While Anna dressed, the baby\nplayed in the crib.', { x: 960, y: 360, size: 116, width: 1760 });
  const dw = s3c.words.find((w) => w.textContent === 'dressed,');
  if (dw) dw.innerHTML = `dressed<span style="color:${C.sun};display:inline-block;transform:scale(1.5);transform-origin:0 80%">,</span>`;
  fx.in(tl, s3c, cue('g7:comma') - 0.2, { from: 0.95 }); ctx.sfx('pop', cue('g7:comma') - 0.1, { gain: 0.45, pitch: 6 });
  const bars = el('div', 'layer'); world.appendChild(bars);
  const mkb = (x, h, col, name, at) => { const b = el('div', 'abs', { left: x - 120 + 'px', top: 900 - h + 'px', width: '240px', height: h + 'px', background: col, borderRadius: '16px 16px 0 0', transformOrigin: '50% 100%' }); bars.appendChild(b); gsap.set(b, { scaleY: 0 }); tl.to(b, { scaleY: 1, duration: 0.6, ease: 'power3.out' }, at); const l = label(bars, name, { x: x + 280, y: 900 - h / 2, size: 52, color: C.paper, cls: 't-display', align: 'left' }); gsap.set(l, { xPercent: 0 }); fx.in(tl, l, at); };
  mkb(560, 300, C.coral, 'NO COMMA', cue('g7:fewer') - 0.4); mkb(1160, 70, C.cyan, 'WITH COMMA', cue('g7:fewer') - 0.1);
  const lErr = label(bars, 'SAID YES', { x: 860, y: 540, size: 52, color: C.coral, cls: 't-mono' }); fx.in(tl, lErr, cue('g7:fewer') - 0.3);
  const G8 = cue('g8') - 0.35;
  [s3c, bars].forEach((n) => fx.out(tl, n, G8));

  // ------------------------------------------------------------ g8: good-enough reading
  const kFix = keyPhrase(world, 'Kept the _wrong_ piece', { x: 960, y: 300, size: 110 });
  fx.in(tl, kFix, cue('g8') - 0.1); fx.out(tl, kFix, cue('g8:fernanda') - 0.35);
  const lFF = label(world, 'FERNANDA FERREIRA', { x: 960, y: 200, size: 56, color: C.cyan, cls: 't-mono' }); fx.in(tl, lFF, cue('g8:fernanda') - 0.1);
  const kGE = keyPhrase(world, '*Good-enough* processing', { x: 960, y: 340, size: 130 }); fx.in(tl, kGE, cue('g8:goodenough') - 0.15);
  const cP = chip(world, 'PERFECT', { x: 640, y: 640, w: 460, h: 140, size: 84, color: '#8A90A8' });
  const cG = chip(world, 'GOOD ENOUGH', { x: 1280, y: 640, w: 560, h: 140, size: 84, color: C.sun });
  fx.in(tl, cG, cue('g8:move') - 0.4); fx.in(tl, cP, cue('g8:perfect') - 0.2);
  const xs = svgLayer(world); const cross = svg('path', { d: 'M440 600 L840 680', stroke: C.coral, 'stroke-width': 12, 'stroke-linecap': 'round' }); xs.appendChild(cross);
  gsap.set(cross, { opacity: 1 }); fx.draw(tl, cross, cue('g8:perfect') + 0.3, 0.3);
  ctx.sfx('pop', cue('g8:move') - 0.4, { gain: 0.4 });
  const G9 = cue('g9') - 0.35;
  [lFF, kGE, cP, cG, xs].forEach((n) => fx.out(tl, n, G9));

  // ------------------------------------------------------------ g9: Lobe; never on the page
  const lobe = Lobe(lobeL, { x: 1500, y: 600, size: 320 }); lobe.idle(ctx); lobe.look(-0.7, 0);
  fx.in(tl, lobe, cue('g9') - 0.2, { dur: 0.45 });
  const kGr = keyPhrase(world, 'Good enough is *great*', { x: 700, y: 170, size: 100 }); fx.in(tl, kGr, cue('g9:great') - 0.3); fx.out(tl, kGr, cue('g9:but') - 0.3);
  const page = card(world, { x: 700, y: 560, w: 640, h: 560, fill: C.paper, radius: 24 });
  const ps = svgLayer(page, { w: 640, h: 560 });
  const ghosts = [];
  for (let i = 0; i < 8; i++) {
    const ghost = i === 2 || i === 5;
    const r = svg('rect', { x: 50, y: 60 + i * 58, width: i === 7 ? 300 : 540, height: 22, rx: 11, fill: ghost ? 'none' : '#CFC9BC', stroke: ghost ? C.coral : 'none', 'stroke-width': 5, 'stroke-dasharray': ghost ? '14 10' : 'none' });
    ps.appendChild(r); if (ghost) ghosts.push(r);
  }
  gsap.set(ghosts, { opacity: 0 });
  fx.in(tl, page, cue('g9:read') - 0.3, { from: 0.9 });
  tl.to(ghosts, { opacity: 1, duration: 0.3, stagger: 0.2 }, cue('g9:never') - 0.2);
  const lNP = label(world, 'NEVER ON THE PAGE', { x: 700, y: 900, size: 56, color: C.coral, cls: 't-display' }); fx.in(tl, lNP, cue('g9:page') - 0.2);
  lobe.lookTo(tl, cue('g9:read') - 0.2, -1, 0); lobe.surprise(tl, cue('g9:never'), 0.4);
}
