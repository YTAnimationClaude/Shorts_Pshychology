// Chapter 2: why the blobs are hard, and why one look fixes them. Diagrams, Lobe present throughout.
// w1 Mooney (1950s, picture B small, children and adults). w2 an eye fed light/dark patches; a sphere on a floor in
// colour, then two-tone: shadow edge and object edge look the same; the real outline breaks, the shadow draws a fake one.
// w3 two-way traffic (signals up, guesses down). w4 relay station: 1 input in 10 from the eyes. w5 a better guess;
// a single cell, BEFORE / AFTER spike trains. w5b bars 13% / 87%, brain areas linking. w6 about half, 1 week.
// w7 five people, a fading memory, an eye that still sees, 5 months+. w7b phone line, face in a crowd. w8 an ear, "?".
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, place, headline, label, keyPhrase, card, Lobe, fx, figure, canvas2d, svgLayer, arrow } from '/engine/js/kit.js';
import { drawTwoTone, drawColour } from './lib/twotone.js';

const SHADE = '#CFC9BC';
const TAU = Math.PI * 2;

// ---------------------------------------------------------------- helpers
function icon(parent, w, h, kids, x, y) {
  const s = svg('svg', { width: w, height: h, viewBox: `0 0 ${w} ${h}` }); s.style.overflow = 'visible';
  for (const k of kids) s.appendChild(k); parent.appendChild(s); place(s, x, y); return s;
}
const shadowE = (cx, cy, rx) => svg('ellipse', { cx, cy, rx, ry: rx * 0.12, fill: 'rgba(3,5,16,.45)' });
function eye(parent, x, y, s = 1) {
  return icon(parent, 280, 190, [
    shadowE(140, 182, 100),
    svg('path', { d: 'M10 85 Q140 -40 270 85 Q140 210 10 85 Z', fill: C.paper }),
    svg('path', { d: 'M40 120 Q140 190 240 120 Q140 170 40 120 Z', fill: SHADE }),
    svg('circle', { cx: 140, cy: 85, r: 52, fill: '#1C9CC4' }),
    svg('circle', { cx: 140, cy: 85, r: 26, fill: C.ink }),
    svg('circle', { cx: 156, cy: 70, r: 10, fill: C.paper }),
  ], x, y);
}
function ear(parent, x, y) {
  return icon(parent, 260, 300, [
    shadowE(110, 292, 80),
    svg('path', { d: 'M52 130 C40 40 210 10 214 126 C216 186 168 196 154 238 C144 272 102 284 84 258 C70 238 64 200 52 130 Z', fill: C.paper }),
    svg('path', { d: 'M92 132 C90 80 170 70 172 124 C174 160 140 164 132 196 C126 214 110 216 104 200 C98 184 112 172 120 160 C130 146 132 120 116 116 C104 114 96 124 92 132 Z', fill: SHADE }),
    svg('path', { d: 'M150 236 C142 266 104 278 88 256', fill: 'none', stroke: SHADE, 'stroke-width': 8, 'stroke-linecap': 'round' }),
    svg('path', { d: 'M228 80 Q252 130 228 180', fill: 'none', stroke: C.sun, 'stroke-width': 12, 'stroke-linecap': 'round' }),
    svg('path', { d: 'M250 50 Q290 130 250 210', fill: 'none', stroke: C.sun, 'stroke-width': 12, 'stroke-linecap': 'round', opacity: 0.6 }),
  ], x, y);
}
function phone(parent, x, y) {
  return icon(parent, 200, 320, [
    shadowE(100, 314, 80),
    svg('rect', { x: 20, y: 0, width: 160, height: 300, rx: 30, fill: C.paper }),
    svg('rect', { x: 34, y: 34, width: 132, height: 210, rx: 12, fill: C.ink3 }),
    svg('rect', { x: 76, y: 14, width: 48, height: 9, rx: 4.5, fill: SHADE }),
    svg('circle', { cx: 100, cy: 272, r: 13, fill: SHADE }),
  ], x, y);
}
// picture card: 760 px picture on a 6 px paper-shade rim, scaled
function picCard(parent, name, mode, x, y, scale) {
  const n = el('div', '', { width: '772px', height: '772px', borderRadius: '22px', background: SHADE, overflow: 'hidden', boxShadow: '0 34px 60px rgba(2,4,14,.5), 0 6px 0 rgba(2,4,14,.35)' });
  const cv = document.createElement('canvas'); cv.width = 760; cv.height = 760; Object.assign(cv.style, { position: 'absolute', left: '6px', top: '6px', borderRadius: '16px' });
  n.appendChild(cv); parent.appendChild(n); place(n, x, y, { scale });
  (mode === 'two' ? drawTwoTone : drawColour)(cv.getContext('2d'), name, { x: 0, y: 0, size: 760 });
  return n;
}
const boxNode = (parent, text, x, y, w, h, color) => {
  const n = el('div', 't-mono', { width: w + 'px', height: h + 'px', borderRadius: '28px', background: C.ink3, boxShadow: `inset 0 0 0 5px ${color}, 0 24px 40px rgba(2,4,14,.45)`, color, fontSize: '50px', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', lineHeight: 1.05, letterSpacing: '.04em' }, text);
  parent.appendChild(n); place(n, x, y); return n;
};

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const world = ctx.layer('world', 10), front = ctx.layer('front', 15);
  for (const l of [world, front]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const beatE = (id) => ctx.beat(id).e;
  const W1 = cue('w1'), W2 = cue('w2'), W3 = cue('w3'), W4 = cue('w4'), W5 = cue('w5'), W5B = cue('w5b'), W6 = cue('w6'), W7 = cue('w7'), W7B = cue('w7b'), W8 = cue('w8');
  void W1; void beatE;

  // shared canvas (patch traffic, spike trains, waveforms) under the svg diagrams
  const { g } = canvas2d(world);
  const diag = svgLayer(world);

  // Lobe (one instance, moved between diagrams); size 260 = scale 1
  const lobe = Lobe(front, { x: 1650, y: 470, size: 260 }); lobe.idle(ctx, { amp: 8 }); lobe.look(-0.9, 0);
  const LS = (size) => size / 260;
  const lobeTo = (at, x, y, size, dur = 0.7) => tl.to(lobe, { x, y, scale: LS(size), duration: dur, ease: 'power3.inOut' }, at);
  fx.in(tl, lobe, 0.15); ctx.sfx('pop', 0.15, { gain: 0.35 });

  // ============================================================ w1: Mooney, 1950s
  const bCard = picCard(world, 'B', 'two', 540, 470, 0.5);
  fx.in(tl, bCard, cue('w1:Pictures') - 0.25); ctx.sfx('swish', cue('w1:Pictures') - 0.25, { gain: 0.4 });
  const y1950 = headline(world, '*1950s*', { x: 1110, y: 250, size: 150, width: 700 });
  y1950.style.textTransform = 'none';
  fx.in(tl, y1950, cue('w1:nineteen') - 0.15); ctx.sfx('pop', cue('w1:nineteen') - 0.1, { gain: 0.4 });
  const moon = label(world, 'CRAIG MOONEY', { x: 1110, y: 400, size: 56, color: C.cyan, cls: 't-mono' });
  fx.in(tl, moon, cue('w1:Craig') - 0.15);
  fx.pulse(tl, bCard, cue('w1:black') - 0.05, { scale: 0.53 });
  const kids = [930, 1030].map((x) => figure(world, { x, y: 675, size: 100 }));
  const adults = [1190, 1330].map((x) => figure(world, { x, y: 645, size: 160 }));
  kids.forEach((f, i) => fx.in(tl, f, cue('w1:children') - 0.15 + i * 0.08, { dur: 0.3 }));
  adults.forEach((f, i) => fx.in(tl, f, cue('w1:adults') - 0.15 + i * 0.08, { dur: 0.3 }));
  ctx.sfx('pop', cue('w1:children') - 0.1, { gain: 0.3, pitch: 5 }); ctx.sfx('pop', cue('w1:adults') - 0.1, { gain: 0.3 });
  lobe.lookTo(tl, 0.3, -1, 0); lobe.blink(tl, 3.6); lobe.lookTo(tl, cue('w1:children') - 0.2, -0.6, 0.6); lobe.blink(tl, cue('w1:see'));
  for (const n of [bCard, y1950, moon, ...kids, ...adults]) fx.out(tl, n, W2 - 0.35);

  // ============================================================ traffic canvas state (w2a, w3)
  const EYE = { x: 560, y: 520 }, LOBE = { x: 1450, y: 500 };
  const T = { patch: 0, up: 0, down: 0, rate: 1 };
  const prand = ctx.rng('patches'); const patches = Array.from({ length: 14 }, (_, i) => ({ o: i / 14 + prand() * 0.04, dy: (prand() - 0.5) * 120, s: 34 + prand() * 30, dark: i % 2 === 0, r: (prand() - 0.5) * 0.6 }));
  const lane = (t, x0, x1, y, n, color, alpha, speed, phase) => {
    for (let i = 0; i < n; i++) {
      const u = (((t * speed + i / n + phase) % 1) + 1) % 1, x = x0 + (x1 - x0) * u;
      const a = alpha * clamp(u * 6) * clamp((1 - u) * 6);
      g.globalAlpha = a; g.fillStyle = color; g.beginPath(); g.arc(x, y + Math.sin(u * 7 + i) * 6, 13, 0, TAU); g.fill();
    }
  };
  ctx.onFrame((t) => {
    g.clearRect(0, 0, 1920, 1080);
    if (T.patch > 0.002) {
      for (const p of patches) {
        const u = (((t * 0.32 + p.o) % 1) + 1) % 1, x = 120 + (EYE.x - 150 - 120) * u, y = EYE.y + p.dy * (1 - u);
        const a = T.patch * clamp(u * 5) * clamp((1 - u) * 5), sz = p.s * (1 - 0.5 * u);
        g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(p.r); g.fillStyle = p.dark ? '#070B1C' : C.paper;
        if (p.dark) { g.strokeStyle = 'rgba(244,241,234,.35)'; g.lineWidth = 3; g.strokeRect(-sz / 2, -sz / 2, sz, sz); }
        g.fillRect(-sz / 2, -sz / 2, sz, sz); g.restore();
      }
    }
    if (T.up > 0.002) lane(t, EYE.x + 150, LOBE.x - 180, 430, 6, C.cyan, T.up, 0.45 * T.rate, 0);
    if (T.down > 0.002) lane(t, LOBE.x - 180, EYE.x + 150, 610, 6, C.coral, T.down, 0.45 * T.rate, 0.3);
    g.globalAlpha = 1;
  });

  // ============================================================ w2a: eyes send patches
  const why = keyPhrase(world, 'Why so *hard*?', { x: 900, y: 500, size: 110 });
  fx.in(tl, why, cue('w2:why') - 0.2); fx.out(tl, why, cue('w2:Your') - 0.35);
  lobeTo(W2 - 0.4, LOBE.x, LOBE.y, 300);
  lobe.lookTo(tl, cue('w2:why'), -0.9, 0); lobe.squint(tl, cue('w2:hard') - 0.1, 0.5, 0.35);
  const eyeA = eye(world, EYE.x, EYE.y);
  fx.in(tl, eyeA, cue('w2:eyes') - 0.2); ctx.sfx('pop', cue('w2:eyes') - 0.15, { gain: 0.35 });
  tl.to(T, { patch: 1, duration: 0.5 }, cue('w2:patches') - 0.4);
  tl.to(T, { up: 0.6, duration: 0.5 }, cue('w2:brain') - 0.1);
  const pl = label(world, 'LIGHT + DARK', { x: 300, y: 340, size: 52, color: C.cyan, cls: 't-mono' });
  fx.in(tl, pl, cue('w2:light') - 0.15);
  lobe.blink(tl, cue('w2:nothing'));
  tl.to(T, { patch: 0, up: 0, duration: 0.3 }, cue('w2:in') - 0.3);
  fx.out(tl, eyeA, cue('w2:in') - 0.3); fx.out(tl, pl, cue('w2:in') - 0.3);

  // ============================================================ w2b: a sphere and its shadow, colour -> two-tone
  const SW = 800, SH = 560, SX = 680, SY = 480;            // scene card size and centre
  const sc = card(world, { x: SX, y: SY, w: SW + 12, h: SH + 12, fill: SHADE, radius: 26 });
  sc.style.overflow = 'hidden';
  const mk = () => { const c = document.createElement('canvas'); c.width = SW; c.height = SH; Object.assign(c.style, { position: 'absolute', left: '6px', top: '6px', borderRadius: '20px' }); sc.appendChild(c); return c; };
  const colCv = mk(), twoCv = mk();
  const BX = 330, BY = 250, BR = 140;                        // sphere (card px)
  const SHX = 500, SHY = 420, SRX = 230, SRY = 74;          // cast shadow ellipse (light from top-left)
  {
    const c = colCv.getContext('2d');
    c.fillStyle = '#D9D3C4'; c.fillRect(0, 0, SW, SH);
    c.fillStyle = '#E8E3D6'; c.fillRect(0, 0, SW, 150);    // far floor, a touch lighter
    c.fillStyle = '#6E6A60'; c.beginPath(); c.ellipse(SHX, SHY, SRX, SRY, 0.12, 0, TAU); c.fill();
    c.beginPath(); c.moveTo(BX - BR * 0.55, BY + BR * 0.9); c.lineTo(BX + BR * 0.9, BY + BR * 0.4); c.lineTo(SHX + 60, SHY); c.lineTo(SHX - 140, SHY + 40); c.closePath(); c.fill();
    const gr = c.createRadialGradient(BX - 70, BY - 70, 8, BX - 70, BY - 70, BR * 2.0);
    gr.addColorStop(0, '#FFF1B8'); gr.addColorStop(0.42, '#FFD23F'); gr.addColorStop(0.62, '#B88A0E'); gr.addColorStop(1, '#4A3705');
    c.fillStyle = gr; c.beginPath(); c.arc(BX, BY, BR, 0, TAU); c.fill();
    // two-tone: one cut on luminance, so the dark side of the ball and its shadow become one shape
    const id = c.getImageData(0, 0, SW, SH), d = id.data;
    for (let i = 0; i < d.length; i += 4) { const l = (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255; const v = l > 0.6; d[i] = v ? 0xF4 : 0x07; d[i + 1] = v ? 0xF1 : 0x0B; d[i + 2] = v ? 0xEA : 0x1C; }
    twoCv.getContext('2d').putImageData(id, 0, 0);
  }
  gsap.set(twoCv, { autoAlpha: 0 });
  const over = svgLayer(world);   // leader lines and outlines drawn over the scene card
  fx.in(tl, sc, cue('w2:in') - 0.1); ctx.sfx('swish', cue('w2:in') - 0.1, { gain: 0.4 });
  tl.to(twoCv, { autoAlpha: 1, duration: 0.6, ease: 'none' }, cue('w2:pictures') - 0.1);
  lobeTo(cue('w2:in') - 0.3, 1680, 820, 190);
  lobe.lookTo(tl, cue('w2:in'), -1, -0.6);
  // leader lines + labels (stage px; card top-left = (SX - SW/2, SY - SH/2))
  const ox = SX - SW / 2, oy = SY - SH / 2;
  const lead = (x1, y1, x2, y2, color) => { const p = svg('path', { d: `M${x1} ${y1} L${x2} ${y2}`, stroke: color, 'stroke-width': 6, 'stroke-linecap': 'round', fill: 'none' }); over.appendChild(p); const d = svg('circle', { cx: x2, cy: y2, r: 11, fill: color }); over.appendChild(d); return [p, d]; };
  const LX = 1340;
  const shEdge = [ox + SHX + SRX - 6, oy + SHY + 22];
  const obEdge = [ox + BX + BR * Math.cos(-0.15), oy + BY + BR * Math.sin(-0.15)];
  const l1 = label(world, 'SHADOW EDGE', { x: LX, y: 680, size: 52, color: C.cyan, cls: 't-mono' });
  const l2 = label(world, 'OBJECT EDGE', { x: LX, y: 260, size: 52, color: C.cyan, cls: 't-mono' });
  const ld1 = lead(LX - 170, 640, shEdge[0], shEdge[1], C.cyan), ld2 = lead(LX - 170, 300, obEdge[0], obEdge[1], C.cyan);
  [l1, ...ld1].forEach((n) => fx.fadeIn(tl, n, cue('w2:shadow') - 0.1, 0.25));
  [l2, ...ld2].forEach((n) => fx.fadeIn(tl, n, cue('w2:thing') - 0.15, 0.25));
  ctx.sfx('tick', cue('w2:shadow') - 0.1, { gain: 0.4 }); ctx.sfx('tick', cue('w2:thing') - 0.15, { gain: 0.4 });
  lobe.blink(tl, cue('w2:exactly'));
  [l1, l2, ...ld1, ...ld2].forEach((n) => fx.fadeOut(tl, n, cue('w2:real') - 0.45, 0.25));
  // the real outline, lost on the lit side (sun dashes) / the fake outline drawn by the shadow (coral)
  const a0 = Math.PI * 0.62, a1 = Math.PI * 1.62;
  const arcD = `M${ox + BX + BR * Math.cos(a0)} ${oy + BY + BR * Math.sin(a0)} A${BR} ${BR} 0 0 1 ${ox + BX + BR * Math.cos(a1)} ${oy + BY + BR * Math.sin(a1)}`;
  const realArc = svg('path', { d: arcD, fill: 'none', stroke: C.sun, 'stroke-width': 9, 'stroke-dasharray': '22 16', 'stroke-linecap': 'round' }); over.appendChild(realArc);
  gsap.set(realArc, { autoAlpha: 0 }); tl.to(realArc, { autoAlpha: 1, duration: 0.3 }, cue('w2:broken') - 0.2);
  const bl = label(world, 'BROKEN', { x: LX, y: 260, size: 56, color: C.sun, cls: 't-mono' }); fx.in(tl, bl, cue('w2:broken') - 0.15);
  ctx.sfx('pop', cue('w2:broken') - 0.1, { gain: 0.35 });
  const fakeD = (() => { const pts = []; for (let k = 0; k <= 40; k++) { const a = -0.15 + (Math.PI * 1.02) * (k / 40); pts.push(`${(ox + SHX + SRX * Math.cos(a) * Math.cos(0.12) - SRY * Math.sin(a) * Math.sin(0.12)).toFixed(1)} ${(oy + SHY + SRX * Math.cos(a) * Math.sin(0.12) + SRY * Math.sin(a) * Math.cos(0.12)).toFixed(1)}`); } return 'M' + pts.join(' L'); })();
  const fake = svg('path', { d: fakeD, fill: 'none', stroke: C.coral, 'stroke-width': 10, 'stroke-linecap': 'round' }); over.appendChild(fake);
  fx.draw(tl, fake, cue('w2:shadows') - 0.1, 0.7); gsap.set(fake, { autoAlpha: 1 });
  const fl = label(world, 'FAKE', { x: LX, y: 680, size: 56, color: C.coral, cls: 't-mono' }); fx.in(tl, fl, cue('w2:fake') - 0.15);
  ctx.sfx('swish', cue('w2:shadows') - 0.1, { gain: 0.35 });
  lobe.squint(tl, cue('w2:fake'), 0.6, 0.35);
  for (const n of [sc, bl, fl]) fx.out(tl, n, W3 - 0.35); tl.to([realArc, fake], { autoAlpha: 0, duration: 0.22 }, W3 - 0.35);

  // ============================================================ w3: signals up, guesses down
  lobeTo(W3 - 0.4, LOBE.x, LOBE.y, 300);
  const eyeB = eye(world, EYE.x, EYE.y); fx.in(tl, eyeB, W3 - 0.1);
  tl.to(T, { patch: 0.8, duration: 0.5 }, cue('w3:patches') - 0.3);
  const upA = arrow(diag, EYE.x + 150, 380, LOBE.x - 190, 380, { color: C.cyan, width: 9, bend: 0 });
  const dnA = arrow(diag, LOBE.x - 190, 660, EYE.x + 150, 660, { color: C.coral, width: 9, bend: 0 });
  gsap.set([upA, dnA], { autoAlpha: 0 });
  tl.set(upA, { autoAlpha: 1 }, cue('w3:brain') - 0.2); fx.draw(tl, upA.path, cue('w3:brain') - 0.2, 0.5); fx.draw(tl, upA.head, cue('w3:brain') + 0.25, 0.15);
  tl.to(T, { up: 1, duration: 0.4 }, cue('w3:brain'));
  const sigL = label(world, 'SIGNALS', { x: (EYE.x + LOBE.x) / 2, y: 310, size: 56, color: C.cyan, cls: 't-mono' });
  fx.in(tl, sigL, cue('w3:wait') - 0.15);
  lobe.lookTo(tl, cue('w3:brain'), -0.9, 0.1);
  const gs = keyPhrase(world, 'It *guesses*', { x: 960, y: 870, size: 100 });
  fx.in(tl, gs, cue('w3:guesses') - 0.2); ctx.sfx('pop', cue('w3:guesses') - 0.15, { gain: 0.4 }); lobe.surprise(tl, cue('w3:guesses') - 0.1, 0.6);
  tl.set(dnA, { autoAlpha: 1 }, cue('w3:predictions') - 0.2); fx.draw(tl, dnA.path, cue('w3:predictions') - 0.2, 0.5); fx.draw(tl, dnA.head, cue('w3:predictions') + 0.25, 0.15);
  tl.to(T, { down: 1, duration: 0.4 }, cue('w3:predictions'));
  const gsL = label(world, 'GUESSES', { x: (EYE.x + LOBE.x) / 2, y: 730, size: 56, color: C.coral, cls: 't-mono' });
  fx.in(tl, gsL, cue('w3:predictions') - 0.1); fx.out(tl, gs, cue('w3:predictions') - 0.3);
  lobe.lookTo(tl, cue('w3:down') - 0.1, -0.9, 0.4); lobe.blink(tl, cue('w3:see') + 0.2); lobe.squint(tl, cue('w3:probably'), 0.5, 0.3);
  // w4 opens on "a lot of that traffic": the dots speed up, then the diagram clears
  tl.to(T, { rate: 2.2, duration: 0.6 }, cue('w4:lot') - 0.2);
  tl.to(T, { patch: 0, up: 0, down: 0, duration: 0.3 }, cue('w4:At') - 0.4);
  for (const n of [sigL, gsL]) fx.out(tl, n, cue('w4:At') - 0.4); tl.to([upA, dnA], { autoAlpha: 0, duration: 0.25 }, cue('w4:At') - 0.4);

  // ============================================================ w4: relay station, 1 input in 10 from the eyes
  const RX = 860, RY = 600, CX = 1470;
  tl.to(eyeB, { x: 250, y: RY, scale: 0.8, duration: 0.6, ease: 'power3.inOut' }, cue('w4:At') - 0.35);
  lobeTo(cue('w4:At') - 0.35, CX, 250, 180);
  const relay = boxNode(world, 'RELAY<br>STATION', RX, RY, 360, 180, C.paper);
  const cortex = boxNode(world, 'VISUAL<br>CORTEX', CX, RY, 400, 180, C.cyan);
  fx.in(tl, relay, cue('w4:relay') - 0.15); ctx.sfx('pop', cue('w4:relay') - 0.1, { gain: 0.4 });
  fx.pulse(tl, eyeB, cue('w4:eyes') - 0.05, { scale: 0.9 });
  fx.in(tl, cortex, cue('w4:visual') - 0.15); ctx.sfx('pop', cue('w4:visual') - 0.1, { gain: 0.4, pitch: 3 });
  const fwd = arrow(diag, RX + 190, RY, CX - 210, RY, { color: C.cyan, width: 8, bend: 0 }); gsap.set(fwd, { autoAlpha: 0 });
  tl.to(fwd, { autoAlpha: 0.75, duration: 0.3 }, cue('w4:visual') + 0.1);
  const eyeLine = svg('path', { d: `M${250 + 115} ${RY} L${RX - 185} ${RY}`, stroke: C.sun, 'stroke-width': 12, 'stroke-linecap': 'round', fill: 'none' }); diag.appendChild(eyeLine);
  gsap.set(eyeLine, { autoAlpha: 0 }); tl.set(eyeLine, { autoAlpha: 1 }, cue('w4:one') - 0.2); fx.draw(tl, eyeLine, cue('w4:one') - 0.2, 0.45);
  ctx.sfx('tick', cue('w4:one') - 0.1, { gain: 0.45 });
  const back = Array.from({ length: 9 }, (_, i) => {
    const sx = CX - 170 + i * 42, ex = RX - 150 + i * 37.5, top = 300 + Math.abs(i - 4) * 14;
    const p = svg('path', { d: `M${sx} ${RY - 92} C${sx} ${top} ${ex} ${top} ${ex} ${RY - 92}`, stroke: C.coral, 'stroke-width': 7, 'stroke-linecap': 'round', fill: 'none' }); diag.insertBefore(p, diag.firstChild);
    gsap.set(p, { autoAlpha: 0 }); tl.set(p, { autoAlpha: 0.9 }, cue('w4:rest') - 0.25 + i * 0.07); fx.draw(tl, p, cue('w4:rest') - 0.25 + i * 0.07, 0.45);
    return p;
  });
  ctx.sfx('swish', cue('w4:rest') - 0.2, { gain: 0.35 });
  const one10 = headline(world, '*1* in 10 from the eyes', { x: 760, y: 840, size: 84, width: 1200 });
  fx.in(tl, one10, cue('w4:ten') - 0.15);
  lobe.lookTo(tl, cue('w4:relay'), -0.9, 0.6); lobe.blink(tl, cue('w4:cortex') + 0.4); lobe.lookTo(tl, cue('w4:rest'), -0.5, 0.9); lobe.surprise(tl, cue('w4:brain') - 0.05, 0.7);
  for (const n of [eyeB, relay, cortex, one10]) fx.out(tl, n, W5 - 0.35); tl.to([fwd, eyeLine, ...back], { autoAlpha: 0, duration: 0.22 }, W5 - 0.35);

  // ============================================================ w5: a better guess; one cell, before / after
  const bCol = picCard(world, 'B', 'col', 500, 470, 0.46);
  fx.in(tl, bCol, cue('w5:original') - 0.2); ctx.sfx('swish', cue('w5:original') - 0.2, { gain: 0.4 });
  lobeTo(W5 - 0.4, 1420, 480, 300);
  const gArr = arrow(diag, 720, 470, 1230, 470, { color: C.sun, width: 10, bend: -0.1 }); gsap.set(gArr, { autoAlpha: 0 });
  tl.set(gArr, { autoAlpha: 1 }, cue('w5:handed') - 0.1); fx.draw(tl, gArr.path, cue('w5:handed') - 0.1, 0.5); fx.draw(tl, gArr.head, cue('w5:handed') + 0.35, 0.15);
  const better = keyPhrase(world, 'A better *guess*', { x: 960, y: 860, size: 100 });
  fx.in(tl, better, cue('w5:better') - 0.15);
  lobe.lookTo(tl, cue('w5:original'), -1, 0); lobe.surprise(tl, cue('w5:land') - 0.1, 0.7);
  const landR = svg('circle', { cx: 1420, cy: 480, r: 170, fill: 'none', stroke: C.sun, 'stroke-width': 8, opacity: 0 }); diag.appendChild(landR);
  tl.fromTo(landR, { attr: { r: 170 }, opacity: 0.9 }, { attr: { r: 300 }, opacity: 0, duration: 0.8, ease: 'power2.out', immediateRender: false }, cue('w5:land') - 0.05);
  ctx.sfx('ding', cue('w5:land') - 0.05, { gain: 0.4 });
  for (const n of [bCol, better]) fx.out(tl, n, cue('w5:In') - 0.3); tl.to(gArr, { autoAlpha: 0, duration: 0.22 }, cue('w5:In') - 0.3);
  // the neuron
  lobeTo(cue('w5:In') - 0.3, 1700, 840, 170);
  const neuron = (() => {
    const kids = [];
    const br = (d, w) => kids.push(svg('path', { d, fill: 'none', stroke: C.coral, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
    br('M200 200 L80 90 M120 126 L70 150 M80 90 L40 96 M80 90 L84 40', 14);
    br('M200 200 L110 300 M140 266 L70 290 M110 300 L96 350', 14);
    br('M200 200 L240 70 M240 70 L210 30 M240 70 L290 44', 14);
    br('M200 200 L470 230 M470 230 L520 200 M470 230 L520 262 M470 230 L530 232', 12);
    kids.push(svg('circle', { cx: 200, cy: 200, r: 62, fill: C.coral }));
    kids.push(svg('circle', { cx: 186, cy: 186, r: 24, fill: '#C93A31' }));
    kids.push(svg('path', { d: 'M160 160 Q175 145 195 143', fill: 'none', stroke: '#FF8F85', 'stroke-width': 8, 'stroke-linecap': 'round' }));
    return icon(world, 560, 400, kids, 380, 430);
  })();
  fx.in(tl, neuron, cue('w5:single') - 0.25); ctx.sfx('pop', cue('w5:single') - 0.2, { gain: 0.4 });
  // spike trains (canvas), revealed by a sweep
  const RX0 = 860, RX1 = 1700, ROW = { before: 390, after: 640 };
  const sr = ctx.rng('spikes');
  const before = []; for (let x = 0.03; x < 1; x += 0.09 + sr() * 0.1) before.push(x);
  const after = []; for (let x = 0.02; x < 1; x += 0.025 + sr() * 0.035) after.push(x + (sr() - 0.5) * 0.01);
  const SP = { b: 0, a: 0, ba: 0, aa: 0 };
  ctx.onFrame(() => {
    const row = (list, y, p, alpha, color) => {
      if (alpha <= 0.002) return;
      g.save(); g.globalAlpha = alpha;
      g.fillStyle = 'rgba(244,241,234,.22)'; g.fillRect(RX0, y - 3, (RX1 - RX0) * Math.max(p, 0.001), 6);
      g.fillStyle = color; for (const u of list) if (u <= p) g.fillRect(RX0 + (RX1 - RX0) * u - 4, y - 46, 8, 92);
      g.restore();
    };
    row(before, ROW.before, SP.b, SP.ba, C.paper); row(after, ROW.after, SP.a, SP.aa, C.sun);
  });
  const lbB = label(world, 'BEFORE', { x: RX0 + 90, y: ROW.before - 92, size: 52, color: C.cyan, cls: 't-mono' });
  const lbA = label(world, 'AFTER', { x: RX0 + 76, y: ROW.after - 92, size: 52, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lbB, cue('w5:cells') - 0.2); tl.to(SP, { ba: 1, duration: 0.2 }, cue('w5:cells') - 0.2); tl.to(SP, { b: 1, duration: 1.4, ease: 'none' }, cue('w5:cells'));
  fx.in(tl, lbA, cue('w5:after') - 0.15); tl.to(SP, { aa: 1, duration: 0.2 }, cue('w5:after') - 0.1); tl.to(SP, { a: 1, duration: 1.4, ease: 'none' }, cue('w5:cells#2') - 0.1);
  ctx.sfx('tick', cue('w5:cells') - 0.1, { gain: 0.3 }); ctx.sfx('tick', cue('w5:cells#2') - 0.1, { gain: 0.3, pitch: 4 });
  const bSame = picCard(world, 'B', 'two', 250, 800, 0.24);
  fx.in(tl, bSame, cue('w5:same') - 0.25);
  const sameL = label(world, 'SAME BLOBS', { x: 560, y: 800, size: 52, color: C.cyan, cls: 't-mono' });
  fx.in(tl, sameL, cue('w5:blobs') - 0.15);
  lobe.lookTo(tl, cue('w5:cells') - 0.2, -1, -0.5); lobe.surprise(tl, cue('w5:differently') - 0.1, 0.6);
  for (const n of [neuron, lbB, lbA, bSame, sameL]) fx.out(tl, n, W5B - 0.35); tl.to(SP, { ba: 0, aa: 0, duration: 0.22 }, W5B - 0.35);

  // ============================================================ w5b: 13% -> 87%, then brain areas linking
  lobeTo(W5B - 0.4, 1520, 520, 280);
  const BASE = 770, BMAX = 470;
  const mkBar = (x, color, v, lab) => {
    const bar = el('div', 'abs', { left: x - 100 + 'px', top: BASE + 'px', width: '200px', height: '0px', borderRadius: '20px 20px 0 0', background: color }); world.appendChild(bar);
    const val = el('div', 't-display abs', { left: x - 200 + 'px', width: '400px', textAlign: 'center', fontSize: '96px', color: C.paper, top: BASE - 110 + 'px', opacity: 0 }); world.appendChild(val);
    const lb = label(world, lab, { x, y: BASE + 48, size: 52, color: C.cyan, cls: 't-mono' });
    const st = { p: 0 }; const draw = () => { const h = BMAX * (v / 100) * st.p; bar.style.height = h.toFixed(1) + 'px'; bar.style.top = (BASE - h).toFixed(1) + 'px'; val.style.top = (BASE - h - 110).toFixed(1) + 'px'; val.style.opacity = Math.min(1, st.p * 4); val.textContent = Math.round(v * st.p) + '%'; };
    draw(); return { bar, val, lb, grow: (at) => tl.to(st, { p: 1, duration: 0.8, ease: 'power3.out', onUpdate: draw }, at) };
  };
  const axis = el('div', 'abs', { left: '420px', top: BASE + 'px', width: '720px', height: '6px', borderRadius: '3px', background: C.line }); world.appendChild(axis);
  fx.fadeIn(tl, axis, cue('w5b:older') - 0.1, 0.3);
  const bb = mkBar(620, C.coral, 13, 'BEFORE'), ba = mkBar(940, C.sun, 87, 'AFTER');
  const objL = label(world, 'OBJECTS, OLDER STUDY', { x: 780, y: 170, size: 52, color: C.cyan, cls: 't-mono' });
  fx.in(tl, objL, cue('w5b:Objects') - 0.15);
  fx.in(tl, bb.lb, cue('w5b:older') - 0.05); fx.in(tl, ba.lb, cue('w5b:older') + 0.1);
  bb.grow(cue('w5b:thirteen') - 0.15); ba.grow(cue('w5b:eightyseven') - 0.15);
  ctx.sfx('pop', cue('w5b:thirteen') - 0.1, { gain: 0.35 }); ctx.sfx('rise', cue('w5b:eightyseven') - 0.2, { gain: 0.35 });
  lobe.lookTo(tl, cue('w5b:Objects'), -1, 0.2); lobe.surprise(tl, cue('w5b:after') - 0.1, 0.6);
  for (const n of [axis, bb.bar, bb.val, bb.lb, ba.bar, ba.val, ba.lb, objL]) fx.out(tl, n, cue('w5b:brain') - 0.3);
  // brain areas: nodes that turn active, then link
  const NODES = [[760, 470, 1], [520, 300, 0], [1000, 280, 0], [470, 640, 0], [1060, 650, 0], [770, 760, 0], [880, 260, 1]];
  const nodeEls = NODES.map(([x, y, obj]) => { const c = svg('circle', { cx: x, cy: y, r: obj ? 54 : 40, fill: obj ? C.paper : C.mute }); return c; });
  const links = [];
  NODES.forEach(([x, y], i) => { if (i === 0 || i === 6) return; for (const j of [0, 6]) { const [x2, y2] = NODES[j]; if (j === 6 && i % 2) continue; const l = svg('line', { x1: x, y1: y, x2, y2, stroke: C.sun, 'stroke-width': 7, 'stroke-linecap': 'round' }); links.push(l); diag.appendChild(l); gsap.set(l, { autoAlpha: 0 }); } });
  const lk = svg('line', { x1: 760, y1: 470, x2: 880, y2: 260, stroke: C.sun, 'stroke-width': 9, 'stroke-linecap': 'round' }); links.push(lk); diag.appendChild(lk); gsap.set(lk, { autoAlpha: 0 });
  const halo = NODES.filter((n) => n[2]).map(([x, y]) => { const h = svg('circle', { cx: x, cy: y, r: 80, fill: 'rgba(255,210,63,.22)' }); diag.appendChild(h); gsap.set(h, { autoAlpha: 0 }); return h; });
  nodeEls.forEach((n, i) => { diag.appendChild(n); gsap.set(n, { autoAlpha: 0, transformOrigin: '50% 50%', transformBox: 'fill-box' }); tl.fromTo(n, { autoAlpha: 0, scale: 0.5 }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'back.out(2)', immediateRender: false }, cue('w5b:areas') - 0.2 + i * 0.06); });
  ctx.sfx('pop', cue('w5b:areas') - 0.15, { gain: 0.35 });
  const objA = label(world, 'OBJECT + FACE AREAS', { x: 820, y: 150, size: 52, color: C.cyan, cls: 't-mono' });
  fx.in(tl, objA, cue('w5b:recognize') - 0.15);
  nodeEls.forEach((n, i) => { if (NODES[i][2]) tl.to(n, { attr: { fill: C.sun }, duration: 0.35 }, cue('w5b:active') - 0.2); });
  tl.to(halo, { autoAlpha: 1, duration: 0.4 }, cue('w5b:active') - 0.2); ctx.sfx('shimmer', cue('w5b:active') - 0.2, { gain: 0.3 });
  links.forEach((l, i) => { tl.to(l, { autoAlpha: 0.85, duration: 0.25 }, cue('w5b:linked') - 0.25 + i * 0.05); });
  const linked = keyPhrase(world, 'More *linked*', { x: 820, y: 880, size: 96 });
  fx.in(tl, linked, cue('w5b:linked') - 0.15);
  lobe.lookTo(tl, cue('w5b:areas'), -1, 0); lobe.blink(tl, cue('w5b:active') + 0.3);
  tl.to([...nodeEls, ...links, ...halo], { autoAlpha: 0, duration: 0.22 }, W6 - 0.35); fx.out(tl, objA, W6 - 0.35); fx.out(tl, linked, W6 - 0.35);

  // ============================================================ w6: it sticks: about half, a week later
  lobeTo(W6 - 0.4, 1650, 760, 210);
  const sticks = keyPhrase(world, 'It *sticks*', { x: 900, y: 860, size: 100 });
  fx.in(tl, sticks, cue('w6:sticks') - 0.15); ctx.sfx('thud', cue('w6:sticks'), { gain: 0.35 });
  const HC = { x: 620, y: 450, r: 170 };
  const half = svgLayer(world);
  half.appendChild(svg('circle', { cx: HC.x, cy: HC.y + 14, r: HC.r, fill: 'rgba(3,5,16,.35)' }));
  half.appendChild(svg('circle', { cx: HC.x, cy: HC.y, r: HC.r, fill: C.ink3 }));
  const pie = svg('path', { d: '', fill: C.sun }); half.appendChild(pie);
  half.appendChild(svg('circle', { cx: HC.x, cy: HC.y, r: HC.r, fill: 'none', stroke: C.line, 'stroke-width': 8 }));
  const PH = { p: 0 }; const drawPie = () => { const a = Math.PI * PH.p; if (a <= 0.001) { pie.setAttribute('d', ''); return; } const x = HC.x + HC.r * Math.sin(a), y = HC.y - HC.r * Math.cos(a); pie.setAttribute('d', `M${HC.x} ${HC.y} L${HC.x} ${HC.y - HC.r} A${HC.r} ${HC.r} 0 ${a > Math.PI ? 1 : 0} 1 ${x.toFixed(1)} ${y.toFixed(1)} Z`); };
  drawPie();
  fx.fadeIn(tl, half, cue('w6:about') - 0.3, 0.3); tl.to(PH, { p: 1, duration: 0.7, ease: 'power2.out', onUpdate: drawPie }, cue('w6:half') - 0.15);
  const halfL = label(world, 'ABOUT HALF', { x: HC.x, y: 690, size: 52, color: C.cyan, cls: 't-mono' }); fx.in(tl, halfL, cue('w6:half') - 0.1);
  // calendar: 7 days crossed off one by one
  const cal = card(world, { x: 1180, y: 450, w: 380, h: 360, fill: C.paper, radius: 28 });
  cal.appendChild(el('div', 'abs', { left: 0, top: 0, width: '380px', height: '74px', borderRadius: '28px 28px 0 0', background: C.coral }));
  [110, 270].forEach((x) => cal.appendChild(el('div', 'abs', { left: x - 9 + 'px', top: '-16px', width: '18px', height: '46px', borderRadius: '9px', background: C.ink3 })));
  const days = Array.from({ length: 7 }, (_, i) => { const c = i % 4, r = Math.floor(i / 4); const d = el('div', 'abs', { left: 34 + c * 80 + 'px', top: 112 + r * 110 + 'px', width: '64px', height: '64px', borderRadius: '14px', background: '#E2DCCD' }); cal.appendChild(d); return d; });
  fx.in(tl, cal, cue('w6:week') - 0.45); ctx.sfx('pop', cue('w6:week') - 0.4, { gain: 0.35 });
  days.forEach((d, i) => tl.to(d, { background: C.sun, duration: 0.1 }, cue('w6:week') - 0.2 + i * 0.09));
  const wkL = label(world, '1 WEEK', { x: 1180, y: 690, size: 52, color: C.cyan, cls: 't-mono' }); fx.in(tl, wkL, cue('w6:week') - 0.1);
  lobe.lookTo(tl, cue('w6:half'), -1, -0.3); lobe.lookTo(tl, cue('w6:week'), -0.8, -0.4); lobe.blink(tl, cue('w6:alone'));
  for (const n of [sticks, half, halfL, cal, wkL]) fx.out(tl, n, W7 - 0.35);

  // ============================================================ w7: five people with memory loss; 5 months+
  lobeTo(W7 - 0.4, 1700, 270, 170);
  const five = [-2, -1, 0, 1, 2].map((k) => figure(world, { x: 900 + k * 150, y: 400, size: 140 }));
  five.forEach((f, i) => fx.in(tl, f, cue('w7:five') - 0.15 + i * 0.07, { dur: 0.3 }));
  ctx.sfx('pop', cue('w7:five') - 0.1, { gain: 0.35 });
  const fiveL = label(world, '5 PEOPLE', { x: 900, y: 560, size: 56, color: C.cyan, cls: 't-mono' }); fx.in(tl, fiveL, cue('w7:people') - 0.1);
  fx.out(tl, fiveL, cue('w7:Later') - 0.3);
  five.forEach((f, i) => tl.to(f, { y: 180, x: 900 + (i - 2) * 95, scale: 0.6, duration: 0.6, ease: 'power3.inOut' }, cue('w7:Later') - 0.3));
  // memory: a photo frame of picture B that fades
  const frame = picCard(world, 'B', 'col', 480, 610, 0.36);
  fx.in(tl, frame, cue('w7:Later') + 0.1);
  tl.to(frame, { opacity: 0.18, duration: 1.2, ease: 'power1.inOut' }, cue('w7:remember') - 0.1);
  const memL = label(world, 'MEMORY', { x: 480, y: 800, size: 52, color: C.coral, cls: 't-mono' }); fx.in(tl, memL, cue('w7:remember') - 0.1);
  // the eye still sees: an eye, a sun sight line, picture B two-tone, a mint check
  const eyeC = eye(world, 930, 610); fx.in(tl, eyeC, cue('w7:still') - 0.2);
  const sight = arrow(diag, 1080, 610, 1240, 610, { color: C.sun, width: 9, bend: 0 }); gsap.set(sight, { autoAlpha: 0 });
  tl.set(sight, { autoAlpha: 1 }, cue('w7:saw#2') - 0.1); fx.draw(tl, sight.path, cue('w7:saw#2') - 0.1, 0.3); fx.draw(tl, sight.head, cue('w7:saw#2') + 0.15, 0.12);
  const bSeen = picCard(world, 'B', 'two', 1400, 610, 0.3); fx.in(tl, bSeen, cue('w7:saw#2') - 0.05);
  const check = icon(world, 120, 100, [svg('path', { d: 'M12 52 L46 86 L108 14', fill: 'none', stroke: C.mint, 'stroke-width': 18, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })], 1560, 480);
  fx.in(tl, check, cue('w7:well') - 0.15); ctx.sfx('ding', cue('w7:well') - 0.1, { gain: 0.35 });
  // 5 months+: a strip of five months filling
  const strip = el('div', 'abs', { left: '640px', top: '826px', width: '640px', height: '80px' }); world.appendChild(strip);
  const months = Array.from({ length: 5 }, (_, i) => { const m = el('div', 'abs', { left: i * 108 + 'px', top: '10px', width: '92px', height: '60px', borderRadius: '12px', background: C.ink3, boxShadow: `inset 0 0 0 4px ${C.line}` }); strip.appendChild(m); return m; });
  fx.fadeIn(tl, strip, cue('w7:more') - 0.2, 0.2);
  months.forEach((m, i) => tl.to(m, { background: C.sun, duration: 0.12 }, cue('w7:five#2') - 0.1 + i * 0.1));
  const moL = label(world, '5 MONTHS+', { x: 1440, y: 866, size: 56, color: C.cyan, cls: 't-mono' }); fx.in(tl, moL, cue('w7:months') - 0.15);
  lobe.lookTo(tl, cue('w7:five'), -1, 0.3); lobe.lookTo(tl, cue('w7:remember'), -1, 0.7); lobe.lookTo(tl, cue('w7:saw#2'), -0.4, 1); lobe.blink(tl, cue('w7:everyone'));
  for (const n of [...five, frame, memL, eyeC, bSeen, check, strip, moL]) fx.out(tl, n, W7B - 0.35); tl.to(sight, { autoAlpha: 0, duration: 0.22 }, W7B - 0.35);

  // ============================================================ w7b: a bad phone line; a face in a crowd
  lobeTo(W7B - 0.4, 1660, 760, 210);
  const outside = keyPhrase(world, 'Not just *pictures*', { x: 860, y: 480, size: 110 });
  fx.in(tl, outside, cue('w7b:outside') - 0.15); fx.out(tl, outside, cue('w7b:word') - 0.35);
  const ph = phone(world, 400, 480); fx.in(tl, ph, cue('w7b:word') - 0.2); ctx.sfx('pop', cue('w7b:word') - 0.15, { gain: 0.35 });
  const WV = { bad: 0, good: 0 }; const wr = ctx.rng('wave');
  const badPts = Array.from({ length: 90 }, (_, i) => ({ y: (Math.sin(i * 0.5) * 0.5 + (wr() - 0.5)) * 70, gap: wr() < 0.28 }));
  ctx.onFrame(() => {
    const X0 = 620, X1 = 1380;
    if (WV.bad > 0.002) {
      g.save(); g.globalAlpha = WV.bad; g.strokeStyle = C.paper; g.lineWidth = 7; g.lineCap = 'round';
      for (let i = 0; i < badPts.length - 1; i++) { if (badPts[i].gap || badPts[i + 1].gap) continue; const x = X0 + (X1 - X0) * (i / 89), x2 = X0 + (X1 - X0) * ((i + 1) / 89); g.beginPath(); g.moveTo(x, 380 + badPts[i].y); g.lineTo(x2, 380 + badPts[i + 1].y); g.stroke(); }
      g.restore();
    }
    if (WV.good > 0.002) {
      g.save(); g.globalAlpha = 1; g.strokeStyle = C.sun; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath();
      const xe = X0 + (X1 - X0) * WV.good;
      for (let x = X0; x <= xe; x += 4) { const u = (x - X0) / (X1 - X0); const y = 600 + Math.sin(u * 40) * 60 * Math.sin(u * Math.PI); x === X0 ? g.moveTo(x, y) : g.lineTo(x, y); }
      g.stroke(); g.restore();
    }
  });
  tl.to(WV, { bad: 1, duration: 0.4 }, cue('w7b:bad') - 0.2);
  const badL = label(world, 'BAD LINE', { x: 1000, y: 260, size: 52, color: C.coral, cls: 't-mono' }); fx.in(tl, badL, cue('w7b:bad') - 0.1);
  tl.to(WV, { good: 1, duration: 0.7, ease: 'power2.out' }, cue('w7b:repeats') - 0.2);
  const repL = label(world, 'REPEATED', { x: 1000, y: 730, size: 52, color: C.cyan, cls: 't-mono' }); fx.in(tl, repL, cue('w7b:repeats') - 0.1);
  ctx.sfx('ding', cue('w7b:repeats'), { gain: 0.35 });
  lobe.lookTo(tl, cue('w7b:word'), -1, -0.3); lobe.squint(tl, cue('w7b:bad'), 0.6, 0.35); lobe.surprise(tl, cue('w7b:catch'), 0.5);
  fx.out(tl, ph, cue('w7b:face') - 0.35); fx.out(tl, badL, cue('w7b:face') - 0.35); fx.out(tl, repL, cue('w7b:face') - 0.35);
  tl.to(WV, { bad: 0, good: 0, duration: 0.22 }, cue('w7b:face') - 0.35);
  // the crowd
  const crowd = []; const cr = ctx.rng('crowd'); const HI = 10;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) {
    const x = 470 + c * 125 + (r % 2) * 50 + (cr() - 0.5) * 20, y = 330 + r * 170;
    const f = figure(world, { x, y, size: 130, color: C.mute }); crowd.push({ f, x, y });
    fx.in(tl, f, cue('w7b:crowd') - 0.3 + (r * 7 + c) * 0.015, { dur: 0.25 });
  }
  ctx.sfx('swish', cue('w7b:crowd') - 0.3, { gain: 0.35 });
  const hiF = figure(world, { x: crowd[HI].x, y: crowd[HI].y, size: 130, color: C.sun }); fx.fadeIn(tl, hiF, cue('w7b:know#2') - 0.15, 0.25);
  const hiR = svg('circle', { cx: crowd[HI].x, cy: crowd[HI].y, r: 60, fill: 'none', stroke: C.sun, 'stroke-width': 7, opacity: 0 }); diag.appendChild(hiR);
  tl.fromTo(hiR, { attr: { r: 70 }, opacity: 0.9 }, { attr: { r: 150 }, opacity: 0, duration: 0.7, ease: 'power2.out', immediateRender: false }, cue('w7b:know#2') - 0.05);
  ctx.sfx('pop', cue('w7b:know#2') - 0.1, { gain: 0.4, pitch: 4 });
  lobe.lookTo(tl, cue('w7b:crowd'), -1, -0.3); lobe.lookTo(tl, cue('w7b:know#2'), -1, -0.6);
  for (const n of [...crowd.map((c) => c.f), hiF]) fx.out(tl, n, W8 - 0.35);

  // ============================================================ w8: one look, months. And sound?
  lobeTo(W8 - 0.4, 1380, 560, 300);
  const months8 = keyPhrase(world, 'One look, *months*', { x: 960, y: 200, size: 104 });
  fx.in(tl, months8, cue('w8:one') - 0.15); fx.out(tl, months8, cue('w8:Does') - 0.3);
  const earI = ear(world, 720, 560); fx.in(tl, earI, cue('w8:Does') - 0.1); ctx.sfx('pop', cue('w8:Does') - 0.05, { gain: 0.4 });
  const q = headline(world, '*?*', { x: 980, y: 420, size: 220, width: 300 }); fx.in(tl, q, cue('w8:sound') - 0.15);
  lobe.lookTo(tl, cue('w8:Does'), -1, 0); lobe.surprise(tl, cue('w8:sound') - 0.05, 0.5);
}
