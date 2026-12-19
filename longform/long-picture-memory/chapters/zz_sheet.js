// TEMPORARY contact sheet of the object library (writer 1); deleted when done.  t = page (0 = all small; 1..5 = 15 big)
import { canvas2d } from '/engine/js/kit.js';
import { drawObject, drawCard, STREAM, FOILS } from './lib/objects.js';
export default function build(ctx) {
  const L = ctx.layer('t', 1); L.style.background = '#0A0F24';
  const { g } = canvas2d(L);
  const S = ['mug', 'toaster', 'banana', 'umbrella', 'book', 'candle'];
  const pairsFirst = S.flatMap((id) => [[id, 'a'], [id, 'b']]);
  const all = STREAM.map((id) => [id, 'a']).concat(S.map((id) => [id, 'b']), FOILS.map((id) => [id, 'a']), ['paperplane', 'apple', 'pencil', 'pear'].map((id) => [id, 'a']));
  ctx.onFrame((t) => {
    g.clearRect(0, 0, 1920, 1080);
    const page = Math.round(t);
    let items, cols, cw, ch, os;
    if (page === 0) { items = all; cols = 11; cw = 172; ch = 172; os = 128; }
    else { const big = pairsFirst.concat(STREAM.filter((x) => !S.includes(x)).map((id) => [id, 'a']), FOILS.map((id) => [id, 'a']), ['paperplane', 'apple', 'pencil', 'pear'].map((id) => [id, 'a'])); items = big.slice((page - 1) * 15, page * 15); cols = 5; cw = 380; ch = 356; os = 270; }
    items.forEach(([id, s], i) => {
      const x = 10 + (i % cols) * cw + cw / 2, y = 10 + Math.floor(i / cols) * ch + ch / 2 - 8;
      drawCard(g, x, y, cw - 16, ch - 30);
      drawObject(g, id, x, y - 4, os, s);
      g.fillStyle = '#3DDCFF'; g.font = '14px monospace'; g.textAlign = 'center'; g.fillText(id + (s === 'b' ? ':b' : ''), x, y + ch / 2 - 4);
    });
  });
}
