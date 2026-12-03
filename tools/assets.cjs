#!/usr/bin/env node
// Renders the channel art in channel/ from channel/src/assets.js.
//   node tools/assets.cjs            -> profile.png, banner.png, watermark.png
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.ttf': 'font/ttf', '.json': 'application/json', '.png': 'image/png' };
const JOBS = [
  { asset: 'profile', w: 800, h: 800, out: 'channel/profile-800.png' },
  { asset: 'banner', w: 2560, h: 1440, out: 'channel/banner-2560x1440.png' },
  { asset: 'banner', w: 2560, h: 1440, out: 'channel/src/banner-safe-area-guide.png', extra: '&guides=1' },
  { asset: 'watermark', w: 150, h: 150, out: 'channel/watermark-150.png', transparent: true },
];
(async () => {
  const srv = http.createServer((req, rsp) => { const p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0])); fs.readFile(p, (e, b) => { if (e) { rsp.writeHead(404); return rsp.end(); } rsp.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream' }); rsp.end(b); }); });
  await new Promise((r) => srv.listen(0, '127.0.0.1', r));
  const browser = await chromium.launch({ args: ['--font-render-hinting=none', '--force-color-profile=srgb'] });
  for (const j of JOBS) {
    const ctx = await browser.newContext({ viewport: { width: j.w, height: j.h }, deviceScaleFactor: 1 });
    const page = await ctx.newPage(); page.on('pageerror', (e) => console.error(e.message));
    await page.goto(`http://127.0.0.1:${srv.address().port}/channel/src/assets.html?asset=${j.asset}${j.extra || ''}`);
    await page.waitForFunction(() => window.__ready, null, { timeout: 30000 });
    await page.screenshot({ path: path.join(ROOT, j.out), omitBackground: !!j.transparent, clip: { x: 0, y: 0, width: j.w, height: j.h } });
    console.log('wrote', j.out); await ctx.close();
  }
  await browser.close(); srv.close();
})().catch((e) => { console.error(e); process.exit(1); });
