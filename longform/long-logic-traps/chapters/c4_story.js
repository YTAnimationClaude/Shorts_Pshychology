// Chapter 4: Sam the baker (conjunction) and the roses (belief bias). Writer B.
// b1 night scene: SAM under the stars, 34, STAR MAPS, METEOR SHOWERS; b2 option cards A / B + think4; b3 B glows, FEELS RIGHT;
// b4 Euler: ALL BAKERS contains BAKERS WITH A TELESCOPE, "B can't beat A"; b5 the classic version: LINDA, 31,
// BANK TELLER vs BANK TELLER + FEMINIST, 85% OF 142 PEOPLE; b6 HOW LIKELY? crossed out -> HOW WELL DOES IT FIT?;
// b7 100 pawns: bakers (cyan), + telescope (sun), FEWER FALL FOR IT; b8 roses argument + VALID? + think5;
// b9 MOST SAY: VALID, card slides left; b10 mice argument, BROKEN, Euler sketch (NEEDS WATER, FLOWERS, ROSES ?);
// b11 bars ABOUT 7 IN 10 vs ABOUT 1 IN 10, "Judging the conclusion"; b12 three traps light up in turn.
import { C, el, svg } from '/engine/js/core.js';
import { background, place, label, keyPhrase, headline, tag, card, thinkRing, Lobe, fx, svgLayer, stamp, figure, bigNumber } from '/engine/js/kit.js';
import { safeCue, badge, textCard, telescope } from './lib/b_parts.js';

