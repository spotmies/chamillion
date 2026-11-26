'use client';
// Runs a legacy page's body scripts once React has taken over the page, the way the browser ran them at the end of
// legacy's <body>: all classic scripts downloaded at once and run one after another in order (async = false), inline
// ones included (as blob: scripts, so they keep their place in that order); then module scripts (deferred in legacy).
// Running them after hydration means their changes to the page (classes, injected markup) can't make React's markup
// disagree with the server's. Downloading them one at a time instead would leave gaps between them, and app.js's
// first answers from the server could then arrive before the scripts it calls (settings.js…) had run.
import { useEffect } from 'react';

export type LegacyScript = { src?: string; code?: string; module?: boolean };
let ran = false; // once per page load (React's development mode mounts effects twice)

function element(s: LegacyScript): HTMLScriptElement {
  const el = document.createElement('script');
  if (s.module) el.type = 'module';
  el.src = s.src || URL.createObjectURL(new Blob([s.code || ''], { type: 'text/javascript' }));
  el.async = false; // in order, as legacy's parser-blocking scripts
  return el;
}

export function LegacyScripts({ scripts, mutedVideos = [] }: { scripts: LegacyScript[]; mutedVideos?: string[] }) {
  useEffect(() => {
    if (ran) return;
    ran = true;
    // React's server rendering leaves out `muted` (react#10389); browsers only autoplay muted video.
    for (const id of mutedVideos) { const v = document.getElementById(id) as HTMLVideoElement | null; if (v) { v.muted = true; v.setAttribute('muted', ''); } }
    // Inline handlers (onclick="…") as legacy wrote them: React can't render them, so they waited in data-legacy-on….
    for (const el of document.querySelectorAll('*')) {
      for (const at of [...el.attributes]) if (at.name.startsWith('data-legacy-on')) { el.setAttribute(at.name.slice(12), at.value); el.removeAttribute(at.name); }
    }
    const classic = scripts.filter((x) => !x.module).map(element), modules = scripts.filter((x) => x.module);
    const last = classic.at(-1);
    const thenModules = () => {
      // Legacy's classic scripts have all run: React screens waiting on its helpers (legacy.ts) can start.
      (window as unknown as { __legacyReady?: boolean }).__legacyReady = true;
      window.dispatchEvent(new Event('legacy-ready'));
      for (const s of modules) document.body.appendChild(element(s));
    };
    if (last) { last.addEventListener('load', thenModules, { once: true }); last.addEventListener('error', thenModules, { once: true }); }
    for (const el of classic) document.body.appendChild(el);
    if (!last) thenModules();
  }, [scripts, mutedVideos]);
  return null;
}
