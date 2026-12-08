import { W, H, C } from '/engine/js/core.js';
import { background, canvas2d } from '/engine/js/kit.js';
import { makeChecker, checkerXform, drawChecker, checkerPoint, drawLilac, makeSpiral, drawSpiral } from '/engine/js/stimuli.js';
export default function build(ctx) {
  background(ctx);
  const L = ctx.layer('a', 1); const { g } = canvas2d(L);
  const ch = makeChecker(); const sp = makeSpiral();
  console.error('measured', JSON.stringify(ch.measured));
  ctx.onFrame((t) => {
    g.clearRect(0, 0, W, H);
    if (t < 4) { const xf = checkerXform({ cx: 960, cy: 520, scale: 0.92 }); drawChecker(g, ch, xf, { iso: t < 2 ? 0 : 1 }); }
    else if (t < 8) { g.fillStyle = '#9a9a9a'; g.fillRect(0, 0, W, H); drawLilac(g, t); }
    else drawSpiral(g, sp, t);
  });
}
