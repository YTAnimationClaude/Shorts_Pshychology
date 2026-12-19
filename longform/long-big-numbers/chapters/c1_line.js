// Chapter 1 (Test 1 / 5): the hook, the open loop (one billion seconds), and the number line.
// Frame 0 = the thumbnail moment: the number line (lib/line.js) with a bobbing coral "?" pin over the middle,
// "You can't imagine a billion" top-left, Lobe small at bottom right squinting at the "?".
// h2: the question card (how old after 1,000,000,000 seconds?). l1-hold1: where does 1 million go?
// l3: the coral "where many put it" pin. l4: the sun pin drops on x 201.5. l5: a thousand equal steps, the zoom into
// the first step, 100 million at a tenth of the way. l6: well done; many coral pins to the right, one at the middle.
import { C, el, svg } from '/engine/js/core.js';
import { background, headline, label, keyPhrase, tag, card, Lobe, fx, svgLayer, rings, stageColors, stageProgress, canvas2d } from '/engine/js/kit.js';
import { LINE, X_MILLION, X_100M, numberLine, pin, askPin, bobPin, millionPin } from './lib/line.js';

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const calm = ctx.layer('calm', 5), world = ctx.layer('world', 10), top = ctx.layer('top', 14), ui = ctx.layer('ui', 20);
  for (const l of [calm, world, top, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const show = (n, at, d = 0.3) => tl.fromTo(n, { autoAlpha: 0 }, { autoAlpha: 1, duration: d, ease: 'none', immediateRender: false }, at);
  const hide = (n, at, d = 0.3) => tl.fromTo(n, { autoAlpha: 1 }, { autoAlpha: 0, duration: d, ease: 'none', immediateRender: false }, at);
  const H2 = cue('h2'), L1 = cue('l1'), L3 = cue('l3'), L4 = cue('l4'), L5 = cue('l5'), L6 = cue('l6');
  const HOLD = ctx.beat('hold1');

  // ------------------------------------------------------------ the still panel for the hold (no drifting motes)
  {
    const sc = stageColors(stageProgress(ctx, ctx.T0 + HOLD.s));
    const p = el('div', 'layer', { background: `radial-gradient(1500px 1000px at 50% 42%, ${sc.ink3} 0%, ${sc.ink2} 40%, ${sc.ink} 80%)` });
    p.appendChild(el('div', 'layer', { background: `radial-gradient(95% 95% at 50% 46%, transparent 52%, color-mix(in srgb, ${sc.ink0} 78%, transparent) 100%)` }));
    calm.appendChild(p); gsap.set(p, { autoAlpha: 0 }); show(p, HOLD.s - 0.6, 0.6); hide(p, HOLD.e, 0.6);
  }

  // ------------------------------------------------------------ the number line (frame 0: already complete)
  const line = numberLine(world);
  const ask = askPin(world); bobPin(ctx, ask, { amp: 9, speed: 2.1 });
  const lobe = Lobe(world, { x: 1700, y: 880, size: 170 }); lobe.idle(ctx, { amp: 5 }); lobe.look(-0.9, -0.5); lobe.lid(0.36);
  lobe.blink(tl, 1.9); lobe.surprise(tl, cue('h1:Nobody'), 0.5); lobe.squint(tl, cue('h1:squashes'), 0.9, 0.5);
  lobe.lookTo(tl, cue('h1:prove') - 0.1, -1, -0.8); lobe.blink(tl, cue('h1:five') + 0.4);

  const HX = 96 + 800, HY = 230;   // headline box: left edge at x 96
  const hd = (txt, a, b, size = 150) => { const h = headline(top, txt, { x: HX, y: HY, size, width: 1600, align: 'left' }); if (a != null) fx.words(tl, h, a, { stagger: 0.08 }); fx.out(tl, h, b); return h; };
  hd("You can't imagine\na *billion*", null, cue('h1:Nobody') - 0.3);
  hd('_Nobody_ can', cue('h1:Nobody') - 0.15, cue('h1:Your') - 0.25);
  const hC = hd('_Your_ _brain_\n*squashes* it', cue('h1:Your') - 0.15, cue('h1:prove') - 0.4);
  const sq = hC.words[2]; tl.to(sq, { scaleY: 0.5, transformOrigin: '50% 85%', duration: 0.22, ease: 'power2.out' }, cue('h1:squashes') + 0.1);
  tl.to(sq, { scaleY: 1, duration: 0.3, ease: 'back.out(2)' }, cue('h1:squashes') + 0.75);
  ctx.sfx('wipe', cue('h1:squashes') + 0.08, { gain: 0.35 });
  hd("I'll prove it\non _your_ brain", cue('h1:prove') - 0.2, H2 - 0.35);
  const pips = [];
  for (let i = 0; i < 5; i++) {
    const p = el('div', 'abs', { left: 106 + i * 84 + 'px', top: '412px', width: '54px', height: '54px', borderRadius: '50%', background: C.sun, boxShadow: '0 8px 14px rgba(2,4,14,.45)' });
    top.appendChild(p); pips.push(p); fx.in(tl, p, cue('h1:five') - 0.12 + i * 0.09, { dur: 0.3 }); fx.out(tl, p, H2 - 0.35);
    ctx.sfx('pop', cue('h1:five') - 0.1 + i * 0.09, { pitch: i * 2, gain: 0.4 });
  }
  // the line slides down and out for the open loop
  tl.to(line.root, { y: 240, autoAlpha: 0, duration: 0.45, ease: 'power3.in' }, H2 - 0.4);
  tl.to(ask, { y: '+=240', autoAlpha: 0, duration: 0.45, ease: 'power3.in' }, H2 - 0.4);
  fx.out(tl, lobe, H2 - 0.35);
  ctx.sfx('whoosh', H2 - 0.4, { gain: 0.4 });

  // ------------------------------------------------------------ h2: the open loop
  const k1 = keyPhrase(top, 'One guess to *keep*', { x: 960, y: 250, size: 104 });
  fx.in(tl, k1, cue('h2:one') - 0.15); fx.out(tl, k1, cue('h2:How') - 0.3);
  const q = headline(top, 'How old after\n*1,000,000,000* seconds?', { x: 960, y: 250, size: 116, width: 1700 });
  fx.words(tl, q, cue('h2:How') - 0.15, { stagger: 0.07 }); fx.out(tl, q, L1 - 0.35);
  ctx.sfx('swish', cue('h2:How') - 0.15, { gain: 0.4 });
  // hourglass card (left)
  const hg = card(world, { x: 560, y: 690, w: 380, h: 330, fill: C.ink3, rim: 'rgba(120,140,255,.35)', rotate: -2 });
  const hs = svgLayer(hg, { w: 380, h: 330 });
  const glass = 'M120 50 L260 50 L260 62 C260 120 205 140 205 165 C205 190 260 210 260 268 L260 280 L120 280 L120 268 C120 210 175 190 175 165 C175 140 120 120 120 62 Z';
  hs.appendChild(svg('path', { d: glass, fill: 'rgba(163,239,255,.16)', transform: 'translate(8 10)' }));
  hs.appendChild(svg('path', { d: glass, fill: 'rgba(163,239,255,.22)' }));
  const sandTop = svg('path', { d: 'M134 80 L246 80 C240 120 200 140 190 160 C180 140 140 120 134 80 Z', fill: C.sun });
  const sandBot = svg('path', { d: 'M136 266 L244 266 C238 236 214 216 190 210 C166 216 142 236 136 266 Z', fill: C.sun });
  const stream = svg('rect', { x: 187, y: 160, width: 6, height: 100, fill: C.sun });
  hs.append(sandTop, sandBot, stream);
  hs.appendChild(svg('rect', { x: 100, y: 30, width: 180, height: 26, rx: 10, fill: C.cyan }));
  hs.appendChild(svg('rect', { x: 100, y: 274, width: 180, height: 26, rx: 10, fill: '#1C9CC4' }));
  gsap.set(sandTop, { transformOrigin: '50% 100%' }); gsap.set(sandBot, { transformOrigin: '50% 100%', scaleY: 0.25 });
  fx.in(tl, hg, cue('h2:person') - 0.15); fx.out(tl, hg, L1 - 0.35);
  tl.fromTo(sandTop, { scaleY: 1 }, { scaleY: 0.3, duration: L1 - cue('h2:person'), ease: 'none', immediateRender: false }, cue('h2:person'));
  tl.fromTo(sandBot, { scaleY: 0.25 }, { scaleY: 1, duration: L1 - cue('h2:person'), ease: 'none', immediateRender: false }, cue('h2:person'));
  // the answer blank (right): "____ YEARS"
  const ac = card(world, { x: 1300, y: 640, w: 640, h: 230, fill: C.ink3, rim: 'rgba(120,140,255,.35)', rotate: 2 });
  const as = svgLayer(ac, { w: 640, h: 230 });
  as.appendChild(svg('rect', { x: 50, y: 150, width: 250, height: 8, rx: 4, fill: C.sun }));
  ac.appendChild(el('div', 't-display abs', { left: '330px', top: '62px', fontSize: '104px', color: C.paper }, 'years'));
  const scrib = svg('path', { d: 'M70 125 C90 70 110 70 120 120 C130 60 160 60 165 118 C180 70 205 70 215 120 C228 80 250 76 270 112', fill: 'none', stroke: C.paper, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  as.appendChild(scrib); gsap.set(scrib, { autoAlpha: 0 });
  fx.in(tl, ac, cue('h2:Pick') - 0.15); fx.out(tl, ac, L1 - 0.35); ctx.sfx('pop', cue('h2:Pick') - 0.1, { gain: 0.4 });
  // coral pen that writes on "Write it down"
  const penL = svgLayer(world);
  const pen = svg('g', {}, [
    svg('rect', { x: -10, y: -16, width: 230, height: 32, rx: 16, fill: 'rgba(2,4,14,.35)', transform: 'translate(10 14)' }),
    svg('rect', { x: -10, y: -16, width: 230, height: 32, rx: 16, fill: C.coral }),
    svg('rect', { x: -10, y: 0, width: 230, height: 16, rx: 8, fill: '#C93A31' }),
    svg('path', { d: 'M-10 -16 L-52 0 L-10 16 Z', fill: C.paper }),
    svg('path', { d: 'M-40 -4 L-52 0 L-40 4 Z', fill: C.ink }),
  ]);
  penL.appendChild(pen);
  const penSt = { p: 0, a: 0 };
  const penPos = () => {
    const x = 1060 + penSt.p * 210, y = 660 + 18 * Math.sin(penSt.p * 28);
    pen.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(-62)`); pen.style.opacity = penSt.a;
  };
  penPos();
  tl.to(penSt, { a: 1, duration: 0.2, onUpdate: penPos }, cue('h2:Write') - 0.25);
  tl.to(penSt, { p: 1, duration: 0.8, ease: 'none', onUpdate: penPos }, cue('h2:Write'));
  tl.to(scrib, { autoAlpha: 1, duration: 0.01 }, cue('h2:Write')); fx.draw(tl, scrib, cue('h2:Write'), 0.8);
  tl.to(penSt, { a: 0, duration: 0.25, onUpdate: penPos }, cue('h2:hold') - 0.1);
  ctx.sfx('swish', cue('h2:Write'), { gain: 0.3 });
  const wl = label(world, 'WRITE IT DOWN', { x: 1300, y: 830, size: 52, color: C.cyan });
  fx.in(tl, wl, cue('h2:Write') - 0.1); fx.out(tl, wl, cue('h2:hold') - 0.25);
  const hl = label(world, 'OR HOLD ON TO IT', { x: 1300, y: 830, size: 52, color: C.cyan });
  fx.in(tl, hl, cue('h2:hold') - 0.1); fx.out(tl, hl, cue('h2:answer') - 0.35);
  // bookmark ribbon: ANSWER: AT THE END
  const bm = el('div', 't-body', { fontSize: '50px', fontWeight: 800, color: C.ink, background: C.cyan, padding: '10px 70px 10px 34px', whiteSpace: 'nowrap',
    clipPath: 'polygon(0 0, 100% 0, calc(100% - 34px) 50%, 100% 100%, 0 100%)', boxShadow: '0 10px 20px rgba(2,4,14,.4)' }, 'ANSWER: AT THE END');
  top.appendChild(bm); gsap.set(bm, { position: 'absolute', left: 0, top: 0, x: 1300, y: 830, xPercent: -50, yPercent: -50 });
  fx.in(tl, bm, cue('h2:answer') - 0.15); fx.out(tl, bm, L1 - 0.35); ctx.sfx('pop', cue('h2:end') - 0.1, { gain: 0.45, pitch: 3 });

  // ------------------------------------------------------------ l1: test one, the line
  const t1 = tag(ui, 'Test 1 / 5'); gsap.set(t1, { autoAlpha: 0 });
  show(t1, L1 + 0.1, 0.4); hide(t1, HOLD.s - 0.5); show(t1, L3);
  const kt = keyPhrase(top, 'Test *one*', { x: 960, y: 260, size: 120 });
  fx.in(tl, kt, L1 + 0.1); fx.out(tl, kt, cue("l1:Here's") - 0.25); ctx.sfx('whoosh', L1 - 0.1, { gain: 0.35 });
  tl.set(line.root, { y: 0 }, L1 - 0.3);
  tl.set([line.labL, line.labR], { autoAlpha: 0 }, L1 - 0.3);
  tl.fromTo(line.root, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, immediateRender: false }, cue("l1:Here's") - 0.2);
  tl.fromTo(line.sv, { clipPath: 'inset(0px 100% 0px 0px)' }, { clipPath: 'inset(0px 0% 0px 0px)', duration: 0.7, ease: 'power3.inOut', immediateRender: false }, cue("l1:Here's") - 0.2);
  ctx.sfx('swish', cue("l1:Here's") - 0.1, { gain: 0.4 });
  fx.in(tl, line.labL, cue('l1:thousand') - 0.2); ctx.sfx('pop', cue('l1:thousand') - 0.15, { gain: 0.45 });
  fx.in(tl, line.labR, cue('l1:billion') - 0.2); ctx.sfx('pop', cue('l1:billion') - 0.15, { gain: 0.45, pitch: 3 });
  const lt = label(top, 'LEFT END', { x: 200, y: 470, size: 48, color: 'rgba(244,241,234,.7)' }); gsap.set(lt, { x: 96, xPercent: 0 });
  fx.in(tl, lt, cue('l1:left') - 0.15); fx.out(tl, lt, cue('l2') - 0.3);
  const rt = label(top, 'RIGHT END', { x: 1720, y: 470, size: 48, color: 'rgba(244,241,234,.7)' });
  fx.in(tl, rt, cue('l1:right') - 0.15); fx.out(tl, rt, cue('l2') - 0.3);

  // ------------------------------------------------------------ l2 -> hold1: where is 1 million?
  const wq = headline(top, 'Where is *1* *million*?', { x: 960, y: 300, size: 120, width: 1600 });
  fx.words(tl, wq, cue('l2:Where') - 0.15, { stagger: 0.07 }); fx.out(tl, wq, L3 - 0.1);
  ctx.sfx('swish', cue('l2:Where') - 0.15, { gain: 0.35 });
  const pt = label(top, 'POINT AT THE SCREEN', { x: 960, y: 760, size: 52, color: C.cyan });
  fx.in(tl, pt, cue('l2:Point') - 0.1); fx.out(tl, pt, HOLD.s - 0.3);
  const pb = el('div', 'abs', { left: '760px', top: '1004px', width: '400px', height: '6px', borderRadius: '3px', background: 'rgba(244,241,234,.12)' });
  const pf = el('div', 'abs', { left: 0, top: 0, width: '400px', height: '6px', borderRadius: '3px', background: 'rgba(255,210,63,.55)', transformOrigin: '0 50%' });
  pb.appendChild(pf); ui.appendChild(pb); gsap.set(pb, { autoAlpha: 0 }); gsap.set(pf, { scaleX: 0 });
  show(pb, HOLD.s - 0.3); tl.to(pf, { scaleX: 1, duration: HOLD.e - HOLD.s, ease: 'none' }, HOLD.s); hide(pb, HOLD.e + 0.05);

  // ------------------------------------------------------------ l3: where many put it (coral pin at the middle)
  const many = pin(world, { x: 960, color: C.coral, shade: '#FF8F85', size: 70 });
  gsap.set(many, { autoAlpha: 0 });
  tl.fromTo(many, { autoAlpha: 0, x: 1420 - 35 }, { autoAlpha: 1, x: 1420 - 35, duration: 0.25, immediateRender: false }, cue('l3:Got') - 0.05);
  tl.to(many, { x: 960 - 35, duration: 1.0, ease: 'power3.inOut' }, cue("l3:Here's") - 0.2);
  ctx.sfx('swish', cue("l3:Here's") - 0.1, { gain: 0.35 });
  const wm = label(world, 'WHERE MANY PUT IT', { x: 960, y: 400, size: 52, color: C.coral });
  fx.in(tl, wm, cue('l3:really') - 0.1); fx.out(tl, wm, L5 - 0.3); fx.out(tl, many, L5 - 0.3);
  ctx.sfx('rise', cue('l3:goes'), { gain: 0.3 });

  // ------------------------------------------------------------ l4: the sun pin drops onto x 201.5
  const mp = millionPin(world, { labelX: 400, labelY: 400 });
  const mpLead = mp.leader.parentNode;
  gsap.set([mp.label, mpLead], { autoAlpha: 0 });
  gsap.set(mp.pin, { autoAlpha: 0 });
  const PY = mp.pin.baseY;
  tl.fromTo(mp.pin, { autoAlpha: 1, y: PY - 420 }, { autoAlpha: 1, y: PY, duration: 0.55, ease: 'bounce.out', immediateRender: false }, cue('l4:right') - 0.35);
  ctx.sfx('drop', cue('l4:right') - 0.1, { gain: 0.5 }); ctx.sfx('ding', cue('l4:here'), { gain: 0.45 });
  tl.to(mpLead, { autoAlpha: 1, duration: 0.01 }, cue('l4:here') - 0.1); fx.draw(tl, mp.leader, cue('l4:here') - 0.1, 0.35);
  fx.in(tl, mp.label, cue('l4:here') + 0.1);
  const rr = svgLayer(world); const ringL = rings(rr, [[X_MILLION, LINE.y]], { color: C.sun, width: 6 });
  fx.rings(tl, ringL, cue('l4:touching') - 0.1, { r2: 90, dur: 0.7 }); fx.rings(tl, ringL, cue('l4:left') - 0.05, { r2: 90, dur: 0.7 });
  const pct = label(world, '0.1% OF THE WAY', { x: 96, y: 740, size: 56, color: C.cyan }); gsap.set(pct, { xPercent: 0 });
  fx.in(tl, pct, cue('l4:tenth') - 0.15); fx.out(tl, pct, L5 - 0.3);
  ctx.sfx('pop', cue('l4:tenth') - 0.1, { gain: 0.4 });

  // ------------------------------------------------------------ l5: a thousand equal steps, the zoom, 100 million
  const kb = headline(top, '1 billion = *1,000* millions', { x: 960, y: 250, size: 100, width: 1700 });
  fx.words(tl, kb, cue('l5:billion') - 0.2, { stagger: 0.07 }); fx.out(tl, kb, cue('l5:Everything') - 0.3);
  // 1,000 fine ticks drawn across the bar (canvas, pure function of t)
  const tk = el('div', 'layer'); world.appendChild(tk); const { g } = canvas2d(tk);
  const T0 = cue('l5:thousand#2') - 0.1, T1 = cue('l5:steps') + 0.2, TOUT = cue('l5:Everything') - 0.2;
  ctx.onFrame((t) => {
    g.clearRect(0, 0, 1920, 1080);
    if (t < T0 || t > TOUT + 0.4) return;
    const p = Math.min(1, (t - T0) / (T1 - T0)), a = t > TOUT ? Math.max(0, 1 - (t - TOUT) / 0.4) : 1;
    const n = Math.floor(p * 1000);
    g.globalAlpha = a;
    for (let i = 0; i <= n; i++) {
      const x = LINE.x0 + i * 1.52, big = i % 100 === 0;
      g.fillStyle = big ? 'rgba(61,220,255,.95)' : 'rgba(10,15,36,.55)';
      if (big) g.fillRect(x - 1.5, LINE.y - 30, 3, 60); else g.fillRect(x - 0.4, LINE.y - 7, 0.8, 14);
    }
    g.globalAlpha = 1;
  });
  const steps = label(world, '1,000 EQUAL STEPS', { x: 1100, y: 470, size: 52, color: C.cyan });
  fx.in(tl, steps, cue('l5:equal') - 0.15); fx.out(tl, steps, TOUT);
  ctx.sfx('rise', T0, { gain: 0.25 });
  // the first step lights up, then the zoom
  const zz = svgLayer(world);
  const sliver = svg('rect', { x: LINE.x0 - 2, y: LINE.y - 18, width: 8, height: 36, rx: 3, fill: C.sun });
  const vL = svg('line', { x1: LINE.x0, y1: LINE.y + 20, x2: LINE.x0, y2: 790, stroke: C.cyan, 'stroke-width': 3, opacity: 0.8 });
  const vR = svg('line', { x1: LINE.x0 + 4, y1: LINE.y + 20, x2: LINE.x1, y2: 790, stroke: C.cyan, 'stroke-width': 3, opacity: 0.8 });
  const zb = svg('rect', { x: LINE.x0, y: 793, width: LINE.L, height: 14, rx: 7, fill: 'rgba(244,241,234,.86)' });
  const zf = svg('rect', { x: LINE.x0, y: 793, width: LINE.L, height: 14, rx: 7, fill: C.sun });
  zz.append(vL, vR, zb, zf);
  const zl = label(world, '1,000', { x: LINE.x0, y: 870, size: 52, color: C.cyan });
  const zr = label(world, '1,000,000', { x: 1790, y: 870, size: 52, color: C.cyan }); gsap.set(zr, { xPercent: -100 });
  const first = label(world, 'THE FIRST STEP', { x: 600, y: 735, size: 52, color: C.sun });
  for (const n of [sliver, vL, vR, zb, zf, zl, zr, first]) gsap.set(n, { autoAlpha: 0 });
  gsap.set(zf, { scaleX: 0, svgOrigin: '200 800' });
  const Z = cue('l5:one') - 0.1, ZOUT = cue('l5:Even') - 0.3;
  tl.to(sliver, { autoAlpha: 1, duration: 0.2 }, Z); fx.rings(tl, ringL, Z, { r2: 90, dur: 0.7 });
  tl.to(line.labL, { autoAlpha: 0, duration: 0.2 }, cue('l5:first') - 0.3);
  for (const n of [vL, vR]) { tl.to(n, { autoAlpha: 1, duration: 0.01 }, cue('l5:first') - 0.2); fx.draw(tl, n, cue('l5:first') - 0.2, 0.45); }
  tl.to(zb, { autoAlpha: 1, duration: 0.3 }, cue('l5:first') + 0.15);
  fx.in(tl, zl, cue('l5:step') - 0.1); fx.in(tl, zr, cue('l5:step') + 0.0); fx.in(tl, first, cue('l5:first') + 0.1);
  ctx.sfx('whoosh', cue('l5:first') - 0.2, { gain: 0.4 });
  tl.to(zf, { autoAlpha: 1, duration: 0.01 }, cue('l5:from') - 0.05);
  tl.to(zf, { scaleX: 1, duration: cue('l5:fits') - cue('l5:from') + 0.2, ease: 'power1.inOut' }, cue('l5:from'));
  ctx.sfx('rise', cue('l5:from'), { gain: 0.25 });
  const sl = keyPhrase(top, 'One thin *sliver*', { x: 960, y: 250, size: 110 });
  fx.in(tl, sl, cue('l5:fits') - 0.15); fx.out(tl, sl, ZOUT);
  tl.to(sliver, { attr: { width: 14, x: LINE.x0 - 5 }, duration: 0.2, yoyo: true, repeat: 1 }, cue('l5:sliver') - 0.05);
  for (const n of [vL, vR, zb, zf, zl, zr, first]) fx.out(tl, n, ZOUT);
  tl.to(sliver, { autoAlpha: 0, duration: 0.25 }, ZOUT);
  tl.to(line.labL, { autoAlpha: 1, duration: 0.3 }, ZOUT + 0.1);
  // 100 million: a paper tick at x 351.8, a cyan tenth of the bar
  const hm = svgLayer(world);
  const tenth = svg('rect', { x: LINE.x0, y: LINE.y - 7, width: X_100M - LINE.x0, height: 14, rx: 7, fill: C.cyan });
  const htk = svg('line', { x1: X_100M, y1: LINE.y - 24, x2: X_100M, y2: 684, stroke: C.paper, 'stroke-width': 5, 'stroke-linecap': 'round' });
  hm.append(tenth, htk);
  const hml = label(world, '100 MILLION', { x: X_100M - 40, y: 712, size: 52, color: C.paper }); gsap.set(hml, { xPercent: 0 });
  const tl10 = label(world, '1/10 OF THE WAY', { x: X_100M - 40, y: 790, size: 52, color: C.cyan }); gsap.set(tl10, { xPercent: 0 });
  for (const n of [tenth, htk]) gsap.set(n, { autoAlpha: 0 });
  tl.to(htk, { autoAlpha: 1, duration: 0.01 }, cue('l5:hundred') - 0.2); fx.draw(tl, htk, cue('l5:hundred') - 0.2, 0.3);
  fx.in(tl, hml, cue('l5:million#3') - 0.15); ctx.sfx('pop', cue('l5:hundred') - 0.1, { gain: 0.45 });
  gsap.set(tenth, { svgOrigin: '200 560', scaleX: 0 });
  tl.to(tenth, { autoAlpha: 1, duration: 0.01 }, cue('l5:tenth') - 0.25);
  tl.to(tenth, { scaleX: 1, duration: 0.5, ease: 'power3.out' }, cue('l5:tenth') - 0.25);
  fx.in(tl, tl10, cue('l5:tenth') - 0.1);
  for (const n of [tenth, htk, hml, tl10]) fx.out(tl, n, L6 - 0.3);

  // ------------------------------------------------------------ l6: well done; many point further right
  const chk = svgLayer(world);
  const ck = svg('g', {}, [svg('circle', { cx: 650, cy: 400, r: 44, fill: C.mint }), svg('path', { d: 'M628 401 L644 418 L674 384', fill: 'none', stroke: C.ink, 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })]);
  chk.appendChild(ck); gsap.set(ck, { autoAlpha: 0, transformOrigin: '650px 400px' });
  tl.fromTo(ck, { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(2.4)', immediateRender: false }, cue('l6:well') - 0.1);
  ctx.sfx('ding', cue('l6:done'), { gain: 0.45 });
  const wd = keyPhrase(top, 'Well *done*', { x: 960, y: 250, size: 110 });
  fx.in(tl, wd, cue('l6:well') - 0.1); fx.out(tl, wd, cue('l6:math') - 0.35);
  const mt = keyPhrase(top, 'Math, not _feeling_', { x: 960, y: 250, size: 110 });
  fx.in(tl, mt, cue('l6:math') - 0.15); fx.out(tl, mt, cue('l6:many') - 0.3);
  const mk = keyPhrase(top, '_Many_ point further right', { x: 960, y: 250, size: 100 });
  fx.in(tl, mk, cue('l6:many') - 0.1); fx.out(tl, mk, cue('l6:Some') - 0.25);
  const mid = keyPhrase(top, 'Some: the *middle*', { x: 960, y: 250, size: 110 });
  fx.in(tl, mid, cue('l6:Some') - 0.1);
  const RX = [1090, 1230, 1330, 1470, 1590, 1170, 1400];
  RX.forEach((x, i) => {
    const p = pin(world, { x, color: C.coral, size: 56 }); gsap.set(p, { autoAlpha: 0 });
    const at = cue('l6:point') - 0.1 + i * 0.13;
    tl.fromTo(p, { autoAlpha: 0, y: p.baseY - 200 }, { autoAlpha: 0.55, y: p.baseY, duration: 0.4, ease: 'bounce.out', immediateRender: false }, at);
    ctx.sfx('tick', at + 0.3, { gain: 0.25, pitch: i });
  });
  const midPin = pin(world, { x: 960, color: C.coral, shade: '#FF8F85', size: 80 }); gsap.set(midPin, { autoAlpha: 0 });
  tl.fromTo(midPin, { autoAlpha: 0, y: midPin.baseY - 260 }, { autoAlpha: 1, y: midPin.baseY, duration: 0.5, ease: 'bounce.out', immediateRender: false }, cue('l6:right#2') - 0.25);
  ctx.sfx('thud', cue('l6:middle') - 0.1, { gain: 0.45 });
  const lobe2 = Lobe(world, { x: 1700, y: 880, size: 170 }); lobe2.idle(ctx, { amp: 5, phase: 1 }); lobe2.look(-0.6, -0.7);
  fx.in(tl, lobe2, cue('l6:But') - 0.1); lobe2.surprise(tl, cue('l6:further'), 0.5); lobe2.lookTo(tl, cue('l6:Some') , -1, -0.6); lobe2.blink(tl, cue('l6:middle') + 0.3);
}
