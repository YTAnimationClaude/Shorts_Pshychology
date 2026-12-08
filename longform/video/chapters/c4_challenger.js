// Chapter 4: the morning after Challenger (Neisser & Harsch). A real study shown as it happened.
// Tone: sober. No explosion, no fire, no faces, no jokes; the launch is abstract (a trail that forks and stops).
import { W, H, C, el, svg, clamp, ease } from '/engine/js/core.js';
import { background, place, headline, label, keyPhrase, tag, card, figure, Lobe, fx, svgLayer, stamp, camera } from '/engine/js/kit.js';

const INK = '#2B3FA8';            // pen ink on the questionnaire
const QINK = '#1A2150';           // printed / handwritten question ink
const QUESTIONS = ['Where were you?', 'Who told you?', 'What were you doing?'];
const FIRST = ['Dorm', 'Roommate', 'Studying'];          // illustration only
const LATER = ['Dorm', 'A friend', 'Watching TV'];       // illustration only
const ZERO = ['Cafeteria', 'Classmates', 'Eating lunch']; // illustration only
const prog = (t, a, b) => clamp((t - a) / (b - a));

// a flat pawn inside an SVG root; returns the inner <g> (animate opacity / fill / y on it)
function pawn(root, x, y, s, color) {
  const outer = svg('g', { transform: `translate(${(x - s / 2).toFixed(1)} ${(y - s / 2).toFixed(1)}) scale(${s / 100})` });
  const inner = svg('g', { fill: color }, [svg('path', { d: 'M12 98 C12 66 28 50 50 50 C72 50 88 66 88 98 Z' }), svg('circle', { cx: 50, cy: 27, r: 19 })]);
  outer.appendChild(inner); root.appendChild(outer); return inner;
}

