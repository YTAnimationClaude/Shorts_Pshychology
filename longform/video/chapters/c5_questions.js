// Chapter 5: three questions about the scene, the replay, the reveal, then Loftus's experiment as it happened,
// the numbers, the honest caveat, the mechanism (a memory edited after the fact) and why it matters.
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, headline, keyPhrase, label, tag, card, thinkRing, Lobe, fx, svgLayer, place, figure, stamp, rings, bigNumber, camera } from '/engine/js/kit.js';
import { makeCrash, CLIP, drawCar, CAR_PAL } from './lib/crash.js';

const SUN_D = '#D9A514', CORAL_D = '#C93A31', CYAN_D = '#1C9CC4';

// small helpers ------------------------------------------------------------------------------------------
function pill(parent, html, { x, y, size = 56, color = C.paper, bg = 'rgba(8,12,32,.88)', cls = 't-display', pad = '.2em .55em .08em', radius = 22, extra = {} } = {}) {
  const n = el('div', cls, { fontSize: size + 'px', color, background: bg, padding: pad, borderRadius: radius + 'px', whiteSpace: 'nowrap', boxShadow: '0 14px 26px rgba(2,4,14,.4)', ...extra }, html);
  parent.appendChild(n); place(n, x, y); return n;
}
const yieldSVG = (s = 1) => svg('g', { transform: `scale(${s})` }, [
  svg('path', { d: 'M-100 -62 L100 -62 L0 112 Z', fill: 'rgba(3,5,16,.35)', transform: 'translate(8 10)', stroke: 'rgba(3,5,16,.35)', 'stroke-width': 16, 'stroke-linejoin': 'round' }),
  svg('path', { d: 'M-100 -62 L100 -62 L0 112 Z', fill: '#E8423A', stroke: '#E8423A', 'stroke-width': 16, 'stroke-linejoin': 'round' }),
  svg('path', { d: 'M-62 -40 L62 -40 L0 68 Z', fill: C.paper, stroke: C.paper, 'stroke-width': 8, 'stroke-linejoin': 'round' }),
]);
const stopSVG = (s = 1) => {
  const pts = (r) => Array.from({ length: 8 }, (_, i) => { const a = Math.PI / 8 + i * Math.PI / 4; return `${(r * Math.cos(a)).toFixed(1)},${(r * Math.sin(a)).toFixed(1)}`; }).join(' ');
  const t = svg('text', { x: 0, y: 26, 'text-anchor': 'middle', fill: C.paper, 'font-family': 'Bricolage', 'font-weight': 800, 'font-size': 76, style: 'font-stretch:85%' }); t.textContent = 'STOP';
  return svg('g', { transform: `scale(${s})` }, [
    svg('polygon', { points: pts(112), fill: 'rgba(3,5,16,.35)', transform: 'translate(8 10)' }),
    svg('polygon', { points: pts(112), fill: '#E8423A' }),
    svg('polygon', { points: pts(98), fill: 'none', stroke: C.paper, 'stroke-width': 7 }),
    t,
  ]);
};
const tint = (tl, fig, color, at, dur = 0.22) => tl.to([...fig.querySelectorAll('path, circle')], { attr: { fill: color }, duration: dur, ease: 'power2.out' }, at);

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const world = ctx.layer('world', 10), ui = ctx.layer('ui', 20);
  const cam = camera(world);
  tl.to(world, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3); tl.to(ui, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const t1 = tag(ui, 'Experiment 2 / 5 · part 2'); fx.fadeIn(tl, t1, 0.3, 0.4);

  // ============================================================ k1–k4: three questions
  const lobe = Lobe(world, { x: 1590, y: 560, size: 250 }); lobe.idle(ctx, { amp: 8 }); lobe.look(-0.7, 0);
  fx.in(tl, lobe, 0.3);
  const h3 = headline(world, '*3* questions', { x: 800, y: 430, size: 170, width: 1200 });
  fx.words(tl, h3, cue('k1:Three') - 0.15, { stagger: 0.12 }); ctx.sfx('pop', cue('k1:Three') - 0.1, { gain: 0.5 });
  const kFast = keyPhrase(world, 'Answer *fast*', { x: 800, y: 640, size: 92 }); fx.in(tl, kFast, cue('k1:Answer') - 0.12);
  lobe.lookTo(tl, cue('k1:Answer'), 0, 0); lobe.blink(tl, cue('k1:fast') + 0.2);
  fx.out(tl, h3, cue('k2') - 0.35); fx.out(tl, kFast, cue('k2') - 0.3);

  const qCard = (id, n, h) => {
    const c = card(world, { x: 800, y: 470, w: 1160, h, fill: C.ink3, rim: 'rgba(120,140,255,.35)' });
    c.appendChild(el('div', 't-mono abs', { left: '56px', top: '40px', fontSize: '48px', letterSpacing: '.14em', color: C.cyan }, 'QUESTION ' + n));
    fx.in(tl, c, cue(id) - 0.15); ctx.sfx('swish', cue(id) - 0.15, { gain: 0.5 });
    lobe.lookTo(tl, cue(id), -0.9, 0.05);
    return c;
  };
  const think = (id, nextId, c) => {
    const a = ctx.beat(id).e + 0.05, b = cue(nextId) - 0.3;
    const ring = thinkRing(world, { x: 800, y: 470 + c.offsetHeight / 2 + 80, r: 40, width: 10 }); gsap.set(ring, { autoAlpha: 0 });
    tl.to(ring, { autoAlpha: 1, duration: 0.15 }, a); ring.run(tl, a + 0.05, b - a - 0.1); tl.to(ring, { autoAlpha: 0, duration: 0.15 }, b);
    ctx.sfx('tick', a, { gain: 0.3 });
    lobe.squint(tl, a + 0.15, Math.max(0.4, b - a - 0.7), 0.38);
    fx.out(tl, c, b);
  };

  // Q1
  const q1 = qCard('k2', 1, 560);
  q1.appendChild(el('div', 't-display abs', { left: '56px', top: '124px', width: '1060px', fontSize: '84px', color: C.paper, lineHeight: 1.02 }, 'How fast was the blue car going when it smashed into the red car?'));
  const mph = el('div', 't-display abs', { left: '56px', top: '420px', fontSize: '80px', color: C.paper, background: C.ink2, borderRadius: '20px', padding: '10px 34px 0', whiteSpace: 'nowrap' }, `<span style="color:${C.sun}">?</span> mph`);
  q1.appendChild(mph); fx.in(tl, mph, cue('k2:Say') - 0.1, { from: 0.8, y: 14 });
  lobe.blink(tl, cue('k2:blue')); lobe.lookTo(tl, cue('k2:Say'), -0.6, 0.5);
  think('k2', 'k3', q1);

  // Q2
  const q2 = qCard('k3', 2, 470);
  q2.appendChild(el('div', 't-display abs', { left: '56px', top: '128px', width: '1060px', fontSize: '130px', color: C.paper }, 'Any broken glass?'));
  const yn = ['Yes', 'No'].map((w, i) => { const p = el('div', 't-display abs', { left: 56 + i * 300 + 'px', top: '300px', width: '260px', textAlign: 'center', fontSize: '80px', color: C.paper, background: C.ink2, borderRadius: '20px', padding: '12px 0 2px' }, w); q2.appendChild(p); return p; });
  fx.in(tl, yn[0], cue('k3:Yes') - 0.1, { from: 0.8, y: 14 }); fx.in(tl, yn[1], cue('k3:no') - 0.1, { from: 0.8, y: 14 });
  ctx.sfx('pop', cue('k3:Yes') - 0.08, { gain: 0.35 }); ctx.sfx('pop', cue('k3:no') - 0.08, { gain: 0.35, pitch: 3 });
  think('k3', 'k4', q2);

  // Q3 (no sign shapes, no sign words)
  const q3 = qCard('k4', 3, 440);
  q3.appendChild(el('div', 't-display abs', { left: '56px', top: '128px', width: '1060px', fontSize: '120px', color: C.paper, lineHeight: 0.98 }, 'What sign was on<br>the corner<span style="color:' + C.sun + '">?</span>'));
  lobe.lookTo(tl, cue('k4:sign'), -0.7, -0.3);
  think('k4', 'k5', q3);

  // ============================================================ k5 + replay: the clip again
  const crash = makeCrash(world, { x: 960, y: 520, w: 1380, h: 736 });
  const RS = cue('replay'), C0 = 1.5, C1 = 8.0;
  ctx.onFrame((t) => crash.draw(clamp(C0 + t - RS, C0, C1)));
  fx.in(tl, crash.node, cue('k5') + 0.05, { from: 0.85 }); ctx.sfx('whoosh', cue('k5'), { gain: 0.45 });
  lobe.lookTo(tl, cue('k5') - 0.1, -0.9, 0.2);
  tl.to(lobe, { x: 2150, duration: 0.6, ease: 'power3.in' }, cue('k5:again') - 0.1);
  const rp = pill(ui, `<span style="color:${C.coral}">●</span> Replay`, { x: 1520, y: 96, size: 48, cls: 't-mono', bg: 'rgba(8,12,32,.7)', pad: '.25em .6em .2em', extra: { letterSpacing: '.1em', textTransform: 'uppercase' } });
  fx.in(tl, rp, cue('k5:watch')); fx.out(tl, rp, cue('k6') - 0.1);
  const ov = svgLayer(crash.overlay, { w: 1380, h: 736 });
  const sp = crash.at('sign');
  const sr = rings(ov, [[sp.x, sp.y], [sp.x, sp.y]], { color: C.sun, width: 7 });
  const ringAt = RS + 1.6; // clip ~3.1 s: the blue car is on screen, the sign is in view
  fx.rings(tl, sr, ringAt, { r1: 40, r2: 120, dur: 0.9, stagger: 0.3 });
  ctx.sfx('shimmer', ringAt, { gain: 0.25 });
  const hitT = RS + (CLIP.impact - C0);
  ctx.sfx('brake', hitT - 0.4, { gain: 0.35 }); ctx.sfx('thud', hitT, { gain: 0.45, pitch: -3 });
  const ip = crash.at('impact');
  const noGlass = pill(crash.overlay, 'No glass', { x: ip.x + 70, y: ip.y - 150, size: 64, color: C.mint });
  fx.in(tl, noGlass, hitT + 0.35); ctx.sfx('pop', hitT + 0.35, { gain: 0.4, pitch: 4 });

  // ============================================================ k6: freeze frame, the sign named, the lie owned
  tl.to(crash.node, { y: 465, scale: 0.9, duration: 0.6, ease: 'power3.inOut' }, cue('k6') - 0.2);
  fx.pulse(tl, noGlass, cue('k6:glass') - 0.1);
  const yRing = svg('circle', { cx: sp.x, cy: sp.y + 6, r: 66, fill: 'none', stroke: C.sun, 'stroke-width': 8, opacity: 0 }); ov.appendChild(yRing);
  tl.fromTo(yRing, { opacity: 0, attr: { r: 120 } }, { opacity: 1, attr: { r: 66 }, duration: 0.35, ease: 'back.out(1.6)', immediateRender: false }, cue('k6:yield') - 0.15);
  const conn = svg('path', { d: `M${sp.x - 200} ${sp.y + 30} L${sp.x - 86} ${sp.y + 4}`, stroke: C.cyan, 'stroke-width': 6, 'stroke-linecap': 'round', fill: 'none' }); ov.appendChild(conn);
  gsap.set(conn, { opacity: 0 }); tl.to(conn, { opacity: 1, duration: 0.2 }, cue('k6:yield'));
  const yl = pill(crash.overlay, 'Yield', { x: sp.x - 300, y: sp.y + 40, size: 72, color: C.cyan });
  fx.in(tl, yl, cue('k6:yield') - 0.08); ctx.sfx('ding', cue('k6:yield'), { gain: 0.4 });
  const owned = el('div', '', { display: 'flex', alignItems: 'center', gap: '28px', whiteSpace: 'nowrap' }); ui.appendChild(owned);
  const stopChip = el('div', 't-display', { position: 'relative', fontSize: '64px', color: C.coral, border: `6px solid ${C.coral}`, borderRadius: '18px', padding: '8px 26px 0' }, 'Stop');
  const strike = el('div', 'abs', { left: '6%', top: '42px', width: '88%', height: '9px', background: C.coral, borderRadius: '5px', transformOrigin: '0 50%' });
  gsap.set(strike, { rotation: -12, scaleX: 0 });
  stopChip.appendChild(strike);
  owned.append(stopChip, el('div', 't-body', { fontSize: '52px', color: C.paper }, 'I called it a stop sign'));
  place(owned, 960, 880);
  fx.in(tl, owned, cue('k6:called') - 0.15);
  tl.to(strike, { scaleX: 1, duration: 0.3, ease: 'power2.out' }, cue('k6:once') - 0.1); ctx.sfx('swish', cue('k6:once') - 0.1, { gain: 0.35 });
  // the card and its labels leave
  const k7 = cue('k7');
  tl.to(crash.node, { autoAlpha: 0, scale: 0.75, duration: 0.35, ease: 'power2.in' }, k7 - 0.35);
  fx.out(tl, owned, k7 - 0.3);

  // ============================================================ k7: nice work
  const lobe2 = Lobe(world, { x: 1420, y: 540, size: 320 }); lobe2.idle(ctx, { amp: 9, phase: 2 }); lobe2.look(0, 0);
  fx.in(tl, lobe2, k7 - 0.05); ctx.sfx('pop', k7, { gain: 0.45, pitch: 2 });
  const nice = headline(world, '*Nice* work', { x: 700, y: 440, size: 180, width: 1000 });
  fx.words(tl, nice, cue('k7:nice') - 0.15, { stagger: 0.14 });
  lobe2.blink(tl, cue('k7:work') + 0.1);
  const notAll = keyPhrase(world, 'Not *everyone* does', { x: 700, y: 650, size: 92 }); fx.in(tl, notAll, cue('k7:Not') - 0.12);
  lobe2.lookTo(tl, cue('k7:Not'), -0.7, 0.35, 0.3); lobe2.squint(tl, cue('k7:everyone'), 0.7, 0.3);
  const k8 = cue('k8');
  fx.out(tl, nice, k8 - 0.2); fx.out(tl, notAll, k8 - 0.15);
  tl.to(lobe2, { x: 2150, duration: 0.6, ease: 'power3.in' }, cue('k8:tricks'));

  // ============================================================ k8: Loftus, 1974, the films, the question
  const who = el('div', '', { width: '1300px', height: '420px' }); world.appendChild(who); place(who, 960, 470);
  const whoK = el('div', 't-mono abs', { left: 0, top: '0px', width: '1300px', textAlign: 'center', fontSize: '48px', letterSpacing: '.16em', color: C.cyan }, 'PSYCHOLOGIST');
  const whoN = el('div', 't-display abs', { left: 0, top: '90px', width: '1300px', textAlign: 'center', fontSize: '150px', color: C.paper }, 'Elizabeth Loftus');
  const whoY = el('div', 't-display abs', { left: '515px', top: '275px', width: '270px', textAlign: 'center', fontSize: '120px', color: C.sun }, '1974');
  who.append(whoK, whoN, whoY);
  fx.fadeIn(tl, whoK, cue('k8:psychologist') - 0.1, 0.3);
  fx.in(tl, whoN, cue('k8:Elizabeth') - 0.15, { from: 0.85 });
  fx.in(tl, whoY, cue('k8:nineteen') - 0.1); ctx.sfx('pop', cue('k8:nineteen'), { gain: 0.45 });
  const k8b = cue('k8:showed') - 0.3;
  tl.to(whoK, { autoAlpha: 0, duration: 0.2 }, k8b - 0.1);
  tl.to(who, { y: 210, scale: 0.42, duration: 0.6, ease: 'power3.inOut' }, k8b);
  tl.to(whoY, { left: 1030, top: 98, duration: 0.6, ease: 'power3.inOut' }, k8b);
  tl.to(whoN, { left: -150, duration: 0.6, ease: 'power3.inOut' }, k8b);

  // the film screen (a projector screen with a looping, silent crash film in greys)
  const SW = 700, SH = 420;
  const scr = card(world, { x: 540, y: 485, w: SW, h: SH, fill: '#DCD7CB', rim: 'rgba(255,255,255,.7)', radius: 18 });
  const fcv = document.createElement('canvas'); fcv.width = SW - 40; fcv.height = SH - 40;
  Object.assign(fcv.style, { position: 'absolute', left: '20px', top: '20px', borderRadius: '8px' }); scr.appendChild(fcv);
  const fg = fcv.getContext('2d'); const FW = fcv.width, FH = fcv.height;
  const fbg = document.createElement('canvas'); fbg.width = FW; fbg.height = FH;
  { const g = fbg.getContext('2d'); g.fillStyle = '#596075'; g.fillRect(0, 0, FW, FH); g.fillStyle = '#2F3448'; g.fillRect(0, FH / 2 - 70, FW, 140); g.fillRect(FW / 2 - 70, 0, 140, FH);
    g.fillStyle = 'rgba(244,241,234,.35)'; for (let x = 10; x < FW; x += 50) if (Math.abs(x + 13 - FW / 2) > 90) g.fillRect(x, FH / 2 - 3, 26, 6);
    const v = g.createRadialGradient(FW / 2, FH / 2, FH * 0.3, FW / 2, FH / 2, FW * 0.6); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.35)'); g.fillStyle = v; g.fillRect(0, 0, FW, FH); }
  const film = (t) => {
    const p = ((t % 3) + 3) % 3, hit = 1.6, s = 0.66, cx = FW / 2, cy = FH / 2;
    fg.drawImage(fbg, 0, 0);
    const q = Math.min(p, hit), after = Math.max(0, p - hit), pu = 1 - Math.pow(1 - clamp(after / 0.4), 3);
    const ax = cx - 20 * s - 66 * s - 360 * (hit - q) / hit + 10 * pu, ay = cy + 30;
    const bx = cx + 18 * pu, by = cy + 30 - 300 * (hit - q) / hit + 8 * pu;
    drawCar(fg, bx, by, Math.PI / 2 - 0.1 * pu, CAR_PAL.slate, s);
    drawCar(fg, ax, ay, 0, CAR_PAL.grey, s);
  };
  let lastFilm = -1;
  ctx.onFrame((t) => { const k = +t.toFixed(3); if (k !== lastFilm) { lastFilm = k; film(t); } });
  fx.in(tl, scr, cue('k8:showed') - 0.15, { from: 0.85 }); ctx.sfx('swish', cue('k8:showed') - 0.15, { gain: 0.45 });
  const pawns = [];
  for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) {
    const f = figure(world, { x: 290 + i * 100 + (r ? 50 : 0) - (r ? 0 : 0), y: r ? 822 : 760, size: r ? 92 : 80, color: r ? C.paper : '#CFC9BC' });
    pawns.push({ f, i, r }); fx.in(tl, f, cue('k8:people') - 0.1 + (r * 6 + i) * 0.04, { dur: 0.3 });
  }
  ctx.sfx('pop', cue('k8:people'), { gain: 0.35 });
  const fl = label(world, 'Car crash films', { x: 540, y: 238, size: 48, color: C.mute }); fx.in(tl, fl, cue('k8:films') - 0.1);

  // the question card with a blank
  const QX = 1370;
  const qc = card(world, { x: QX, y: 500, w: 820, h: 420, fill: C.ink3, rim: 'rgba(120,140,255,.35)' });
  qc.appendChild(el('div', 't-mono abs', { left: '50px', top: '40px', fontSize: '48px', letterSpacing: '.14em', color: C.cyan }, 'THE QUESTION'));
  const qText = el('div', 't-display abs', { left: '50px', top: '124px', width: '730px', fontSize: '74px', color: C.paper, lineHeight: 1.08 },
    'About how fast were the cars going when they <span class="blank" style="display:inline-block;position:relative;width:330px;height:.86em;vertical-align:-.06em;border-bottom:8px solid ' + C.sun + ';margin:0 .08em"></span> each other?');
  qc.appendChild(qText);
  const blank = qText.querySelector('.blank');
  const wHit = el('div', 't-display abs', { left: 0, bottom: '6px', width: '330px', textAlign: 'center', color: C.cyan, transformOrigin: '50% 100%' }, 'Hit');
  const wSm = el('div', 't-display abs', { left: 0, bottom: '6px', width: '330px', textAlign: 'center', color: C.coral, transformOrigin: '50% 100%' }, 'Smashed');
  blank.append(wHit, wSm); gsap.set([wHit, wSm], { autoAlpha: 0 });
  fx.in(tl, qc, cue('k8:asked') - 0.2, { from: 0.85 }); ctx.sfx('swish', cue('k8:asked') - 0.2, { gain: 0.45 });
  tl.fromTo(wHit, { autoAlpha: 0, y: -40, scale: 0.7 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.3, ease: 'back.out(2)', immediateRender: false }, cue('k8:hit') - 0.1);
  ctx.sfx('pop', cue('k8:hit') - 0.05, { gain: 0.45 });

  // ============================================================ k9: one word swapped, two groups
  const groupL = label(world, 'Hit', { x: 390, y: 905, size: 56, color: C.cyan, cls: 't-display' });
  const groupR = label(world, 'Smashed', { x: 690, y: 905, size: 56, color: C.coral, cls: 't-display' });
  const split = cue('k9:some') - 0.1;
  for (const p of pawns) {
    const right = p.i >= 3;
    tl.to(p.f, { x: `+=${right ? 26 : -26}`, duration: 0.45, ease: 'power3.inOut' }, split);
    tint(tl, p.f, right ? C.coral : C.cyan, split + 0.1 + p.i * 0.03);
  }
  fx.in(tl, groupL, split + 0.25); fx.in(tl, groupR, split + 0.35);
  ctx.sfx('wipe', split, { gain: 0.35 });
  fx.pulse(tl, blank, cue('k9:swapped') - 0.05, { scale: 1.08 });
  fx.pulse(tl, wHit, cue('k9:Hit') - 0.05, { scale: 1.15 });
  const swapT = cue('k9:smashed') - 0.12;
  tl.to(wHit, { rotationX: 90, autoAlpha: 0, duration: 0.16, ease: 'power2.in' }, swapT);
  tl.fromTo(wSm, { rotationX: -90, autoAlpha: 0 }, { rotationX: 0, autoAlpha: 1, duration: 0.22, ease: 'back.out(2)', immediateRender: false }, swapT + 0.15);
  ctx.sfx('swish', swapT, { gain: 0.4 });

  // ============================================================ k10: same films, two bars, +7 mph
  const k10 = cue('k10');
  fx.out(tl, qc, k10 - 0.25); fx.out(tl, who, k10 - 0.25); fx.out(tl, fl, k10 - 0.25);
  for (const p of pawns) fx.out(tl, p.f, k10 - 0.25 + p.i * 0.02);
  fx.out(tl, groupL, k10 - 0.25); fx.out(tl, groupR, k10 - 0.25);
  tl.to(scr, { x: 960, y: 210, scale: 0.4, duration: 0.6, ease: 'power3.inOut' }, k10 - 0.1);
  // bars live in one box so k13 can bring them back
  const BX = el('div', '', { width: '800px', height: '620px' }); world.appendChild(BX); place(BX, 960, 610); gsap.set(BX, { autoAlpha: 0 }); tl.set(BX, { autoAlpha: 1 }, k10);
  const BASE = 520, PER = 9.6;
  BX.appendChild(el('div', 'abs', { left: '40px', top: BASE + 'px', width: '720px', height: '6px', background: C.line, borderRadius: '3px' }));
  const mkBar = (cx, v, col, shade, name) => {
    const hgt = v * PER;
    const b = el('div', 'abs', { left: cx - 100 + 'px', top: BASE - hgt + 'px', width: '200px', height: hgt + 'px', background: `linear-gradient(90deg, ${col} 0 72%, ${shade} 72% 100%)`, borderRadius: '20px 20px 0 0', transformOrigin: '50% 100%', boxShadow: `inset 4px 4px 0 rgba(255,255,255,.25)` });
    const val = el('div', 't-display abs', { left: cx - 200 + 'px', top: BASE - hgt - 92 + 'px', width: '400px', textAlign: 'center', fontSize: '84px', color: C.paper, whiteSpace: 'nowrap' }, `${v}<span style="font-size:.72em"> mph</span>`);
    const lab = el('div', 't-display abs', { left: cx - 200 + 'px', top: BASE + 26 + 'px', width: '400px', textAlign: 'center', fontSize: '60px', color: col }, name);
    BX.append(b, val, lab); gsap.set(b, { scaleY: 0 }); gsap.set([val, lab], { autoAlpha: 0 });
    return { b, val, lab, top: BASE - hgt };
  };
  const bHit = mkBar(220, 34, C.cyan, CYAN_D, 'Hit'), bSm = mkBar(580, 41, C.coral, CORAL_D, 'Smashed');
  const growBar = (B, at) => { tl.to(B.b, { scaleY: 1, duration: 0.7, ease: 'power3.out' }, at); fx.in(tl, B.lab, at - 0.1, { y: 10 }); fx.in(tl, B.val, at + 0.35, { y: 20 }); ctx.sfx('rise', at, { gain: 0.25, pitch: B === bSm ? 3 : 0 }); };
  growBar(bHit, cue('k10:The') - 0.1); growBar(bSm, cue('k10:smashed') + 0.15);
  // +7 bracket
  const bsv = svgLayer(BX, { w: 800, h: 620 });
  const brk = svg('path', { d: `M700 ${bHit.top} L730 ${bHit.top} L730 ${bSm.top} L700 ${bSm.top}`, stroke: C.sun, 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); bsv.appendChild(brk);
  fx.draw(tl, brk, cue('k10:seven') - 0.3, 0.35);
  const plus7 = keyPhrase(world, '*+7* mph', { x: 1520, y: 610 - 310 + (bHit.top + bSm.top) / 2, size: 110 });
  fx.in(tl, plus7, cue('k10:seven') - 0.1); ctx.sfx('ding', cue('k10:seven'), { gain: 0.45 });

  // ============================================================ k11: a week later, broken glass that was never there
  const k11 = cue('k11');
  fx.out(tl, scr, k11 - 0.3); fx.out(tl, plus7, k11 - 0.3); tl.to(BX, { autoAlpha: 0, duration: 0.25, ease: 'power2.in' }, k11 - 0.3);
  // calendar with one page flip
  const cal = el('div', '', { width: '380px', height: '400px', perspective: '900px' }); world.appendChild(cal); place(cal, 960, 470);
  const page = (txt) => el('div', 't-display abs', { left: 0, top: '70px', width: '380px', height: '330px', background: C.paper, borderRadius: '0 0 28px 28px', color: C.ink, fontSize: '96px', lineHeight: 0.95, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', transformOrigin: '50% 0%', boxShadow: 'inset -6px -6px 0 rgba(0,0,0,.08)' }, txt);
  const pNew = page('1 week<br>later'), pOld = page('Today');
  cal.append(el('div', 'abs', { left: 0, top: '40px', width: '380px', height: '360px', borderRadius: '28px', boxShadow: '0 30px 50px rgba(2,4,14,.5)' }), pNew, pOld,
    el('div', 'abs', { left: 0, top: '0px', width: '380px', height: '84px', background: C.coral, borderRadius: '28px 28px 0 0' }),
    el('div', 'abs', { left: '90px', top: '-22px', width: '26px', height: '60px', background: C.paper, borderRadius: '13px' }),
    el('div', 'abs', { left: '264px', top: '-22px', width: '26px', height: '60px', background: C.paper, borderRadius: '13px' }));
  fx.in(tl, cal, k11 - 0.05); ctx.sfx('pop', k11, { gain: 0.4 });
  tl.to(pOld, { rotationX: 100, autoAlpha: 0, duration: 0.45, ease: 'power2.in' }, cue('k11:week') - 0.05); ctx.sfx('swish', cue('k11:week'), { gain: 0.4 });
  tl.to(cal, { x: 300, y: 250, scale: 0.56, duration: 0.6, ease: 'power3.inOut' }, cue('k11:asked') - 0.2);
  const bub = card(world, { x: 960, y: 210, w: 640, h: 150, fill: C.ink3, rim: 'rgba(120,140,255,.35)', radius: 30 });
  bub.append(el('div', 'abs', { left: '80px', top: '130px', width: '44px', height: '44px', background: C.ink3, transform: 'rotate(45deg)', borderRadius: '6px' }),
    el('div', 't-display abs', { left: 0, top: '36px', width: '640px', textAlign: 'center', fontSize: '88px', color: C.paper }, 'Broken glass?'));
  fx.in(tl, bub, cue('k11:broken') - 0.25); ctx.sfx('swish', cue('k11:broken') - 0.25, { gain: 0.4 });
  const none = pill(world, 'There was none', { x: 1550, y: 210, size: 60, color: C.mint });
  fx.in(tl, none, cue("k11:wasn't") - 0.1); ctx.sfx('pop', cue("k11:wasn't"), { gain: 0.4 });
  // two groups of 50
  const grid = (cx, col, name) => {
    const g = el('div', 'layer'); world.appendChild(g);
    const ttl = label(g, name, { x: cx, y: 380, size: 64, color: col, cls: 't-display' });
    const fs = [];
    for (let i = 0; i < 50; i++) { const c = i % 10, r = Math.floor(i / 10); fs.push(figure(g, { x: cx - 279 + c * 62, y: 470 + r * 64, size: 52, color: '#B9B4AA' })); }
    const cnt = el('div', 't-display', { fontSize: '96px', color: C.paper, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }); g.appendChild(cnt); place(cnt, cx, 800);
    return { g, ttl, fs, cnt };
  };
  const gH = grid(540, C.cyan, 'Hit'), gS = grid(1380, C.coral, 'Smashed');
  const gIn = cue('k11:But') - 0.15;
  for (const G of [gH, gS]) {
    fx.in(tl, G.ttl, gIn);
    G.fs.forEach((f, i) => fx.in(tl, f, gIn + 0.1 + (i % 10) * 0.03 + Math.floor(i / 10) * 0.02, { dur: 0.28, y: 14 }));
    gsap.set(G.cnt, { autoAlpha: 0 });
  }
  ctx.sfx('pop', gIn + 0.1, { gain: 0.35 }); ctx.sfx('pop', gIn + 0.3, { gain: 0.35, pitch: 2 });
  fx.pulse(tl, gS.ttl, cue('k11:smashed') - 0.05);
  const light = (G, n, at, dur) => {
    const ord = ctx.rng('glass' + n); const idx = Array.from({ length: 50 }, (_, i) => i).sort(() => ord() - 0.5).slice(0, n).sort((a, b) => a - b);
    idx.forEach((i, k) => tint(tl, G.fs[i], C.coral, at + (k / n) * dur, 0.15));
    const st = { v: 0 }; const show = () => { G.cnt.innerHTML = `<span style="color:${C.coral}">${Math.round(st.v)}</span><span style="color:${C.mute}"> / 50</span>`; }; show();
    fx.in(tl, G.cnt, at - 0.1, { y: 14 }); tl.to(st, { v: n, duration: dur, ease: 'none', onUpdate: show }, at);
    ctx.sfx('tick', at, { gain: 0.3 });
  };
  light(gS, 16, cue('k11:sixteen') - 0.05, 0.9);
  const saw = label(world, 'said they saw broken glass', { x: 960, y: 895, size: 52, color: C.paper }); fx.in(tl, saw, cue('k11:said') - 0.1);
  fx.pulse(tl, gH.ttl, cue('k11:hit') - 0.05);
  light(gH, 7, cue('k11:seven') - 0.05, 0.5);

  // ============================================================ k12: the sign, 41% vs 75%
  const k12 = cue('k12');
  for (const n of [cal, bub, none, saw, gH.g, gS.g]) fx.out(tl, n, k12 - 0.3);
  const signCard = (x, inner) => { const c = card(world, { x, y: 300, w: 320, h: 300, fill: C.ink3, rim: 'rgba(120,140,255,.35)', radius: 30 }); const s = svgLayer(c, { w: 320, h: 300 }); const g = svg('g', { transform: 'translate(160 150)' }, [inner]); s.appendChild(g); return c; };
  const cYield = signCard(780, yieldSVG(0.95)), cStop = signCard(1140, stopSVG(0.95));
  fx.in(tl, cYield, cue('k12:sign') - 0.15); fx.in(tl, cStop, cue('k12:sign') - 0.02); ctx.sfx('pop', cue('k12:sign') - 0.1, { gain: 0.4 }); ctx.sfx('pop', cue('k12:sign'), { gain: 0.4, pitch: 3 });
  const studyK = label(world, 'A later study', { x: 960, y: 515, size: 48, color: C.mute, cls: 't-mono' }); fx.fadeIn(tl, studyK, cue('k12:later') - 0.1, 0.3);
  const statCard = (x, col, txt) => {
    const c = card(world, { x, y: 735, w: 660, h: 300, fill: C.ink3, rim: 'rgba(120,140,255,.35)', radius: 32 });
    c.appendChild(el('div', 't-body abs', { left: 0, top: '210px', width: '660px', textAlign: 'center', fontSize: '52px', color: col }, txt));
    return c;
  };
  const sMis = statCard(600, C.coral, 'Misleading question'), sNo = statCard(1320, C.paper, 'No misleading question');
  fx.in(tl, sMis, cue('k12:asked') - 0.15); ctx.sfx('swish', cue('k12:asked') - 0.15, { gain: 0.4 });
  const okRing = el('div', 'abs', { left: '-14px', top: '-14px', width: '348px', height: '328px', borderRadius: '40px', border: `8px solid ${C.mint}`, boxSizing: 'border-box' }); cYield.appendChild(okRing);
  gsap.set(okRing, { autoAlpha: 0 }); tl.fromTo(okRing, { autoAlpha: 0, scale: 1.15 }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'back.out(2)', immediateRender: false }, cue('k12:right') - 0.1);
  ctx.sfx('ding', cue('k12:right'), { gain: 0.35 });
  const n41 = bigNumber(world, { x: 600, y: 680, size: 160, to: 41, suffix: '%', color: C.coral }); gsap.set(n41, { autoAlpha: 0 });
  tl.to(n41, { autoAlpha: 1, duration: 0.15 }, cue('k12:forty-one') - 0.4); n41.count(tl, cue('k12:forty-one') - 0.4, 0.6);
  fx.in(tl, sNo, cue('k12:Without') - 0.15); ctx.sfx('swish', cue('k12:Without') - 0.15, { gain: 0.4 });
  const n75 = bigNumber(world, { x: 1320, y: 680, size: 160, to: 75, suffix: '%', color: C.paper }); gsap.set(n75, { autoAlpha: 0 });
  tl.to(n75, { autoAlpha: 1, duration: 0.15 }, cue('k12:seventy-five') - 0.4); n75.count(tl, cue('k12:seventy-five') - 0.4, 0.6);
  ctx.sfx('pop', cue('k12:seventy-five'), { gain: 0.4 });

  // ============================================================ k13: honest caveat, then fifty years, then the blend
  const k13 = cue('k13');
  for (const n of [cYield, cStop, studyK, sMis, sNo, n41, n75]) fx.out(tl, n, k13 - 0.3);
  // the speed bars come back, smaller and to the left (no +7 this time)
  tl.set(brk, { opacity: 0 }, k13 - 0.05);
  tl.set(BX, { x: 600, y: 560, scale: 0.8 }, k13 - 0.05);
  tl.to(BX, { autoAlpha: 1, duration: 0.35, ease: 'power2.out' }, cue('k13:results') - 0.2);
  const mark = el('div', '', { width: '640px', height: '260px' }); world.appendChild(mark); place(mark, 1330, 520);
  const mStamp = el('div', 't-display abs', { left: '20px', top: '0px', fontSize: '84px', color: C.mute, border: `7px solid ${C.mute}`, borderRadius: '20px', padding: '10px 28px 0', whiteSpace: 'nowrap', transform: 'rotate(-4deg)' }, "Didn't replicate");
  const mText = el('div', 't-body abs', { left: '30px', top: '150px', width: '620px', fontSize: '52px', color: C.mute }, 'in a large recent study');
  mark.append(mStamp, mText);
  fx.stamp(tl, mark, cue('k13:larger') - 0.05); ctx.sfx('thud', cue('k13:larger') + 0.12, { gain: 0.35, pitch: -4 });
  tl.to(BX, { opacity: 0.45, duration: 0.4 }, cue('k13:speed') - 0.1);
  // timeline 1974 -> today
  const k13c = cue('k13:But') - 0.25;
  fx.out(tl, mark, k13c); tl.to(BX, { autoAlpha: 0, duration: 0.25, ease: 'power2.in' }, k13c);
  const tlL = svgLayer(world);
  const X0 = 330, X1 = 1590, LY = 520;
  const line = svg('line', { x1: X0, y1: LY, x2: X1, y2: LY, stroke: C.paper, 'stroke-width': 8, 'stroke-linecap': 'round', opacity: 0.85 }); tlL.appendChild(line);
  fx.draw(tl, line, k13c + 0.25, 0.6);
  const dots = [X0, X1].map((x) => { const d = svg('circle', { cx: x, cy: LY, r: 16, fill: C.paper }); tlL.appendChild(d); gsap.set(d, { opacity: 0 }); return d; });
  tl.to(dots[0], { opacity: 1, duration: 0.15 }, k13c + 0.2); tl.to(dots[1], { opacity: 1, duration: 0.15 }, k13c + 0.8);
  const y74 = label(world, '1974', { x: X0, y: 610, size: 72, color: C.paper, cls: 't-display' }), yNow = label(world, 'Today', { x: X1, y: 610, size: 72, color: C.paper, cls: 't-display' });
  fx.in(tl, y74, k13c + 0.2); fx.in(tl, yNow, k13c + 0.8);
  const R = ctx.rng('ticks'); const NT = 46; const ticks = [];
  for (let i = 0; i < NT; i++) {
    const x = X0 + 40 + (X1 - X0 - 80) * (i + 0.15 + R() * 0.7) / NT, hgt = 46 + R() * 70;
    const tk = svg('rect', { x: x - 6, y: LY - 14 - hgt, width: 12, height: hgt, rx: 6, fill: i % 3 ? C.sun : '#FFE38A' }); tlL.appendChild(tk); ticks.push(tk);
    gsap.set(tk, { opacity: 0, scaleY: 0, transformOrigin: `${x}px ${LY - 14}px` });
  }
  const tA = cue('k13:repeated') - 0.4, tB = cue('k13:years') + 0.2;
  ticks.forEach((tk, i) => tl.to(tk, { opacity: 1, scaleY: 1, duration: 0.25, ease: 'back.out(2)' }, tA + (tB - tA) * (i / NT)));
  ctx.sfx('rise', tA, { gain: 0.3 });
  const rep = keyPhrase(world, 'Repeated for *50* years', { x: 960, y: 790, size: 96 }); fx.in(tl, rep, cue('k13:repeated') - 0.1);
  // a memory card, and what you hear afterwards pours into it
  const k13d = cue('k13:What') - 0.3;
  for (const n of [tlL, y74, yNow, rep]) fx.out(tl, n, k13d);
  const mem = makeCrash(world, { x: 820, y: 540, w: 820, h: 440, bezel: 14, radius: 32 });
  mem.draw(CLIP.dur);
  const memK = label(world, 'Your memory', { x: 820, y: 262, size: 52, color: C.coral, cls: 't-display' });
  fx.in(tl, mem.node, k13d + 0.2, { from: 0.85 }); fx.in(tl, memK, k13d + 0.3); ctx.sfx('swish', k13d + 0.2, { gain: 0.4 });
  const sb = card(world, { x: 1530, y: 300, w: 440, h: 150, fill: C.ink3, rim: 'rgba(120,140,255,.35)', radius: 30 });
  sb.append(el('div', 'abs', { left: '60px', top: '128px', width: '44px', height: '44px', background: C.ink3, transform: 'rotate(45deg)', borderRadius: '6px' }),
    el('div', 't-display abs', { left: 0, top: '34px', width: '440px', textAlign: 'center', fontSize: '96px', color: C.coral }, 'Smashed'));
  fx.in(tl, sb, cue('k13:hear') - 0.15); ctx.sfx('pop', cue('k13:hear') - 0.1, { gain: 0.4 });
  const pourL = svgLayer(world);
  const stream = svg('path', { d: 'M1420 392 C1380 470 1280 420 1215 470', stroke: C.coral, 'stroke-width': 26, 'stroke-linecap': 'round', fill: 'none', opacity: 0.9 }); pourL.appendChild(stream);
  fx.draw(tl, stream, cue('k13:after') - 0.05, 0.55);
  // the coral rises inside the memory card with a soft wave
  const fillSv = svgLayer(mem.screen, { w: 792, h: 412 });
  const wave = svg('path', { d: '', fill: C.coral, opacity: 0.42 }); const wave2 = svg('path', { d: '', fill: '#FF8F85', opacity: 0.25 }); fillSv.append(wave2, wave);
  const fA = cue('k13:blend') - 0.5, fB = cue('k13:it') + 0.2;
  ctx.onFrame((t) => {
    const p = clamp((t - fA) / (fB - fA)); const lvl = 412 - 412 * 0.62 * (1 - Math.pow(1 - p, 2));
    const mk = (amp, ph) => { let d = `M0 412 L0 ${lvl.toFixed(1)}`; for (let x = 0; x <= 792; x += 24) d += ` L${x} ${(lvl + amp * Math.sin(x / 70 + t * 3 + ph)).toFixed(1)}`; return d + ' L792 412 Z'; };
    if (p <= 0) { wave.setAttribute('d', ''); wave2.setAttribute('d', ''); return; }
    wave.setAttribute('d', mk(9, 0)); wave2.setAttribute('d', mk(12, 2));
  });
  tl.to(stream, { opacity: 0, duration: 0.4 }, fB);
  ctx.sfx('shimmer', fA, { gain: 0.3 });

  // ============================================================ k14: edited, after the fact
  const k14 = cue('k14');
  tl.to(mem.node, { opacity: 0.45, duration: 0.5, ease: 'power2.inOut' }, cue('k14:fade') - 0.1);
  tl.to(mem.node, { opacity: 1, duration: 0.25 }, cue('k14:edited') - 0.2);
  const ed = stamp(world, 'Edited', { x: 1000, y: 600, size: 130, color: C.coral, rotate: -8 });
  fx.stamp(tl, ed, cue('k14:edited') - 0.1); ctx.sfx('thud', cue('k14:edited') + 0.1, { gain: 0.5 });
  const aft = keyPhrase(world, 'After the *fact*', { x: 820, y: 850, size: 96 }); fx.in(tl, aft, cue('k14:After') - 0.12);
  fx.pulse(tl, sb, cue('k14:question') - 0.1, { scale: 1.1 });
  const k15 = cue('k15');
  for (const n of [mem.node, memK, sb, ed, aft, pourL]) fx.out(tl, n, k15 - 0.3);

  // ============================================================ k15: outside of a video (sober)
  const sc = el('div', '', { width: '360px', height: '300px' }); world.appendChild(sc); place(sc, 960, 430);
  const scS = svgLayer(sc, { w: 360, h: 300 });
  const P1 = '#CFC9BC', P2 = '#A9A397';
  const beam = svg('g', {}, [
    svg('rect', { x: 30, y: 60, width: 300, height: 14, rx: 7, fill: P1 }),
    svg('path', { d: 'M60 74 L22 170 M60 74 L98 170', stroke: P2, 'stroke-width': 4, fill: 'none' }),
    svg('path', { d: 'M300 74 L262 170 M300 74 L338 170', stroke: P2, 'stroke-width': 4, fill: 'none' }),
    svg('path', { d: 'M10 170 L110 170 Q60 214 10 170 Z', fill: P1 }),
    svg('path', { d: 'M250 170 L350 170 Q300 214 250 170 Z', fill: P1 }),
  ]);
  scS.append(svg('ellipse', { cx: 186, cy: 288, rx: 110, ry: 10, fill: 'rgba(3,5,16,.4)' }),
    svg('rect', { x: 170, y: 40, width: 20, height: 230, rx: 8, fill: P2 }),
    svg('rect', { x: 100, y: 262, width: 160, height: 24, rx: 12, fill: P1 }),
    svg('circle', { cx: 180, cy: 40, r: 18, fill: P1 }), beam);
  gsap.set(beam, { svgOrigin: '180 67', rotation: -4 });
  fx.in(tl, sc, cue('k15:matters') - 0.15, { from: 0.85 }); ctx.sfx('swish', cue('k15:matters') - 0.15, { gain: 0.35 });
  tl.to(beam, { rotation: 4, duration: 2.4, ease: 'sine.inOut' }, cue('k15:matters'));
  tl.to(sc, { y: 200, scale: 0.55, duration: 0.7, ease: 'power3.inOut' }, cue('k15:In') - 0.2);
  tl.to(beam, { rotation: 0, duration: 1.2, ease: 'sine.inOut' }, cue('k15:In'));
  const us = label(world, 'United States', { x: 960, y: 335, size: 48, color: C.cyan, cls: 't-mono' }); fx.fadeIn(tl, us, cue('k15:United') - 0.1, 0.3);
  const row = Array.from({ length: 10 }, (_, i) => figure(world, { x: 330 + i * 140, y: 485, size: 112, color: '#B9B4AA' }));
  row.forEach((f, i) => fx.in(tl, f, cue('k15:mistaken') - 0.2 + i * 0.05, { dur: 0.3, y: 14 }));
  const mis = label(world, 'Eyewitness misidentification', { x: 960, y: 640, size: 64, color: C.paper, cls: 't-display' });
  fx.in(tl, mis, cue('k15:eyewitness') - 0.1);
  const s7 = cue('k15:seven') - 0.1;
  row.slice(0, 7).forEach((f, i) => tint(tl, f, C.coral, s7 + i * 0.1, 0.2));
  const k7of10 = keyPhrase(world, 'About *7* out of 10', { x: 960, y: 760, size: 92 }); fx.in(tl, k7of10, cue('k15:about') - 0.1);
  ctx.sfx('tick', s7, { gain: 0.3 });
  const dna = label(world, 'of the first 375 DNA exonerations', { x: 960, y: 872, size: 52, color: C.mute });
  fx.in(tl, dna, cue('k15:first') - 0.15);
  tl.to(dna, { color: C.paper, duration: 0.4 }, cue('k15:DNA') - 0.1);
  cam.drift(tl, cue('k15:matters'), ctx.dur - cue('k15:matters'), 0.025);
}
