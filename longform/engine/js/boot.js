// Player bootstrap: loads script + timing + ONE chapter module, builds its timeline and exposes
// window.__seek(tLocal) for the renderer (tools/render.cjs). ?chapter=<id>&mode=video|still
import { makeContext } from './core.js';

const q = new URLSearchParams(location.search);
const chapterId = q.get('chapter');
const mode = q.get('mode') || 'video';
const base = q.get('base') || '/video';

async function getJSON(url) { const r = await fetch(url); if (!r.ok) throw new Error('missing ' + url); return r.json(); }

(async () => {
  try {
    const stage = document.getElementById('stage');
    const script = await getJSON(`${base}/script.json`);
    const timing = await getJSON(`${base}/build/timing.json`);
    let chapter = timing.chapters.find((c) => c.id === chapterId);
    if (!chapter && mode === 'still' && q.get('free')) chapter = { id: chapterId, start: 0, end: 1 };   // stand-alone pages (thumbnail)
    if (!chapter) throw new Error(`unknown chapter "${chapterId}" (have: ${timing.chapters.map((c) => c.id).join(', ')})`);
    const ctx = makeContext({ stage, script, timing, chapter, mode });
    ctx.params = Object.fromEntries(q.entries());
    const scene = await import(`${base}/chapters/${chapterId}.js`);
    await document.fonts.load('800 80px Bricolage'); await document.fonts.load('600 40px InterV'); await document.fonts.load('600 30px JBMono');
    await document.fonts.ready;
    await (scene.default || scene.build)(ctx);
    window.__seek = (t) => {
      ctx.tl.time(Math.min(Math.max(t, 0), ctx.tl.duration()), false);
      for (const fn of ctx._frameFns) fn(t, ctx);
    };
    window.__cue = (ref) => ctx.cue(ref);
    window.__seek(0);
    window.__info = { chapter: chapterId, start: chapter.start, end: chapter.end, duration: ctx.dur, sfx: ctx._sfx };
    window.__ready = true;
  } catch (e) {
    console.error(e);
    window.__error = String(e && e.stack || e);
  }
})();