// the questionnaire: a paper card, 680 x 760 card px
const SW = 680, SH = 760, rowTop = (i) => 168 + i * 196;
function makeSheet(parent, x, y, rot) {
  const c = card(parent, { x, y, w: SW, h: SH, fill: C.paper, rim: 'rgba(255,255,255,.9)', radius: 22, rotate: rot });
  c.append(el('div', 't-mono abs', { left: '56px', top: '46px', fontSize: '48px', fontWeight: 700, letterSpacing: '.1em', color: '#1C9CC4' }, 'QUESTIONNAIRE'));
  c.append(el('div', 'abs', { left: '56px', top: '122px', width: '568px', height: '4px', background: '#CFC9BC', borderRadius: '2px' }));
  const qs = QUESTIONS.map((q, i) => {
    const r = rowTop(i);
    c.append(el('div', 'abs', { left: '56px', top: r + 148 + 'px', width: '568px', height: '3px', background: '#DDD7CA', borderRadius: '2px' }));
    const n = el('div', 'abs', { left: '56px', top: r + 'px', fontFamily: 'Bricolage', fontWeight: 700, fontStretch: '78%', fontSize: '58px', lineHeight: 1, color: QINK, whiteSpace: 'nowrap', letterSpacing: '-0.01em' },
      `<span style="color:#1C9CC4">${i + 1}.</span> ${q}`);
    c.append(n); return n;
  });
  // the pen (tip at the container origin)
  const pen = el('div', 'abs', { width: '0px', height: '0px' });
  const ps = svg('svg', { width: 34, height: 150, viewBox: '-17 -150 34 150' }); ps.style.position = 'absolute'; ps.style.left = '-17px'; ps.style.top = '-150px'; ps.style.overflow = 'visible';
  ps.append(svg('rect', { x: -11, y: -146, width: 22, height: 112, rx: 7, fill: C.sun }), svg('rect', { x: 3, y: -146, width: 8, height: 112, rx: 4, fill: '#D9A514' }),
    svg('rect', { x: -11, y: -146, width: 22, height: 20, rx: 7, fill: C.coral }),
    svg('path', { d: 'M-11 -36 L11 -36 L2 -4 L-2 -4 Z', fill: '#CFC9BC' }), svg('circle', { cx: 0, cy: -3, r: 3, fill: INK }));
  pen.appendChild(ps); c.appendChild(pen); gsap.set(pen, { x: 100, y: 300, rotation: 26, transformOrigin: '0 0', autoAlpha: 0 });
  return { c, qs, pen, x, y, rot, s: 1 };
}
function answer(sh, i, text, color = INK) {
  const a = el('div', 'abs', { left: '96px', top: rowTop(i) + 76 + 'px', fontFamily: 'Bricolage', fontWeight: 600, fontStretch: '75%', fontSize: '68px', lineHeight: 1, color, whiteSpace: 'nowrap', letterSpacing: '0' }, text);
  sh.c.appendChild(a); gsap.set(a, { rotation: -2, transformOrigin: '0% 50%' }); return a;
}
const estW = (text) => text.length * 29;
// write an answer with the pen
function write(tl, sh, a, text, at, dur = 0.5) {
  gsap.set(a, { clipPath: 'inset(-20% 100% -20% -4%)' });
  tl.to(a, { clipPath: 'inset(-20% 0% -20% -4%)', duration: dur, ease: 'power1.inOut' }, at);
  return { x0: 100, x1: 100 + estW(text) };
}
// world position of a card-px point on a sheet with centre (x, y), scale s, rotation r
function sheetPt(x, y, s, r, px, py) {
  const a = r * Math.PI / 180, dx = (px - SW / 2) * s, dy = (py - SH / 2) * s;
  return [x + dx * Math.cos(a) - dy * Math.sin(a), y + dx * Math.sin(a) + dy * Math.cos(a)];
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const world = ctx.layer('world', 10), ui = ctx.layer('ui', 20);
  const cam = camera(world);
  tl.to(world, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3); tl.to(ui, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  cam.drift(tl, 0, ctx.dur, 0.022);

  const kick = tag(ui, 'A real study · 1986'); fx.fadeIn(tl, kick, 0.35, 0.5); fx.fadeOut(tl, kick, cue('n5') - 0.4, 0.4);

  // ================================================================ n1: January 1986, the broadcast
  const dc = card(world, { x: 960, y: 470, w: 1100, h: 320, fill: C.ink3, rim: 'rgba(120,140,255,.35)' });
  const dh = headline(dc, 'January *1986*', { x: 550, y: 165, size: 190, width: 1100 });
  gsap.set(dh.words, { autoAlpha: 0 });
  fx.in(tl, dc, cue('n1:January') - 0.3, { from: 0.9 });
  tl.fromTo(dh.words[0], { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: 'back.out(1.6)', immediateRender: false }, cue('n1:January') - 0.12);
  tl.fromTo(dh.words[1], { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: 'back.out(1.6)', immediateRender: false }, cue('n1:nineteen') - 0.12);
  ctx.sfx('pop', cue('n1:January') - 0.2, { gain: 0.35 }); ctx.sfx('tick', cue('n1:nineteen') - 0.1, { gain: 0.3 });
  fx.out(tl, dc, cue('n1:The') - 0.35, { dur: 0.3 });

  // retro TV with depth
  const tv = el('div', '', { width: '1000px', height: '620px' }); world.appendChild(tv); place(tv, 900, 470);
  const ant = svg('svg', { width: 1000, height: 100, viewBox: '0 0 1000 100' }); ant.classList.add('abs'); ant.style.top = '-92px'; ant.style.overflow = 'visible';
  ant.append(svg('path', { d: 'M500 96 L390 14 M500 96 L612 10', stroke: '#8D94B8', 'stroke-width': 8, 'stroke-linecap': 'round', fill: 'none' }),
    svg('circle', { cx: 390, cy: 14, r: 10, fill: '#CFC9BC' }), svg('circle', { cx: 612, cy: 10, r: 10, fill: '#CFC9BC' }),
    svg('rect', { x: 452, y: 84, width: 96, height: 22, rx: 10, fill: '#2A3468' }));
  const legs = [140, 800].map((lx) => el('div', 'abs', { left: lx + 'px', top: '612px', width: '64px', height: '52px', background: '#141A3E', borderRadius: '0 0 14px 14px' }));
  const ext = el('div', 'abs', { left: '20px', top: '20px', width: '1000px', height: '620px', background: '#141A3E', borderRadius: '58px', boxShadow: '0 40px 70px rgba(2,4,14,.55)' });
  const body = el('div', 'abs', { left: 0, top: 0, width: '1000px', height: '620px', background: 'linear-gradient(160deg, #4A57A0 0%, #3A4688 45%, #2F3A76 100%)', borderRadius: '58px', boxShadow: 'inset 4px 4px 0 rgba(255,255,255,.22), inset -6px -8px 0 rgba(8,12,36,.35)' });
  const scr = el('div', 'abs', { left: '50px', top: '50px', width: '700px', height: '520px', borderRadius: '46px', overflow: 'hidden', background: 'radial-gradient(520px 420px at 45% 40%, #2C3D78 0%, #18224C 60%, #0C1232 100%)', boxShadow: 'inset 0 0 0 10px #131A3E' });
  const bezel = el('div', 'abs', { left: '50px', top: '50px', width: '700px', height: '520px', borderRadius: '46px', boxShadow: 'inset 0 0 0 10px #10163A, inset 14px 14px 30px rgba(0,0,0,.35)', background: 'repeating-linear-gradient(0deg, rgba(255,255,255,.025) 0 3px, transparent 3px 7px)' });
  const panelR = el('div', 'abs', { left: '790px', top: '60px', width: '160px', height: '500px' });
  [70, 230].forEach((ky) => {
    panelR.appendChild(el('div', 'abs', { left: '30px', top: ky + 'px', width: '100px', height: '100px', borderRadius: '50%', background: '#CFC9BC', boxShadow: 'inset -6px -8px 0 #A9A294, 6px 8px 0 rgba(8,12,36,.35)' }));
    panelR.appendChild(el('div', 'abs', { left: '76px', top: ky + 10 + 'px', width: '8px', height: '34px', borderRadius: '4px', background: '#5C5648' }));
  });
  for (let i = 0; i < 5; i++) panelR.appendChild(el('div', 'abs', { left: '28px', top: 380 + i * 22 + 'px', width: '104px', height: '8px', borderRadius: '4px', background: '#222B5E' }));
  tv.append(ant, ...legs, ext, body, scr, bezel, panelR);
  // the picture: launch, a trail that forks and stops
  const pic = svg('svg', { width: 700, height: 520, viewBox: '0 0 700 520' }); pic.classList.add('abs'); scr.appendChild(pic);
  pic.append(svg('rect', { x: 0, y: 446, width: 700, height: 80, fill: '#0A1026' }), svg('rect', { x: 262, y: 386, width: 14, height: 62, fill: '#2A3468' }), svg('rect', { x: 246, y: 400, width: 40, height: 8, fill: '#2A3468' }));
  const TRAIL = 'M300 446 C304 372 326 272 380 196', BR1 = 'M380 196 C360 150 318 108 262 78', BR2 = 'M380 196 C418 148 470 116 546 96';
  const mk = (d, w, o) => { const p = svg('path', { d, fill: 'none', stroke: C.paper, 'stroke-width': w, 'stroke-linecap': 'round', opacity: o }); pic.appendChild(p); return p; };
  const soft = [mk(TRAIL, 34, 0.18), mk(BR1, 30, 0.16), mk(BR2, 30, 0.16)], hard = [mk(TRAIL, 14, 0.9), mk(BR1, 11, 0.8), mk(BR2, 11, 0.8)];
  const shuttle = svg('g', {}, [svg('path', { d: 'M0 -36 C7 -27 9 -10 9 22 L-9 22 C-9 -10 -7 -27 0 -36 Z', fill: C.paper }), svg('path', { d: 'M-9 8 L-17 24 L-9 22 Z M9 8 L17 24 L9 22 Z', fill: '#CFC9BC' })]);
  pic.appendChild(shuttle);
  const live = el('div', 't-mono abs', { left: '40px', top: '30px', fontSize: '48px', fontWeight: 700, color: C.paper, letterSpacing: '.12em', opacity: 0.9 }, '<span style="display:inline-block;width:22px;height:22px;border-radius:50%;background:#FF5A4E;margin-right:14px;vertical-align:4px"></span>LIVE');
  scr.appendChild(live);
  const tL = cue('n1:space') - 0.1, tB = cue('n1:breaks');
  let lens = null;
  ctx.onFrame((t) => {
    if (!lens) lens = [...hard.map((p) => p.getTotalLength())];
    const p = ease.outCubic(0) + (() => { const x = prog(t, tL, tB); return x * x * 0.55 + x * 0.45; })();
    const q = ease.outCubic(prog(t, tB, tB + 1.3));
    const set = (i, v) => { const L = lens[i]; for (const n of [soft[i], hard[i]]) { n.setAttribute('stroke-dasharray', `${L} ${L + 40}`); n.setAttribute('stroke-dashoffset', (L * (1 - v)).toFixed(2)); } };
    set(0, p); set(1, q); set(2, q);
    const spread = prog(t, tB, tB + 2.6);
    soft.forEach((n, i) => n.setAttribute('stroke-width', ((i ? 30 : 34) + 22 * spread).toFixed(1)));
    soft.forEach((n) => n.setAttribute('opacity', (0.18 - 0.06 * spread).toFixed(3)));
    const L = lens[0], at = Math.max(0.5, p * L), pt = hard[0].getPointAtLength(at), pb = hard[0].getPointAtLength(Math.max(0, at - 2));
    const ang = Math.atan2(pt.y - pb.y, pt.x - pb.x) * 180 / Math.PI + 90;
    shuttle.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${(pt.y - 4).toFixed(1)}) rotate(${(p < 0.01 ? 0 : ang).toFixed(1)}) scale(1.1)`);
    shuttle.setAttribute('opacity', (1 - prog(t, tB - 0.04, tB + 0.14)).toFixed(3));
  });
  fx.in(tl, tv, cue('n1:The') - 0.2, { from: 0.9, y: 30 }); ctx.sfx('swish', cue('n1:The') - 0.2, { gain: 0.35 });
  // viewers, seen from behind
  const viewers = [[560, '#CFC9BC', 220], [800, '#B9B3A6', 236], [1050, '#CFC9BC', 226], [1280, '#A9A294', 214]].map(([x, col, s], i) => {
    const f = figure(world, { x, y: 884, size: s, color: col }); fx.in(tl, f, cue('n1:Challenger') - 0.5 + i * 0.12, { from: 0.9, y: 40 }); return f;
  });
  // the picture holds; a quiet push in on the set
  tl.to(tv, { scale: 1.03, duration: 2.2, ease: 'power1.inOut' }, tB + 0.2);
  const n1out = cue('n2') - 0.25;
  fx.out(tl, tv, n1out, { dur: 0.3 }); viewers.forEach((f, i) => fx.out(tl, f, n1out + i * 0.03, { dur: 0.25, y: 30 }));

  // Lobe: quiet, eyes only
  const lobe = Lobe(world, { x: 1690, y: 770, size: 260 }); lobe.idle(ctx, { amp: 6, speed: 1.2 });
  gsap.set(lobe, { scale: 0.68 }); lobe.look(-0.9, -0.3); lobe.lid(0.22);
  fx.fadeIn(tl, lobe, cue('n1:Challenger') - 0.4, 0.5);
  lobe.lookTo(tl, cue('n1:breaks') - 0.1, -0.95, -0.55, 0.5);
  tl.to(lobe.state, { lid: 0.38, duration: 0.6, onUpdate: lobe.apply }, cue('n1:breaks') + 0.3);
  // move for the questionnaire
  tl.to(lobe, { x: 1640, y: 560, scale: 1, duration: 0.8, ease: 'power3.inOut' }, cue('n2') - 0.1);
  tl.to(lobe.state, { lid: 0, duration: 0.4, onUpdate: lobe.apply }, cue('n2') + 0.2);

  // ================================================================ n2-n3: the next morning, the questionnaire
  const morning = keyPhrase(world, 'The *next* morning', { x: 1360, y: 210, size: 92 });
  fx.in(tl, morning, cue('n2:The') - 0.05); ctx.sfx('whoosh', cue('n2') - 0.1, { gain: 0.3 });
  fx.out(tl, morning, cue('n3') - 0.35);
  lobe.lookTo(tl, cue('n2:next'), -0.5, -0.8);
  const prof = figure(world, { x: 1200, y: 700, size: 230, color: C.cyan });
  const profL = label(world, 'Ulric Neisser', { x: 1200, y: 862, size: 50, color: C.cyan, weight: 700 });
  fx.in(tl, prof, cue('n2:psychologist') - 0.15); fx.in(tl, profL, cue('n2:Ulric') - 0.1); ctx.sfx('pop', cue('n2:psychologist') - 0.1, { gain: 0.4 });
  lobe.lookTo(tl, cue('n2:psychologist'), -0.9, 0.3);

  const S1 = { x: 640, y: 500, r: -3 };
  const pair = el('div', 'layer'); world.appendChild(pair);
  const sh1 = makeSheet(pair, S1.x, S1.y, S1.r);
  gsap.set(sh1.c, { autoAlpha: 0 });
  const tHand = cue('n2:hands') - 0.1;
  tl.fromTo(sh1.c, { autoAlpha: 0, x: 1160, y: 640, scale: 0.22, rotation: 12 }, { autoAlpha: 1, x: S1.x, y: S1.y, scale: 1, rotation: S1.r, duration: 0.9, ease: 'power3.inOut', immediateRender: false }, tHand);
  ctx.sfx('swish', tHand + 0.1, { gain: 0.45 });
  lobe.lookTo(tl, tHand + 0.4, -1, 0.1, 0.4);
  fx.out(tl, prof, cue('n3') - 0.3); fx.out(tl, profL, cue('n3') - 0.3);
  // the questions, written on their words
  gsap.set(sh1.qs, { autoAlpha: 0 });
  [['n3:Where', 0], ['n3:Who', 1], ['n3:What', 2]].forEach(([c, i]) => {
    tl.fromTo(sh1.qs[i], { autoAlpha: 0, x: -14, clipPath: 'inset(-20% 100% -20% -4%)' }, { autoAlpha: 1, x: 0, clipPath: 'inset(-20% 0% -20% -4%)', duration: 0.45, ease: 'power2.out', immediateRender: false }, cue(c) - 0.12);
    ctx.sfx('tick', cue(c) - 0.1, { gain: 0.35, pitch: i * 2 });
  });
  lobe.lookTo(tl, cue('n3:Where'), -1, -0.4); lobe.lookTo(tl, cue('n3:Who'), -1, 0.05); lobe.lookTo(tl, cue('n3:What'), -1, 0.5);

  // ================================================================ n4: 106 students write it down
  tl.to(lobe, { x: 1748, y: 862, scale: 0.52, duration: 0.7, ease: 'power3.inOut' }, cue('n4') - 0.5);
  lobe.lookTo(tl, cue('n4'), -0.8, -0.7);
  const GX = 1385, grid = svgLayer(world); const gp = [];
  for (let i = 0; i < 106; i++) { const c = i % 14, r = Math.floor(i / 14); gp.push(pawn(grid, GX - 6.5 * 52 + c * 52, 300 + r * 56, 46, C.paper)); }
  gp.forEach((g, i) => { gsap.set(g, { opacity: 0 }); tl.fromTo(g, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.25, ease: 'back.out(2)', immediateRender: false }, cue('n4:A') - 0.1 + (i % 14) * 0.018 + Math.floor(i / 14) * 0.05); });
  const g106 = headline(world, '*106* students', { x: GX, y: 190, size: 104, width: 900 });
  fx.in(tl, g106, cue('n4:hundred') - 0.15); ctx.sfx('pop', cue('n4:hundred') - 0.1, { gain: 0.5 });
  // pens: a wave of sun across the block while the answers are written
  gp.forEach((g, i) => { const c = i % 14, r = Math.floor(i / 14); const at = cue('n4:write') - 0.05 + c * 0.035 + r * 0.03; tl.to(g, { attr: { fill: C.sun }, duration: 0.14 }, at).to(g, { attr: { fill: C.paper }, duration: 0.3 }, at + 0.22); });
  const tW = cue('n4:write') - 0.1;
  FIRST.forEach((txt, i) => {
    const a = answer(sh1, i, txt); const { x0, x1 } = write(tl, sh1, a, txt, tW + i * 0.55, 0.45);
    const y = rowTop(i) + 140;
    if (i === 0) tl.fromTo(sh1.pen, { autoAlpha: 0, x: x0, y }, { autoAlpha: 1, duration: 0.12, immediateRender: false }, tW - 0.1);
    else tl.to(sh1.pen, { x: x0, y, duration: 0.1, ease: 'power2.inOut' }, tW + i * 0.55 - 0.1);
    tl.to(sh1.pen, { x: x1, duration: 0.45, ease: 'power1.inOut' }, tW + i * 0.55);
    ctx.sfx('tick', tW + i * 0.55, { gain: 0.25, pitch: -3 + i });
  });
  tl.to(sh1.pen, { autoAlpha: 0, y: '-=30', duration: 0.25 }, tW + 1.7);
  // clock: less than a day later
  const clock = el('div', 'abs', { width: '660px', height: '80px' }); world.appendChild(clock); place(clock, GX - 20, 760);
  const cs = svg('svg', { width: 80, height: 80, viewBox: '-40 -40 80 80' }); cs.style.position = 'absolute'; cs.style.left = '0px'; cs.style.top = '0px';
  const hand = svg('line', { x1: 0, y1: 0, x2: 0, y2: -24, stroke: C.sun, 'stroke-width': 6, 'stroke-linecap': 'round' });
  cs.append(svg('circle', { r: 34, fill: 'none', stroke: C.paper, 'stroke-width': 6 }), svg('line', { x1: 0, y1: 0, x2: 14, y2: 0, stroke: C.paper, 'stroke-width': 6, 'stroke-linecap': 'round' }), hand, svg('circle', { r: 5, fill: C.paper }));
  clock.append(cs, el('div', 't-body abs', { left: '104px', top: '8px', fontSize: '54px', color: C.paper, whiteSpace: 'nowrap' }, 'Less than a day later'));
  fx.in(tl, clock, cue('n4:less') - 0.15);
  tl.fromTo(hand, { rotation: 0, svgOrigin: '0 0' }, { rotation: 300, svgOrigin: '0 0', duration: 1.4, ease: 'power2.inOut', immediateRender: false }, cue('n4:less'));
  lobe.lookTo(tl, cue('n4:less'), -0.9, -0.3);
  fx.out(tl, clock, cue('n5') - 0.35);

  // ================================================================ n5: 2.5 years later, 44 of them
  const track = svgLayer(world); const TX0 = 1090, TX1 = 1640, TY = 772;
  const tBase = svg('line', { x1: TX0, y1: TY, x2: TX1, y2: TY, stroke: 'rgba(244,241,234,.22)', 'stroke-width': 8, 'stroke-linecap': 'round' });
  const ticks = []; for (let i = 0; i <= 30; i++) { const x = TX0 + (TX1 - TX0) * i / 30; const tk = svg('line', { x1: x, y1: TY - (i % 12 === 0 ? 22 : 12), x2: x, y2: TY + (i % 12 === 0 ? 22 : 12), stroke: 'rgba(244,241,234,.35)', 'stroke-width': 4, 'stroke-linecap': 'round' }); ticks.push(tk); }
  const tFill = svg('line', { x1: TX0, y1: TY, x2: TX0, y2: TY, stroke: C.sun, 'stroke-width': 8, 'stroke-linecap': 'round' });
  const tDot = svg('circle', { cx: TX0, cy: TY, r: 15, fill: C.sun });
  track.append(tBase, ...ticks, tFill, tDot); gsap.set(track, { autoAlpha: 0 });
  const yrs = headline(world, '*2.5* years later', { x: (TX0 + TX1) / 2, y: 856, size: 72, width: 800 });
  const tS = cue('n5:About') - 0.15;
  tl.to(track, { autoAlpha: 1, duration: 0.25 }, tS - 0.1);
  tl.to(tFill, { attr: { x2: TX1 }, duration: 1.3, ease: 'power2.inOut' }, tS + 0.1); tl.to(tDot, { attr: { cx: TX1 }, duration: 1.3, ease: 'power2.inOut' }, tS + 0.1);
  ctx.sfx('whoosh', tS + 0.1, { gain: 0.4 });
  fx.in(tl, yrs, cue('n5:two') - 0.12);
  lobe.lookTo(tl, cue('n5:two'), -0.9, -0.2);
  // 44 of them
  const R = ctx.rng('44'); const order = [...Array(106).keys()].sort(() => R() - 0.5); const keep = new Set(order.slice(0, 44));
  const tF = cue('n5:forty-four') - 0.15;
  gp.forEach((g, i) => { if (keep.has(i)) tl.to(g, { attr: { fill: C.sun }, duration: 0.3 }, tF + (i % 14) * 0.012); else tl.to(g, { opacity: 0.16, duration: 0.35 }, tF + (i % 14) * 0.012); });
  fx.out(tl, g106, tF - 0.15);
  const g44 = headline(world, '*44* of them', { x: GX, y: 190, size: 104, width: 900 }); fx.in(tl, g44, tF); ctx.sfx('pop', tF + 0.05, { gain: 0.5, pitch: 3 });
  lobe.lookTo(tl, tF, -0.6, -0.9);
  // grid out, the same questions again on a second sheet
  const tQ = cue('n5:asks') - 0.35;
  fx.out(tl, grid, tQ, { y: -20 }); fx.out(tl, g44, tQ); fx.out(tl, track, tQ + 0.04); fx.out(tl, yrs, tQ + 0.04);
  const P1 = { x: 500, y: 470, s: 0.8, r: -2 }, P2 = { x: 1420, y: 470, s: 0.8, r: 2 };
  tl.to(sh1.c, { x: P1.x, y: P1.y, scale: P1.s, rotation: P1.r, duration: 0.8, ease: 'power3.inOut' }, tQ + 0.05);
  const sh2 = makeSheet(pair, P2.x, P2.y, P2.r); gsap.set(sh2.c, { scale: P2.s });
  tl.fromTo(sh2.c, { autoAlpha: 0, x: P2.x + 260, rotation: 9 }, { autoAlpha: 1, x: P2.x, rotation: P2.r, duration: 0.75, ease: 'power3.out', immediateRender: false }, cue('n5:same') - 0.2);
  gsap.set(sh2.c, { autoAlpha: 0 });
  ctx.sfx('swish', cue('n5:same') - 0.15, { gain: 0.45 });
  lobe.lookTo(tl, cue('n5:same'), -0.7, -0.6);

  // ================================================================ n6: the two sheets compared
  const labA = label(pair, 'First answers', { x: P1.x, y: 118, size: 50, color: C.cyan, weight: 700 });
  const labB = label(pair, 'New story', { x: P2.x, y: 118, size: 50, color: C.cyan, weight: 700 });
  fx.in(tl, labA, cue('n6:On') - 0.15); fx.in(tl, labB, cue('n6:new') - 0.2);
  const later = LATER.map((txt, i) => answer(sh2, i, txt));
  const tW2 = cue('n6:new') - 0.05;
  later.forEach((a, i) => { write(tl, sh2, a, LATER[i], tW2 + i * 0.32, 0.3); ctx.sfx('tick', tW2 + i * 0.32, { gain: 0.25, pitch: i }); });
  // connecting lines between matching rows
  const links = svgLayer(pair); const LN = [];
  for (let i = 0; i < 3; i++) {
    const py = rowTop(i) + 112;
    const [ax, ay] = sheetPt(P1.x, P1.y, P1.s, P1.r, SW + 14, py), [bx, by] = sheetPt(P2.x, P2.y, P2.s, P2.r, -14, py);
    const ln = svg('line', { x1: ax, y1: ay, x2: bx, y2: by, stroke: C.mint, 'stroke-width': 7, 'stroke-linecap': 'round' });
    const d1 = svg('circle', { cx: ax, cy: ay, r: 11, fill: C.mint }), d2 = svg('circle', { cx: bx, cy: by, r: 11, fill: C.mint });
    const g = svg('g', {}, [ln, d1, d2]); links.appendChild(g); LN.push({ g, ln, d1, d2, mid: [(ax + bx) / 2, (ay + by) / 2] });
  }
  const linkCol = (i, col, dashed) => { gsap.set([LN[i].d1, LN[i].d2], { attr: { fill: col } }); gsap.set(LN[i].ln, { attr: { stroke: col, 'stroke-dasharray': dashed ? '16 16' : 'none' } }); };
  linkCol(0, C.mint, false); linkCol(1, C.coral, true); linkCol(2, C.coral, true);
  const tLink = cue('n6:scored') - 0.15;
  LN.forEach((L, i) => { gsap.set(L.g, { opacity: 0 }); tl.fromTo(L.g, { opacity: 0 }, { opacity: 1, duration: 0.25, immediateRender: false }, tLink + i * 0.18); ctx.sfx('tick', tLink + i * 0.18, { gain: 0.3, pitch: i === 0 ? 5 : -4 }); });
  // score: under 3 out of 7 (the study's mean is 2.95)
  const score = el('div', '', { width: '1120px', height: '110px' }); pair.appendChild(score); place(score, 900, 872);
  const sTxt = el('div', 't-display abs', { left: '0px', top: '10px', width: '520px', textAlign: 'right', fontSize: '96px', color: C.paper, whiteSpace: 'nowrap' }, 'Under <span style="color:#FFD23F">3</span> / 7');
  score.appendChild(sTxt);
  const segs = []; for (let i = 0; i < 7; i++) {
    const sx = 580 + i * 78;
    score.appendChild(el('div', 'abs', { left: sx + 6 + 'px', top: '24px', width: '64px', height: '70px', borderRadius: '12px', background: '#070B1C' }));
    const tr = el('div', 'abs', { left: sx + 'px', top: '18px', width: '64px', height: '70px', borderRadius: '12px', background: 'rgba(244,241,234,.14)', overflow: 'hidden' });
    const f = el('div', 'abs', { left: 0, top: 0, width: '0px', height: '70px', background: C.sun }); tr.appendChild(f); score.appendChild(tr); segs.push(f);
  }
  fx.in(tl, score, cue('n6:under') - 0.2, { from: 0.9 });
  const sc = { v: 0 }; const showSc = () => segs.forEach((f, i) => { f.style.width = (64 * clamp(sc.v - i)).toFixed(1) + 'px'; });
  tl.to(sc, { v: 2.95, duration: 0.9, ease: 'power2.out', onUpdate: showSc }, cue('n6:three') - 0.1);
  ctx.sfx('rise', cue('n6:three') - 0.1, { gain: 0.25 });
  tl.to(labA, { scale: 1.12, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' }, cue('n6:own') - 0.05);
  lobe.lookTo(tl, cue('n6:under'), -0.9, 0.4); lobe.lookTo(tl, cue('n6:first'), -1, -0.6);

  // ================================================================ n7: 11 of 44 scored zero
  const tZ = cue('n7') - 0.25;
  tl.to(pair, { autoAlpha: 0, scale: 0.94, y: 30, duration: 0.3, ease: 'power2.in', transformOrigin: '50% 50%' }, tZ);
  const z = svgLayer(world); const zp = [];
  for (let i = 0; i < 44; i++) { const c = i % 11, r = Math.floor(i / 11); zp.push(pawn(z, 960 - 5 * 100 + c * 100, 360 + r * 104, 82, C.paper)); }
  const Rz = ctx.rng('zero'); const zo = [...Array(44).keys()].sort(() => Rz() - 0.5).slice(0, 11).sort((a, b) => (a % 11) - (b % 11));
  zp.forEach((g, i) => { gsap.set(g, { opacity: 0 }); tl.fromTo(g, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.28, ease: 'back.out(2)', immediateRender: false }, tZ + 0.15 + (i % 11) * 0.02 + Math.floor(i / 11) * 0.04); });
  const g11 = headline(world, '*11* of 44', { x: 960, y: 196, size: 120, width: 900 });
  fx.in(tl, g11, cue('n7:eleven') - 0.15); ctx.sfx('pop', cue('n7:eleven') - 0.1, { gain: 0.5 });
  zo.forEach((idx, k) => tl.to(zp[idx], { attr: { fill: C.coral }, duration: 0.22 }, cue('n7:eleven') + 0.05 + k * 0.06));
  const one4 = label(world, '1 in 4', { x: 960, y: 720, size: 58, color: C.cyan, weight: 700 });
  fx.in(tl, one4, cue('n7:one') - 0.12);
  const zero = stamp(world, 'Scored 0', { x: 960, y: 846, size: 104, color: C.coral, rotate: -6 });
  fx.stamp(tl, zero, cue('n7:zero') - 0.12); ctx.sfx('thud', cue('n7:zero') + 0.05, { gain: 0.55 });
  lobe.lookTo(tl, cue('n7:eleven'), -0.9, -0.5); lobe.surprise(tl, cue('n7:zero'), 0.5);
  // back to the pair: one of the zero scorers; the stamp moves under the new story
  const tBk = cue('n7:A') - 0.45;
  fx.out(tl, z, tBk - 0.05, { y: -20 }); fx.out(tl, g11, tBk - 0.05); fx.out(tl, one4, tBk - 0.05);
  tl.to(zero, { x: P2.x, y: 872, scale: 0.62, rotation: -5, duration: 0.55, ease: 'power3.inOut' }, tBk);
  // reset the second sheet to ghosts of the first answers (hidden while the pair is away)
  fx.out(tl, score, tZ, { dur: 0.2 });
  const ghosts = FIRST.map((txt, i) => { const a = answer(sh2, i, txt, 'rgba(43,63,168,.28)'); gsap.set(a, { autoAlpha: 0 }); return a; });
  const zer = ZERO.map((txt, i) => { const a = answer(sh2, i, txt, C.coral); gsap.set(a, { autoAlpha: 0 }); return a; });
  tl.set(later, { autoAlpha: 0 }, tZ + 0.4); tl.set(ghosts, { autoAlpha: 1 }, tZ + 0.4);
  LN.forEach((L, i) => tl.add(() => {}, tZ + 0.4));
  tl.set(LN.map((L) => L.ln), { attr: { stroke: 'rgba(244,241,234,.35)', 'stroke-dasharray': 'none' } }, tZ + 0.4);
  tl.set(LN.flatMap((L) => [L.d1, L.d2]), { attr: { fill: 'rgba(244,241,234,.45)' } }, tZ + 0.4);
  tl.to(pair, { autoAlpha: 1, scale: 1, y: 0, duration: 0.4, ease: 'power3.out' }, tBk);
  const gapL = ['Place', 'People', 'Story'].map((w, i) => { const n = label(pair, w, { x: LN[i].mid[0], y: LN[i].mid[1] - 46, size: 48, color: C.coral, weight: 700 }); gsap.set(n, { autoAlpha: 0 }); return n; });
  [['n7:A', 0], ['n7:Different#2', 1], ['n7:A#2', 2]].forEach(([c, i]) => {
    const at = cue(c) - 0.1;
    tl.to(ghosts[i], { autoAlpha: 0, y: -24, duration: 0.16, ease: 'power2.in' }, at);
    tl.fromTo(zer[i], { autoAlpha: 0, y: 26, scaleY: 0.4 }, { autoAlpha: 1, y: 0, scaleY: 1, duration: 0.3, ease: 'back.out(2)', immediateRender: false }, at + 0.12);
    tl.to(LN[i].ln, { attr: { stroke: C.coral, 'stroke-dasharray': '16 16' }, duration: 0.2 }, at + 0.12);
    tl.to([LN[i].d1, LN[i].d2], { attr: { fill: C.coral }, duration: 0.2 }, at + 0.12);
    fx.in(tl, gapL[i], at + 0.15, { dur: 0.3 });
    ctx.sfx('swish', at + 0.1, { gain: 0.35, pitch: i * 2 });
    lobe.lookTo(tl, at, -0.95, -0.55 + i * 0.4);
  });

  // ================================================================ n8-n9: they were sure
  const tS8 = cue('n8') - 0.3;
  fx.out(tl, pair, tS8, { dur: 0.3 }); fx.out(tl, zero, tS8, { dur: 0.25 });
  tl.to(lobe, { x: 1560, y: 470, scale: 0.95, duration: 0.8, ease: 'power3.inOut' }, tS8);
  const mt = card(world, { x: 800, y: 430, w: 960, h: 560, fill: C.ink3, rim: 'rgba(120,140,255,.35)' });
  mt.appendChild(el('div', 't-mono abs', { left: '56px', top: '44px', fontSize: '48px', fontWeight: 700, letterSpacing: '.16em', color: C.cyan }, 'CONFIDENCE'));
  const ms = svg('svg', { width: 960, height: 560, viewBox: '0 0 960 560' }); ms.classList.add('abs'); mt.appendChild(ms);
  const BW = 120, BG = 46, BX = (960 - (5 * BW + 4 * BG)) / 2, BASE = 490; const mf = [];
  for (let i = 0; i < 5; i++) {
    const h = 110 + i * 62, x = BX + i * (BW + BG);
    ms.append(svg('rect', { x: x + 10, y: BASE - h + 10, width: BW, height: h, rx: 14, fill: '#0E1435' }), svg('rect', { x, y: BASE - h, width: BW, height: h, rx: 14, fill: 'rgba(244,241,234,.12)' }));
    const clipId = 'mclip' + i; ms.appendChild(svg('clipPath', { id: clipId }, [svg('rect', { x, y: BASE - h, width: BW, height: h, rx: 14 })]));
    const f = svg('rect', { x, y: BASE, width: BW, height: 0, fill: C.sun, 'clip-path': `url(#${clipId})` });
    const fs = svg('rect', { x: x + BW - 22, y: BASE, width: 22, height: 0, fill: '#D9A514', 'clip-path': `url(#${clipId})` });
    ms.append(f, fs); mf.push({ f, fs, h });
  }
  fx.in(tl, mt, cue('n8:part') - 0.2, { from: 0.85 }); ctx.sfx('swish', cue('n8:part') - 0.2, { gain: 0.35 });
  lobe.lookTo(tl, cue('n8:part'), -1, -0.1);
  const mv = { v: 0 }; const showM = () => mf.forEach(({ f, fs, h }, i) => { const hh = h * clamp(mv.v - i); for (const n of [f, fs]) { n.setAttribute('y', (BASE - hh).toFixed(1)); n.setAttribute('height', hh.toFixed(1)); } });
  tl.to(mv, { v: 3.2, duration: 1.0, ease: 'power2.out', onUpdate: showM }, cue('n8:They') - 0.15);
  ctx.sfx('rise', cue('n8:They') - 0.15, { gain: 0.3 });
  const sure = keyPhrase(world, 'They were *sure*', { x: 800, y: 842, size: 96 });
  fx.in(tl, sure, cue('n8:They') - 0.1); fx.out(tl, sure, cue('n9:above') - 0.35);
  tl.to(mv, { v: 4.17, duration: 0.9, ease: 'power2.out', onUpdate: showM }, cue('n9:above') - 0.1);
  const above = headline(world, 'Above *4* / 5', { x: 800, y: 842, size: 110, width: 900 });
  fx.in(tl, above, cue('n9:above') - 0.12); ctx.sfx('ding', cue('n9:four'), { gain: 0.3 });
  lobe.lookTo(tl, cue('n9:confidence'), -1, 0.1); lobe.squint(tl, cue('n9:four') + 0.2, 0.7, 0.3);

  // ================================================================ n10: the same pattern after September 11
  const t10 = cue('n10') - 0.3;
  fx.out(tl, mt, t10, { dur: 0.3 }); fx.out(tl, above, t10);
  tl.to(lobe, { x: 1748, y: 862, scale: 0.52, duration: 0.8, ease: 'power3.inOut' }, t10);
  const same = keyPhrase(world, 'Same *pattern*', { x: 900, y: 470, size: 120 });
  fx.in(tl, same, cue('n10:same') - 0.15); fx.out(tl, same, cue('n10:September') - 0.4);
  lobe.lookTo(tl, cue('n10:same'), -1, -0.8);
  const dc2 = card(world, { x: 900, y: 450, w: 1140, h: 250, fill: C.ink3, rim: 'rgba(120,140,255,.35)' });
  headline(dc2, 'September 11, 2001', { x: 570, y: 128, size: 116, width: 1140 });
  fx.in(tl, dc2, cue('n10:September') - 0.2, { from: 0.9 }); ctx.sfx('pop', cue('n10:September') - 0.15, { gain: 0.35 });
  const tCh = cue('n10:Within') - 0.3;
  tl.to(dc2, { y: 150, scale: 0.52, duration: 0.8, ease: 'power3.inOut' }, tCh);
  // chart
  const ch = svgLayer(world);
  const AX0 = 330, AX1 = 1390, AY0 = 300, AY1 = 760, yOf = (v) => AY1 - (AY1 - AY0) * v;
  const axY = svg('path', { d: `M${AX0} ${AY0 - 20} L${AX0} ${AY1} L${AX1 + 20} ${AY1}`, fill: 'none', stroke: 'rgba(244,241,234,.45)', 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  const top = svg('line', { x1: AX0, y1: AY0, x2: AX1, y2: AY0, stroke: 'rgba(244,241,234,.12)', 'stroke-width': 3, 'stroke-dasharray': '10 12' });
  const MP = `M${AX0} ${yOf(1)} C${AX0 + 380} ${yOf(0.97)} ${AX0 + 640} ${yOf(0.66)} ${AX1} ${yOf(0.6)}`;
  const CP = `M${AX0} ${yOf(0.95)} C${AX0 + 380} ${yOf(0.94)} ${AX0 + 700} ${yOf(0.92)} ${AX1} ${yOf(0.91)}`;
  const mLine = svg('path', { d: MP, fill: 'none', stroke: C.sun, 'stroke-width': 10, 'stroke-linecap': 'round' });
  const cLine = svg('path', { d: CP, fill: 'none', stroke: C.cyan, 'stroke-width': 10, 'stroke-linecap': 'round' });
  const mDot = svg('circle', { cx: AX1, cy: yOf(0.6), r: 16, fill: C.sun });
  ch.append(top, axY, cLine, mLine, mDot);
  gsap.set(ch, { autoAlpha: 0 }); tl.to(ch, { autoAlpha: 1, duration: 0.2 }, tCh + 0.3);
  fx.draw(tl, axY, tCh + 0.3, 0.6);
  gsap.set(top, { autoAlpha: 0 }); tl.to(top, { autoAlpha: 1, duration: 0.4 }, tCh + 0.7);
  const xa = label(world, 'First report', { x: AX0 + 40, y: 816, size: 48, color: C.mute }), xb = label(world, 'A year', { x: AX1, y: 816, size: 48, color: C.mute });
  fx.in(tl, xa, tCh + 0.6); fx.in(tl, xb, cue('n10:year') - 0.1);
  // matches line falls as it is spoken
  gsap.set(mLine, { autoAlpha: 0 }); tl.set(mLine, { autoAlpha: 1 }, cue('n10:stories') - 0.3);
  fx.draw(tl, mLine, cue('n10:stories') - 0.3, cue('n10:sixty') - cue('n10:stories') + 0.3);
  const mLab = label(world, 'Matches first report', { x: 1560, y: yOf(0.6), size: 48, color: C.sun, weight: 700, width: 330, align: 'left' });
  fx.in(tl, mLab, cue('n10:matched') - 0.1);
  fx.in(tl, mDot, cue('n10:sixty') - 0.1, { from: 0.3, y: 0 });
  const p60 = headline(world, 'About *60%*', { x: AX1 - 160, y: yOf(0.6) + 96, size: 80, width: 520 });
  fx.in(tl, p60, cue('n10:about') - 0.1); ctx.sfx('ding', cue('n10:sixty'), { gain: 0.3 });
  // confidence stays high
  gsap.set(cLine, { autoAlpha: 0 }); tl.set(cLine, { autoAlpha: 1 }, cue('n10:Their') - 0.1);
  fx.draw(tl, cLine, cue('n10:Their') - 0.1, 1.2);
  const cLab = label(world, 'Confidence', { x: 1560, y: yOf(0.91), size: 48, color: C.cyan, weight: 700, width: 330, align: 'left' });
  fx.in(tl, cLab, cue('n10:confidence') - 0.1);
  lobe.lookTo(tl, cue('n10:stories'), -1, -0.2); lobe.lookTo(tl, cue('n10:sixty'), -0.6, -0.5); lobe.lookTo(tl, cue('n10:confidence'), -0.5, -1);

  // ================================================================ n11: sharp, and drifted
  const t11 = cue('n11') - 0.3;
  for (const n of [ch, xa, xb, mLab, p60, cLab, dc2]) fx.out(tl, n, t11, { dur: 0.28 });
  tl.to(lobe, { x: 1560, y: 470, scale: 0.95, duration: 0.8, ease: 'power3.inOut' }, t11);
  const mc = card(world, { x: 800, y: 430, w: 700, h: 640, fill: C.paper, rim: 'rgba(255,255,255,.9)', radius: 20, rotate: -2 });
  const ph = el('div', 'abs', { left: '40px', top: '40px', width: '620px', height: '470px', borderRadius: '10px', overflow: 'hidden', background: 'linear-gradient(180deg, #24306A 0%, #1A2352 70%)' }); mc.appendChild(ph);
  const ps = svg('svg', { width: 620, height: 470, viewBox: '0 0 620 470' }); ps.classList.add('abs'); ph.appendChild(ps);
  ps.appendChild(svg('rect', { x: 0, y: 340, width: 620, height: 130, fill: '#131A42' }));
  const ghostG = svg('g', {}); const pieceG = svg('g', {}); ps.append(ghostG, pieceG);
  const GH = { fill: 'none', stroke: 'rgba(244,241,234,.6)', 'stroke-width': 4, 'stroke-dasharray': '12 10' };
  const PIECES = [
    { at: [70, 50], to: [128, 78], r: 6, mk: (g) => g ? [svg('rect', { x: 0, y: 0, width: 150, height: 120, rx: 8, ...GH })] : [svg('rect', { x: 0, y: 0, width: 150, height: 120, rx: 8, fill: '#FFE38A' }), svg('rect', { x: 71, y: 0, width: 8, height: 120, fill: '#D9A514' }), svg('rect', { x: 0, y: 56, width: 150, height: 8, fill: '#D9A514' })] },
    { at: [470, 90], to: [420, 118], r: -8, mk: (g) => g ? [svg('path', { d: 'M20 0 L80 0 L100 60 L0 60 Z', ...GH })] : [svg('path', { d: 'M20 0 L80 0 L100 60 L0 60 Z', fill: C.sun }), svg('rect', { x: 46, y: 60, width: 8, height: 190, fill: '#CFC9BC' }), svg('rect', { x: 24, y: 246, width: 52, height: 10, rx: 5, fill: '#CFC9BC' })] },
    { at: [300, 210], to: [250, 196], r: 0, mk: (g) => g ? [svg('rect', { x: 0, y: 0, width: 160, height: 110, rx: 16, ...GH })] : [svg('rect', { x: 0, y: 0, width: 160, height: 110, rx: 16, fill: C.cyan }), svg('rect', { x: 14, y: 14, width: 108, height: 82, rx: 10, fill: '#0C1232' }), svg('circle', { cx: 140, cy: 34, r: 7, fill: '#1C9CC4' })] },
    { at: [270, 320], to: [222, 320], r: 0, mk: (g) => g ? [svg('rect', { x: 0, y: 0, width: 220, height: 24, rx: 6, ...GH })] : [svg('rect', { x: 0, y: 0, width: 220, height: 24, rx: 6, fill: '#CFC9BC' }), svg('rect', { x: 16, y: 24, width: 14, height: 90, fill: '#A9A294' }), svg('rect', { x: 190, y: 24, width: 14, height: 90, fill: '#A9A294' })] },
    { at: [60, 236], to: [118, 230], r: 0, mk: (g) => g ? [svg('path', { d: 'M18 196 C18 140 44 112 80 112 C116 112 142 140 142 196 Z M80 30 m-34 0 a34 34 0 1 0 68 0 a34 34 0 1 0 -68 0', ...GH })] : [svg('path', { d: 'M18 196 C18 140 44 112 80 112 C116 112 142 140 142 196 Z', fill: C.paper }), svg('circle', { cx: 80, cy: 64, r: 34, fill: C.paper })] },
  ];
  const pc = PIECES.map((P) => {
    const gg = svg('g', {}, P.mk(true)); ghostG.appendChild(gg); gsap.set(gg, { x: P.at[0], y: P.at[1], autoAlpha: 0 });
    const g = svg('g', {}, P.mk(false)); pieceG.appendChild(g); gsap.set(g, { x: P.at[0], y: P.at[1] }); return { g, gg, P };
  });
  // focus corners: the memory looks sharp
  const fc = svg('svg', { width: 700, height: 640, viewBox: '0 0 700 640' }); fc.classList.add('abs'); fc.style.overflow = 'visible'; mc.appendChild(fc);
  const corner = (x, y, sx, sy) => svg('path', { d: `M${x} ${y + sy * 54} L${x} ${y} L${x + sx * 54} ${y}`, fill: 'none', stroke: C.sun, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  const corners = [corner(22, 22, 1, 1), corner(678, 22, -1, 1), corner(22, 528, 1, -1), corner(678, 528, -1, -1)]; fc.append(...corners);
  fx.in(tl, mc, cue('n11:That') - 0.15, { from: 0.85 }); ctx.sfx('swish', cue('n11:That') - 0.15, { gain: 0.35 });
  lobe.lookTo(tl, cue('n11:That'), -1, -0.1);
  const notF = keyPhrase(world, 'Not *fiction*', { x: 800, y: 858, size: 96 });
  fx.in(tl, notF, cue('n11:fiction') - 0.15); fx.out(tl, notF, cue('n11:feel') - 0.3);
  gsap.set(corners, { autoAlpha: 0 });
  corners.forEach((c, i) => tl.fromTo(c, { autoAlpha: 0, scale: 1.5, svgOrigin: '350 275' }, { autoAlpha: 1, scale: 1, svgOrigin: '350 275', duration: 0.3, ease: 'back.out(2)', immediateRender: false }, cue('n11:sharp') - 0.15 + i * 0.04));
  ctx.sfx('tick', cue('n11:sharp') - 0.1, { gain: 0.4, pitch: 5 });
  // the contents drift, slowly, the whole time
  const tD0 = cue('n11:memories'), tD1 = cue('n11:drifted') + 0.2;
  pc.forEach(({ g, P }, i) => tl.to(g, { x: P.to[0], y: P.to[1], rotation: P.r, svgOrigin: undefined, transformOrigin: '50% 50%', duration: tD1 - tD0, ease: 'power1.inOut' }, tD0));
  pc.forEach(({ gg }, i) => tl.to(gg, { autoAlpha: 1, duration: 0.35 }, cue('n11:drifted') - 0.05 + i * 0.05));
  const sd = keyPhrase(world, 'Sharp. And *drifted.*', { x: 800, y: 858, size: 96 });
  gsap.set(sd, { autoAlpha: 1 }); gsap.set(sd.words, { autoAlpha: 0, y: 30 });
  tl.to(sd.words[0], { autoAlpha: 1, y: 0, duration: 0.3, ease: 'back.out(1.6)' }, cue('n11:sharp') - 0.1);
  tl.to(sd.words.slice(1), { autoAlpha: 1, y: 0, duration: 0.3, ease: 'back.out(1.6)', stagger: 0.12 }, cue('n11:still') - 0.1);
  ctx.sfx('drop', cue('n11:drifted'), { gain: 0.3 });
  lobe.squint(tl, cue('n11:drifted') + 0.1, 0.6, 0.3);

  // ================================================================ n12: back to the scene
  const t12 = cue('n12') - 0.3;
  fx.out(tl, mc, t12, { dur: 0.3 }); fx.out(tl, sd, t12);
  const th = card(world, { x: 760, y: 430, w: 760, h: 440, fill: '#070B1C', rim: 'rgba(120,140,255,.4)', radius: 38 });
  const ts = svg('svg', { width: 760, height: 440, viewBox: '0 0 760 440' }); ts.classList.add('abs'); th.appendChild(ts);
  ts.append(svg('rect', { x: 30, y: 300, width: 700, height: 90, rx: 18, fill: '#151C44' }), svg('rect', { x: 60, y: 342, width: 640, height: 6, rx: 3, fill: 'rgba(244,241,234,.18)' }));
  const car = (col, shade) => svg('g', {}, [svg('path', { d: 'M0 60 L0 34 C0 26 6 22 14 21 L46 18 L70 0 L124 0 L150 20 L176 24 C184 25 188 30 188 38 L188 60 Z', fill: col }),
    svg('path', { d: 'M76 8 L120 8 L138 24 L62 24 Z', fill: '#0C1232', opacity: 0.85 }), svg('rect', { x: 0, y: 46, width: 188, height: 14, fill: shade }),
    svg('circle', { cx: 44, cy: 62, r: 17, fill: '#05081A' }), svg('circle', { cx: 148, cy: 62, r: 17, fill: '#05081A' }), svg('circle', { cx: 44, cy: 62, r: 6, fill: '#8D94B8' }), svg('circle', { cx: 148, cy: 62, r: 6, fill: '#8D94B8' })]);
  const cA = car(C.cyan, '#1C9CC4'), cB = car(C.coral, '#C93A31'); ts.append(cA, cB);
  cA.setAttribute('transform', 'translate(150 252)'); cB.setAttribute('transform', 'translate(620 252) scale(-1 1)');
  ts.append(svg('circle', { cx: 380, cy: 160, r: 66, fill: 'rgba(244,241,234,.92)' }), svg('path', { d: 'M360 124 L360 196 L414 160 Z', fill: '#0A0F24' }));
  fx.in(tl, th, cue('n12:Which') - 0.1, { from: 0.8 }); ctx.sfx('swish', cue('n12:Which') - 0.1, { gain: 0.4 });
  tl.to(th, { scale: 1.03, duration: 3.5, ease: 'power1.inOut' }, cue('n12:scene'));
  lobe.lookTo(tl, cue('n12:Which'), -1, -0.2, 0.4); lobe.blink(tl, cue('n12:scene') - 0.2);
  const items = [['n12:The', 'The blue car', 400], ['n12:the', 'the stop sign', 960], ['n12:the#2', 'the crash', 1460]].map(([c, txt, x]) => {
    const n = headline(world, txt, { x, y: 830, size: 80, width: 600 }); fx.in(tl, n, cue(c) - 0.1, { dur: 0.32 }); ctx.sfx('tick', cue(c) - 0.05, { gain: 0.3 }); return n;
  });
  lobe.lookTo(tl, cue('n12:The'), -0.9, 0.8); lobe.lookTo(tl, cue('n12:the'), -0.6, 0.9); lobe.lookTo(tl, cue('n12:the#2'), -0.1, 0.9);

  // blinks through the chapter
  for (const b of [12.0, 16.9, 21.4, 27.3, 33.2, 40.9, 45.2, 51.6, 55.3, 60.6, 63.6]) lobe.blink(tl, b);
}