export default function build(ctx) {
  const { tl } = ctx; const cue = safeCue(ctx);
  background(ctx);
  const world = ctx.layer('world', 10), lobeL = ctx.layer('lobe', 15), ui = ctx.layer('ui', 20);
  for (const l of [world, lobeL, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const out = (nodes, at) => [].concat(nodes).forEach((n) => fx.out(tl, n, at));
  const B = (id) => ctx.beat(id);
  const sunRing = (x, y, w, h, r = 44) => {
    const n = el('div', '', { width: w + 'px', height: h + 'px', border: `10px solid ${C.sun}`, borderRadius: r + 'px', boxSizing: 'border-box' });
    world.appendChild(n); place(n, x, y); gsap.set(n, { autoAlpha: 0 }); return n;
  };
  const think = (id) => {
    const s = cue(id), e = B(id).e;
    const r = thinkRing(world, { x: 1700, y: 860, r: 54 }); gsap.set(r, { autoAlpha: 0 });
    tl.to(r, { autoAlpha: 1, duration: 0.2 }, s); r.run(tl, s, e - s); tl.to(r, { autoAlpha: 0, duration: 0.2 }, e);
  };

  const tg4 = tag(ui, 'Puzzle 4 / 7'); fx.fadeIn(tl, tg4, 0.25, 0.4); fx.fadeOut(tl, tg4, cue('b8') - 0.4, 0.25);
  const tg5 = tag(ui, 'Puzzle 5 / 7'); fx.fadeIn(tl, tg5, cue('b8'), 0.4);

  const lobe = Lobe(lobeL, { x: 1660, y: 840, size: 190 }); lobe.idle(ctx); lobe.look(-0.9, -0.2);
  fx.in(tl, lobe, 0.35, { dur: 0.45 });
  [2.6, 7.2, 12.8, 19.5, 25.5, 31.0, 39.0, 45.0, 51.0, 58.0, 62.5, 70.5, 77.5, 85.0, 93.5, 100.0, 106.0, 112.5, 120.0, 125.0, 133.5]
    .forEach((t) => { if (t < ctx.dur - 0.5) lobe.blink(tl, t); });
  const moveLobe = (at, x, y, scale = 1) => tl.to(lobe, { x, y, scale, duration: 0.6, ease: 'power3.inOut' }, at);

  // ================================================================ b1: Sam under the stars
  const night = card(world, { x: 720, y: 500, w: 980, h: 640, fill: '#121A44', rim: 'rgba(120,140,255,.35)', radius: 40 });
  const ns = svgLayer(night, { w: 980, h: 640 });
  const R = ctx.rng('stars');
  for (let i = 0; i < 46; i++) {
    const x = 30 + R() * 920, y = 24 + R() * 380, r = 1.6 + R() * 3.2;
    ns.appendChild(svg('circle', { cx: x, cy: y, r, fill: C.paper, opacity: 0.35 + R() * 0.6 }));
  }
  ns.appendChild(svg('path', { d: 'M0 520 C 220 450 420 470 560 505 C 720 545 860 470 980 490 L980 640 L0 640 Z', fill: '#0A0F24' }));
  const defs = svg('defs', {}, [svg('linearGradient', { id: 'b_meteor', x1: 0, y1: 0, x2: 1, y2: 0 }, [
    svg('stop', { offset: '0', 'stop-color': C.paper, 'stop-opacity': 0 }), svg('stop', { offset: '1', 'stop-color': C.paper, 'stop-opacity': 1 })])]);
  ns.appendChild(defs);
  const met = svg('line', { x1: 900, y1: 70, x2: 640, y2: 190, stroke: 'url(#b_meteor)', 'stroke-width': 7, 'stroke-linecap': 'round' });
  ns.appendChild(met);
  // the gradient runs left->right in user space, so draw the streak with its bright head on the left (the fall direction)
  met.setAttribute('x1', 640); met.setAttribute('y1', 190); met.setAttribute('x2', 900); met.setAttribute('y2', 70);
  gsap.set(met, { opacity: 0 });
  fx.in(tl, night, 0.3, { dur: 0.45, from: 0.92 });
  const sam = figure(world, { x: 500, y: 650, size: 190 });
  const samL = label(world, 'SAM', { x: 500, y: 785, size: 60, color: C.cyan, cls: 't-display' });
  fx.in(tl, sam, cue('b1:Sam', 0.14) - 0.15); fx.in(tl, samL, cue('b1:Sam', 0.14));
  ctx.sfx('pop', cue('b1:Sam', 0.14) - 0.1, { gain: 0.5 });
  const L34 = label(world, '34', { x: 1530, y: 270, size: 130, color: C.sun, cls: 't-display' });
  const Lmaps = label(world, 'STAR MAPS', { x: 1530, y: 440, size: 66, color: C.cyan, cls: 't-display' });
  const Lmet = label(world, 'METEOR SHOWERS', { x: 1530, y: 590, size: 66, color: C.cyan, cls: 't-display' });
  fx.in(tl, L34, cue('b1:thirty-four', 0.29) - 0.12); ctx.sfx('pop', cue('b1:thirty-four', 0.29) - 0.1, { pitch: 3, gain: 0.5 });
  fx.in(tl, Lmaps, cue('b1:star', 0.5) - 0.1);
  fx.in(tl, Lmet, cue('b1:meteor', 0.88) - 0.1);
  lobe.lookTo(tl, 0.6, -1, -0.3); lobe.lookTo(tl, cue('b1:thirty-four', 0.29), -0.2, -1);
  // Sam's head turns up (small lean) on "clear nights"; one slow meteor
  tl.to(sam, { rotation: -6, duration: 0.5, ease: 'power2.inOut' }, cue('b1:clear', 0.78));
  const mAt = cue('b1:meteor', 0.88) - 0.3;
  tl.fromTo(met, { opacity: 0, attr: { x1: 900, y1: 70 } }, { opacity: 1, attr: { x1: 640, y1: 190 }, duration: 1.1, ease: 'power1.inOut', immediateRender: false }, mAt);
  tl.to(met, { opacity: 0, duration: 0.6 }, mAt + 1.2);
  ctx.sfx('shimmer', mAt, { gain: 0.35 });

  // ================================================================ b2: A or B, think4
  const b2 = cue('b2');
  out([night, sam, samL, L34, Lmaps, Lmet], b2 - 0.3);
  moveLobe(b2 - 0.3, 1720, 470, 0.95);
  const opt = (x, letter, text, size) => {
    const c = card(world, { x, y: 470, w: 620, h: 420, radius: 34 });
    const bd = el('div', 't-display abs', { left: '34px', top: '30px', width: '92px', height: '92px', borderRadius: '50%', background: C.ink, color: C.sun, fontSize: '64px', display: 'flex', alignItems: 'center', justifyContent: 'center', lineHeight: 1 }, letter);
    const tx = el('div', 't-display abs', { left: '40px', top: '150px', width: '540px', fontSize: size + 'px', color: C.ink, lineHeight: 1.0 }, text);
    c.append(bd, tx); return c;
  };
  const cA = opt(560, 'A', 'SAM IS<br>A BAKER', 78);
  const cB = opt(1240, 'B', 'SAM IS A BAKER<br>WHO OWNS<br>A TELESCOPE', 64);
  const scope = telescope(cB, { x: 520, y: 82, w: 120 });
  fx.in(tl, cA, cue('b2:A', 0.24) - 0.15); ctx.sfx('swish', cue('b2:A', 0.24) - 0.15, { gain: 0.45 });
  fx.in(tl, cB, cue('b2:B', 0.5) - 0.15); ctx.sfx('swish', cue('b2:B', 0.5) - 0.15, { gain: 0.45, pitch: 2 });
  fx.pulse(tl, scope, cue('b2:telescope', 0.83), { scale: 1.2 });
  const q = label(world, 'WHICH IS MORE LIKELY?', { x: 900, y: 790, size: 56, color: C.paper });
  fx.in(tl, q, cue('b2:Which', 0.0) - 0.1);
  lobe.lookTo(tl, cue('b2:A', 0.24), -1, 0); lobe.lookTo(tl, cue('b2:B', 0.5), -0.7, 0);
  think('think4');
  lobe.lookTo(tl, cue('think4'), -0.6, 0.6); lobe.squint(tl, cue('think4') + 0.3, 3.4, 0.35);

  // ================================================================ b3: B feels right
  const ringB = sunRing(1240, 470, 660, 460, 48);
  const bAt = cue('b3:B', 0.13) - 0.05;
  tl.fromTo(ringB, { autoAlpha: 0, scale: 1.08 }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'back.out(1.6)', immediateRender: false }, bAt);
  out(q, bAt - 0.1);
  const feels = label(world, 'FEELS RIGHT', { x: 1240, y: 775, size: 72, color: C.coral, cls: 't-display' });
  fx.in(tl, feels, cue('b3:felt', 0.3) - 0.1); ctx.sfx('ding', cue('b3:felt', 0.3), { gain: 0.4 });
  fx.pulse(tl, scope, cue('b3:telescope', 0.58) - 0.05, { scale: 1.25 });
  lobe.lookTo(tl, bAt, -0.9, 0.1);

  // ================================================================ b4: draw it
  const b4 = cue('b4');
  out([cA, cB, ringB, feels], cue('b4:draw', 0.02) - 0.05);
  moveLobe(b4, 1700, 470, 0.95);
  const E = svgLayer(world); gsap.set(E, { autoAlpha: 0 }); tl.to(E, { autoAlpha: 1, duration: 0.2 }, b4 + 0.2);
  const bigC = svg('circle', { cx: 760, cy: 520, r: 330, fill: 'rgba(61,220,255,.07)', stroke: C.cyan, 'stroke-width': 9 });
  const smC = svg('circle', { cx: 790, cy: 610, r: 190, fill: 'rgba(255,210,63,.14)', stroke: C.sun, 'stroke-width': 9 });
  E.append(bigC, smC);
  const allAt = cue('b4:all', 0.11) - 0.2;
  fx.draw(tl, bigC, allAt, 0.6); gsap.set(bigC, { attr: { fill: 'rgba(61,220,255,0)' } }); tl.to(bigC, { attr: { fill: 'rgba(61,220,255,.07)' }, duration: 0.4 }, allAt + 0.4);
  const allB = label(world, 'ALL BAKERS', { x: 760, y: 280, size: 64, color: C.cyan, cls: 't-display' });
  fx.in(tl, allB, cue('b4:bakers', 0.13) - 0.1); ctx.sfx('swish', allAt, { gain: 0.4 });
  const inAt = cue('b4:Inside', 0.24) - 0.1;
  gsap.set(smC, { attr: { fill: 'rgba(255,210,63,0)' } });
  fx.draw(tl, smC, inAt, 0.5); tl.to(smC, { attr: { fill: 'rgba(255,210,63,.14)' }, duration: 0.4 }, inAt + 0.3);
  const smL = label(world, 'BAKERS\nWITH A\nTELESCOPE', { x: 790, y: 615, size: 50, width: 360, color: C.paper });
  fx.in(tl, smL, cue('b4:telescope', 0.42) - 0.2);
  const letter = (t, x, y) => { const n = el('div', 't-display', { width: '84px', height: '84px', borderRadius: '50%', background: C.sun, color: C.ink, fontSize: '58px', display: 'flex', alignItems: 'center', justifyContent: 'center', lineHeight: 1 }, t); world.appendChild(n); place(n, x, y); return n; };
  const lA = letter('A', 470, 330), lB = letter('B', 930, 470);
  fx.in(tl, lA, cue('b4:Every', 0.52) - 0.1); fx.in(tl, lB, cue('b4:Every', 0.52) + 0.05);
  tl.to(smC, { attr: { 'stroke-width': 14 }, duration: 0.2, yoyo: true, repeat: 1 }, cue('b4:telescope#2', 0.6));
  tl.to(bigC, { attr: { 'stroke-width': 14 }, duration: 0.2, yoyo: true, repeat: 1 }, cue('b4:also', 0.68));
  const beat = keyPhrase(world, "B can't beat *A*", { x: 1440, y: 860, size: 84 });
  fx.in(tl, beat, cue('b4:never', 0.85) - 0.15); ctx.sfx('thud', cue('b4:never', 0.85), { gain: 0.4 });
  lobe.lookTo(tl, allAt, -1, 0); lobe.lookTo(tl, cue('b4:never', 0.85), -0.4, 0.9);

  // ================================================================ b5: the classic version (Linda)
  const b5 = cue('b5');
  out([allB, smL, lA, lB, beat], b5 - 0.25); fx.fadeOut(tl, E, b5 - 0.25, 0.25);
  moveLobe(b5 - 0.2, 1730, 860, 0.75);
  const classic = label(world, 'THE CLASSIC VERSION', { x: 960, y: 175, size: 52, color: C.cyan, cls: 't-mono' });
  fx.in(tl, classic, cue('b5:classic', 0.01) - 0.1);
  const linda = figure(world, { x: 420, y: 520, size: 240 });
  const lindaL = label(world, 'LINDA', { x: 420, y: 690, size: 64, color: C.cyan, cls: 't-display' });
  fx.in(tl, linda, cue('b5:Linda', 0.13) - 0.15); fx.in(tl, lindaL, cue('b5:Linda', 0.13));
  ctx.sfx('pop', cue('b5:Linda', 0.13) - 0.1, { gain: 0.5 });
  const L31 = label(world, '31', { x: 610, y: 380, size: 96, color: C.sun, cls: 't-display' });
  fx.in(tl, L31, cue('b5:thirty-one', 0.18) - 0.1);
  const chip = (t, x, y) => { const n = el('div', 't-body', { fontSize: '50px', color: C.ink, background: C.paper, borderRadius: '40px', padding: '10px 34px 8px', whiteSpace: 'nowrap', boxShadow: '0 14px 26px rgba(2,4,14,.45)' }, t); world.appendChild(n); place(n, x, y); return n; };
  const ch1 = chip('OUTSPOKEN', 980, 420), ch2 = chip('SOCIAL JUSTICE', 980, 560);
  fx.in(tl, ch1, cue('b5:outspoken', 0.27) - 0.1); fx.in(tl, ch2, cue('b5:social', 0.48) - 0.1);
  lobe.lookTo(tl, cue('b5:Linda', 0.13), -1, -0.4);
  const cardsAt = cue('b5:bank', 0.61) - 0.15;
  out([classic, ch1, ch2], cardsAt - 0.25);
  const k1 = textCard(world, 'BANK<br>TELLER', { x: 960, y: 420, w: 420, h: 280, size: 70 });
  const k2 = textCard(world, 'BANK TELLER<br>+ FEMINIST', { x: 1440, y: 420, w: 420, h: 280, size: 62 });
  fx.in(tl, k1, cardsAt); ctx.sfx('swish', cardsAt, { gain: 0.4 });
  const fAt = cue('b5:feminist', 0.73) - 0.15;
  fx.in(tl, k2, cue('b5:bank#2', 0.67) - 0.1); ctx.sfx('swish', cue('b5:bank#2', 0.67) - 0.1, { gain: 0.4, pitch: 2 });
  const ring2 = sunRing(1440, 420, 456, 316, 42);
  const n85 = bigNumber(world, { x: 1440, y: 700, size: 130, from: 0, to: 85, suffix: '%', color: C.sun });
  gsap.set(n85, { autoAlpha: 0 });
  const eAt = cue('b5:Eighty-five', 0.8) - 0.15;
  tl.to(n85, { autoAlpha: 1, duration: 0.2 }, eAt); n85.count(tl, eAt, 0.8);
  tl.fromTo(ring2, { autoAlpha: 0, scale: 1.08 }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'back.out(1.6)', immediateRender: false }, eAt);
  ctx.sfx('rise', eAt - 0.2, { gain: 0.3 });
  const of142 = label(world, 'OF 142 PEOPLE', { x: 1440, y: 815, size: 52, color: C.paper });
  fx.in(tl, of142, cue('b5:hundred', 0.87) - 0.1);
  tl.to(k1, { opacity: 0.45, duration: 0.3 }, cue('b5:second', 0.97) - 0.2);
  lobe.lookTo(tl, cardsAt, -1, -0.3); lobe.lookTo(tl, eAt, -0.7, -0.4); lobe.surprise(tl, eAt + 0.2, 0.7);

  // ================================================================ b6: the question swap
  const b6 = cue('b6');
  out([linda, lindaL, L31, k1, k2, ring2, n85, of142], b6 - 0.25);
  moveLobe(b6 - 0.25, 1650, 520, 1.1);
  fx.pulse(tl, lobe, cue('b6:brain', 0.03), { scale: 1.08 });
  const qa = textCard(world, 'HOW LIKELY?', { x: 780, y: 360, w: 900, h: 170, size: 96 });
  fx.in(tl, qa, cue('b6:swapped', 0.16) - 0.15); ctx.sfx('pop', cue('b6:swapped', 0.16) - 0.1, { gain: 0.5 });
  const strike = el('div', 'abs', { left: '90px', top: '78px', width: '720px', height: '14px', borderRadius: '7px', background: C.coral, transformOrigin: '0% 50%' });
  qa.appendChild(strike); gsap.set(strike, { scaleX: 0, rotation: -4 });
  fx.pulse(tl, qa, cue('b6:how', 0.42) - 0.05, { scale: 1.05 });
  const sAt = cue('b6:answered', 0.58);
  tl.to(strike, { scaleX: 1, duration: 0.35, ease: 'power2.out' }, sAt); tl.to(qa, { opacity: 0.5, duration: 0.3 }, sAt + 0.3);
  ctx.sfx('swish', sAt, { gain: 0.4 });
  const qb = textCard(world, 'HOW WELL DOES IT FIT?', { x: 780, y: 610, w: 1100, h: 170, size: 88, color: C.coral });
  fx.in(tl, qb, cue('b6:how#2', 0.72) - 0.15); ctx.sfx('ding', cue('b6:how#2', 0.72), { gain: 0.45 });
  lobe.lookTo(tl, cue('b6:swapped', 0.16), -1, -0.4); lobe.lookTo(tl, cue('b6:how#2', 0.72), -1, 0.2);

  // ================================================================ b7: as a count
  const b7 = cue('b7');
  out([qa, qb], b7 - 0.25);
  moveLobe(b7 - 0.25, 1720, 860, 0.75);
  const GX = (c) => 760 + (c - 4.5) * 58, GY = (r) => 545 + (r - 4.5) * 56;
  const crowd = [];
  for (let r = 0; r < 10; r++) for (let c = 0; c < 10; c++) crowd.push({ r, c, n: figure(world, { x: GX(c), y: GY(r), size: 44 }) });
  const gAt = cue('b7:count', 0.11) - 0.1;
  crowd.forEach((p, i) => fx.in(tl, p.n, gAt + (p.r + p.c) * 0.04, { dur: 0.28 }));
  ctx.sfx('shimmer', gAt, { gain: 0.3 });
  const title = headline(world, 'OUT OF *100* PEOPLE LIKE SAM', { x: 760, y: 175, size: 72, width: 1300 });
  fx.in(tl, title, cue('b7:Out', 0.17) - 0.1);
  const bakers = crowd.filter((p) => p.r >= 6 && p.c <= 4);
  const scopes = crowd.filter((p) => p.r === 9 && p.c <= 2);
  const bkAt = cue('b7:bakers', 0.34) - 0.05, scAt = cue('b7:telescope', 0.49) - 0.05;
  bakers.forEach((p, i) => tl.to(p.n.querySelectorAll('path, circle'), { attr: { fill: C.cyan }, duration: 0.2 }, bkAt + i * 0.02));
  scopes.forEach((p, i) => tl.to(p.n.querySelectorAll('path, circle'), { attr: { fill: C.sun }, duration: 0.2 }, scAt + i * 0.06));
  ctx.sfx('pop', bkAt, { gain: 0.4 }); ctx.sfx('pop', scAt, { gain: 0.4, pitch: 3 });
  const swatch = (txt, col, y, at) => {
    const n = el('div', 't-display', { fontSize: '62px', color: col, whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '22px' }, `<span style="display:inline-block;width:40px;height:40px;border-radius:50%;background:${col}"></span>${txt}`);
    world.appendChild(n); place(n, 1400, y); fx.in(tl, n, at); return n;
  };
  const sw1 = swatch('BAKERS', C.cyan, 400, bkAt), sw2 = swatch('+ TELESCOPE', C.sun, 520, scAt);
  const fewer = label(world, 'FEWER FALL\nFOR IT', { x: 1400, y: 700, size: 64, width: 520, cls: 't-display', color: C.paper });
  fx.in(tl, fewer, cue('b7:fewer', 0.65) - 0.1); ctx.sfx('ding', cue('b7:fewer', 0.65), { gain: 0.45 });
  scopes.forEach((p, i) => fx.pulse(tl, p.n, cue('b7:Not', 0.8) + i * 0.08, { scale: 1.3 }));
  fx.pulse(tl, fewer, cue('b7:fewer#2', 0.95) - 0.05, { scale: 1.08 });
  lobe.lookTo(tl, gAt, -1, -0.4);

  // ================================================================ b8: puzzle 5, the roses
  const b8 = cue('b8');
  out([...crowd.map((p) => p.n), title, sw1, sw2, fewer], b8 - 0.3);
  moveLobe(b8 - 0.3, 1690, 470, 0.95);
  const argCard = (x, y, lines) => {
    const c = card(world, { x, y, w: 1120, h: 470, radius: 36 });
    const ys = [60, 160, 300];
    const ls = lines.map((t, i) => { const n = el('div', 't-display abs', { left: '70px', top: ys[i] + 'px', fontSize: '74px', color: C.ink, whiteSpace: 'nowrap', lineHeight: 1 }, t); c.appendChild(n); return n; });
    const sep = el('div', 'abs', { left: '70px', top: '262px', width: '980px', height: '6px', borderRadius: '3px', background: '#CFC9BC' }); c.appendChild(sep);
    c.lines = ls; return c;
  };
  const ca = argCard(820, 440, ['ALL FLOWERS NEED WATER.', 'ROSES NEED WATER.', 'SO, ROSES ARE FLOWERS.']);
  ca.lines.forEach((n) => gsap.set(n, { autoAlpha: 0 }));
  fx.in(tl, ca, cue('b8:argument', 0.23) - 0.15); ctx.sfx('swish', cue('b8:argument', 0.23) - 0.15, { gain: 0.45 });
  [cue('b8:All', 0.43), cue('b8:Roses', 0.6), cue('b8:So', 0.78)].forEach((a, i) => tl.fromTo(ca.lines[i], { autoAlpha: 0, x: -24 }, { autoAlpha: 1, x: 0, duration: 0.3, ease: 'power2.out', immediateRender: false }, a - 0.1));
  const valid = label(world, 'VALID?', { x: 820, y: 810, size: 120, color: C.sun, cls: 't-display' });
  fx.in(tl, valid, cue('b8:valid', 0.34) - 0.1); ctx.sfx('pop', cue('b8:valid', 0.34) - 0.05, { gain: 0.5 });
  lobe.lookTo(tl, cue('b8:argument', 0.23), -1, 0);
  think('think5');
  lobe.lookTo(tl, cue('think5'), -0.6, 0.5); lobe.squint(tl, cue('think5') + 0.3, 2.6, 0.35);

  // ================================================================ b9: most say valid; the card slides left
  const vAt = cue('b9:valid', 0.11) - 0.05;
  fx.out(tl, valid, vAt - 0.15);
  const most = stamp(world, 'MOST SAY: VALID', { x: 820, y: 810, size: 96, color: C.coral, rotate: -5 });
  fx.stamp(tl, most, vAt); ctx.sfx('thud', vAt + 0.18, { gain: 0.55 });
  const tick3 = badge(ca, 'tick', { x: 1030, y: 335, r: 38 });
  fx.in(tl, tick3, cue('b9:true', 0.33) - 0.1); ctx.sfx('ding', cue('b9:true', 0.33), { gain: 0.35 });
  const nowAt = cue('b9:Now', 0.68) - 0.1;
  fx.out(tl, most, nowAt - 0.1);
  tl.to(ca, { x: 520, y: 430, scale: 0.72, duration: 0.7, ease: 'power3.inOut' }, nowAt);
  moveLobe(nowAt, 960, 850, 0.7);
  lobe.lookTo(tl, nowAt + 0.3, 0.8, -0.4);

  // ================================================================ b10: same shape, broken; Euler sketch
  const cb = argCard(1400, 430, ['ALL INSECTS NEED AIR.', 'MICE NEED AIR.', 'SO, MICE ARE INSECTS.']);
  gsap.set(cb, { scale: 0.72 }); cb.lines.forEach((n) => gsap.set(n, { autoAlpha: 0 }));
  const b10 = cue('b10');
  fx.in(tl, cb, b10 - 0.25); ctx.sfx('swish', b10 - 0.25, { gain: 0.45 });
  [cue('b10:All', 0), cue('b10:Mice', 0.16), cue('b10:So', 0.28)].forEach((a, i) => tl.fromTo(cb.lines[i], { autoAlpha: 0, x: -24 }, { autoAlpha: 1, x: 0, duration: 0.3, ease: 'power2.out', immediateRender: false }, a - 0.05));
  fx.pulse(tl, ca, cue('b10:Same', 0.47), { scale: 1.04 }); fx.pulse(tl, cb, cue('b10:Same', 0.47) + 0.15, { scale: 1.04 });
  const broken = stamp(world, 'BROKEN', { x: 1400, y: 720, size: 110, color: C.coral, rotate: -6 });
  const brAt = cue('b10:broken', 0.67) - 0.1; fx.stamp(tl, broken, brAt); ctx.sfx('thud', brAt + 0.18, { gain: 0.55 });
  lobe.surprise(tl, brAt + 0.1, 0.6);
  const ndAt = cue('b10:Needing', 0.76) - 0.2;
  out([ca, cb, broken], ndAt - 0.2);
  tl.to(lobe, { x: 1700, y: 820, scale: 0.8, duration: 0.5, ease: 'power3.inOut' }, ndAt - 0.2);
  const E2 = svgLayer(world); gsap.set(E2, { autoAlpha: 0 }); tl.to(E2, { autoAlpha: 1, duration: 0.2 }, ndAt);
  const wC = svg('circle', { cx: 820, cy: 540, r: 340, fill: 'rgba(61,220,255,.07)', stroke: C.cyan, 'stroke-width': 9 });
  const fC = svg('circle', { cx: 690, cy: 590, r: 160, fill: 'rgba(244,241,234,.08)', stroke: C.paper, 'stroke-width': 8 });
  const rC = svg('circle', { cx: 880, cy: 620, r: 125, fill: 'rgba(255,90,78,.1)', stroke: C.coral, 'stroke-width': 8, 'stroke-dasharray': '16 12' });
  E2.append(wC, fC, rC);
  fx.draw(tl, wC, ndAt, 0.5);
  const wL = label(world, 'NEEDS WATER', { x: 820, y: 285, size: 62, color: C.cyan, cls: 't-display' }); fx.in(tl, wL, ndAt + 0.15);
  const fL = label(world, 'FLOWERS', { x: 640, y: 575, size: 56, color: C.paper, cls: 't-display' });
  const rL = label(world, 'ROSES', { x: 918, y: 672, size: 50, color: C.coral, cls: 't-display' });
  const qm = label(world, '?', { x: 808, y: 600, size: 100, color: C.sun, cls: 't-display' });
  gsap.set([fC, rC], { opacity: 0 });
  tl.to(fC, { opacity: 1, duration: 0.3 }, cue('b10:flower', 0.97) - 0.8); fx.in(tl, fL, cue('b10:flower', 0.97) - 0.75);
  tl.to(rC, { opacity: 1, duration: 0.3 }, cue('b10:flower', 0.97) - 0.4); fx.in(tl, rL, cue('b10:flower', 0.97) - 0.35);
  fx.in(tl, qm, cue('b10:flower', 0.97));
  lobe.lookTo(tl, ndAt, -1, -0.4);

  // ================================================================ b11: belief bias bars
  const b11 = cue('b11');
  out([wL, fL, rL, qm], b11 - 0.25); fx.fadeOut(tl, E2, b11 - 0.25, 0.25);
  moveLobe(b11 - 0.25, 1640, 470, 0.95);
  const ttl = label(world, 'BROKEN ARGUMENTS ACCEPTED', { x: 860, y: 175, size: 70, color: C.paper, cls: 't-display' });
  fx.in(tl, ttl, cue('b11:accepted', 0.13) - 0.15);
  const BASE = 720, HMAX = 400;
  const base = el('div', 'abs', { left: '420px', top: BASE + 'px', width: '880px', height: '6px', borderRadius: '3px', background: C.line });
  world.appendChild(base); fx.fadeIn(tl, base, cue('b11:accepted', 0.13), 0.3);
  const bar = (x, frac, col) => { const n = el('div', 'abs', { left: x - 115 + 'px', top: BASE - HMAX * frac + 'px', width: '230px', height: HMAX * frac + 'px', background: col, borderRadius: '22px 22px 0 0', transformOrigin: '50% 100%' }); world.appendChild(n); gsap.set(n, { scaleY: 0 }); return n; };
  const bar1 = bar(640, 0.7, C.coral), bar2 = bar(1080, 0.1, C.coral);
  const v1 = label(world, 'ABOUT 7 IN 10', { x: 640, y: BASE - HMAX * 0.7 - 52, size: 60, color: C.sun, cls: 't-display' });
  const v2 = label(world, 'ABOUT 1 IN 10', { x: 1080, y: BASE - HMAX * 0.1 - 52, size: 60, color: C.sun, cls: 't-display' });
  const c1 = label(world, 'BELIEVABLE', { x: 640, y: 775, size: 52, color: C.cyan });
  const c2 = label(world, 'UNBELIEVABLE', { x: 1080, y: 775, size: 52, color: C.cyan });
  const s1 = cue('b11:seven', 0.3) - 0.2, s2 = cue('b11:one#2', 0.6) - 0.2;
  tl.to(bar1, { scaleY: 1, duration: 0.7, ease: 'power3.out' }, s1); fx.in(tl, v1, s1 + 0.4); ctx.sfx('rise', s1 - 0.1, { gain: 0.3 });
  fx.in(tl, c1, cue('b11:believable', 0.49) - 0.1);
  tl.to(bar2, { scaleY: 1, duration: 0.5, ease: 'power3.out' }, s2); fx.in(tl, v2, s2 + 0.3); ctx.sfx('pop', s2 + 0.3, { gain: 0.4 });
  fx.in(tl, c2, cue('b11:wasn\'t', 0.71) - 0.15);
  const judge = keyPhrase(world, 'Judging the *conclusion*', { x: 860, y: 885, size: 84 });
  fx.in(tl, judge, cue('b11:judging', 0.82) - 0.15);
  lobe.lookTo(tl, s1, -1, 0.2); lobe.lookTo(tl, s2, -0.8, 0.5);

  // ================================================================ b12: three traps so far
  const b12 = cue('b12');
  out([ttl, base, bar1, bar2, v1, v2, c1, c2, judge], b12 - 0.25);
  moveLobe(b12 - 0.25, 1735, 820, 0.75);
  const TX = [460, 960, 1460];
  const traps = [['STOPPED\nAT A GAP', 'gap'], ['TESTED\nWHAT FITS', 'fit'], ['TRUSTED WHAT\nSOUNDS RIGHT', 'sound']].map(([t, kind], i) => {
    const c = card(world, { x: TX[i], y: 440, w: 430, h: 400, fill: C.ink3, rim: 'rgba(120,140,255,.35)', radius: 34 });
    const ic = svgLayer(c, { w: 430, h: 200 });
    if (kind === 'gap') {
      ic.append(svg('rect', { x: 70, y: 90, width: 110, height: 60, rx: 10, fill: C.cyan }), svg('rect', { x: 250, y: 90, width: 110, height: 60, rx: 10, fill: C.cyan }),
        svg('path', { d: 'M195 120 L235 120', stroke: C.coral, 'stroke-width': 8, 'stroke-dasharray': '8 8', 'stroke-linecap': 'round' }));
    } else if (kind === 'fit') {
      ic.append(svg('circle', { cx: 215, cy: 115, r: 54, fill: C.mint }), svg('path', { d: 'M190 117 L207 134 L242 98', fill: 'none', stroke: C.ink, 'stroke-width': 11, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
    } else {
      ic.append(svg('path', { d: 'M150 70 h130 a26 26 0 0 1 26 26 v40 a26 26 0 0 1 -26 26 h-70 l-30 26 v-26 h-30 a26 26 0 0 1 -26 -26 v-40 a26 26 0 0 1 26 -26 Z', fill: C.paper }),
        ...[185, 215, 245].map((x) => svg('circle', { cx: x, cy: 116, r: 9, fill: C.ink })));
    }
    const lb = el('div', 't-body abs', { left: 0, top: '220px', width: '430px', textAlign: 'center', fontSize: '48px', color: C.paper, whiteSpace: 'pre-line', lineHeight: 1.15 }, t);
    c.appendChild(lb); return c;
  });
  traps.forEach((c, i) => { fx.in(tl, c, b12 + 0.05 + i * 0.1, { dur: 0.35 }); tl.to(c, { opacity: 0.35, duration: 0.2 }, b12 + 0.5); });
  const lit = [cue('b12:stopped', 0.12), cue('b12:tested', 0.26), cue('b12:trusted', 0.41)];
  const rings = TX.map((x) => sunRing(x, 440, 466, 436, 46));
  lit.forEach((a, i) => {
    tl.to(traps[i], { opacity: 1, duration: 0.25 }, a - 0.1); fx.pulse(tl, traps[i], a - 0.1, { scale: 1.06 });
    tl.fromTo(rings[i], { autoAlpha: 0, scale: 1.06 }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'back.out(1.6)', immediateRender: false }, a - 0.1);
    if (i < 2) tl.to(rings[i], { autoAlpha: 0, duration: 0.25 }, lit[i + 1] - 0.15);
    ctx.sfx('pop', a - 0.1, { gain: 0.45, pitch: i * 2 });
    lobe.lookTo(tl, a - 0.1, -1 + i * 0.4, -0.6);
  });
  const allAt2 = cue('b12:almost', 0.69) - 0.15;
  tl.to(rings[2], { autoAlpha: 0, duration: 0.25 }, allAt2 - 0.3);
  const every = keyPhrase(world, 'Catches almost *everyone*', { x: 860, y: 850, size: 84 });
  fx.in(tl, every, allAt2); lobe.surprise(tl, allAt2 + 0.3, 0.9);
  const mAt2 = cue('b12:matters', 0.86) - 0.15;
  fx.out(tl, every, mAt2 - 0.25);
  const real = keyPhrase(world, 'It matters in *real* *life*', { x: 860, y: 850, size: 84 });
  fx.in(tl, real, mAt2); ctx.sfx('whoosh', mAt2 - 0.1, { gain: 0.4 });
  lobe.lookTo(tl, allAt2, -0.2, 0);
}
