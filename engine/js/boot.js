// Player bootstrap: loads script + timing + the video's scene module, builds the
// timeline, then exposes window.__seek(t) for the renderer (tools/render.cjs).
import { makeContext, estimateTiming } from './core.js';
import { mountCaptions } from './captions.js';

const q = new URLSearchParams(location.search);
const slug = q.get('video');
const mode = q.get('mode') || 'video';          // video | thumb | still
const base = q.get('base') || `/videos/${slug}`;
const scenePath = q.get('scene') || `${base}/scene.js`;

async function getJSON(url) { const r = await fetch(url); if (!r.ok) return null; return r.json(); }

(async () => {
  try {
    const stage = document.getElementById('stage');
    const script = (await getJSON(`${base}/script.json`)) || { slug, beats: [] };
    const timing = (await getJSON(`${base}/build/timing.json`)) || estimateTiming(script);
    const ctx = makeContext({ stage, script, timing, slug, mode });
    ctx.params = Object.fromEntries(q.entries());
    const scene = await import(scenePath);
    await document.fonts.load('800 80px Bricolage'); await document.fonts.load('600 40px InterV'); await document.fonts.load('600 30px JBMono');
    await document.fonts.ready;
    await (scene.default || scene.build)(ctx);
    if (mode === 'video' && scene.captions !== false) { mountCaptions(ctx); Object.assign(ctx.captions, scene.captionPos || {}); }
    const tail = scene.tail ?? 0.25;               // small breath before the loop restarts
    const duration = +(timing.duration + tail).toFixed(3);
    window.__seek = (t) => {
      ctx.tl.time(Math.min(t, ctx.tl.duration()), false);
      for (const fn of ctx._frameFns) fn(t, ctx);
    };
    window.__seek(0);
    if (mode === 'thumb') { const { thumbOverlay } = await import('./kit.js'); window.__seek(scene.thumbAt != null ? ctx.cue(scene.thumbAt) : 0); thumbOverlay(ctx, scene.thumb || {}); }
    window.__info = { duration, estimated: !!timing.estimated, sfx: ctx._sfx, thumbAt: scene.thumbAt != null ? ctx.cue(scene.thumbAt) : 0, chunks: (ctx.captionChunks || []).length };
    window.__ready = true;
  } catch (e) {
    console.error(e);
    window.__error = String(e && e.stack || e);
  }
})();
