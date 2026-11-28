// The Chamillion landing page (moved from sendon-v2 on 2026-11-26).
import type { Metadata, Viewport } from 'next';
import type { CSSProperties } from 'react';
import { LegacyScripts, type LegacyScript } from '../legacy-scripts';
import { IconsScript } from '../shell/icons.load';

export const metadata: Metadata = {
  title: "Chamillion · WhatsApp campaigns, handled",
  description: "Upload the sheet you already have and every person gets a personal WhatsApp message. See who read it, and answer every reply from one inbox. Built on the official WhatsApp Business API.",
  icons: { icon: [{ url: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%2220%2015%20360%20340%22%3E%3Cpath%20fill%3D%22%230b1220%22%20fill-rule%3D%22evenodd%22%20d%3D%22M%20196.378%2019.365%20C%20189.203%2022.653%2C%20188.722%2026.056%2C%20193.023%2043.092%20C%20196.689%2057.613%2C%20199%2069.417%2C%20199%2073.628%20C%20199%2079.043%2C%20197.895%2079.314%2C%20175.201%2079.457%20C%20157.781%2079.567%2C%20152.836%2079.947%2C%20144%2081.854%20C%2095.147%2092.398%2C%2059.142%20119.963%2C%2037.187%20163.628%20C%205.040%20227.565%2C%2029.370%20302.805%2C%2093.041%20336.355%20C%20139.384%20360.775%2C%20201.512%20351.314%2C%20229.996%20315.500%20C%20259.821%20277.999%2C%20248.597%20227.199%2C%20207%20211.426%20C%20195.952%20207.236%2C%20177.122%20207.164%2C%20166%20211.267%20C%20131.776%20223.895%2C%20122.179%20264.940%2C%20150.179%20278.932%20C%20162.718%20285.198%2C%20176.440%20280.150%2C%20177.719%20268.800%20C%20178.448%20262.333%2C%20175.523%20258.954%2C%20170.837%20260.851%20C%20162.515%20264.221%2C%20158%20262.014%2C%20158%20254.575%20C%20158%20242.070%2C%20175.829%20233.961%2C%20188.500%20240.702%20C%20216.361%20255.526%2C%20206.410%20296.768%2C%20172.620%20306.520%20C%20149.407%20313.220%2C%20118.805%20299.600%2C%20108.067%20277.788%20C%2093.534%20248.267%2C%20115.506%20206.520%2C%20153.233%20191.970%20C%20172.102%20184.694%2C%20186.359%20184.112%2C%20217%20189.368%20C%20272.403%20198.871%2C%20298.147%20197.298%2C%20338.961%20181.918%20C%20358.431%20174.581%2C%20372.525%20164.867%2C%20374.821%20157.202%20C%20378.296%20145.604%2C%20374.783%20127.837%2C%20364.980%20107.434%20C%20345.281%2066.433%2C%20296.209%2032.134%2C%20241.143%2020.877%20C%20228.225%2018.236%2C%20200.860%2017.312%2C%20196.378%2019.365%20M%20286.287%2071.943%20C%20263.597%2080.258%2C%20252.871%20105.169%2C%20262.824%20126.437%20C%20272.467%20147.044%2C%20296.991%20155.738%2C%20317.239%20145.728%20C%20325.922%20141.435%2C%20331.431%20135.894%2C%20335.739%20127.121%20C%20339.868%20118.715%2C%20339.838%20102.225%2C%20335.678%2093.752%20C%20331.543%2085.328%2C%20324.075%2077.654%2C%20316.273%2073.814%20C%20307.805%2069.645%2C%20294.775%2068.832%2C%20286.287%2071.943%20M%20314.500%2094.733%20C%20308.373%2096.267%2C%20303.998%20102.298%2C%20304.004%20109.200%20C%20304.019%20126.917%2C%20329.094%20127.782%2C%20332.612%20110.188%20C%20334.392%20101.289%2C%20323.938%2092.370%2C%20314.500%2094.733%22%2F%3E%3C%2Fsvg%3E", type: "image/svg+xml" }] },
};
export const viewport: Viewport = {"width":"device-width","initialScale":1,"viewportFit":"cover"};

const SCRIPTS: LegacyScript[] = [
  {
    "code": "window.__v2init[\"icons\"]();"
  },
  {
    "src": "/orb.js"
  },
  {
    "code": "\n  // The floating nav firms up once you scroll; the menu button opens the links on phones.\n  const nav = document.getElementById('nav');\n  const onScroll = () => nav.classList.toggle('scrolled', scrollY > 24);\n  addEventListener('scroll', onScroll, { passive: true }); onScroll();\n  const btn = document.getElementById('menuBtn'), menu = document.getElementById('mobileMenu');\n  btn.addEventListener('click', () => { const open = menu.classList.toggle('open'); btn.setAttribute('aria-expanded', String(open)); });\n  menu.addEventListener('click', (e) => { if (e.target.closest('a')) { menu.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); } });\n  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') menu.classList.remove('open'); });\n\n  // The hero's Super Intelligence: every letter starts as a flickering glyph and they lock in left to right (with a\n  // little jitter), then the plain text comes back with the gradient. A mouse hover replays it, faster.\n  (() => {\n    const el = document.querySelector('.hero .si-type');\n    if (!el) return;\n    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.classList.add('done'); return; }\n    const text = el.textContent, GLYPHS = '░▒▓█<>/\\\\|#%&*+=01';\n    const SOFT = ['#d45fa9', '#8a6cf0', '#45ade6'];\n    const tint = () => SOFT[(Math.random() * SOFT.length) | 0];\n    const pick = () => GLYPHS[(Math.random() * GLYPHS.length) | 0];\n    let running = false;\n    const run = (delay, step) => {\n      if (running) return;\n      running = true;\n      el.classList.remove('done');\n      el.textContent = '';\n      const cells = [];\n      [...text].forEach((ch, i) => {\n        if (ch === ' ') { el.append(' '); return; }\n        const s = document.createElement('span');\n        s.className = 'sc on'; s.textContent = ch; s.dataset.g = pick();\n        s.style.setProperty('--c', SOFT[Math.min(SOFT.length - 1, Math.floor((i / text.length) * SOFT.length))]); s.style.setProperty('--g', tint());\n        el.append(s);\n        cells.push({ s, at: delay + i * step + Math.random() * step * 2 });\n      });\n      const t0 = performance.now();\n      let last = 0;\n      const tick = (now) => {\n        const t = now - t0, flip = now - last > 55;\n        if (flip) last = now;\n        let left = 0;\n        for (const c of cells) {\n          if (!c.s.classList.contains('on')) continue;\n          if (t >= c.at) c.s.className = 'sc hit';\n          else { left++; if (flip) { c.s.dataset.g = pick(); c.s.style.setProperty('--g', tint()); } }\n        }\n        if (left) return requestAnimationFrame(tick);\n        setTimeout(() => { el.textContent = text; el.classList.add('done'); running = false; }, 650);\n      };\n      requestAnimationFrame(tick);\n    };\n    run(450, 55);\n    el.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') run(80, 30); });\n  })();\n\n  // The logo: the Chamillion chameleon, drawn inline so it can move. See \"The logo, in motion\" in the styles.\n  const MARK = `<svg viewBox=\"20 15 360 340\" aria-hidden=\"true\"><path fill=\"var(--chm-ink, #0b1220)\" fill-rule=\"evenodd\" d=\"M 196.378 19.365 C 189.203 22.653, 188.722 26.056, 193.023 43.092 C 196.689 57.613, 199 69.417, 199 73.628 C 199 79.043, 197.895 79.314, 175.201 79.457 C 157.781 79.567, 152.836 79.947, 144 81.854 C 95.147 92.398, 59.142 119.963, 37.187 163.628 C 5.040 227.565, 29.370 302.805, 93.041 336.355 C 139.384 360.775, 201.512 351.314, 229.996 315.500 C 259.821 277.999, 248.597 227.199, 207 211.426 C 195.952 207.236, 177.122 207.164, 166 211.267 C 131.776 223.895, 122.179 264.940, 150.179 278.932 C 162.718 285.198, 176.440 280.150, 177.719 268.800 C 178.448 262.333, 175.523 258.954, 170.837 260.851 C 162.515 264.221, 158 262.014, 158 254.575 C 158 242.070, 175.829 233.961, 188.500 240.702 C 216.361 255.526, 206.410 296.768, 172.620 306.520 C 149.407 313.220, 118.805 299.600, 108.067 277.788 C 93.534 248.267, 115.506 206.520, 153.233 191.970 C 172.102 184.694, 186.359 184.112, 217 189.368 C 272.403 198.871, 298.147 197.298, 338.961 181.918 C 358.431 174.581, 372.525 164.867, 374.821 157.202 C 378.296 145.604, 374.783 127.837, 364.980 107.434 C 345.281 66.433, 296.209 32.134, 241.143 20.877 C 228.225 18.236, 200.860 17.312, 196.378 19.365 M 286.287 71.943 C 263.597 80.258, 252.871 105.169, 262.824 126.437 C 272.467 147.044, 296.991 155.738, 317.239 145.728 C 325.922 141.435, 331.431 135.894, 335.739 127.121 C 339.868 118.715, 339.838 102.225, 335.678 93.752 C 331.543 85.328, 324.075 77.654, 316.273 73.814 C 307.805 69.645, 294.775 68.832, 286.287 71.943 M 314.500 94.733 C 308.373 96.267, 303.998 102.298, 304.004 109.200 C 304.019 126.917, 329.094 127.782, 332.612 110.188 C 334.392 101.289, 323.938 92.370, 314.500 94.733\"/></svg>`;\n  document.querySelectorAll('.mark').forEach((m) => { m.innerHTML = MARK; });\n  const fly = (m) => {\n    m.classList.remove('play', 'fly');\n    void m.offsetWidth; // restart\n    m.classList.add('fly');\n  };\n  document.querySelectorAll('.mark').forEach((m) => m.addEventListener('animationend', (e) => { if (e.animationName === 'm-fly') m.classList.remove('fly'); }));\n  document.querySelectorAll('.brand').forEach((b) => b.addEventListener('pointerenter', () => fly(b.querySelector('.mark'))));\n  const bandMark = document.getElementById('bandMark');\n  document.querySelector('.brand .mark')?.classList.add('play');\n  new IntersectionObserver((entries, io) => { if (entries[0].isIntersecting) { bandMark.classList.add('play'); io.disconnect(); } }, { threshold: 0.6 }).observe(bandMark);\n\n  // Animated icons (icons.js): each plays once as it scrolls into view, a beat after the one before it, and again on hover.\n  // (Without icons.js the page still works, just with no icons.)\n  window.LA?.hydrate();\n  const settle = (el) => setTimeout(() => window.LA?.stop(el), 1400);\n  const seen = new IntersectionObserver((entries) => entries.filter((e) => e.isIntersecting).forEach((e, k) => {\n    seen.unobserve(e.target);\n    setTimeout(() => { window.LA?.play(e.target); settle(e.target); }, k * 120);\n  }), { threshold: 0.6 });\n  document.querySelectorAll('.la-host').forEach((el) => seen.observe(el));\n\n  // Scenes (see \"Scenes\" in the styles): each [data-at] part gets .is-on at its time once the scene is on screen.\n  // A looping scene fades its passing parts, resets them and plays again, and stops (reset) when it scrolls away.\n  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) document.querySelectorAll('.sv').forEach((sc) => {\n    const parts = [...sc.querySelectorAll('[data-at]')], loop = parseFloat(sc.dataset.loop) || 0;\n    let timers = [], first = true, done = false;\n    const later = (s, fn) => timers.push(setTimeout(fn, s * 1000));\n    const reset = (all) => {\n      sc.classList.add('rs'); sc.classList.remove('out');\n      parts.forEach((p) => { if (all || !p.hasAttribute('data-keep')) p.classList.remove('is-on'); });\n      sc.getBoundingClientRect(); // apply the reset before transitions come back\n      sc.classList.remove('rs');\n    };\n    const run = () => {\n      parts.forEach((p) => { if (first || !p.hasAttribute('data-keep')) later(parseFloat(p.dataset.at), () => p.classList.add('is-on')); });\n      first = false;\n      if (!loop) { done = true; return; }\n      later(loop - 0.6, () => sc.classList.add('out'));\n      later(loop, () => { timers = []; reset(false); run(); });\n    };\n    sc.classList.add('armed');\n    new IntersectionObserver(([e]) => {\n      sc.classList.toggle('in', e.isIntersecting);\n      if (e.isIntersecting) { if (!done && !timers.length) run(); }\n      else if (loop) { timers.forEach(clearTimeout); timers = []; first = true; reset(true); }\n    }, { threshold: 0.35 }).observe(sc);\n  });\n\n  // How it works (see \"How it works\" in the styles): one step open at a time, and its scene restarts each time it opens.\n  // On a big enough screen the scroll drives it (the section pins and each stretch of scroll is a step). Otherwise, when\n  // the line under the open step has filled, the next opens; it waits while the section is off screen or the pointer rests\n  // on the scene. With reduced motion nothing advances by itself: scroll or a click shows that step's finished scene.\n  (() => {\n    const hw = document.getElementById('hw'), stage = document.getElementById('hwStage');\n    const items = [...hw.querySelectorAll('.hw-item')], scenes = [...stage.querySelectorAll('.hw-scene')];\n    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;\n    let cur = 0, seen = false, inView = false, resting = false;\n    const go = (i) => {\n      cur = i;\n      items.forEach((li, k) => {\n        li.classList.remove('is-active');\n        li.querySelector('.hw-step').setAttribute('aria-selected', String(k === i));\n      });\n      scenes.forEach((sc, k) => { sc.classList.toggle('is-active', k === i); sc.classList.remove('on'); if (k === i) sc.removeAttribute('aria-hidden'); else sc.setAttribute('aria-hidden', 'true'); });\n      void stage.offsetWidth; // restart the bar and the scene from the beginning\n      items[i].classList.add('is-active'); scenes[i].classList.add('on');\n      stage.dataset.step = i;\n      window.LA?.play(scenes[i]); settle(scenes[i]);\n    };\n    const hold = () => hw.classList.toggle('paused', !inView || resting);\n    // Scroll mode (see .hw-track): where you are in the track picks the step and fills its line.\n    const track = document.getElementById('hwTrack'), pinnable = matchMedia('(min-width: 901px) and (min-height: 640px)');\n    const scrolly = () => pinnable.matches;\n    const span = () => { const pin = parseFloat(getComputedStyle(hw).top) || 0; const r = track.getBoundingClientRect(); return { pin, r, total: Math.max(1, r.height - hw.offsetHeight) }; };\n    let queued = false;\n    const onScroll = () => {\n      queued = false;\n      if (!scrolly()) return;\n      const { pin, r, total } = span();\n      const p = Math.min(1, Math.max(0, (pin - r.top) / total)) * items.length;\n      const i = Math.min(items.length - 1, Math.floor(p));\n      if (i !== cur || !seen) { seen = true; go(i); }\n      items.forEach((li, k) => li.querySelector('.hw-bar i').style.setProperty('--bp', k < i ? 1 : k === i ? Math.min(1, p - i) : 0));\n    };\n    const mode = () => { hw.classList.toggle('scrolly', scrolly()); onScroll(); };\n    addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });\n    addEventListener('resize', mode); pinnable.addEventListener('change', mode);\n    // A click jumps to that step: in scroll mode by scrolling to its stretch of the track.\n    items.forEach((li, k) => li.querySelector('.hw-step').addEventListener('click', () => {\n      if (!scrolly()) return go(k);\n      const { pin, r, total } = span();\n      scrollTo({ top: scrollY + r.top - pin + ((k + 0.08) / items.length) * total, behavior: calm ? 'auto' : 'smooth' });\n    }));\n    items.forEach((li) => li.querySelector('.hw-bar i').addEventListener('animationend', () => { if (!calm && !scrolly()) go((cur + 1) % items.length); }));\n    // Arrow keys move between the steps, as tabs do.\n    hw.querySelector('.hw-steps').addEventListener('keydown', (e) => {\n      if (!['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft'].includes(e.key)) return;\n      e.preventDefault();\n      const n = (cur + (e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : items.length - 1)) % items.length;\n      items[n].querySelector('.hw-step').click(); items[n].querySelector('.hw-step').focus({ preventScroll: true });\n    });\n    stage.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { resting = true; hold(); } });\n    stage.addEventListener('pointerleave', () => { resting = false; hold(); });\n    hw.classList.add('paused');\n    new IntersectionObserver(([e]) => {\n      inView = e.isIntersecting;\n      if (inView && !seen && !scrolly()) { seen = true; go(0); } // the first scene starts fresh once someone can see it\n      hold();\n    }, { threshold: 0.3 }).observe(stage);\n    mode();\n  })();\n\n  // Footer: \"Chamillion\" in halftone dots (see \"Footer\" in the styles). The word is set once on a hidden mask at a size that fills\n  // the width; each grid cell's coverage becomes a dot. Dots spring home after the pointer pushes them, warming to pink as they\n  // go; a click sends a ring outward. The loop sleeps when everything is home, and stops off screen.\n  (() => {\n    const root = document.getElementById('hwf'), canvas = root.querySelector('canvas'), ctx = canvas.getContext('2d');\n    document.getElementById('hwfYear').textContent = new Date().getFullYear();\n    document.getElementById('hwfUp').addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));\n    if (!ctx) return;\n    const WORD = 'Chamillion', FONT = '\"General Sans\", system-ui, -apple-system, sans-serif', WEIGHT = 700;\n    const INK = [226, 220, 255], WARM = [243, 163, 212], RADIUS = 80, CROP = 0.2;\n    let GAP = 6; // dot spacing; finer on phones, where the word is small\n    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;\n    let w = 0, h = 0, dpr = 1, px = -1e5, py = -1e5, raf = 0, visible = false, awake = true, ring = { x: 0, y: 0, t: -1 };\n    let dots = new Float32Array(0), count = 0, grain = null; // per dot: x, y, vx, vy, homeX, homeY, radius\n\n    const layout = () => {\n      const r = root.getBoundingClientRect();\n      w = Math.max(1, Math.round(r.width)); h = Math.max(1, Math.round(r.height)); GAP = w < 600 ? 4 : 6;\n      dpr = Math.min(devicePixelRatio || 1, 2);\n      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);\n      const mask = document.createElement('canvas'); mask.width = w; mask.height = h;\n      const m = mask.getContext('2d', { willReadFrequently: true });\n      m.font = `${WEIGHT} 100px ${FONT}`;\n      const size = (w * 0.98 / m.measureText(WORD).width) * 100;\n      m.font = `${WEIGHT} ${size}px ${FONT}`;\n      const box = m.measureText(WORD), cap = box.actualBoundingBoxAscent || size * 0.72;\n      m.fillStyle = '#000'; m.textBaseline = 'alphabetic';\n      m.fillText(WORD, (w - box.width) / 2, h + cap * CROP);\n      const img = m.getImageData(0, 0, w, h).data, list = [];\n      for (let gy = 0; gy < Math.ceil(h / GAP); gy++) for (let gx = 0; gx < Math.ceil(w / GAP); gx++) {\n        let sum = 0; // coverage: mean alpha of a 3×3 sample in the cell\n        for (let sy = 0; sy < 3; sy++) for (let sx = 0; sx < 3; sx++) {\n          const x = Math.min(w - 1, Math.floor(gx * GAP + (sx + 0.5) * GAP / 3)), y = Math.min(h - 1, Math.floor(gy * GAP + (sy + 0.5) * GAP / 3));\n          sum += img[(y * w + x) * 4 + 3];\n        }\n        const cov = sum / (9 * 255);\n        if (cov < 0.06) continue;\n        const hx = gx * GAP + GAP / 2, hy = gy * GAP + GAP / 2;\n        list.push(hx, hy, 0, 0, hx, hy, Math.sqrt(cov) * GAP * 0.56); // area-true radius, so the tone stays even\n      }\n      dots = new Float32Array(list); count = list.length / 7;\n      grain = document.createElement('canvas'); grain.width = grain.height = 256;\n      const g = grain.getContext('2d'), id = g.createImageData(256, 256);\n      for (let i = 0; i < id.data.length; i += 4) { id.data[i] = id.data[i + 1] = id.data[i + 2] = Math.random() * 255; id.data[i + 3] = Math.random() < 0.5 ? 0 : 255; }\n      g.putImageData(id, 0, 0);\n      awake = true;\n    };\n\n    const draw = (now) => {\n      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);\n      ctx.clearRect(0, 0, w, h); // the footer's own gradient shows through\n      const r = reduced ? 0 : RADIUS, age = ring.t < 0 ? 1e9 : now - ring.t, ringR = age * 0.9;\n      let moving = false;\n      for (let i = 0; i < count; i++) {\n        const j = i * 7, hx = dots[j + 4], hy = dots[j + 5];\n        let x = dots[j], y = dots[j + 1], vx = dots[j + 2], vy = dots[j + 3];\n        if (!reduced) {\n          if (age < 900) { // the click ring\n            const dx = hx - ring.x, dy = hy - ring.y, d = Math.sqrt(dx * dx + dy * dy) + 0.001, band = 1 - Math.min(1, Math.abs(d - ringR) / 26);\n            if (band > 0) { const f = band * 3.2 * (1 - age / 900); vx += dx / d * f; vy += dy / d * f; }\n          }\n          const dx = x - px, dy = y - py, d2 = dx * dx + dy * dy; // the pointer's push\n          if (r > 0 && d2 < r * r) { const d = Math.sqrt(d2) + 0.001, f = (1 - d / r) * 2.6; vx += dx / d * f; vy += dy / d * f; }\n          vx = (vx + (hx - x) * 0.05) * 0.84; vy = (vy + (hy - y) * 0.05) * 0.84; // spring home, damped\n          x += vx; y += vy;\n          if (Math.abs(vx) + Math.abs(vy) > 0.02 || Math.abs(x - hx) + Math.abs(y - hy) > 0.05) moving = true;\n          else { x = hx; y = hy; vx = vy = 0; }\n          dots[j] = x; dots[j + 1] = y; dots[j + 2] = vx; dots[j + 3] = vy;\n        }\n        const k = Math.min(1, Math.hypot(x - hx, y - hy) / 28);\n        ctx.fillStyle = k > 0.02 ? `rgb(${INK.map((c, n) => Math.round(c + (WARM[n] - c) * k))})` : `rgb(${INK})`;\n        ctx.beginPath(); ctx.arc(x, y, dots[j + 6], 0, 6.2832); ctx.fill();\n      }\n      if (grain) { // fine print grain over everything\n        ctx.globalAlpha = 0.045; ctx.globalCompositeOperation = 'overlay';\n        ctx.fillStyle = ctx.createPattern(grain, 'repeat'); ctx.fillRect(0, 0, w, h);\n        ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';\n      }\n      awake = moving || age < 900 || px > -1e4;\n    };\n    const loop = (now) => { raf = 0; if (!visible) return; draw(now); if (awake) raf = requestAnimationFrame(loop); };\n    const wake = () => { awake = true; if (!raf && visible) raf = requestAnimationFrame(loop); };\n    const local = (e) => { const b = canvas.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };\n    root.addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; [px, py] = local(e); wake(); });\n    root.addEventListener('pointerleave', () => { px = py = -1e5; wake(); });\n    root.addEventListener('pointerdown', (e) => {\n      if (reduced || e.target.closest('a, button')) return;\n      const [x, y] = local(e); ring = { x, y, t: performance.now() }; wake();\n    });\n    layout(); draw(performance.now());\n    let lastW = w;\n    new ResizeObserver(() => { if (Math.round(root.getBoundingClientRect().width) === lastW && canvas.width) return; layout(); lastW = w; draw(performance.now()); wake(); }).observe(root);\n    new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) wake(); }).observe(root);\n    document.fonts?.ready.then(() => { layout(); draw(performance.now()); wake(); }); // re-set the word once General Sans lands\n  })();\n\n  // \"Get started\": five dotted double-chevrons in its knob, each dot a beat behind the last, so they ripple in a wave.\n  document.querySelectorAll('.go-knob').forEach((knob) => {\n    const DOTS = [[2, 2, 0], [5, 5, .05], [8, 8, .1], [5, 11, .15], [2, 14, .2], [6, 2, .05], [9, 5, .1], [12, 8, .15], [9, 11, .2], [6, 14, .25]];\n    knob.innerHTML = [0, 1, 2, 3, 4].map((i) => `<svg width=\"14\" height=\"16\" viewBox=\"0 0 14 16\">${DOTS.map(([x, y, d]) =>\n      `<circle cx=\"${x}\" cy=\"${y}\" r=\"1\" style=\"animation-delay:${(i * .12 + d).toFixed(2)}s\"/>`).join('')}</svg>`).join('');\n  });\n\n  // Reveal on scroll (see \"Reveal on scroll\" in the styles). Headings zoom from further than large blocks.\n  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {\n    const groups = [\n      ['.sec-head > *, .band > .mono, .band > h2, .band > p, .clients > .mono, .si-copy > .si-tag, .si-copy > h2, .si-copy > .si-lead, .em-copy > .em-tag, .em-copy > h2, .em-copy > .em-lead', 1.22],\n      ['.logo, .feat, .go3-card, .qa, .hw-item, .band > .hero-cta, .band-mark, .trust-panel .trust > div, .plan, .ct-row, .si-points li, .em-points li, .em-cta', 1.1],\n      ['.hw-stage, .si-stage, .em-stage, .cmp-card, .ct-stage, .trust-panel .pipe, .marquee, .rates', 1.05],\n    ];\n    const marked = [];\n    groups.forEach(([sel, z]) => document.querySelectorAll('main ' + sel).forEach((el) => {\n      if (el.closest('.hero') || el.classList.contains('zr')) return;\n      el.classList.add('zr'); el.style.setProperty('--z', z); marked.push(el);\n    }));\n    const reveal = new IntersectionObserver((entries) => {\n      // Already scrolled past (a jump from the nav, or a reload part-way down): just show it, no entrance.\n      entries.filter((e) => !e.isIntersecting && e.boundingClientRect.bottom < 0).forEach((e) => { reveal.unobserve(e.target); e.target.classList.remove('zr'); });\n      entries.filter((e) => e.isIntersecting)\n        .sort((x, y) => (x.target.compareDocumentPosition(y.target) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))\n        .forEach((e, k) => { reveal.unobserve(e.target); e.target.style.setProperty('--zd', `${Math.min(k, 8) * 0.08}s`); e.target.classList.add('zr-in'); });\n    }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });\n    marked.forEach((el) => reveal.observe(el));\n  }\n\n  // The hero chameleon (see \"Hero chameleon\" in the styles): its eye follows the pointer (and looks around by itself when\n  // the pointer rests or on touch screens), the colour fringes lean away from the pointer, and a click (or the first view)\n  // flicks its tongue. Off screen the drifting colours pause; with reduced motion it all stands still.\n  (() => {\n    const stage = document.getElementById('mascotStage');\n    const svg = stage && stage.querySelector('svg');\n    if (!svg) return;\n    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { svg.pauseAnimations && svg.pauseAnimations(); return; }\n    const pupil = svg.querySelector('.m-pupil'), EYE = { x: 299.2, y: 110.2 }, MAX = 21;\n    let tx = 19, ty = 0, x = 19, y = 0, moved = 0, raf = 0;\n    const step = () => {\n      raf = 0; x += (tx - x) * 0.16; y += (ty - y) * 0.16;\n      pupil.setAttribute('transform', 'translate(' + x.toFixed(2) + ' ' + y.toFixed(2) + ')');\n      if (Math.abs(tx - x) + Math.abs(ty - y) > 0.05) raf = requestAnimationFrame(step);\n    };\n    const go = () => { if (!raf) raf = requestAnimationFrame(step); };\n    const look = (cx, cy) => {\n      const m = svg.getScreenCTM(); if (!m) return;\n      const ex = m.a * EYE.x + m.c * EYE.y + m.e, ey = m.b * EYE.x + m.d * EYE.y + m.f;\n      const dx = cx - ex, dy = cy - ey, d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 140) * MAX;\n      tx = (dx / d) * k; ty = (dy / d) * k; go();\n    };\n    addEventListener('pointermove', (e) => {\n      if (e.pointerType !== 'mouse') return;\n      moved = Date.now(); look(e.clientX, e.clientY);\n      const r = stage.getBoundingClientRect();\n      stage.style.setProperty('--px', ((e.clientX - r.left - r.width / 2) / innerWidth).toFixed(3));\n      stage.style.setProperty('--py', ((e.clientY - r.top - r.height / 2) / innerHeight).toFixed(3));\n    }, { passive: true });\n    setInterval(() => {\n      if (Date.now() - moved < 2500 || document.hidden) return;\n      const a = Math.random() * Math.PI * 2, k = Math.random() < 0.3 ? MAX * 0.9 : Math.random() * MAX;\n      tx = Math.cos(a) * k; ty = Math.sin(a) * k * 0.8; go();\n    }, 1900);\n    const lick = () => { svg.classList.remove('lick'); void svg.getBoundingClientRect(); svg.classList.add('lick'); };\n    svg.addEventListener('animationend', (e) => { if (e.animationName === 'chm-tongue') svg.classList.remove('lick'); });\n    window.chmLook = (cx, cy) => { moved = Date.now(); look(cx, cy); };\n    window.chmLick = lick;\n    // (no lick on click)\n    new IntersectionObserver(([en]) => { if (en.isIntersecting) svg.unpauseAnimations(); else svg.pauseAnimations(); }).observe(stage);\n  })();\n\n  // Super Intelligence: the Assistant's own orb from the app (orb.js, the dotted sphere in its sidebar), its dots filled\n  // with the brand gradient (#orbGrad). In the AI section the Assistant's orb follows the scene: resting, then searching\n  // while it reads, working while it builds the plan. The hero's Super Intelligence node carries one too.\n  (() => {\n    if (!window.Orb) return;\n    const STATE = { breathing: 'base', searching: 'searching', composing: 'working' };\n    let n = 0;\n    const mountAt = (el, state, size) => {\n      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');\n      svg.setAttribute('class', el.getAttribute('class') || '');\n      if (el.id) svg.id = el.id;\n      svg.setAttribute('aria-hidden', 'true');\n      el.replaceWith(svg);\n      const h = { svg, size, orb: null };\n      const gid = 'orbGrad' + (++n);\n      h.set = (st) => {\n        if (h.orb) h.orb.destroy();\n        h.orb = Orb.mount(svg, { state: st, size, dotSize: 1.2 });\n        // its own gradient, measured in the orb's own box (a shared one would be measured against the hidden sprite)\n        const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');\n        defs.innerHTML = '<linearGradient id=\"' + gid + '\" gradientUnits=\"userSpaceOnUse\" x1=\"0\" y1=\"0\" x2=\"' + size + '\" y2=\"' + size + '\"><stop offset=\"0\" stop-color=\"#d45fa9\"/><stop offset=\".5\" stop-color=\"#8a6cf0\"/><stop offset=\"1\" stop-color=\"#45ade6\"/></linearGradient>';\n        svg.prepend(defs);\n        svg.setAttribute('fill', 'url(#' + gid + ')');\n      };\n      h.set(state);\n      return h;\n    };\n    const orbs = {};\n    document.querySelectorAll('#ai [data-orb]').forEach((el) => {\n      const size = parseFloat(el.style.getPropertyValue('--o')) || 24;\n      const h = mountAt(el, STATE[el.dataset.orb] || 'base', size);\n      if (el.id) orbs[el.id] = h;\n    });\n    window.chmOrb = (el, state, size) => mountAt(el, state, size);\n    const head = orbs.siOrb, stage = document.querySelector('.si-stage');\n    if (!head || !stage || matchMedia('(prefers-reduced-motion: reduce)').matches) return;\n    new MutationObserver((m, mo) => {\n      if (!stage.classList.contains('zr-in')) return;\n      mo.disconnect();\n      [[1100, 'searching'], [2900, 'working'], [4700, 'base']].forEach(([t, st]) => setTimeout(() => head.set(st), t));\n    }).observe(stage, { attributes: true, attributeFilter: ['class'] });\n  })();\n\n  // Hero canvas (see \"Hero canvas\" in the styles): one workflow that works for any business. The chameleon's cursors\n  // (Planner, Writer, Caller) fly out of it, drop the nodes, drag the connectors and type the WhatsApp message. Then it\n  // runs: leads are sorted, messaged on WhatsApp, followed up by email, then called; the qualified ones land in the\n  // output. A pulse travels each connector, nodes light up, timers count, checklists tick, the activity feed fills, and\n  // the chameleon (bottom right) follows every cursor. Then it runs again for the\n  // next leads: the Writer retypes the message with the next name.\n  (() => {\n    const hx = document.getElementById('hx');\n    if (!hx) return;\n    const canvas = hx.querySelector('.hx-canvas'), nodesEl = hx.querySelector('.hx-nodes'), edgesEl = hx.querySelector('.hx-edges');\n    const logEl = hx.querySelector('.hx-log-list'), statusEl = hx.querySelector('[data-x=\"status\"]');\n    const curs = [...hx.querySelectorAll('.hx-cur')];\n    const NODES = [{\"id\":\"in\",\"tag\":\"Input\",\"icon\":\"sheet\",\"eye\":\"Trigger\",\"title\":\"Every lead you have\",\"t\":\"0.4\",\"files\":[\"leads.csv\",\"Sheet\",\"Ads\"],\"meta\":\"2,400 leads, any business\"},{\"id\":\"ai\",\"tag\":\"Action\",\"icon\":\"orb\",\"eye\":\"AI\",\"title\":\"Sort and score\",\"t\":\"1.8\",\"checks\":[\"Cleaned 2,400 numbers\",\"Scored by intent\",\"Picked a channel for each\"]},{\"id\":\"wa\",\"tag\":\"Action\",\"icon\":\"wa\",\"eye\":\"WhatsApp · Day 0\",\"title\":\"Message by name\",\"t\":\"2.6\",\"msg\":\"Hi {n}, you asked about us last month. Still interested? I can send the details right here.\"},{\"id\":\"mail\",\"tag\":\"Action\",\"icon\":\"mail\",\"eye\":\"Email · Day 2\",\"title\":\"No reply? Email them\",\"t\":\"1.2\",\"checks\":[\"Sent with their details\",\"1,120 opened\"]},{\"id\":\"call\",\"tag\":\"Action\",\"icon\":\"call\",\"eye\":\"Call · Day 4\",\"title\":\"Opened? Call them\",\"t\":\"3.1\",\"checks\":[\"640 calls placed\",\"92 meetings booked\"]},{\"id\":\"out\",\"tag\":\"Output\",\"icon\":\"star\",\"eye\":\"Qualified\",\"title\":\"Ready to close\",\"t\":\"0.3\",\"kv\":[[\"Hot\",\"312 leads\"],[\"Booked\",\"92 meetings\"],[\"Replies\",\"All answered\"],[\"Status\",\"Qualified\"]]}];\n    const ICONS = {\"sheet\":\"<svg viewBox=\\\"0 0 24 24\\\" width=\\\"15\\\" height=\\\"15\\\" fill=\\\"none\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2\\\" stroke-linecap=\\\"round\\\" stroke-linejoin=\\\"round\\\"><rect x=\\\"4\\\" y=\\\"4\\\" width=\\\"16\\\" height=\\\"16\\\" rx=\\\"3\\\"/><path class=\\\"a-draw\\\" pathLength=\\\"1\\\" d=\\\"M4 10h16\\\"/><path class=\\\"a-draw a-late\\\" pathLength=\\\"1\\\" d=\\\"M10 4v16\\\"/></svg>\",\"wa\":\"<svg viewBox=\\\"0 0 24 24\\\" width=\\\"15\\\" height=\\\"15\\\" fill=\\\"none\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2\\\" stroke-linecap=\\\"round\\\" stroke-linejoin=\\\"round\\\"><g class=\\\"a-wiggle\\\"><path d=\\\"M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z\\\"/><path class=\\\"a-dot\\\" d=\\\"M8.5 12h.01\\\"/><path class=\\\"a-dot a-d2\\\" d=\\\"M12.5 12h.01\\\"/><path class=\\\"a-dot a-d3\\\" d=\\\"M16.5 12h.01\\\"/></g></svg>\",\"mail\":\"<svg viewBox=\\\"0 0 24 24\\\" width=\\\"15\\\" height=\\\"15\\\" fill=\\\"none\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2\\\" stroke-linecap=\\\"round\\\" stroke-linejoin=\\\"round\\\"><g class=\\\"a-bob\\\"><rect x=\\\"3\\\" y=\\\"5\\\" width=\\\"18\\\" height=\\\"14\\\" rx=\\\"3\\\"/><path class=\\\"a-draw\\\" pathLength=\\\"1\\\" d=\\\"m4 7 8 6 8-6\\\"/></g></svg>\",\"call\":\"<svg viewBox=\\\"0 0 24 24\\\" width=\\\"15\\\" height=\\\"15\\\" fill=\\\"none\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2\\\" stroke-linecap=\\\"round\\\" stroke-linejoin=\\\"round\\\"><path class=\\\"a-ring\\\" d=\\\"M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2\\\"/></svg>\",\"star\":\"<svg viewBox=\\\"0 0 24 24\\\" width=\\\"15\\\" height=\\\"15\\\" fill=\\\"none\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2\\\" stroke-linecap=\\\"round\\\" stroke-linejoin=\\\"round\\\"><path class=\\\"a-pop\\\" d=\\\"m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z\\\"/></svg>\",\"timer\":\"<svg viewBox=\\\"0 0 24 24\\\" width=\\\"12\\\" height=\\\"12\\\" fill=\\\"none\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2\\\" stroke-linecap=\\\"round\\\" stroke-linejoin=\\\"round\\\"><circle cx=\\\"12\\\" cy=\\\"13\\\" r=\\\"8\\\"/><path d=\\\"M10 2h4\\\"/><path class=\\\"a-hand\\\" d=\\\"M12 13V9\\\"/></svg>\",\"file\":\"<svg viewBox=\\\"0 0 24 24\\\" width=\\\"11\\\" height=\\\"11\\\" fill=\\\"none\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2\\\" stroke-linecap=\\\"round\\\" stroke-linejoin=\\\"round\\\"><path d=\\\"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z\\\"/><path class=\\\"a-draw\\\" pathLength=\\\"1\\\" d=\\\"M14 3v5h5\\\"/></svg>\"};\n    const COLOR = { Input: '#45ade6', Action: '#8a6cf0', Output: '#d45fa9' };\n    const CH = { wa: '#8a6cf0', mail: '#45ade6', call: '#d45fa9', out: '#6a4fd8' };\n    const NAMES = ['Priya', 'Rahul', 'Meera', 'Arjun', 'Sana', 'Kabir', 'Nisha', 'Dev'];\n    const POS = { in: [2.5, 36], ai: [26, 36], wa: [50, 4], mail: [50, 39.5], call: [50, 71], out: [74, 6] };\n    const WIDE = [['in', 'ai'], ['ai', 'wa'], ['ai', 'mail'], ['ai', 'call'], ['wa', 'out'], ['mail', 'out'], ['call', 'out']];\n    const NARROW = [['in', 'ai'], ['ai', 'wa'], ['wa', 'mail'], ['mail', 'call'], ['call', 'out']];\n    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;\n    const narrow = () => matchMedia('(max-width: 1000px)').matches;\n    const h = (s) => String(s).replace(/[&<>\"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;' })[ch]);\n    let nodes = {}, token = 0, round = 0, visible = true, lead = -1;\n    const state = { drawn: new Set(), lit: new Set(), run: new Set() };\n    const msgFor = (n) => NODES.find((x) => x.id === 'wa').msg.replace('{n}', n);\n    const body = (n) => {\n      let out = '';\n      if (n.files) out += '<div class=\"hn-files\">' + n.files.map((f) => '<span class=\"hn-file\">' + ICONS.file + h(f) + '</span>').join('') + '</div><p class=\"hn-meta\">' + h(n.meta) + '</p>';\n      if (n.msg) out += '<p class=\"hn-msg\"></p>';\n      if (n.kv) out += '<dl class=\"hn-kv\">' + n.kv.map((kv, i) => '<dt>' + h(kv[0]) + '</dt><dd>' + (i === n.kv.length - 1 ? '<em>' + h(kv[1]) + '</em>' : h(kv[1])) + '</dd>').join('') + '</dl>';\n      if (n.checks) out += '<ul class=\"hn-ck\">' + n.checks.map((x) => '<li>' + h(x) + '</li>').join('') + '</ul>';\n      return '<div class=\"hn-body\">' + out + '</div>';\n    };\n    const build = () => {\n      nodesEl.innerHTML = ''; nodes = {};\n      for (const n of NODES) {\n        const el = document.createElement('div');\n        el.className = 'hn hn-' + n.id;\n        el.style.setProperty('--c', COLOR[n.tag]);\n        el.style.left = POS[n.id][0] + '%'; el.style.top = POS[n.id][1] + '%';\n        el.innerHTML = '<span class=\"hn-tag\">' + n.tag + '</span><div class=\"hn-head\"><span class=\"hn-ic\">' + (n.icon === 'orb' ? '<span class=\"hn-orb\"></span>' : ICONS[n.icon]) + '</span><div class=\"hn-h\"><p class=\"hn-eye\">' + h(n.eye) + '</p><p class=\"hn-title\">' + h(n.title) + '</p></div><span class=\"hn-time\">' + ICONS.timer + '<b>0.0</b>&nbsp;sec</span></div>' + body(n);\n        nodesEl.appendChild(el);\n        nodes[n.id] = { el, n };\n        if (n.icon === 'orb' && window.chmOrb) window.chmOrb(el.querySelector('.hn-orb'), 'reasoning', 20);\n      }\n    };\n    const elbow = (sx, sy, tx, ty) => {\n      if (Math.abs(ty - sy) < 2) return 'M' + sx + ' ' + sy + 'H' + tx;\n      const mx = (sx + tx) / 2, r = Math.min(12, Math.abs(ty - sy) / 2, Math.abs(mx - sx)), dy = ty > sy ? 1 : -1;\n      return 'M' + sx + ' ' + sy + 'H' + (mx - r) + 'Q' + mx + ' ' + sy + ' ' + mx + ' ' + (sy + dy * r) + 'V' + (ty - dy * r) + 'Q' + mx + ' ' + ty + ' ' + (mx + r) + ' ' + ty + 'H' + tx;\n    };\n    const ends = (a, b) => {\n      const c0 = canvas.getBoundingClientRect(), ra = nodes[a].el.getBoundingClientRect(), rb = nodes[b].el.getBoundingClientRect();\n      if (narrow()) { const x = ra.left - c0.left + 34; return [x, ra.bottom - c0.top, x, rb.top - c0.top - 26]; }\n      return [ra.right - c0.left, ra.top - c0.top + 30, rb.left - c0.left, rb.top - c0.top + 30];\n    };\n    const draw = () => {\n      const c0 = canvas.getBoundingClientRect();\n      edgesEl.setAttribute('viewBox', '0 0 ' + c0.width + ' ' + c0.height);\n      let out = '';\n      for (const [a, b] of (narrow() ? NARROW : WIDE)) {\n        if (!nodes[a] || !nodes[b]) continue;\n        const [sx, sy, tx, ty] = ends(a, b);\n        const d = narrow() ? 'M' + sx + ' ' + sy + 'V' + ty : elbow(sx, sy, tx, ty);\n        const id = a + '-' + b, c1 = COLOR[nodes[a].n.tag], c2 = COLOR[nodes[b].n.tag];\n        const cls = 'he' + (state.drawn.has(id) ? ' drawn' : '') + (state.lit.has(id) ? ' lit' : '');\n        out += '<g class=\"' + cls + '\" data-e=\"' + id + '\"><defs><linearGradient id=\"he-' + id + '\" gradientUnits=\"userSpaceOnUse\" x1=\"' + sx + '\" y1=\"' + sy + '\" x2=\"' + (tx + 0.01) + '\" y2=\"' + (ty + 0.01) + '\"><stop offset=\"0\" stop-color=\"' + c1 + '\"/><stop offset=\"1\" stop-color=\"' + c2 + '\"/></linearGradient></defs>'\n          + '<path class=\"he-base\" pathLength=\"1\" d=\"' + d + '\"/><path class=\"he-tube\" d=\"' + d + '\" stroke=\"url(#he-' + id + ')\"/>'\n          + '<path class=\"he-comet\" pathLength=\"1\" d=\"' + d + '\" stroke=\"url(#he-' + id + ')\"/><path class=\"he-head\" pathLength=\"1\" d=\"' + d + '\"/>'\n          + '<circle class=\"he-dot\" cx=\"' + sx + '\" cy=\"' + sy + '\" r=\"3.5\" style=\"--c:' + c1 + '\"/><circle class=\"he-dot\" cx=\"' + tx + '\" cy=\"' + ty + '\" r=\"3.5\" style=\"--c:' + c2 + '\"/></g>';\n      }\n      edgesEl.innerHTML = out;\n    };\n    const g = (id) => edgesEl.querySelector('[data-e=\"' + id + '\"]');\n    const drawEdge = (id) => { state.drawn.add(id); const e = g(id); if (e) e.classList.add('drawn'); };\n    const pulse = (...ids) => ids.forEach((id) => {\n      state.lit.add(id);\n      const e = g(id); if (e) { e.classList.remove('run'); void e.getBoundingClientRect(); e.classList.add('lit', 'run'); }\n    });\n    // cursors live in the panel's coordinates\n    const rel = (x, y) => { const r = hx.getBoundingClientRect(); return [x - r.left, y - r.top]; };\n    const move = (i, x, y, t) => { const cu = curs[i]; cu.style.setProperty('--t', (t || 900) + 'ms'); cu.style.setProperty('--x', x.toFixed(1) + 'px'); cu.style.setProperty('--y', y.toFixed(1) + 'px'); lead = i; };\n    const at_ = (i, id, fx, fy, t) => { const r = nodes[id].el.getBoundingClientRect(); const p = rel(r.left + (fx < 1 ? r.width * fx : fx), r.top + (fy < 1 ? r.height * fy : fy)); move(i, p[0], p[1], t); };\n    const handle = (i, id, side, t) => {\n      const r = nodes[id].el.getBoundingClientRect(), v = narrow();\n      const p = side === 'out' ? (v ? [r.left + 34, r.bottom] : [r.right, r.top + 30]) : (v ? [r.left + 34, r.top - 26] : [r.left, r.top + 30]);\n      const q = rel(p[0], p[1]); move(i, q[0], q[1], t);\n    };\n    const home = () => { const m = document.getElementById('mascotStage'); if (!m) return [40, 300]; const r = m.getBoundingClientRect(); return rel(r.left + r.width * 0.62, r.top + r.height * 0.45); };\n    const park = (i, t) => { const p = home(); move(i, p[0] + i * 6, p[1] + i * 4, t); };\n    // the chameleon watches whoever is moving\n    setInterval(() => {\n      if (!window.chmLook || lead < 0 || !hx.classList.contains('busy')) return;\n      const r = curs[lead].getBoundingClientRect(); window.chmLook(r.left, r.top);\n    }, 140);\n    const say = (s) => { statusEl.textContent = s; };\n    const log = (color, html) => {\n      const li = document.createElement('li'); li.style.setProperty('--c', color); li.innerHTML = html;\n      logEl.prepend(li); requestAnimationFrame(() => li.classList.add('in'));\n      [...logEl.children].slice(4).forEach((x) => x.remove());\n    };\n    const typeMsg = (txt, ms, my) => {\n      const p = nodes.wa.el.querySelector('.hn-msg'); let i = 0; const step = Math.max(14, ms / txt.length);\n      p.classList.add('typing'); p.textContent = '';\n      const go = () => { if (my !== token) return; p.textContent = txt.slice(0, ++i); if (i < txt.length) setTimeout(go, step); else p.classList.remove('typing'); };\n      go();\n    };\n    const activate = (id, my) => {\n      const { el, n } = nodes[id]; el.classList.add('active');\n      if (window.chmLook && !hx.classList.contains('busy')) { const r = el.getBoundingClientRect(); window.chmLook(r.left + 40, r.top + 30); }\n      const b = el.querySelector('.hn-time b'), T = parseFloat(n.t), t0 = performance.now();\n      const tick = (now) => { if (my !== token) return; const f = Math.min(1, (now - t0) / 900); b.textContent = (T * f).toFixed(1); if (f < 1) requestAnimationFrame(tick); };\n      requestAnimationFrame(tick);\n      el.querySelectorAll('.hn-ck li').forEach((li, i) => setTimeout(() => { if (my === token) li.classList.add('ok'); }, 300 + i * 380));\n    };\n    const reset = () => { // a fresh run on the same workflow\n      Object.values(nodes).forEach(({ el }) => { el.classList.remove('active', 'done'); el.querySelector('.hn-time b').textContent = '0.0'; el.querySelectorAll('.hn-ck li').forEach((li) => li.classList.remove('ok')); });\n      state.lit.clear(); edgesEl.querySelectorAll('.he').forEach((e) => e.classList.remove('lit', 'run'));\n    };\n    const finish = () => { // everything shown, nothing moving\n      Object.values(nodes).forEach(({ el, n }) => { el.classList.add('born', 'active'); el.querySelector('.hn-time b').textContent = n.t; el.querySelectorAll('.hn-ck li').forEach((li) => li.classList.add('ok')); });\n      nodes.out.el.classList.add('done');\n      nodes.wa.el.querySelector('.hn-msg').textContent = msgFor(NAMES[0]);\n      [...WIDE, ...NARROW].forEach(([a, b]) => { state.drawn.add(a + '-' + b); state.lit.add(a + '-' + b); }); draw();\n      log(CH.wa, '<b>Priya</b> replied on WhatsApp'); log(CH.call, '<b>Rahul</b> booked a meeting on the call'); log(CH.out, '<b>312</b> leads qualified');\n    };\n    const run = (my, T, R) => { // the flow plays, from R ms\n      const n = (k) => NAMES[(round * 3 + k) % NAMES.length];\n      const [a, b, c2] = [n(0), n(1), n(2)];\n      T(R, () => { say('Running it'); activate('in', my); });\n      T(R + 500, () => pulse('in-ai')); T(R + 1200, () => activate('ai', my));\n      T(R + 2300, () => pulse('ai-wa')); T(R + 3000, () => { activate('wa', my); say('Messaging on WhatsApp'); });\n      T(R + 3900, () => log(CH.wa, '<b>' + a + '</b> replied on WhatsApp: “Yes, send it”'));\n      T(R + 4300, () => pulse('ai-mail', 'wa-mail')); T(R + 5000, () => { activate('mail', my); say('Following up by email'); });\n      T(R + 5800, () => log(CH.mail, '<b>' + b + '</b> opened the email'));\n      T(R + 6300, () => pulse('ai-call', 'mail-call')); T(R + 7000, () => { activate('call', my); say('Calling the warm ones'); });\n      T(R + 7900, () => log(CH.call, '<b>' + c2 + '</b> booked a meeting on the call'));\n      T(R + 8400, () => pulse('wa-out', 'mail-out', 'call-out'));\n      T(R + 9100, () => { activate('out', my); nodes.out.el.classList.add('done'); say('Watching every reply'); log(CH.out, '<b>' + a + '</b> marked hot, sent to your team'); });\n    };\n    const again = (my) => { // the next leads: the Writer retypes the message with the next name, then it runs\n      const at = (ms, fn) => setTimeout(() => { if (my === token) fn(); }, ms);\n      const next = () => { if (my !== token) return; if (!visible || document.hidden) return setTimeout(next, 1500); round++; reset(); go(); };\n      const go = () => {\n        hx.classList.add('busy'); say('Next leads');\n        curs[1].classList.add('on'); park(1, 1);\n        at(120, () => at_(1, 'wa', 0.55, 0.62, 900));\n        at(1100, () => typeMsg(msgFor(NAMES[(round * 3) % NAMES.length]), 1200, my));\n        at(2500, () => park(1, 1000)); at(3500, () => { hx.classList.remove('busy'); curs[1].classList.remove('on'); });\n        run(my, at, 2600);\n        at(2600 + 14000, next);\n      };\n      at(0, next);\n    };\n    const play = () => {\n      const my = ++token; round = 0;\n      const at = (ms, fn) => setTimeout(() => { if (my === token) fn(); }, ms);\n      state.drawn.clear(); state.lit.clear();\n      build(); draw(); logEl.innerHTML = '';\n      say('Building the workflow');\n      hx.classList.add('busy');\n      curs.forEach((cu, i) => { park(i, 1); cu.classList.add('on'); });\n      const T = at;\n      // build: the swarm drops the nodes and wires them up\n      T(150, () => at_(0, 'in', 0.3, 30, 900)); T(300, () => at_(1, 'ai', 0.3, 30, 900)); T(450, () => at_(2, 'wa', 0.3, 30, 900));\n      T(1050, () => nodes.in.el.classList.add('born')); T(1200, () => nodes.ai.el.classList.add('born')); T(1350, () => nodes.wa.el.classList.add('born'));\n      T(1450, () => handle(0, 'in', 'out', 450)); T(1900, () => { drawEdge('in-ai'); handle(0, 'ai', 'in', 600); });\n      T(1500, () => { at_(2, 'wa', 0.55, 0.62, 450); typeMsg(msgFor(NAMES[0]), 1400, my); });\n      T(1500, () => at_(1, 'mail', 0.3, 30, 700)); T(2200, () => nodes.mail.el.classList.add('born'));\n      T(2400, () => at_(0, 'call', 0.3, 30, 750)); T(3100, () => nodes.call.el.classList.add('born'));\n      T(2500, () => handle(1, 'ai', 'out', 450)); T(2950, () => { drawEdge('ai-wa'); drawEdge('ai-mail'); handle(1, 'mail', 'in', 450); });\n      T(3250, () => handle(0, 'ai', 'out', 450)); T(3700, () => { drawEdge('ai-call'); handle(0, 'call', 'in', 500); });\n      T(3200, () => at_(2, 'out', 0.3, 30, 800)); T(4000, () => nodes.out.el.classList.add('born'));\n      T(4100, () => handle(2, 'wa', 'out', 450)); T(4550, () => { drawEdge('wa-out'); drawEdge('wa-mail'); handle(2, 'out', 'in', 450); });\n      T(3600, () => handle(1, 'mail', 'out', 400)); T(4150, () => { drawEdge('mail-out'); drawEdge('mail-call'); handle(1, 'out', 'in', 500); });\n      T(4300, () => handle(0, 'call', 'out', 400)); T(4800, () => { drawEdge('call-out'); handle(0, 'out', 'in', 500); });\n      T(4900, () => drawEdge('call-out'));\n      // run: the cursors fly home, the flow plays\n      T(5300, () => curs.forEach((cu, i) => park(i, 1000 + i * 120)));\n      T(6400, () => { hx.classList.remove('busy'); curs.forEach((cu) => cu.classList.remove('on')); });\n      run(my, T, 5600);\n      T(5600 + 14000, () => again(my));\n    };\n    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(hx);\n    addEventListener('resize', () => requestAnimationFrame(draw));\n    build(); finish(); // already built, until the show starts\n    if (!reduced) setTimeout(play, 900);\n  })();\n\n  // Page wash (see \"Page wash\" in the styles): every section tints the whole page as it reaches the middle of the\n  // screen (0 lavender, 1 blue, 2 pink, 3 sky); inside How it works, the open step decides.\n  (() => {\n    const TINT = { hero: 0, how: -1, ai: 2, why: 1, features: 3, start: 0, trust: 1, email: 2, pricing: 0, faq: 3, contact: 2 };\n    const secs = Object.keys(TINT).map((id) => document.getElementById(id)).filter(Boolean);\n    const stage = document.querySelector('.hw-stage');\n    let queued = false;\n    const sync = () => {\n      queued = false;\n      const mid = innerHeight / 2;\n      let tint = 0;\n      for (const s of secs) { const r = s.getBoundingClientRect(); if (r.top <= mid) tint = TINT[s.id]; else break; }\n      if (tint < 0) tint = stage ? +(stage.dataset.step || 0) : 0;\n      if (document.documentElement.dataset.wash !== String(tint)) document.documentElement.dataset.wash = String(tint);\n    };\n    const ask = () => { if (!queued) { queued = true; requestAnimationFrame(sync); } };\n    addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask);\n    if (stage) new MutationObserver(ask).observe(stage, { attributes: true, attributeFilter: ['data-step'] });\n    sync();\n  })();\n\n  // Gradient word reveal (see its styles): each .gx word stays ink until its heading has settled, then its colours sweep\n  // in from where the heading starts reading (left, middle or right, from its text-align).\n  (() => {\n    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;\n    document.querySelectorAll('.gx').forEach((w) => {\n      const h = w.closest('h1, h2, h3') || w.parentElement;\n      if (reduced) { w.classList.add('gx-lit'); return; }\n      w.dataset.text = w.textContent.trim();\n      w.classList.add('gx-dark');\n      let done = false;\n      const go = () => {\n        if (done) return; done = true;\n        const al = getComputedStyle(h).textAlign;\n        w.dataset.dir = al === 'center' ? 'mid' : (al === 'right' || al === 'end') ? 'rtl' : 'ltr';\n        setTimeout(() => w.classList.add('gx-reveal'), 150);\n        setTimeout(() => { w.classList.remove('gx-dark', 'gx-reveal'); w.classList.add('gx-lit'); }, 150 + 1950);\n      };\n      h.addEventListener('animationend', (e) => { if (e.target === h) go(); });\n      new IntersectionObserver(([e], io) => { // no entrance (already scrolled past): start once it's well in view\n        if (!e.isIntersecting) return;\n        io.disconnect();\n        setTimeout(() => { if (!h.classList.contains('zr')) go(); }, 300);\n        setTimeout(go, 2200); // never later than this\n      }, { threshold: 0.6 }).observe(h);\n    });\n  })();\n\n  // Contact form (see \"Contact\" in the styles): checks the required fields here, then opens the message in WhatsApp\n  // (this site has no server) and swaps the form for a thank-you that uses their name.\n  (() => {\n    const form = document.getElementById('contactForm'), err = document.getElementById('cfErr'), btn = form.querySelector('.cf-send');\n    const done = document.getElementById('cfDone');\n    const field = (n) => form.querySelector(`[data-f=\"${n}\"]`);\n    const bad = (n, msg) => { form.querySelectorAll('.cf-f.bad').forEach((f) => f.classList.remove('bad')); err.textContent = msg; if (n && field(n)) { field(n).classList.add('bad'); field(n).querySelector('input, textarea').focus(); } };\n    form.addEventListener('input', (e) => { e.target.closest('.cf-f')?.classList.remove('bad'); if (!form.querySelector('.cf-f.bad')) err.textContent = ''; });\n    form.addEventListener('submit', async (e) => {\n      e.preventDefault();\n      const d = Object.fromEntries(new FormData(form));\n      if ((d.name || '').trim().length < 2) return bad('name', 'Tell us your name');\n      if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test((d.email || '').trim())) return bad('email', 'Enter a valid email');\n      if ((d.message || '').trim().length < 5) return bad('message', 'Tell us a little about what you need');\n      bad(null, '');\n      // This site has no server: the message opens in WhatsApp, written out and ready to send to us.\n      const lines = ['Hi Chamillion, I’m ' + d.name.trim() + '.', d.topic ? 'Topic: ' + d.topic : '', 'Email: ' + d.email.trim(), d.phone?.trim() ? 'Phone: ' + d.phone.trim() : '', '', d.message.trim()];\n      window.open('https://wa.me/917207333883?text=' + encodeURIComponent(lines.filter((x, i) => x || i === 4).join('\\n')), '_blank', 'noopener');\n      document.getElementById('cfDoneH').textContent = `Thanks, ${d.name.trim().split(/\\s+/)[0]}.`;\n      document.getElementById('cfDoneP').textContent = 'Your message is ready in WhatsApp: press send there and we’ll reply. You can also email connect@sendon.si.';\n      form.hidden = true; done.hidden = false; document.getElementById('cfDoneH').focus({ preventScroll: true });\n      form.reset();\n    });\n    // Buttons elsewhere on the page that open the form for one topic (e.g. email early access): pick it, start the\n    // message if it's empty, and put the cursor in the first empty field once the scroll lands.\n    document.querySelectorAll('[data-cf-topic]').forEach((a) => a.addEventListener('click', () => {\n      done.hidden = true; form.hidden = false;\n      const r = form.querySelector(`input[name=\"topic\"][value=\"${a.dataset.cfTopic}\"]`); if (r) r.checked = true;\n      const msg = form.querySelector('textarea[name=\"message\"]'); if (a.dataset.cfMsg && !msg.value.trim()) msg.value = a.dataset.cfMsg;\n      const first = [...form.querySelectorAll('input[name=\"name\"], input[name=\"email\"]')].find((i) => !i.value.trim()) || msg;\n      setTimeout(() => first.focus({ preventScroll: true }), 700);\n    }));\n    document.getElementById('cfAgain').addEventListener('click', () => { done.hidden = true; form.hidden = false; form.querySelector('input[name=\"name\"]').focus(); });\n  })();\n\n  // FAQ drawer: one card out at a time (the shared name does this where it's supported).\n  document.querySelectorAll('.qa').forEach((d) => d.addEventListener('toggle', () => {\n    if (d.open) document.querySelectorAll('.qa[open]').forEach((o) => { if (o !== d) o.open = false; });\n  }));\n\n",
    "module": false
  }
];

export function LandingContent() {
  return (
    <>
      {"\n\n"}
      <svg width={"0"} height={"0"} style={{"position":"absolute"} as CSSProperties} aria-hidden={"true"}>
        {"\n  "}
        <defs>
          {"\n    "}
          <linearGradient id={"lg-tile"} x1={"0"} y1={"0"} x2={"0"} y2={"1"}>
            <stop offset={"0"} stopColor={"#dcdfe2"} />
            <stop offset={".55"} stopColor={"#c0c4c8"} />
            <stop offset={"1"} stopColor={"#e7e9eb"} />
          </linearGradient>
          {"\n    "}
          <linearGradient id={"lg-rim"} x1={"0"} y1={"0"} x2={"0"} y2={"1"}>
            <stop offset={"0"} stopColor={"#fff"} stopOpacity={".9"} />
            <stop offset={".3"} stopColor={"#fff"} stopOpacity={"0"} />
          </linearGradient>
          {"\n    "}
          <linearGradient id={"lg-screen"} x1={"0"} y1={"0"} x2={"0"} y2={"1"}>
            <stop offset={"0"} stopColor={"#0f1214"} />
            <stop offset={"1"} stopColor={"#25292c"} />
          </linearGradient>
          {"\n    "}
          <radialGradient id={"lg-halo"} cx={".5"} cy={".5"} r={".5"}>
            <stop offset={"0"} stopColor={"#fff"} stopOpacity={".18"} />
            <stop offset={"1"} stopColor={"#fff"} stopOpacity={"0"} />
          </radialGradient>
          {"\n    "}
          <linearGradient id={"lg-wing-top"} x1={"0"} y1={"0"} x2={"1"} y2={"1"}>
            <stop offset={"0"} stopColor={"#ffffff"} />
            <stop offset={"1"} stopColor={"#eef1f3"} />
          </linearGradient>
          {"\n    "}
          <linearGradient id={"lg-wing-low"} x1={"0"} y1={"0"} x2={"0"} y2={"1"}>
            <stop offset={"0"} stopColor={"#dfe4e8"} />
            <stop offset={"1"} stopColor={"#bcc5cc"} />
          </linearGradient>
          {"\n    "}
          <linearGradient id={"lg-glint"} x1={"0"} y1={"0"} x2={"1"} y2={"0"}>
            <stop offset={"0"} stopColor={"#fff"} stopOpacity={"0"} />
            <stop offset={".5"} stopColor={"#fff"} stopOpacity={".55"} />
            <stop offset={"1"} stopColor={"#fff"} stopOpacity={"0"} />
          </linearGradient>
          {"\n    "}
          <filter id={"lg-glow"} x={"-60%"} y={"-60%"} width={"220%"} height={"220%"}>
            <feGaussianBlur stdDeviation={"2.2"} />
          </filter>
          {"\n    "}
          <clipPath id={"lg-clip"}>
            <rect width={"64"} height={"64"} rx={"15"} />
          </clipPath>
          {"\n    "}
          {"\n    "}
          <linearGradient id={"mw-g1"} x1={"61"} y1={"117"} x2={"259"} y2={"127"} gradientUnits={"userSpaceOnUse"}>
            <stop offset={"0"} stopColor={"#0064e1"} />
            <stop offset={".4"} stopColor={"#0064e1"} />
            <stop offset={".83"} stopColor={"#0073ee"} />
            <stop offset={"1"} stopColor={"#0082fb"} />
          </linearGradient>
          {"\n    "}
          <linearGradient id={"mw-g2"} x1={"45"} y1={"139"} x2={"45"} y2={"66"} gradientUnits={"userSpaceOnUse"}>
            <stop offset={"0"} stopColor={"#0082fb"} />
            <stop offset={"1"} stopColor={"#0064e0"} />
          </linearGradient>
          {"\n    "}
          <linearGradient id={"orbGrad"} gradientUnits={"userSpaceOnUse"} x1={"0%"} y1={"0%"} x2={"100%"} y2={"100%"}>
            <stop offset={"0"} stopColor={"#d45fa9"} />
            <stop offset={".5"} stopColor={"#8a6cf0"} />
            <stop offset={"1"} stopColor={"#45ade6"} />
          </linearGradient>
          <symbol id={"chm-word"} viewBox={"18 12 1278 206"}>
            <path fill={"var(--chm-ink, #0b1220)"} fillRule={"evenodd"} d={"M 109.500 16.383 C 56.770 25.059, 19.700 67.213, 19.700 118.500 C 19.700 156.705, 39.747 187.776, 75.788 205.434 C 92.291 213.520, 106.007 216.463, 127 216.425 C 155.615 216.373, 169.731 209.700, 184.936 189.039 C 196.091 173.880, 196.018 167.700, 184.556 157.226 C 173.008 146.671, 163.778 147.809, 155.217 160.842 C 145.373 175.827, 116.649 176.920, 89.676 163.337 C 56.621 146.691, 51.282 103.433, 78.885 75.906 C 101.283 53.569, 138.455 50.887, 160.319 70.030 C 169.776 78.309, 171.772 78.150, 182.096 68.286 C 195.901 55.097, 196.731 48.451, 185.827 38.414 C 167.143 21.216, 135.548 12.096, 109.500 16.383 M 211.400 19.400 L 208 22.800 208 112.950 C 208 211.909, 207.715 207.250, 213.967 210.483 C 218.606 212.882, 236.525 212.587, 240.696 210.044 C 247.614 205.826, 247.468 206.768, 247.796 164.153 C 248.037 132.750, 248.366 125.056, 249.592 122.108 C 259.762 97.652, 293.276 96.899, 304.363 120.878 C 306.399 125.282, 306.524 127.341, 307 164.500 C 307.543 206.859, 307.493 206.501, 313.314 210.050 C 317.355 212.514, 334.056 212.839, 339.510 210.560 C 347.144 207.371, 347.098 207.682, 346.756 161 L 346.451 119.500 343.720 111.369 C 340.242 101.016, 333.098 90.066, 325.098 82.827 C 305.424 65.022, 273.768 61.166, 252.750 74.014 L 248 76.917 247.829 54.709 C 247.735 42.494, 247.558 31.825, 247.435 31 C 247.313 30.175, 247.165 27.992, 247.106 26.150 C 247.030 23.760, 246.025 21.825, 243.600 19.400 L 240.200 16 227.500 16 L 214.800 16 211.400 19.400 M 418 67.457 C 401.588 71.192, 390.999 76.897, 381.303 87.230 C 346.785 124.015, 356.734 184.248, 400.764 205.051 C 423.458 215.774, 451.921 213.877, 467.712 200.589 C 470.875 197.927, 472 198.092, 472 201.216 C 472 208.385, 478.202 212, 490.500 212 C 501.708 212, 505.525 210.327, 508.220 204.236 C 510.064 200.066, 510.147 197.867, 509.741 163.664 C 509.452 139.214, 508.918 126.204, 508.093 123.500 C 498.324 91.476, 479.073 73.152, 449.162 67.409 C 440.336 65.714, 425.557 65.737, 418 67.457 M 428.045 103.039 C 398.585 109.169, 388.340 146.466, 410.504 166.897 C 417.972 173.781, 422.767 175.500, 434.500 175.500 C 446.451 175.500, 452.530 173.102, 460.316 165.316 C 468.102 157.530, 470.500 151.451, 470.500 139.500 C 470.500 130.446, 470.225 128.958, 467.597 123.770 C 459.866 108.507, 443.355 99.853, 428.045 103.039"} />
            <path fill={"var(--chm-on, #3d5afe)"} fillRule={"evenodd"} d={"M 763.204 16.074 C 741.423 27.132, 755.036 61.364, 778.501 54.543 C 801.325 47.908, 797.863 15.405, 774.207 14.226 C 768.841 13.959, 766.641 14.328, 763.204 16.074 M 944.202 15.049 C 928.066 21.524, 926.701 44.481, 941.950 52.911 C 959.236 62.466, 979.090 44.511, 971.452 26.232 C 967.318 16.336, 954.304 10.995, 944.202 15.049 M 818.121 16.667 C 811.758 19.883, 812 16.074, 812 113.067 C 812 210.669, 811.692 206.012, 818.420 210.114 C 822.584 212.654, 839.480 212.815, 844.643 210.365 C 851.882 206.930, 851.466 212.476, 851.801 115 C 852.119 22.632, 852.105 22.329, 847.439 17.940 C 843.964 14.671, 823.802 13.796, 818.121 16.667 M 877.315 16.464 C 870.687 19.346, 871 14.573, 871 112.716 C 871 212.060, 870.572 206.156, 878.062 210.173 C 882.813 212.721, 898.993 212.768, 903.915 210.248 C 911.413 206.410, 911.002 212.070, 910.985 113.016 C 910.969 16.598, 911.268 21.445, 905.088 17.280 C 900.986 14.516, 883.008 13.988, 877.315 16.464 M 568.509 67.575 C 548.569 71.533, 533.729 85.930, 526.841 108 C 524.535 115.386, 524.500 116.167, 524.500 159.500 C 524.500 208.550, 524.290 207.011, 531.460 210.414 C 536.579 212.843, 552.487 212.610, 556.696 210.044 C 563.635 205.813, 563.446 207.081, 564 161.046 C 564.490 120.350, 564.546 119.414, 566.751 115.288 C 576.541 96.968, 602.372 99.669, 607.904 119.591 C 608.598 122.091, 608.991 137.501, 608.994 162.349 C 609.001 205.439, 609.081 206.033, 615.474 209.984 C 619.843 212.684, 636.310 212.896, 641.734 210.322 C 648.562 207.082, 648.776 205.703, 649.559 160 C 650.041 131.871, 650.627 118.584, 651.475 116.500 C 658.771 98.585, 683.637 98.585, 691.692 116.500 C 693.299 120.074, 693.544 124.862, 693.995 161.500 C 694.528 204.775, 694.474 204.306, 699.486 209 C 701.937 211.295, 703.031 211.524, 712.828 211.794 C 725.211 212.135, 729.102 210.789, 732.466 205 C 735.391 199.966, 735.620 120.636, 732.740 110 C 725.049 81.601, 703.906 66, 673.108 66 C 656.841 66, 644.762 70.106, 634.743 79.039 L 628.986 84.173 623.783 79.495 C 610.590 67.633, 590.284 63.254, 568.509 67.575 M 1043.500 67.911 C 1031.790 70.355, 1024.865 73.519, 1017.577 79.753 C 982.145 110.064, 977.989 159.930, 1008.347 190.489 C 1017.497 199.700, 1025.574 204.687, 1038.904 209.355 C 1048.971 212.880, 1074.241 214.337, 1085.343 212.032 C 1114.684 205.941, 1140.379 168.674, 1137.634 136.194 C 1135.340 109.059, 1119.706 85.380, 1096.339 73.648 C 1082.444 66.671, 1060.730 64.314, 1043.500 67.911 M 1200.298 67.618 C 1179.929 71.029, 1164.956 82.168, 1155.924 100.628 C 1149.484 113.790, 1148.977 117.741, 1148.307 160.050 C 1147.444 214.588, 1146.869 213, 1167.473 213 C 1190.437 213, 1190.444 212.984, 1191.906 156 C 1192.743 123.389, 1193.208 120.349, 1198.399 113.543 C 1207.362 101.792, 1229.869 101.020, 1239.385 112.136 C 1244.839 118.509, 1245.823 124.479, 1246.447 155 C 1247.202 191.884, 1249.367 205.606, 1255.206 210.520 C 1258.045 212.909, 1258.683 213, 1272.561 213 L 1286.968 213 1290.234 210.082 L 1293.500 207.164 1293.500 163.332 C 1293.500 113.663, 1293.433 113.168, 1284.885 99.943 C 1267.588 73.181, 1236.962 61.477, 1200.298 67.618 M 758.881 70.503 C 752.935 73.735, 753 72.962, 753 140 C 753 207.727, 752.847 206.054, 759.420 210.160 C 764.425 213.287, 783.774 212.489, 787.551 209 C 793.084 203.889, 793 204.939, 792.994 140.782 C 792.988 77.216, 792.881 75.761, 787.894 71.564 C 784.996 69.126, 784.272 69.002, 773.173 69.040 C 765.037 69.068, 760.707 69.511, 758.881 70.503 M 936.235 72.423 L 932.500 75.846 932.228 138.402 C 931.927 207.529, 931.803 206.038, 938.190 210.021 C 943.421 213.283, 962.664 212.591, 966.551 209 C 972.088 203.886, 972 205.003, 972 140 C 972 74.830, 972.058 75.550, 966.486 71.168 C 964.010 69.220, 962.523 69, 951.850 69 L 939.971 69 936.235 72.423 M 1055.024 103.573 C 1026.040 111.519, 1016.712 146.491, 1038.212 166.601 C 1045.845 173.741, 1050.645 175.500, 1062.500 175.500 C 1071.215 175.500, 1073.222 175.161, 1078.120 172.865 C 1107.642 159.022, 1105.925 116.578, 1075.378 105.067 C 1068.126 102.334, 1061.355 101.838, 1055.024 103.573"} />
          </symbol>
          <symbol id={"meta-logo"} viewBox={"0 0 948 191"}>
            <path fill={"#0081fb"} d={"m31.06,125.96c0,10.98 2.41,19.41 5.56,24.51 4.13,6.68 10.29,9.51 16.57,9.51 8.1,0 15.51-2.010 29.79-21.76 11.44-15.83 24.92-38.05 33.99-51.98l15.36-23.6c10.67-16.39 23.02-34.61 37.18-46.96 11.56-10.08 24.03-15.68 36.58-15.68 21.07,0 41.14,12.21 56.5,35.11 16.81,25.08 24.97,56.67 24.97,89.27 0,19.38-3.82,33.62-10.32,44.87-6.28,10.88-18.52,21.75-39.11,21.750l0-31.02c17.63,0 22.03-16.2 22.03-34.74 0-26.42-6.16-55.74-19.73-76.69-9.630-14.86-22.11-23.94-35.84-23.94-14.85,0-26.8,11.2-40.23,31.17-7.14,10.61-14.47,23.54-22.7,38.13l-9.06,16.05c-18.2,32.27-22.81,39.62-31.91,51.75-15.95,21.24-29.57,29.29-47.5,29.29-21.27,0-34.72-9.21-43.05-23.09-6.8-11.31-10.14-26.15-10.14-43.06z"} />
            <path fill={"url(#mw-g1)"} d={"m24.49,37.3c14.24-21.95 34.79-37.3 58.36-37.3 13.65,0 27.22,4.04 41.39,15.61 15.5,12.65 32.02,33.48 52.63,67.81l7.39,12.32c17.84,29.72 27.99,45.01 33.93,52.22 7.64,9.26 12.99,12.02 19.94,12.02 17.63,0 22.03-16.2 22.03-34.74l27.4-.86c0,19.38-3.82,33.62-10.32,44.87-6.28,10.88-18.52,21.75-39.11,21.75-12.8,0-24.14-2.78-36.68-14.61-9.64-9.08-20.91-25.21-29.58-39.71l-25.79-43.08c-12.94-21.62-24.81-37.74-31.68-45.04-7.39-7.85-16.89-17.33-32.05-17.33-12.27,0-22.69,8.61-31.41,21.78z"} />
            <path fill={"url(#mw-g2)"} d={"m82.35,31.23c-12.27,0-22.69,8.61-31.41,21.78-12.33,18.61-19.88,46.33-19.880,72.95 0,10.98 2.41,19.41 5.56,24.51l-26.48,17.44c-6.8-11.31-10.14-26.15-10.14-43.06 0-30.75 8.44-62.8 24.49-87.55 14.24-21.950 34.79-37.3 58.36-37.3z"} />
            <path fill={"currentColor"} d={"m347.94,6.04h35.93l61.09,110.52 61.1-110.52h35.15v181.6h-29.31v-139.18l-53.58,96.38h-27.5l-53.57-96.38v139.18h-29.310z m285.11,67.71c-21.02,0-33.68,15.82-36.71,35.41h71.34c-1.47-20.18-13.11-35.41-34.63-35.41z m-65.77,46.57c0-41.22 26.64-71.22 66.28-71.22 38.99,0 62.27,29.62 62.27,73.42v8.05h-99.49c3.53,21.31 17.67,35.67 40.47,35.67 18.19,0 29.56-5.55 40.34-15.7l15.57,19.07c-14.67,13.49-33.33,21.27-56.95,21.27-42.91,0-68.49-31.29-68.49-70.56z m164.09-43.97h-26.98v-24h26.98v-39.69h28.28v39.69h40.99v24h-40.99v60.83c0,20.77 6.64,28.15 22.96,28.15 7.45,0 11.72-.64 18.03-1.69v23.74c-7.86,2.22-15.36,3.24-23.48,3.24-30.53,0-45.79-16.68-45.79-50.07z m188.35,23.34c-5.68-14.34-18.35-24.9-36.97-24.9-24.2,0-39.69,17.17-39.69,45.14 0,27.27 14.26,45.27 38.53,45.27 19.08,0 32.7-11.1 38.13-24.91z m28.28,87.95h-27.76v-18.94c-7.76,11.15-21.88,22.18-44.75,22.18-36.78,0-61.36-30.790-61.36-70.95 0-40.54 25.17-70.83 62.92-70.83 18.66,0 33.3,7.46 43.19,20.63v-17.38h27.76z"} />
          </symbol>
          {"\n    "}
          <symbol id={"i-check"} viewBox={"0 0 24 24"}>
            <path d={"M20 6 9 17l-5-5"} fill={"none"} stroke={"currentColor"} strokeWidth={"2.4"} strokeLinecap={"round"} strokeLinejoin={"round"} />
          </symbol>
          {"\n  "}
        </defs>
        {"\n"}
      </svg>
      {"\n\n"}
      <div className={"nav-shell"}>
        {"\n  "}
        <nav className={"nav"} id={"nav"} aria-label={"Main"}>
          {"\n    "}
          <a className={"brand"} href={"#top"} aria-label={"Chamillion home"}>
            <span className={"mark"} />
            <svg className={"brand-word"} viewBox={"18 12 1278 206"} aria-hidden={"true"}><use href={"#chm-word"} /></svg>
          </a>
          {"\n    "}
          <div className={"nav-links"}>
            {"\n      "}
            <a href={"#how"}>
              {"How it works"}
            </a>
            {"\n      "}
            <a href={"#products"}>
              {"Products"}
            </a>
            {"\n      "}
            <a href={"#features"}>
              {"Features"}
            </a>
            {"\n      "}
            <a href={"#pricing"}>
              {"Pricing"}
            </a>
            {"\n      "}
            <a href={"#faq"}>
              {"FAQ"}
            </a>
            {"\n      "}
            <a href={"#contact"}>
              {"Contact"}
            </a>
            {"\n    "}
          </div>
          {"\n    "}
          <div className={"nav-cta"}>
            {"\n      "}
            <a className={"btn ghost"} href={"https://calendly.com/connect-sendon"} target={"_blank"} rel={"noopener"}>
              {"Book a demo"}
            </a>
            {"\n      "}
            <a className={"btn ghost"} href={"https://app.chamillion.si/login"}>
              {"Sign in"}
            </a>
            {"\n      "}
            <a className={"btn dark"} href={"https://app.chamillion.si/signup"}>
              {"Get started"}
            </a>
            {"\n      "}
            <button className={"menu-btn"} id={"menuBtn"} aria-label={"Open menu"} aria-expanded={"false"} aria-controls={"mobileMenu"}>
              {"\n        "}
              <svg width={"20"} height={"20"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"}>
                <path d={"M4 8h16M4 16h16"} />
              </svg>
              {"\n      "}
            </button>
            {"\n    "}
          </div>
          {"\n  "}
        </nav>
        {"\n  "}
        <div className={"mobile-menu"} id={"mobileMenu"}>
          {"\n    "}
          <a href={"#how"}>
            {"How it works"}
          </a>
          <a href={"#products"}>
            {"Products"}
          </a>
          <a href={"#features"}>
            {"Features"}
          </a>
          <a href={"#pricing"}>
            {"Pricing"}
          </a>
          <a href={"#faq"}>
            {"FAQ"}
          </a>
          <a href={"#contact"}>
            {"Contact"}
          </a>
          <a href={"https://calendly.com/connect-sendon"} target={"_blank"} rel={"noopener"}>
            {"Book a demo"}
          </a>
          <a href={"https://app.chamillion.si/login"}>
            {"Sign in"}
          </a>
          {"\n  "}
        </div>
        {"\n"}
      </div>
      {"\n\n"}
      <main id={"top"}>
        {"\n  "}
        <header className={"hero"} id={"hero"}>
          {"\n    "}
          <div className={"wrap"}>
            {"\n      "}
            <a className={"hero-kicker rise"} href={"#trust"}>
              <i>
                <svg width={"20"} height={"20"} viewBox={"0 0 175.216 175.552"} aria-hidden={"true"}>
                        <defs>
                          <linearGradient id={"wa-g3"} x1={"85.915"} x2={"86.535"} y1={"32.567"} y2={"137.092"} gradientUnits={"userSpaceOnUse"}>
                            <stop offset={"0"} stopColor={"#57d163"} />
                            <stop offset={"1"} stopColor={"#23b33a"} />
                          </linearGradient>
                          <filter id={"wa-s3"} width={"1.115"} height={"1.114"} x={"-.057"} y={"-.057"} colorInterpolationFilters={"sRGB"}>
                            <feGaussianBlur stdDeviation={"3.531"} />
                          </filter>
                        </defs>
                        <path fill={"#b3b3b3"} filter={"url(#wa-s3)"} d={"m54.532 138.45 2.235 1.324c9.387 5.571 20.15 8.518 31.126 8.523h.023c33.707 0 61.139-27.426 61.153-61.135.006-16.335-6.349-31.696-17.895-43.251A60.75 60.75 0 0 0 87.94 25.983c-33.733 0-61.166 27.423-61.178 61.13a60.98 60.98 0 0 0 9.349 32.535l1.455 2.312-6.179 22.558zm-40.811 23.544L24.16 123.88c-6.438-11.154-9.825-23.808-9.821-36.772.017-40.556 33.021-73.55 73.578-73.55 19.681.01 38.154 7.669 52.047 21.572s21.537 32.383 21.53 52.037c-.018 40.553-33.027 73.553-73.578 73.553h-.032c-12.313-.005-24.412-3.094-35.159-8.954zm0 0"} />
                        <path fill={"#fff"} d={"m12.966 161.238 10.439-38.114a73.42 73.42 0 0 1-9.821-36.772c.017-40.556 33.021-73.55 73.578-73.55 19.681.01 38.154 7.669 52.047 21.572s21.537 32.383 21.53 52.037c-.018 40.553-33.027 73.553-73.578 73.553h-.032c-12.313-.005-24.412-3.094-35.159-8.954z"} />
                        <path fill={"url(#wa-g3)"} d={"M87.184 25.227c-33.733 0-61.166 27.423-61.178 61.13a60.98 60.98 0 0 0 9.349 32.535l1.455 2.313-6.179 22.558 23.146-6.069 2.235 1.324c9.387 5.571 20.15 8.517 31.126 8.523h.023c33.707 0 61.14-27.426 61.153-61.135a60.75 60.75 0 0 0-17.895-43.251 60.75 60.75 0 0 0-43.235-17.928z"} />
                        <path fill={"#fff"} fillRule={"evenodd"} d={"M68.772 55.603c-1.378-3.061-2.828-3.123-4.137-3.176l-3.524-.043c-1.226 0-3.218.46-4.902 2.3s-6.435 6.287-6.435 15.332 6.588 17.785 7.506 19.013 12.718 20.381 31.405 27.75c15.529 6.124 18.689 4.906 22.061 4.6s10.877-4.447 12.408-8.74 1.532-7.971 1.073-8.74-1.685-1.226-3.525-2.146-10.877-5.367-12.562-5.981-2.91-.919-4.137.921-4.746 5.979-5.819 7.206-2.144 1.381-3.984.462-7.76-2.861-14.784-9.124c-5.465-4.873-9.154-10.891-10.228-12.73s-.114-2.835.808-3.751c.825-.824 1.838-2.147 2.759-3.22s1.224-1.84 1.836-3.065.307-2.301-.153-3.22-4.032-10.011-5.666-13.647"} />
                      </svg>
              </i>
              {"Built on the official WhatsApp Business API"}
              <svg className={"chev"} width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"}>
                <path d={"m9 18 6-6-6-6"} />
              </svg>
            </a>
            {"\n      "}
            <h1 className={"rise d1"} aria-label={"Your campaigns, handled by Super Intelligence."}>
              <span>
                {"Your campaigns, handled"}
              </span>
              <span>
                {"by "}
                <em className={"si-type"}>
                  {"Super Intelligence."}
                </em>
              </span>
            </h1>
            {"\n      "}
            <p className={"lead rise d2"}>
              {"Message everyone on your sheet, by name. Answer every reply from one inbox."}
            </p>
            {"\n      "}
            <div className={"hero-cta rise d3"}>
              {"\n        "}
              <a className={"btn-go"} href={"https://app.chamillion.si/signup"}>
                <span className={"go-label"}>
                  {"Get started"}
                </span>
                <span className={"go-knob"} aria-hidden={"true"} />
              </a>
              {"\n        "}
              <a className={"btn line lg"} href={"https://calendly.com/connect-sendon"} target={"_blank"} rel={"noopener"}>
                {"Book a demo"}
              </a>
              {"\n      "}
            </div>
            {"\n      "}
            <div className={"hx"} id={"hx"}>
              <div className={"hx-canvas"}>
                <div className={"hx-cap"} dangerouslySetInnerHTML={{ __html: "<p class=\"hx-eyebrow\">One workflow · any business</p>\n<h2 class=\"hx-title\">Cold leads in.<br>Qualified leads out.</h2>\n<p class=\"hx-desc\">WhatsApp, email and calls, run by Super Intelligence.</p>" }} />
                <svg className={"hx-edges"} aria-hidden={"true"} />
                <div className={"hx-nodes"} aria-hidden={"true"} />
                <div className={"hx-log"} aria-hidden={"true"} dangerouslySetInnerHTML={{ __html: "<p class=\"hx-log-k\"><i></i>Live activity</p><ol class=\"hx-log-list\"></ol>" }} />
                <div className={"hx-watch"}>
                  <div className={"mascot-stage hx-mascot"} id={"mascotStage"} role={"img"} aria-label={"The Chamillion chameleon"} dangerouslySetInnerHTML={{ __html: "<svg class=\"mascot\" viewBox=\"-70 -30 560 420\" aria-hidden=\"true\" focusable=\"false\">\n<defs>\n<path id=\"chm-body\" fill-rule=\"evenodd\" d=\"M 196.378 19.365 C 189.203 22.653, 188.722 26.056, 193.023 43.092 C 196.689 57.613, 199 69.417, 199 73.628 C 199 79.043, 197.895 79.314, 175.201 79.457 C 157.781 79.567, 152.836 79.947, 144 81.854 C 95.147 92.398, 59.142 119.963, 37.187 163.628 C 5.040 227.565, 29.370 302.805, 93.041 336.355 C 139.384 360.775, 201.512 351.314, 229.996 315.500 C 259.821 277.999, 248.597 227.199, 207 211.426 C 195.952 207.236, 177.122 207.164, 166 211.267 C 131.776 223.895, 122.179 264.940, 150.179 278.932 C 162.718 285.198, 176.440 280.150, 177.719 268.800 C 178.448 262.333, 175.523 258.954, 170.837 260.851 C 162.515 264.221, 158 262.014, 158 254.575 C 158 242.070, 175.829 233.961, 188.500 240.702 C 216.361 255.526, 206.410 296.768, 172.620 306.520 C 149.407 313.220, 118.805 299.600, 108.067 277.788 C 93.534 248.267, 115.506 206.520, 153.233 191.970 C 172.102 184.694, 186.359 184.112, 217 189.368 C 272.403 198.871, 298.147 197.298, 338.961 181.918 C 358.431 174.581, 372.525 164.867, 374.821 157.202 C 378.296 145.604, 374.783 127.837, 364.980 107.434 C 345.281 66.433, 296.209 32.134, 241.143 20.877 C 228.225 18.236, 200.860 17.312, 196.378 19.365 M 286.287 71.943 C 263.597 80.258, 252.871 105.169, 262.824 126.437 C 272.467 147.044, 296.991 155.738, 317.239 145.728 C 325.922 141.435, 331.431 135.894, 335.739 127.121 C 339.868 118.715, 339.838 102.225, 335.678 93.752 C 331.543 85.328, 324.075 77.654, 316.273 73.814 C 307.805 69.645, 294.775 68.832, 286.287 71.943\"/>\n<filter id=\"chm-grain-l\" x=\"-40%\" y=\"-40%\" width=\"180%\" height=\"180%\" color-interpolation-filters=\"sRGB\"><feGaussianBlur stdDeviation=\"15\" result=\"b\"><animate attributeName=\"stdDeviation\" values=\"14;21;14\" dur=\"7s\" repeatCount=\"indefinite\" calcMode=\"spline\" keySplines=\".45 0 .55 1;.45 0 .55 1\"/></feGaussianBlur><feTurbulence type=\"fractalNoise\" baseFrequency=\".85\" numOctaves=\"1\" seed=\"4\" result=\"n\"/><feDisplacementMap in=\"b\" in2=\"n\" scale=\"26\" xChannelSelector=\"R\" yChannelSelector=\"G\"/></filter>\n<filter id=\"chm-grain-s\" x=\"-40%\" y=\"-40%\" width=\"180%\" height=\"180%\" color-interpolation-filters=\"sRGB\"><feGaussianBlur stdDeviation=\"8\" result=\"b\"><animate attributeName=\"stdDeviation\" values=\"7;10;7\" dur=\"7s\" repeatCount=\"indefinite\" calcMode=\"spline\" keySplines=\".45 0 .55 1;.45 0 .55 1\"/></feGaussianBlur><feTurbulence type=\"fractalNoise\" baseFrequency=\".9\" numOctaves=\"1\" seed=\"9\" result=\"n\"/><feDisplacementMap in=\"b\" in2=\"n\" scale=\"16\" xChannelSelector=\"R\" yChannelSelector=\"G\"/></filter>\n<linearGradient id=\"chm-fade\" gradientUnits=\"userSpaceOnUse\" x1=\"330\" y1=\"70\" x2=\"110\" y2=\"330\"><stop offset=\".22\" stop-color=\"#fff\"/><stop offset=\".7\" stop-color=\"#fff\" stop-opacity=\"0\"/></linearGradient>\n<mask id=\"chm-sharp\" maskUnits=\"userSpaceOnUse\" x=\"-70\" y=\"-30\" width=\"560\" height=\"420\"><rect x=\"-70\" y=\"-30\" width=\"560\" height=\"420\" fill=\"url(#chm-fade)\"/></mask>\n</defs>\n<g class=\"m-float\">\n<g class=\"m-halo\"><g class=\"m-breath\"><g class=\"m-halo-in\" filter=\"url(#chm-grain-l)\">\n<use href=\"#chm-body\" transform=\"translate(-26 -10)\" fill=\"#f3a3d4\"><animate attributeName=\"fill\" values=\"#f3a3d4;#b9abff;#f3a3d4\" dur=\"26s\" repeatCount=\"indefinite\"/></use>\n<use href=\"#chm-body\" transform=\"translate(-8 10)\" fill=\"#b9abff\"><animate attributeName=\"fill\" values=\"#b9abff;#9edbf8;#b9abff\" dur=\"30s\" repeatCount=\"indefinite\"/></use>\n<use href=\"#chm-body\" transform=\"translate(-4 24)\" fill=\"#9edbf8\"><animate attributeName=\"fill\" values=\"#9edbf8;#f3a3d4;#9edbf8\" dur=\"34s\" repeatCount=\"indefinite\"/></use>\n<use class=\"m-pearl\" href=\"#chm-body\" transform=\"translate(10 -16)\" fill=\"#ffffff\"/>\n</g></g></g>\n<g class=\"m-fog\" filter=\"url(#chm-grain-s)\"><use href=\"#chm-body\" fill=\"#0b1220\"/></g>\n<g class=\"m-sharp\" mask=\"url(#chm-sharp)\">\n<g class=\"m-tongue\"><path pathLength=\"1\" d=\"M352 168 Q400 172 446 160\" fill=\"none\" stroke=\"#ff4d8d\" stroke-width=\"8\" stroke-linecap=\"round\"/><circle cx=\"352\" cy=\"168\" r=\"11\" fill=\"#ff4d8d\"/></g>\n<circle cx=\"299.2\" cy=\"110.2\" r=\"41\" fill=\"#0b1220\"/>\n<use href=\"#chm-body\" fill=\"#0b1220\"/>\n<g class=\"m-eye\"><circle cx=\"299.2\" cy=\"110.2\" r=\"40.5\" fill=\"#f4f5fa\"/><circle class=\"m-pupil\" cx=\"299.2\" cy=\"110.2\" r=\"14.4\" fill=\"#0b1220\" transform=\"translate(19 0)\"/></g>\n</g>\n</g>\n</svg>" }} />
                  <p className={"hx-status"} dangerouslySetInnerHTML={{ __html: "<i></i><span data-x=\"status\">Watching every reply</span>" }} />
                </div>
              </div>
              <div className={"hx-cursors"} aria-hidden={"true"} dangerouslySetInnerHTML={{ __html: "<div class=\"hx-cur\" style=\"--c:#d45fa9\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\"><path d=\"M3 2 17 8.6 10.4 10.4 7.4 17Z\"/></svg><span>Planner</span></div><div class=\"hx-cur\" style=\"--c:#8a6cf0\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\"><path d=\"M3 2 17 8.6 10.4 10.4 7.4 17Z\"/></svg><span>Writer</span></div><div class=\"hx-cur\" style=\"--c:#45ade6\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\"><path d=\"M3 2 17 8.6 10.4 10.4 7.4 17Z\"/></svg><span>Caller</span></div>" }} />
            </div>
            {"\n    "}
          </div>
          {"\n  "}
        </header>
        {"\n\n  "}
        <div className={"wrap"}>
          {"\n\n    "}
          {"\n    "}
          <section className={"clients"} aria-label={"Companies we work with"}>
            {"\n      "}
            <span className={"mono"}>
              {"Teams we work with"}
            </span>
            {"\n      "}
            <div className={"logos"}>
              <span className={"logo"}>
                <img src={"/brand/clients/spotmies.webp"} alt={"Spotmies"} style={{"--h":"30px"} as CSSProperties} loading={"lazy"} decoding={"async"} />
              </span>
              <span className={"logo"}>
                <img src={"/brand/clients/reaidy.webp"} alt={"Reaidy"} style={{"--h":"22px"} as CSSProperties} loading={"lazy"} decoding={"async"} />
              </span>
              <span className={"logo"}>
                <img src={"/brand/clients/openplan-ai.svg"} alt={"OpenPlan AI"} style={{"--h":"26px"} as CSSProperties} loading={"lazy"} decoding={"async"} />
              </span>
              <span className={"logo"}>
                <img src={"/brand/clients/mutinyx.svg"} alt={"MutinyX"} style={{"--h":"26px"} as CSSProperties} loading={"lazy"} decoding={"async"} />
              </span>
              <span className={"logo"}>
                <img src={"/brand/clients/varun.webp"} alt={"Varun Motors"} style={{"--h":"32px"} as CSSProperties} loading={"lazy"} decoding={"async"} />
              </span>
              <span className={"logo"}>
                <img className={"tone"} src={"/brand/clients/swathi.webp"} alt={"Swathi Infra Projects"} style={{"--h":"46px"} as CSSProperties} loading={"lazy"} decoding={"async"} />
              </span>
              <span className={"logo"}>
                <img src={"/brand/clients/reachx.webp"} alt={"TheReachX"} style={{"--h":"24px"} as CSSProperties} loading={"lazy"} decoding={"async"} />
              </span>
              <span className={"logo"}>
                <img src={"/brand/clients/mybodyqode.webp"} alt={"My Body Qode"} style={{"--h":"46px"} as CSSProperties} loading={"lazy"} decoding={"async"} />
              </span>
              <span className={"logo"}>
                <img src={"/brand/clients/edumoon.webp"} alt={"EduMoon"} style={{"--h":"40px"} as CSSProperties} loading={"lazy"} decoding={"async"} />
              </span>
              <span className={"logo"}>
                <img src={"/brand/clients/amerox.webp"} alt={"Amero X"} style={{"--h":"30px"} as CSSProperties} loading={"lazy"} decoding={"async"} />
              </span>
            </div>
            {"\n    "}
          </section>
          {"\n\n    "}
          {"\n    "}
          <section id={"how"}>
            {"\n      "}
            <div className={"hw-track"} id={"hwTrack"}>
              {"\n      "}
              <div className={"hw"} id={"hw"}>
                {"\n        "}
                <div className={"hw-side"}>
                  {"\n          "}
                  <div className={"sec-head"}>
                    {"\n            "}
                    <span className={"mono"}>
                      {"How it works"}
                    </span>
                    {"\n            "}
                    <h2>
                      {"The whole campaign, in four steps."}
                    </h2>
                    {"\n            "}
                    <p>
                      {"From the spreadsheet on your desktop to the replies on your phone, without the busywork in between."}
                    </p>
                    {"\n          "}
                  </div>
                  {"\n          "}
                  <ol className={"hw-steps"} role={"tablist"} aria-label={"The four steps"}>
                    {"\n          "}
                    <li className={"hw-item la-host is-active"}>
                      {"\n            "}
                      <button className={"hw-step"} type={"button"} role={"tab"} id={"hwTab0"} aria-controls={"hwScene0"} aria-selected={"true"}>
                        <span className={"hw-ic"} data-icon={"file-spreadsheet"} data-icon-size={"22"} />
                        {"Drop in your sheet"}
                      </button>
                      {"\n            "}
                      <div className={"hw-detail"}>
                        <div>
                          <p>
                            {"CSV or Excel, exactly as your team keeps it. Two numbers in one cell, notes, missing names: it is tidied up before anything goes out."}
                          </p>
                        </div>
                      </div>
                      {"\n            "}
                      <span className={"hw-bar"} aria-hidden={"true"}>
                        <i />
                      </span>
                      {"\n          "}
                    </li>
                    {"\n          "}
                    <li className={"hw-item la-host"}>
                      {"\n            "}
                      <button className={"hw-step"} type={"button"} role={"tab"} id={"hwTab1"} aria-controls={"hwScene1"} aria-selected={"false"}>
                        <span className={"hw-ic"} data-icon={"square-pen"} data-icon-size={"22"} />
                        {"Make it personal"}
                      </button>
                      {"\n            "}
                      <div className={"hw-detail"}>
                        <div>
                          <p>
                            {"Write the message once. Everyone gets it with their own name and company, so it reads like you wrote it just for them."}
                          </p>
                        </div>
                      </div>
                      {"\n            "}
                      <span className={"hw-bar"} aria-hidden={"true"}>
                        <i />
                      </span>
                      {"\n          "}
                    </li>
                    {"\n          "}
                    <li className={"hw-item la-host"}>
                      {"\n            "}
                      <button className={"hw-step"} type={"button"} role={"tab"} id={"hwTab2"} aria-controls={"hwScene2"} aria-selected={"false"}>
                        <span className={"hw-ic"} data-icon={"send"} data-icon-size={"22"} />
                        {"Send, and step away"}
                      </button>
                      {"\n            "}
                      <div className={"hw-detail"}>
                        <div>
                          <p>
                            {"Hundreds of messages go out at a safe pace, shared across your numbers, now or at the time you pick. Then watch them get read."}
                          </p>
                        </div>
                      </div>
                      {"\n            "}
                      <span className={"hw-bar"} aria-hidden={"true"}>
                        <i />
                      </span>
                      {"\n          "}
                    </li>
                    {"\n          "}
                    <li className={"hw-item la-host"}>
                      {"\n            "}
                      <button className={"hw-step"} type={"button"} role={"tab"} id={"hwTab3"} aria-controls={"hwScene3"} aria-selected={"false"}>
                        <span className={"hw-ic"} data-icon={"message-circle"} data-icon-size={"22"} />
                        {"Answer every reply"}
                      </button>
                      {"\n            "}
                      <div className={"hw-detail"}>
                        <div>
                          <p>
                            {"Replies from every number land in one inbox, with a suggested answer ready and a note of what each lead wants."}
                          </p>
                        </div>
                      </div>
                      {"\n            "}
                      <span className={"hw-bar"} aria-hidden={"true"}>
                        <i />
                      </span>
                      {"\n          "}
                    </li>
                    {"\n          "}
                  </ol>
                  {"\n        "}
                </div>
                {"\n\n        "}
                <div className={"hw-stage"} id={"hwStage"} data-step={"0"}>
                  {"\n          "}
                  <i className={"hw-bg b0"} />
                  <i className={"hw-bg b1"} />
                  <i className={"hw-bg b2"} />
                  <i className={"hw-bg b3"} />
                  {"\n          "}
                  <i className={"hw-stripes"} />
                  {"\n\n          "}
                  {"\n          "}
                  <div className={"hw-scene is-active"} id={"hwScene0"} role={"tabpanel"} aria-labelledby={"hwTab0"}>
                    {"\n            "}
                    <div className={"hw-card"}>
                      {"\n              "}
                      <div className={"hw-head"}>
                        <h4>
                          {"Upload contacts"}
                        </h4>
                        <span className={"hp ok"}>
                          {"353 rows"}
                        </span>
                      </div>
                      {"\n              "}
                      <div className={"up-file"}>
                        <span className={"up-xls"}>
                          {"XLSX"}
                        </span>
                        <div>
                          <b>
                            {"leads_october.xlsx"}
                          </b>
                          <small>
                            {"Name · Phone · Company"}
                          </small>
                        </div>
                        <span className={"up-done"}>
                          <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"3"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                            <path d={"M20 6 9 17l-5-5"} />
                          </svg>
                        </span>
                      </div>
                      {"\n              "}
                      <div className={"up-rows"}>
                        {"\n                "}
                        <div className={"up-row"} style={{"--i":"0"} as CSSProperties}>
                          <span className={"up-av"}>
                            {"VR"}
                          </span>
                          <span className={"up-cell"}>
                            <span className={"raw"}>
                              {"9473815206 / 9361507428"}
                            </span>
                            <span className={"clean"}>
                              {"+91 94738 15206"}
                            </span>
                          </span>
                          <span className={"hp"}>
                            {"2 numbers · first used"}
                          </span>
                        </div>
                        {"\n                "}
                        <div className={"up-row"} style={{"--i":"1"} as CSSProperties}>
                          <span className={"up-av"}>
                            {"NG"}
                          </span>
                          <span className={"up-cell"}>
                            <span className={"raw"}>
                              {"Mobile: 96154 30872 · Tel: 040 2716…"}
                            </span>
                            <span className={"clean"}>
                              {"+91 96154 30872"}
                            </span>
                          </span>
                          <span className={"hp"}>
                            {"mobile picked"}
                          </span>
                        </div>
                        {"\n                "}
                        <div className={"up-row"} style={{"--i":"2"} as CSSProperties}>
                          <span className={"up-av none"}>
                            {"?"}
                          </span>
                          <span className={"up-cell"}>
                            <span className={"raw"}>
                              {"Name: Not Captured"}
                            </span>
                            <span className={"clean"}>
                              {"Hi “there”"}
                            </span>
                          </span>
                          <span className={"hp"}>
                            {"fallback"}
                          </span>
                        </div>
                        {"\n                "}
                        <div className={"up-row"} style={{"--i":"3"} as CSSProperties}>
                          <span className={"up-av"}>
                            {"AM"}
                          </span>
                          <span className={"up-cell"}>
                            <span className={"raw"}>
                              {"097261-48359 (unclear)"}
                            </span>
                            <span className={"clean"}>
                              {"+91 97261 48359"}
                            </span>
                          </span>
                          <span className={"hp warn"}>
                            {"check this one"}
                          </span>
                        </div>
                        {"\n              "}
                      </div>
                      {"\n              "}
                      <div className={"up-sum"}>
                        <div>
                          <b className={"count"} style={{"--to":"348"} as CSSProperties} />
                          <span>
                            {"Ready to send"}
                          </span>
                        </div>
                        <div>
                          <b className={"count"} style={{"--to":"3"} as CSSProperties} />
                          <span>
                            {"Fixed for you"}
                          </span>
                        </div>
                        <div>
                          <b className={"count"} style={{"--to":"2"} as CSSProperties} />
                          <span>
                            {"Need a look"}
                          </span>
                        </div>
                      </div>
                      {"\n            "}
                    </div>
                    {"\n          "}
                  </div>
                  {"\n\n          "}
                  {"\n          "}
                  <div className={"hw-scene"} id={"hwScene1"} role={"tabpanel"} aria-labelledby={"hwTab1"} aria-hidden={"true"}>
                    {"\n            "}
                    <div className={"hw-card"}>
                      {"\n              "}
                      <div className={"hw-head"}>
                        <h4>
                          {"Write it once"}
                        </h4>
                        <span className={"hp"}>
                          {"353 people"}
                        </span>
                      </div>
                      {"\n              "}
                      <div className={"ps-tpl"}>
                        <span className={"ps-tname"}>
                          {"diwali_offer"}
                        </span>
                        <span className={"hp"}>
                          {"Marketing"}
                        </span>
                        <span className={"hp ok"}>
                          <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"3"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                            <path d={"M20 6 9 17l-5-5"} />
                          </svg>
                          {"Approved"}
                        </span>
                      </div>
                      {"\n              "}
                      <div className={"ps-vars"}>
                        {"\n                "}
                        <div className={"ps-var"} style={{"--i":"0"} as CSSProperties}>
                          <code>
                            {"{{1}}"}
                          </code>
                          <span className={"ps-sel"}>
                            {"Name"}
                            <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2.4"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                              <path d={"m6 9 6 6 6-6"} />
                            </svg>
                          </span>
                          <em className={"ps-fb"}>
                            {"if blank, “there”"}
                          </em>
                        </div>
                        {"\n                "}
                        <div className={"ps-var"} style={{"--i":"1"} as CSSProperties}>
                          <code>
                            {"{{2}}"}
                          </code>
                          <span className={"ps-sel"}>
                            {"Company"}
                            <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2.4"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                              <path d={"m6 9 6 6 6-6"} />
                            </svg>
                          </span>
                        </div>
                        {"\n              "}
                      </div>
                      {"\n              "}
                      <div className={"ps-chat"}>
                        {"\n                "}
                        <div className={"ps-to"}>
                          <span className={"av cyc"}>
                            <span className={"ph"}>
                              {"?"}
                            </span>
                            <span className={"v1"}>
                              {"V"}
                            </span>
                            <span className={"v2"}>
                              {"P"}
                            </span>
                            <span className={"v3"}>
                              {"A"}
                            </span>
                          </span>
                          {"Preview for "}
                          <b className={"cyc"}>
                            <span className={"ph"}>
                              {"…"}
                            </span>
                            <span className={"v1"}>
                              {"Vijay"}
                            </span>
                            <span className={"v2"}>
                              {"Priya"}
                            </span>
                            <span className={"v3"}>
                              {"Arjun"}
                            </span>
                          </b>
                        </div>
                        {"\n                "}
                        <div className={"ps-bubble"}>
                          {"Hi "}
                          <span className={"slot cyc"}>
                            <span className={"ph"}>
                              {"{{1}}"}
                            </span>
                            <span className={"v1"}>
                              {"Vijay"}
                            </span>
                            <span className={"v2"}>
                              {"Priya"}
                            </span>
                            <span className={"v3"}>
                              {"Arjun"}
                            </span>
                          </span>
                          {", I came across "}
                          <span className={"slot cyc"}>
                            <span className={"ph"}>
                              {"{{2}}"}
                            </span>
                            <span className={"v1"}>
                              {"ICS Additive"}
                            </span>
                            <span className={"v2"}>
                              {"Northwind"}
                            </span>
                            <span className={"v3"}>
                              {"LakshyaSpace"}
                            </span>
                          </span>
                          {" and loved what your team is building. Could we show you what we do in 15 minutes?"}
                          <div className={"meta"}>
                            {"10:42 am"}
                          </div>
                        </div>
                        {"\n                "}
                        <div className={"ps-btns"}>
                          <span>
                            {"Book a call"}
                          </span>
                          <span>
                            {"Not now"}
                          </span>
                        </div>
                        {"\n              "}
                      </div>
                      {"\n            "}
                    </div>
                    {"\n          "}
                  </div>
                  {"\n\n          "}
                  {"\n          "}
                  <div className={"hw-scene"} id={"hwScene2"} role={"tabpanel"} aria-labelledby={"hwTab2"} aria-hidden={"true"}>
                    {"\n            "}
                    <div className={"hw-card"}>
                      {"\n              "}
                      <div className={"hw-head"}>
                        <div>
                          <h4>
                            {"Diwali Offer"}
                          </h4>
                          <p className={"hw-sub"}>
                            {"Broadcast today at 9:00 AM"}
                          </p>
                        </div>
                        <span className={"hp info"}>
                          <i className={"live"} />
                          {"running"}
                        </span>
                      </div>
                      {"\n              "}
                      <div className={"sd-stats"}>
                        {"\n                "}
                        <div style={{"--i":"0"} as CSSProperties}>
                          <span>
                            {"Sent"}
                          </span>
                          <b className={"count"} style={{"--to":"353"} as CSSProperties} />
                          <small>
                            {"100%"}
                          </small>
                        </div>
                        {"\n                "}
                        <div style={{"--i":"1"} as CSSProperties}>
                          <span>
                            {"Delivered"}
                          </span>
                          <b className={"count"} style={{"--to":"341"} as CSSProperties} />
                          <small>
                            {"96.6%"}
                          </small>
                        </div>
                        {"\n                "}
                        <div style={{"--i":"2"} as CSSProperties}>
                          <span>
                            {"Read"}
                          </span>
                          <b className={"count"} style={{"--to":"268"} as CSSProperties} />
                          <small>
                            {"75.9%"}
                          </small>
                        </div>
                        {"\n                "}
                        <div style={{"--i":"3"} as CSSProperties}>
                          <span>
                            {"Replies"}
                          </span>
                          <b className={"count"} style={{"--to":"37"} as CSSProperties} />
                          <small>
                            {"10.5%"}
                          </small>
                        </div>
                        {"\n              "}
                      </div>
                      {"\n              "}
                      <div className={"sd-camp"}>
                        {"\n                "}
                        <div className={"sd-camp-h"}>
                          <b>
                            {"Delivery"}
                          </b>
                          <span>
                            {"353 contacts · template diwali_offer"}
                          </span>
                        </div>
                        {"\n                "}
                        <div className={"sd-bar"}>
                          <i className={"r"} />
                          <i className={"d"} />
                          <i className={"s"} />
                        </div>
                        {"\n                "}
                        <div className={"sd-legend"}>
                          <span>
                            <i style={{"background":"#111417"} as CSSProperties} />
                            {"Read"}
                          </span>
                          <span>
                            <i style={{"background":"#8c949b"} as CSSProperties} />
                            {"Delivered"}
                          </span>
                          <span>
                            <i style={{"background":"#c9ced3"} as CSSProperties} />
                            {"Sent"}
                          </span>
                        </div>
                        {"\n              "}
                      </div>
                      {"\n              "}
                      <div className={"sd-lanes"}>
                        {"\n                "}
                        <div>
                          <span className={"ph"} data-icon={"smartphone"} data-icon-size={"14"} />
                          <span>
                            <b>
                              {"Sales line 1"}
                            </b>
                            {" · 177 sent"}
                          </span>
                        </div>
                        {"\n                "}
                        <div>
                          <span className={"ph"} data-icon={"smartphone"} data-icon-size={"14"} />
                          <span>
                            <b>
                              {"Sales line 2"}
                            </b>
                            {" · 176 sent"}
                          </span>
                        </div>
                        {"\n              "}
                      </div>
                      {"\n            "}
                    </div>
                    {"\n          "}
                  </div>
                  {"\n\n          "}
                  {"\n          "}
                  <div className={"hw-scene"} id={"hwScene3"} role={"tabpanel"} aria-labelledby={"hwTab3"} aria-hidden={"true"}>
                    {"\n            "}
                    <div className={"hw-card"}>
                      {"\n              "}
                      <div className={"rp-head"}>
                        <span className={"rp-av"}>
                          {"PS"}
                        </span>
                        <div>
                          <b>
                            {"Priya Sharma"}
                          </b>
                          <small>
                            {"Northwind · replied to Diwali Offer"}
                          </small>
                        </div>
                        <span className={"hp ok rp-lead"}>
                          {"Lead · wants pricing"}
                        </span>
                      </div>
                      {"\n              "}
                      <div className={"rp-chat"}>
                        {"\n                "}
                        <span className={"rp-day"}>
                          {"Today"}
                        </span>
                        {"\n                "}
                        <div className={"rp-out"}>
                          {"Hi Priya, I came across Northwind and loved what your team is building…"}
                          <em>
                            {"9:00 AM "}
                            <svg className={"tk"} width={"16"} height={"11"} viewBox={"0 0 18 11"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.6"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                              <path d={"M1 5.8 4.2 9 11 1.8M7.6 8.4l.6.6L15 1.8"} />
                            </svg>
                          </em>
                        </div>
                        {"\n                "}
                        <div className={"rp-in"}>
                          {"Interested! Can you share pricing for a team of 10?"}
                          <em>
                            {"9:52 AM"}
                          </em>
                        </div>
                        {"\n                "}
                        <div className={"rp-typing"} aria-hidden={"true"}>
                          <i />
                          <i />
                          <i />
                        </div>
                        {"\n                "}
                        <div className={"rp-out rp-sent"}>
                          {"Of course! Sending the pricing for 10 now. Free for a quick call on Thursday?"}
                          <em>
                            {"9:53 AM "}
                            <svg className={"tk"} width={"16"} height={"11"} viewBox={"0 0 18 11"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.6"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                              <path d={"M1 5.8 4.2 9 11 1.8M7.6 8.4l.6.6L15 1.8"} />
                            </svg>
                          </em>
                        </div>
                        {"\n              "}
                      </div>
                      {"\n              "}
                      <div className={"rp-compose"}>
                        <div className={"rp-field"}>
                          <span className={"rp-ph"}>
                            {"Reply to Priya…"}
                          </span>
                          <div className={"rp-sugg"}>
                            <small>
                              {"✦ Suggested reply"}
                            </small>
                            <span>
                              {"Of course! Sending the pricing for 10 now. Free for a quick call on Thursday?"}
                            </span>
                          </div>
                        </div>
                        <span className={"rp-send"}>
                          <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2.4"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                            <path d={"m22 2-7 20-4-9-9-4Z"} />
                          </svg>
                          {"Send"}
                        </span>
                      </div>
                      {"\n            "}
                    </div>
                    {"\n          "}
                  </div>
                  {"\n        "}
                </div>
                {"\n      "}
              </div>
              {"\n      "}
            </div>
            {"\n    "}
          </section>
          {"\n\n    "}
          {"\n    "}
          <section id={"ai"}>
            {"\n      "}
            <div className={"si"}>
              {"\n        "}
              <div className={"si-stage"}>
                {"\n          "}
                <i className={"hw-stripes"} />
                {"\n          "}
                <div className={"si-card"}>
                  {"\n            "}
                  <div className={"si-bar"}>
                    <span className={"si-orb"} id={"siOrb"} data-orb={"breathing"} style={{"--o":"30px"} as CSSProperties} />
                    <b>
                      {"Assistant"}
                    </b>
                    <span className={"hp ok"}>
                      {"Super Intelligence"}
                    </span>
                  </div>
                  {"\n            "}
                  <div className={"si-chat"}>
                    {"\n              "}
                    <div className={"si-me"}>
                      {"Send the Diwali offer to everyone in "}
                      <b>
                        {"leads_october.xlsx"}
                      </b>
                      {", Saturday at 10 AM."}
                    </div>
                    {"\n              "}
                    <div className={"si-think"} aria-hidden={"true"}>
                      <span className={"si-orb"} data-orb={"searching"} style={{"--o":"20px"} as CSSProperties} />
                      <span>
                        {"Reading the sheet, templates and numbers…"}
                      </span>
                    </div>
                    {"\n              "}
                    <div className={"si-plan"}>
                      {"\n                "}
                      <div className={"si-plan-h"}>
                        <span className={"si-orb"} data-orb={"composing"} style={{"--o":"22px"} as CSSProperties} />
                        <b>
                          {"Campaign plan ready"}
                        </b>
                        <span className={"hp"}>
                          {"Needs your OK"}
                        </span>
                      </div>
                      {"\n                "}
                      <div className={"si-plan-grid"}>
                        {"\n                  "}
                        <div>
                          <span>
                            {"People"}
                          </span>
                          <b>
                            {"348"}
                          </b>
                        </div>
                        <div>
                          <span>
                            {"Template"}
                          </span>
                          <b className={"mono-b"}>
                            {"diwali_offer"}
                          </b>
                        </div>
                        {"\n                  "}
                        <div>
                          <span>
                            {"Numbers"}
                          </span>
                          <b>
                            {"2 lines"}
                          </b>
                        </div>
                        <div>
                          <span>
                            {"When"}
                          </span>
                          <b>
                            {"Sat, 10:00 AM"}
                          </b>
                        </div>
                        {"\n                "}
                      </div>
                      {"\n                "}
                      <ul className={"si-checks"}>
                        {"\n                  "}
                        <li style={{"--i":"0"} as CSSProperties}>
                          <i className={"ok"}>
                            <svg width={"11"} height={"11"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"3.2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                              <path d={"M20 6 9 17l-5-5"} />
                            </svg>
                          </i>
                          {"Every number checked and cleaned"}
                        </li>
                        {"\n                  "}
                        <li style={{"--i":"1"} as CSSProperties}>
                          <i className={"ok"}>
                            <svg width={"11"} height={"11"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"3.2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                              <path d={"M20 6 9 17l-5-5"} />
                            </svg>
                          </i>
                          <span>
                            {"Template approved by "}
                            <svg className={"meta-w"} role={"img"} aria-label={"Meta"}>
                              <use href={"#meta-logo"} />
                            </svg>
                          </span>
                        </li>
                        {"\n                  "}
                        <li style={{"--i":"2"} as CSSProperties}>
                          <i className={"warn"}>
                            {"!"}
                          </i>
                          {"5 people left out: they opted out"}
                        </li>
                        {"\n                "}
                      </ul>
                      {"\n                "}
                      <div className={"si-acts"}>
                        <span className={"si-approve"}>
                          {"Approve & schedule"}
                        </span>
                        <span className={"si-edit"}>
                          {"Change something"}
                        </span>
                      </div>
                      {"\n              "}
                    </div>
                    {"\n            "}
                  </div>
                  {"\n          "}
                </div>
                {"\n        "}
              </div>
              {"\n        "}
              <div className={"si-copy"}>
                {"\n          "}
                <span className={"si-tag"}>
                  <span className={"si-orb"} data-orb={"breathing"} style={{"--o":"34px"} as CSSProperties} />
                  <span className={"si-name"}>
                    {"Built into Chamillion"}
                  </span>
                </span>
                {"\n          "}
                <h2>
                  <span className={"si-name gx"}>
                    {"Super Intelligence"}
                  </span>
                  {" for your WhatsApp campaigns."}
                </h2>
                {"\n          "}
                <p className={"si-lead"}>
                  {"Tell it what you want in plain words. It plans your WhatsApp campaigns, drafts replies to every customer, and keeps notes on every lead. You make the call."}
                </p>
                {"\n          "}
                <ul className={"si-points"}>
                  {"\n            "}
                  <li>
                    <span className={"si-pt-ic"} data-icon={"sparkles"} data-icon-size={"18"} />
                    <div>
                      <b>
                        {"Plans the campaign"}
                      </b>
                      <p>
                        {"Reads your sheet, picks the template and numbers, checks every row, and waits for your approval."}
                      </p>
                    </div>
                  </li>
                  {"\n            "}
                  <li>
                    <span className={"si-pt-ic"} data-icon={"reply"} data-icon-size={"18"} />
                    <div>
                      <b>
                        {"Drafts every reply"}
                      </b>
                      <p>
                        {"Writes answers from what your business offers, so your team just checks and sends."}
                      </p>
                    </div>
                  </li>
                  {"\n            "}
                  <li>
                    <span className={"si-pt-ic"} data-icon={"user"} data-icon-size={"18"} />
                    <div>
                      <b>
                        {"Notes every lead"}
                      </b>
                      <p>
                        {"Records what each person needs, their budget and timing, and hands over when a person should step in."}
                      </p>
                    </div>
                  </li>
                  {"\n          "}
                </ul>
                {"\n          "}
                <p className={"si-fine"}>
                  {"It never sends a campaign without your approval. Auto-reply stays off until you switch it on."}
                </p>
                {"\n        "}
              </div>
              {"\n      "}
            </div>
            {"\n    "}
          </section>
          {"\n\n    "}
          {"\n    "}
          <section id={"products"}>
            <div className={"feat-layout"}>
              <div className={"sec-head feat-head"}>
                <span className={"mono"}>
                  {"Products"}
                </span>
                <h2>
                  {"One lead. Every channel."}
                </h2>
                <p>
                  {"Use any tool on its own, or run them together so a reply on one channel stops the next message on another."}
                </p>
                <a className={"feat-link"} href={"https://app.chamillion.si/signup"}>
                  {"Get started"}
                  <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2.2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <path d={"M5 12h14M13 6l6 6-6 6"} />
                  </svg>
                </a>
              </div>
              <div className={"feat-list"}>
                <div className={"feat la-host"}>
                  <h3>
                    <span className={"ic"} data-icon={"search"} data-icon-size={"17"} />
                    {"Leads"}
                  </h3>
                  <p>
                    {"Find every business of a type in an area, read their websites, and keep the best fits in a list."}
                  </p>
                  <p className={"instead"}>
                    <s>
                      {"Copying from maps into a sheet"}
                    </s>
                  </p>
                </div>
                <div className={"feat la-host"}>
                  <h3>
                    <span className={"ic"} data-icon={"mail"} data-icon-size={"17"} />
                    {"Email"}
                  </h3>
                  <p>
                    {"Cold and warm campaigns from your own inboxes or your own domain, with warm-up and unsubscribe handled."}
                  </p>
                  <p className={"instead"}>
                    <s>
                      {"A separate email sender"}
                    </s>
                  </p>
                </div>
                <div className={"feat la-host"}>
                  <h3>
                    <span className={"ic"} data-icon={"message-circle"} data-icon-size={"17"} />
                    {"WhatsApp"}
                  </h3>
                  <p>
                    {"Templates, broadcasts and a shared inbox on the official WhatsApp API."}
                  </p>
                  <p className={"instead"}>
                    <s>
                      {"A separate WhatsApp tool"}
                    </s>
                  </p>
                </div>
                <div className={"feat la-host"}>
                  <h3>
                    <span className={"ic"} data-icon={"phone"} data-icon-size={"17"} />
                    {"AI calls"}
                  </h3>
                  <p>
                    {"Calls in Indian languages that follow up and report back. Coming soon."}
                  </p>
                  <p className={"instead"}>
                    <s>
                      {"Calling every lead by hand"}
                    </s>
                  </p>
                </div>
                <div className={"feat la-host"}>
                  <h3>
                    <span className={"ic"} data-icon={"zap"} data-icon-size={"17"} />
                    {"Workflows"}
                  </h3>
                  <p>
                    {"If they reply, stop. If not, try the next channel. Set the rules once."}
                  </p>
                  <p className={"instead"}>
                    <s>
                      {"Remembering who to chase"}
                    </s>
                  </p>
                </div>
              </div>
            </div>
          </section>
          {"\n\n    "}
          <section id={"why"}>
            {"\n      "}
            <div className={"sec-head center"}>
              {"\n        "}
              <span className={"mono"}>
                {"Why switch"}
              </span>
              {"\n        "}
              <h2>
                {"An afternoon of copy‑paste, or one click."}
              </h2>
              {"\n        "}
              <p>
                {"The same campaign, from a phone and from Chamillion."}
              </p>
              {"\n      "}
            </div>
            {"\n      "}
            <div className={"cmp-stage"}>
              {"\n        "}
              <i className={"hw-stripes"} />
              {"\n        "}
              <div className={"cmp-card"}>
                {"\n          "}
                <div className={"cmp-row cmp-h"}>
                  <span />
                  <span className={"cmp-old"}>
                    {"From your phone"}
                  </span>
                  <span className={"cmp-new"}>
                    <span className={"mark"} style={{"--s":"20px"} as CSSProperties} />
                    {"With Chamillion"}
                  </span>
                </div>
                {"\n                "}
                <div className={"cmp-row"} style={{"--i":"0"} as CSSProperties}>
                  <span className={"cmp-k"}>
                    {"Sending"}
                  </span>
                  <span className={"cmp-old"}>
                    <i>
                      <svg width={"10"} height={"10"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"3.2"} strokeLinecap={"round"} aria-hidden={"true"}>
                        <path d={"M6 6l12 12M18 6 6 18"} />
                      </svg>
                    </i>
                    {"Copy and paste, one chat at a time"}
                  </span>
                  <span className={"cmp-new"}>
                    <i>
                      <svg width={"11"} height={"11"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"3.2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                        <path d={"M20 6 9 17l-5-5"} />
                      </svg>
                    </i>
                    {"The whole sheet, each person by name"}
                  </span>
                </div>
                {"\n                "}
                <div className={"cmp-row"} style={{"--i":"1"} as CSSProperties}>
                  <span className={"cmp-k"}>
                    {"Your number"}
                  </span>
                  <span className={"cmp-old"}>
                    <i>
                      <svg width={"10"} height={"10"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"3.2"} strokeLinecap={"round"} aria-hidden={"true"}>
                        <path d={"M6 6l12 12M18 6 6 18"} />
                      </svg>
                    </i>
                    {"Your personal number, at risk of a ban"}
                  </span>
                  <span className={"cmp-new"}>
                    <i>
                      <svg width={"11"} height={"11"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"3.2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                        <path d={"M20 6 9 17l-5-5"} />
                      </svg>
                    </i>
                    {"A business number on the official API"}
                  </span>
                </div>
                {"\n                "}
                <div className={"cmp-row"} style={{"--i":"2"} as CSSProperties}>
                  <span className={"cmp-k"}>
                    {"Tracking"}
                  </span>
                  <span className={"cmp-old"}>
                    <i>
                      <svg width={"10"} height={"10"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"3.2"} strokeLinecap={"round"} aria-hidden={"true"}>
                        <path d={"M6 6l12 12M18 6 6 18"} />
                      </svg>
                    </i>
                    {"No idea who got it or read it"}
                  </span>
                  <span className={"cmp-new"}>
                    <i>
                      <svg width={"11"} height={"11"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"3.2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                        <path d={"M20 6 9 17l-5-5"} />
                      </svg>
                    </i>
                    {"Delivered, read and replied, per person"}
                  </span>
                </div>
                {"\n                "}
                <div className={"cmp-row"} style={{"--i":"3"} as CSSProperties}>
                  <span className={"cmp-k"}>
                    {"Replies"}
                  </span>
                  <span className={"cmp-old"}>
                    <i>
                      <svg width={"10"} height={"10"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"3.2"} strokeLinecap={"round"} aria-hidden={"true"}>
                        <path d={"M6 6l12 12M18 6 6 18"} />
                      </svg>
                    </i>
                    {"Scattered across everyone’s phones"}
                  </span>
                  <span className={"cmp-new"}>
                    <i>
                      <svg width={"11"} height={"11"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"3.2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                        <path d={"M20 6 9 17l-5-5"} />
                      </svg>
                    </i>
                    {"One shared inbox, with suggested replies"}
                  </span>
                </div>
                {"\n                "}
                <div className={"cmp-row"} style={{"--i":"4"} as CSSProperties}>
                  <span className={"cmp-k"}>
                    {"Opt-outs"}
                  </span>
                  <span className={"cmp-old"}>
                    <i>
                      <svg width={"10"} height={"10"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"3.2"} strokeLinecap={"round"} aria-hidden={"true"}>
                        <path d={"M6 6l12 12M18 6 6 18"} />
                      </svg>
                    </i>
                    {"Someone has to remember who said stop"}
                  </span>
                  <span className={"cmp-new"}>
                    <i>
                      <svg width={"11"} height={"11"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"3.2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                        <path d={"M20 6 9 17l-5-5"} />
                      </svg>
                    </i>
                    {"STOP is respected, automatically"}
                  </span>
                </div>
                {"\n        "}
              </div>
              {"\n      "}
            </div>
            {"\n    "}
          </section>
          {"\n\n    "}
          {"\n    "}
          <section id={"features"}>
            {"\n      "}
            <div className={"feat-layout"}>
              {"\n        "}
              <div className={"sec-head feat-head"}>
                {"\n          "}
                <span className={"mono"}>
                  {"Features"}
                </span>
                {"\n          "}
                <h2>
                  {"Everything else you'd otherwise do by hand."}
                </h2>
                {"\n          "}
                <p>
                  {"The small jobs around every campaign, taken care of. Each one replaces something your team does by hand today."}
                </p>
                {"\n          "}
                <a className={"feat-link"} href={"https://app.chamillion.si/signup"}>
                  {"Try it free"}
                  <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2.2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <path d={"M5 12h14M13 6l6 6-6 6"} />
                  </svg>
                </a>
                {"\n        "}
              </div>
              {"\n        "}
              <div className={"feat-list"}>
                {"\n          "}
                <div className={"feat la-host"}>
                  {"\n            "}
                  <h3>
                    <span className={"ic"} data-icon={"clock"} data-icon-size={"17"} />
                    {"Schedule it for later"}
                  </h3>
                  {"\n            "}
                  <p>
                    {"Pick Saturday 10 AM and get on with your week. It goes out on time."}
                  </p>
                  {"\n            "}
                  <p className={"instead"}>
                    <s>
                      {"Setting a reminder to press send"}
                    </s>
                  </p>
                  {"\n          "}
                </div>
                {"\n          "}
                <div className={"feat la-host"}>
                  {"\n            "}
                  <h3>
                    <span className={"ic"} data-icon={"link"} data-icon-size={"17"} />
                    {"Buttons that open any link"}
                  </h3>
                  {"\n            "}
                  <p>
                    {"Point a button at a new page for each campaign, and see how many tapped it."}
                  </p>
                  {"\n            "}
                  <p className={"instead"}>
                    <s>
                      {"A new template for every link"}
                    </s>
                  </p>
                  {"\n          "}
                </div>
                {"\n          "}
                <div className={"feat la-host"}>
                  {"\n            "}
                  <h3>
                    <span className={"ic"} data-icon={"file-text"} data-icon-size={"17"} />
                    {"Templates, made here"}
                  </h3>
                  {"\n            "}
                  <p>
                    {"Write, preview and submit to Meta. Approval shows up on its own."}
                  </p>
                  {"\n            "}
                  <p className={"instead"}>
                    <s>
                      {"Wrestling with Meta's dashboard"}
                    </s>
                  </p>
                  {"\n          "}
                </div>
                {"\n          "}
                <div className={"feat la-host"}>
                  {"\n            "}
                  <h3>
                    <span className={"ic"} data-icon={"smartphone"} data-icon-size={"17"} />
                    {"Several numbers, one send"}
                  </h3>
                  {"\n            "}
                  <p>
                    {"A big list is shared evenly across your numbers, so none of them is overloaded."}
                  </p>
                  {"\n            "}
                  <p className={"instead"}>
                    <s>
                      {"Splitting the sheet by hand"}
                    </s>
                  </p>
                  {"\n          "}
                </div>
                {"\n          "}
                <div className={"feat la-host"}>
                  {"\n            "}
                  <h3>
                    <span className={"ic"} data-icon={"layers"} data-icon-size={"17"} />
                    {"A workspace per business"}
                  </h3>
                  {"\n            "}
                  <p>
                    {"Each brand or client keeps its own numbers, contacts and inbox. Switch in a click."}
                  </p>
                  {"\n            "}
                  <p className={"instead"}>
                    <s>
                      {"Logging in and out of accounts"}
                    </s>
                  </p>
                  {"\n          "}
                </div>
                {"\n          "}
                <div className={"feat la-host"}>
                  {"\n            "}
                  <h3>
                    <span className={"ic"} data-icon={"users"} data-icon-size={"17"} />
                    {"Your team, together"}
                  </h3>
                  {"\n            "}
                  <p>
                    {"Invite teammates as owners or members. Everyone answers from the same inbox."}
                  </p>
                  {"\n            "}
                  <p className={"instead"}>
                    <s>
                      {"Forwarding screenshots of chats"}
                    </s>
                  </p>
                  {"\n          "}
                </div>
                {"\n          "}
                <div className={"feat la-host"}>
                  {"\n            "}
                  <h3>
                    <span className={"ic"} data-icon={"tag"} data-icon-size={"17"} />
                    {"Contacts with tags"}
                  </h3>
                  {"\n            "}
                  <p>
                    {"Message “Expo 2026 leads” or “Paid customers” by tag, without building a new sheet."}
                  </p>
                  {"\n            "}
                  <p className={"instead"}>
                    <s>
                      {"Filtering spreadsheets for every send"}
                    </s>
                  </p>
                  {"\n          "}
                </div>
                {"\n          "}
                <div className={"feat la-host"}>
                  {"\n            "}
                  <h3>
                    <span className={"ic"} data-icon={"ban"} data-icon-size={"17"} />
                    {"Opt-outs, automatic"}
                  </h3>
                  {"\n            "}
                  <p>
                    {"Anyone who replies STOP is never messaged again, across every campaign."}
                  </p>
                  {"\n            "}
                  <p className={"instead"}>
                    <s>
                      {"Keeping a do-not-message list"}
                    </s>
                  </p>
                  {"\n          "}
                </div>
                {"\n        "}
              </div>
              {"\n      "}
            </div>
            {"\n    "}
          </section>
          {"\n\n    "}
          {"\n    "}
          <section id={"start"}>
            {"\n      "}
            <div className={"sec-head center"}>
              {"\n        "}
              <span className={"mono"}>
                {"Getting started"}
              </span>
              {"\n        "}
              <h2>
                {"Live in an afternoon."}
              </h2>
              {"\n        "}
              <p>
                {"No developer needed. If you have a WhatsApp Business number on Meta, you're three steps away."}
              </p>
              {"\n      "}
            </div>
            {"\n      "}
            <div className={"go3"}>
              {"\n        "}
              <div className={"go3-card"}>
                {"\n          "}
                <div className={"go3-art a1"}>
                  <i className={"hw-stripes"} />
                  {"\n            "}
                  <div className={"go3-ui"}>
                    <span className={"go3-ic"}>
                      <svg width={"11"} height={"11"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"3.2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                        <path d={"M20 6 9 17l-5-5"} />
                      </svg>
                    </span>
                    <div>
                      <b>
                        {"Sales line 1"}
                      </b>
                      <small>
                        {"+91 98200 11001"}
                      </small>
                    </div>
                    <span className={"hp ok"}>
                      {"Connected"}
                    </span>
                  </div>
                  {"\n          "}
                </div>
                {"\n          "}
                <span className={"go3-n"}>
                  {"01"}
                </span>
                <h3>
                  {"Connect your number"}
                </h3>
                {"\n          "}
                <p>
                  {"Paste its number ID and access token from Meta. We check them with Meta before saving."}
                </p>
                {"\n        "}
              </div>
              {"\n        "}
              <div className={"go3-card"}>
                {"\n          "}
                <div className={"go3-art a2"}>
                  <i className={"hw-stripes"} />
                  {"\n            "}
                  <div className={"go3-ui go3-list"}>
                    <div>
                      <span className={"go3-tn"}>
                        {"diwali_offer"}
                      </span>
                      <span className={"hp ok"}>
                        {"Approved"}
                      </span>
                    </div>
                    <div>
                      <span className={"go3-tn"}>
                        {"welcome_note"}
                      </span>
                      <span className={"hp ok"}>
                        {"Approved"}
                      </span>
                    </div>
                    <div>
                      <span className={"go3-tn"}>
                        {"follow_up"}
                      </span>
                      <span className={"hp warn"}>
                        {"In review"}
                      </span>
                    </div>
                  </div>
                  {"\n          "}
                </div>
                {"\n          "}
                <span className={"go3-n"}>
                  {"02"}
                </span>
                <h3>
                  {"Bring your templates"}
                </h3>
                {"\n          "}
                <p>
                  {"Sync the ones you already have in one click, or write a new one here."}
                </p>
                {"\n        "}
              </div>
              {"\n        "}
              <div className={"go3-card"}>
                {"\n          "}
                <div className={"go3-art a3"}>
                  <i className={"hw-stripes"} />
                  {"\n            "}
                  <div className={"go3-ui go3-send"}>
                    <div>
                      <b>
                        {"Diwali Offer"}
                      </b>
                      <small>
                        {"353 people · 2 numbers"}
                      </small>
                    </div>
                    <span className={"go3-btn"}>
                      <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2.4"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                        <path d={"m22 2-7 20-4-9-9-4Z"} />
                      </svg>
                      {"Send"}
                    </span>
                  </div>
                  {"\n          "}
                </div>
                {"\n          "}
                <span className={"go3-n"}>
                  {"03"}
                </span>
                <h3>
                  {"Upload and send"}
                </h3>
                {"\n          "}
                <p>
                  {"Drop in your sheet, check the preview, and press send. That's your first campaign."}
                </p>
                {"\n        "}
              </div>
              {"\n      "}
            </div>
            {"\n    "}
          </section>
          {"\n\n    "}
          {"\n    "}
          <section id={"trust"}>
            {"\n      "}
            <div className={"trust-panel"}>
              {"\n      "}
              <div className={"sec-head center"}>
                {"\n        "}
                <span className={"mono"}>
                  {"Built properly"}
                </span>
                {"\n        "}
                <h2>
                  {"Official, careful, and yours."}
                </h2>
                {"\n        "}
                <p>
                  {"Every message takes the same short, official path, and nothing leaves without you."}
                </p>
                {"\n      "}
              </div>
              {"\n      "}
              <div className={"pipe sv"} data-loop={"5"} role={"img"} aria-label={"Your sheet goes to Chamillion, which keeps your token on the server, then to Meta's official Cloud API, then to each person's WhatsApp, where it's delivered and read"}>
                {"\n        "}
                <div className={"pn shot"} data-at={".1"}>
                  <span className={"pn-ic"} data-icon={"file-spreadsheet"} data-icon-size={"18"} />
                  <span>
                    <b>
                      {"Your sheet"}
                    </b>
                    <small>
                      {"Names and numbers"}
                    </small>
                  </span>
                </div>
                {"\n        "}
                <svg className={"pc"} viewBox={"0 0 64 12"} aria-hidden={"true"}>
                  <path className={"pc-base"} d={"M4 6H58"} />
                  <path className={"pc-tip"} d={"M56 2.5 60 6l-4 3.5"} />
                  <path className={"pulse shot"} data-at={".35"} pathLength={"1"} d={"M4 6H58"} />
                </svg>
                {"\n        "}
                <div className={"pn hub shot"} data-at={"1"}>
                  <span className={"pn-ic"}>
                    <span className={"mark"} style={{"--s":"30px"} as CSSProperties} />
                  </span>
                  <span>
                    <b>
                      {"Chamillion"}
                    </b>
                    <small>
                      {"Your token stays here"}
                    </small>
                  </span>
                </div>
                {"\n        "}
                <svg className={"pc"} viewBox={"0 0 64 12"} aria-hidden={"true"}>
                  <path className={"pc-base"} d={"M4 6H58"} />
                  <path className={"pc-tip"} d={"M56 2.5 60 6l-4 3.5"} />
                  <path className={"pulse shot"} data-at={"1.15"} pathLength={"1"} d={"M4 6H58"} />
                </svg>
                {"\n        "}
                <div className={"pn shot"} data-at={"1.8"}>
                  <span className={"pn-ic pn-meta"}>
                    <svg viewBox={"0 0 287.56 191"} width={"22"} height={"15"} aria-hidden={"true"}>
                      <defs>
                        <linearGradient id={"meta-g1"} x1={"61"} y1={"117"} x2={"259"} y2={"127"} gradientUnits={"userSpaceOnUse"}>
                          <stop offset={"0"} stopColor={"#0064e1"} />
                          <stop offset={".4"} stopColor={"#0064e1"} />
                          <stop offset={".83"} stopColor={"#0073ee"} />
                          <stop offset={"1"} stopColor={"#0082fb"} />
                        </linearGradient>
                        <linearGradient id={"meta-g2"} x1={"45"} y1={"139"} x2={"45"} y2={"66"} gradientUnits={"userSpaceOnUse"}>
                          <stop offset={"0"} stopColor={"#0082fb"} />
                          <stop offset={"1"} stopColor={"#0064e0"} />
                        </linearGradient>
                      </defs>
                      <path fill={"#0081fb"} d={"m31.06,125.96c0,10.98 2.41,19.41 5.56,24.51 4.13,6.68 10.29,9.51 16.57,9.51 8.1,0 15.51-2.01 29.79-21.76 11.44-15.83 24.92-38.05 33.99-51.98l15.36-23.6c10.67-16.39 23.02-34.61 37.18-46.96 11.56-10.08 24.03-15.68 36.58-15.68 21.07,0 41.14,12.21 56.5,35.11 16.81,25.08 24.97,56.67 24.97,89.27 0,19.38-3.82,33.62-10.32,44.87-6.28,10.88-18.52,21.75-39.11,21.75l0-31.02c17.63,0 22.03-16.2 22.03-34.74 0-26.42-6.16-55.74-19.73-76.69-9.63-14.86-22.11-23.94-35.84-23.94-14.85,0-26.8,11.2-40.23,31.17-7.14,10.61-14.47,23.54-22.7,38.13l-9.06,16.05c-18.2,32.27-22.81,39.62-31.91,51.75-15.95,21.24-29.57,29.29-47.5,29.29-21.27,0-34.72-9.21-43.05-23.09-6.8-11.31-10.14-26.15-10.14-43.06z"} />
                      <path fill={"url(#meta-g1)"} d={"m24.49,37.3c14.24-21.95 34.79-37.3 58.36-37.3 13.65,0 27.22,4.04 41.39,15.61 15.5,12.65 32.02,33.48 52.63,67.81l7.39,12.32c17.84,29.72 27.99,45.01 33.93,52.22 7.64,9.26 12.99,12.02 19.94,12.02 17.63,0 22.03-16.2 22.03-34.74l27.4-.86c0,19.38-3.82,33.62-10.32,44.87-6.28,10.88-18.52,21.75-39.11,21.75-12.8,0-24.14-2.78-36.68-14.61-9.64-9.08-20.91-25.21-29.58-39.71l-25.79-43.08c-12.94-21.62-24.81-37.74-31.68-45.04-7.39-7.85-16.89-17.33-32.05-17.33-12.27,0-22.69,8.61-31.41,21.78z"} />
                      <path fill={"url(#meta-g2)"} d={"m82.35,31.23c-12.27,0-22.69,8.61-31.41,21.78-12.33,18.61-19.88,46.33-19.88,72.95 0,10.98 2.41,19.41 5.56,24.51l-26.48,17.44c-6.8-11.31-10.14-26.15-10.14-43.06 0-30.75 8.44-62.8 24.49-87.55 14.24-21.95 34.79-37.3 58.36-37.3z"} />
                    </svg>
                  </span>
                  <span>
                    <b>
                      {"Meta Cloud API"}
                    </b>
                    <small>
                      {"Approved templates"}
                    </small>
                  </span>
                </div>
                {"\n        "}
                <svg className={"pc"} viewBox={"0 0 64 12"} aria-hidden={"true"}>
                  <path className={"pc-base"} d={"M4 6H58"} />
                  <path className={"pc-tip"} d={"M56 2.5 60 6l-4 3.5"} />
                  <path className={"pulse shot"} data-at={"1.95"} pathLength={"1"} d={"M4 6H58"} />
                </svg>
                {"\n        "}
                <div className={"pn shot"} data-at={"2.6"}>
                  <span className={"pn-ic"} data-icon={"smartphone"} data-icon-size={"18"} />
                  <span>
                    <b>
                      {"Their WhatsApp"}
                    </b>
                    <small>
                      {"Delivered and read"}
                    </small>
                  </span>
                  {"\n          "}
                  <svg className={"pn-read pop"} data-at={"2.85"} viewBox={"0 0 16 11"} width={"19"} height={"13"} aria-hidden={"true"}>
                    <path d={"M1 5.8 4.2 9 11 1.8M7.6 8.4l.6.6L15 1.8"} />
                  </svg>
                </div>
                {"\n      "}
              </div>
              {"\n      "}
              <div className={"trust"}>
                {"\n        "}
                <div className={"la-host"}>
                  <span data-icon={"shield-check"} data-icon-size={"20"} />
                  <span>
                    <b>
                      {"Official API"}
                    </b>
                    <p>
                      {"Meta's own platform, your number."}
                    </p>
                  </span>
                </div>
                {"\n        "}
                <div className={"la-host"}>
                  <span data-icon={"lock"} data-icon-size={"20"} />
                  <span>
                    <b>
                      {"Token kept private"}
                    </b>
                    <p>
                      {"Stored on the server, never shown."}
                    </p>
                  </span>
                </div>
                {"\n        "}
                <div className={"la-host"}>
                  <span data-icon={"circle-check"} data-icon-size={"20"} />
                  <span>
                    <b>
                      {"You approve sends"}
                    </b>
                    <p>
                      {"Nothing goes out without you."}
                    </p>
                  </span>
                </div>
                {"\n        "}
                <div className={"la-host"}>
                  <span data-icon={"x"} data-icon-size={"20"} />
                  <span>
                    <b>
                      {"Opt-outs respected"}
                    </b>
                    <p>
                      {"Reply STOP, never messaged again."}
                    </p>
                  </span>
                </div>
                {"\n      "}
              </div>
              {"\n      "}
            </div>
            {"\n    "}
          </section>
          {"\n\n    "}
          {"\n    "}
          <section id={"email"}>
            {"\n      "}
            <div className={"em"}>
              {"\n        "}
              <div className={"em-copy"}>
                {"\n          "}
                <span className={"em-tag"}>
                  <span className={"mono"}>
                    {"Email campaigns"}
                  </span>
                  <span className={"hp info"}>
                    {"Early access"}
                  </span>
                </span>
                {"\n          "}
                <h2>
                  <span style={{ whiteSpace: "nowrap" }}><span className={"gx"}>{"Email campaigns"}</span>{","}</span>{" right next to WhatsApp."}
                </h2>
                {"\n          "}
                <p className={"em-lead"}>
                  {"Chamillion is adding email campaigns next to WhatsApp: opt-in newsletters, announcements and drip sequences to your own subscribers."}
                </p>
                {"\n          "}
                <ul className={"em-points"}>
                  {"\n            "}
                  <li>
                    <span className={"em-pt-ic"} data-icon={"mail"} data-icon-size={"18"} />
                    <div>
                      <b>
                        {"Newsletters, announcements, drips"}
                      </b>
                      <p>
                        {"Write to your own subscribers from the same place you run your WhatsApp campaigns."}
                      </p>
                    </div>
                  </li>
                  {"\n            "}
                  <li>
                    <span className={"em-pt-ic"} data-icon={"shield-check"} data-icon-size={"18"} />
                    <div>
                      <b>
                        {"Opt-in only"}
                      </b>
                      <p>
                        {"Email is sent only to people who have opted in."}
                      </p>
                    </div>
                  </li>
                  {"\n            "}
                  <li>
                    <span className={"em-pt-ic"} data-icon={"ban"} data-icon-size={"18"} />
                    <div>
                      <b>
                        {"One-click unsubscribe"}
                      </b>
                      <p>
                        {"Every email includes a one-click unsubscribe, honoured automatically."}
                      </p>
                    </div>
                  </li>
                  {"\n          "}
                </ul>
                {"\n          "}
                <div className={"em-cta"}>
                  {"\n            "}
                  <a className={"btn dark lg"} href={"#contact"} data-cf-topic={"Email early access"} data-cf-msg={"I’d like early access to email campaigns."}>
                    {"Ask for early access"}
                    <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2.2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                      <path d={"M5 12h14M13 6l6 6-6 6"} />
                    </svg>
                  </a>
                  {"\n            "}
                  <span className={"em-fine"}>
                    {"or write to "}
                    <a href={"mailto:connect@sendon.si"}>
                      {"connect@sendon.si"}
                    </a>
                  </span>
                  {"\n          "}
                </div>
                {"\n        "}
              </div>
              {"\n        "}
              <div className={"em-stage"} aria-hidden={"true"}>
                {"\n          "}
                <i className={"hw-stripes"} />
                {"\n          "}
                <div className={"em-scene"}>
                  {"\n          "}
                  <div className={"em-note"}>
                    {"\n            "}
                    <span className={"em-note-ic"}>
                      <svg className={"gm"} viewBox={"0 0 800 636.36"} width={"26"} height={"21"} aria-hidden={"true"}>
                        <defs>
                          <linearGradient id={"gm-a"} x1={"165"} x2={"165"} y1={"44"} y2={"166"} gradientUnits={"userSpaceOnUse"} gradientTransform={"matrix(4.5454 0 0 4.5454 -36.36 -118.18)"}>
                            <stop stopColor={"#60d673"} />
                            <stop offset={".17"} stopColor={"#42c868"} />
                            <stop offset={".39"} stopColor={"#0ebc5f"} />
                            <stop offset={".62"} stopColor={"#00a9bb"} />
                            <stop offset={".86"} stopColor={"#3c90ff"} />
                            <stop offset={"1"} stopColor={"#3186ff"} />
                          </linearGradient>
                          <linearGradient id={"gm-b"} x1={"8"} x2={"184"} y1={"46.13"} y2={"46.13"} gradientUnits={"userSpaceOnUse"} gradientTransform={"matrix(4.5454 0 0 4.5454 -36.36 -118.18)"}>
                            <stop offset={".08"} stopColor={"#ff63a0"} />
                            <stop offset={".3"} stopColor={"#fc413d"} />
                            <stop offset={".65"} stopColor={"#fc413d"} />
                            <stop offset={".72"} stopColor={"#fc5c30"} />
                            <stop offset={".86"} stopColor={"#feb10c"} />
                            <stop offset={".91"} stopColor={"#fec700"} />
                            <stop offset={".96"} stopColor={"#ffdb0f"} />
                          </linearGradient>
                        </defs>
                        <path className={"gm-r"} fill={"url(#gm-a)"} d={"M627.27 81.82H800v500c0 30.12-24.42 54.55-54.55 54.55h-90.9a27.27 27.27 0 0 1-27.28-27.28z"} />
                        <path className={"gm-l"} fill={"#fc413d"} d={"M172.73 81.82H0v500c0 30.12 24.42 54.55 54.55 54.55h90.9a27.27 27.27 0 0 0 27.28-27.28z"} />
                        <path className={"gm-flap"} fill={"url(#gm-b)"} d={"M141.94 20.26C105.42-10.44 50.95-5.72 20.26 30.8-10.44 67.31-5.72 121.78 30.8 152.48l345.8 290.68a36.36 36.36 0 0 0 46.8 0L769.2 152.47c36.51-30.69 41.23-85.16 10.54-121.68C749.05-5.72 694.58-10.44 658.07 20.26L400 237.18z"} />
                      </svg>
                    </span>
                    {"\n            "}
                    <div className={"em-note-txt"}>
                      <span>
                        <b>
                          {"Gmail"}
                        </b>
                        {" · now"}
                      </span>
                      <b>
                        {"Your brand"}
                      </b>
                      <small>
                        {"What’s new this November"}
                      </small>
                    </div>
                    {"\n            "}
                    <span className={"em-note-dot"} />
                    {"\n          "}
                  </div>
                  {"\n          "}
                  <div className={"em-card"}>
                    {"\n            "}
                    <div className={"em-from"}>
                      <span className={"em-av"}>
                        <span className={"mark"} style={{"--s":"22px"} as CSSProperties} />
                      </span>
                      <div>
                        <b>
                          {"Your brand"}
                        </b>
                        <small>
                          {"news@yourbrand.com"}
                        </small>
                      </div>
                      <span className={"hp ok"}>
                        {"Opted in"}
                      </span>
                    </div>
                    {"\n            "}
                    <div className={"em-mail"}>
                      {"\n              "}
                      <b className={"em-subj"}>
                        {"What’s new this November"}
                      </b>
                      {"\n              "}
                      <p>
                        {"Hi Ananya, here’s everything we shipped this month, and one thing we think you’ll like."}
                      </p>
                      {"\n              "}
                      <span className={"em-lines"}>
                        <i style={{"--w":"92%"} as CSSProperties} />
                        <i style={{"--w":"78%"} as CSSProperties} />
                        <i style={{"--w":"54%"} as CSSProperties} />
                      </span>
                      {"\n              "}
                      <span className={"em-btn"}>
                        {"Read the update"}
                      </span>
                      {"\n              "}
                      <div className={"em-foot"}>
                        {"You’re getting this because you subscribed. "}
                        <span className={"em-unsub"}>
                          {"Unsubscribe in one click"}
                        </span>
                      </div>
                      {"\n            "}
                    </div>
                    {"\n            "}
                    <div className={"em-stats"}>
                      {"\n              "}
                      <div style={{"--i":"0"} as CSSProperties}>
                        <span>
                          {"Delivered"}
                        </span>
                        <b>
                          {"1,204"}
                        </b>
                      </div>
                      {"\n              "}
                      <div style={{"--i":"1"} as CSSProperties}>
                        <span>
                          {"Bounced"}
                        </span>
                        <b>
                          {"6"}
                        </b>
                        <small>
                          {"suppressed"}
                        </small>
                      </div>
                      {"\n              "}
                      <div style={{"--i":"2"} as CSSProperties}>
                        <span>
                          {"Unsubscribed"}
                        </span>
                        <b>
                          {"3"}
                        </b>
                        <small>
                          {"never emailed again"}
                        </small>
                      </div>
                      {"\n            "}
                    </div>
                    {"\n          "}
                  </div>
                  {"\n          "}
                </div>
                {"\n        "}
              </div>
              {"\n      "}
            </div>
            {"\n    "}
          </section>
          {"\n\n    "}
          {"\n    "}
          <section id={"pricing"}>
            {"\n      "}
            <div className={"sec-head center"}>
              {"\n        "}
              <span className={"mono"}>
                {"Pricing"}
              </span>
              {"\n        "}
              <h2>
                {"Simple packs. No subscription."}
              </h2>
              {"\n        "}
              <p>
                {"Buy credits once and use them over a year. Every plan has every feature; bigger packs add credits and numbers."}
              </p>
              {"\n      "}
            </div>
            {"\n      "}
            <div className={"plans"}>
              {"\n        "}
              <div className={"plan"}>
                {"\n          "}
                <div className={"plan-top"}>
                  {"\n            "}
                  <div className={"plan-chips"}>
                    <span className={"plan-tier"}>
                      {"Starter"}
                    </span>
                  </div>
                  {"\n            "}
                  <div className={"plan-price"}>
                    {"₹10,000"}
                    <small>
                      {"one-time"}
                    </small>
                  </div>
                  {"\n          "}
                </div>
                {"\n          "}
                <div className={"plan-body"}>
                  {"\n            "}
                  <p className={"plan-tag"}>
                    {"For your first campaigns on one number."}
                  </p>
                  {"\n            "}
                  <a className={"btn dark lg plan-cta"} href={"https://app.chamillion.si/signup"}>
                    {"Get started"}
                  </a>
                  {"\n            "}
                  <ul>
                    <li>
                      <svg width={"14"} height={"14"} aria-hidden={"true"}>
                        <use href={"#i-check"} />
                      </svg>
                      <span>
                        <b>
                          {"10,000"}
                        </b>
                        {" credits"}
                      </span>
                    </li>
                    <li>
                      <svg width={"14"} height={"14"} aria-hidden={"true"}>
                        <use href={"#i-check"} />
                      </svg>
                      <span>
                        {"1 WhatsApp number"}
                      </span>
                    </li>
                    <li>
                      <svg width={"14"} height={"14"} aria-hidden={"true"}>
                        <use href={"#i-check"} />
                      </svg>
                      <span>
                        {"Every feature included"}
                      </span>
                    </li>
                    <li>
                      <svg width={"14"} height={"14"} aria-hidden={"true"}>
                        <use href={"#i-check"} />
                      </svg>
                      <span>
                        {"Credits last 12 months"}
                      </span>
                    </li>
                  </ul>
                  {"\n          "}
                </div>
                {"\n        "}
              </div>
              {"\n        "}
              <div className={"plan featured"}>
                {"\n          "}
                <div className={"plan-top"}>
                  <i className={"hw-stripes"} aria-hidden={"true"} />
                  {"\n            "}
                  <div className={"plan-chips"}>
                    <span className={"plan-tier"}>
                      {"Growth"}
                    </span>
                    <span className={"plan-pop"}>
                      <svg width={"11"} height={"11"} viewBox={"0 0 24 24"} fill={"currentColor"} aria-hidden={"true"}>
                        <path d={"m12 2 2.9 6.6 7.1.7-5.4 4.8 1.6 7L12 17.3 5.8 21l1.6-7L2 9.3l7.1-.7Z"} />
                      </svg>
                      {"Most popular"}
                    </span>
                  </div>
                  {"\n            "}
                  <div className={"plan-price"}>
                    {"₹20,000"}
                    <small>
                      {"one-time"}
                    </small>
                  </div>
                  {"\n          "}
                </div>
                {"\n          "}
                <div className={"plan-body"}>
                  {"\n            "}
                  <p className={"plan-tag"}>
                    {"For teams sending every week."}
                  </p>
                  {"\n            "}
                  <a className={"btn dark lg plan-cta"} href={"https://app.chamillion.si/signup"}>
                    {"Get started"}
                  </a>
                  {"\n            "}
                  <ul>
                    <li>
                      <svg width={"14"} height={"14"} aria-hidden={"true"}>
                        <use href={"#i-check"} />
                      </svg>
                      <span>
                        <b>
                          {"22,000"}
                        </b>
                        {" credits "}
                        <em>
                          {"+10% bonus"}
                        </em>
                      </span>
                    </li>
                    <li>
                      <svg width={"14"} height={"14"} aria-hidden={"true"}>
                        <use href={"#i-check"} />
                      </svg>
                      <span>
                        {"Up to 3 WhatsApp numbers"}
                      </span>
                    </li>
                    <li>
                      <svg width={"14"} height={"14"} aria-hidden={"true"}>
                        <use href={"#i-check"} />
                      </svg>
                      <span>
                        {"Every feature included"}
                      </span>
                    </li>
                    <li>
                      <svg width={"14"} height={"14"} aria-hidden={"true"}>
                        <use href={"#i-check"} />
                      </svg>
                      <span>
                        {"Credits last 12 months"}
                      </span>
                    </li>
                  </ul>
                  {"\n          "}
                </div>
                {"\n        "}
              </div>
              {"\n        "}
              <div className={"plan"}>
                {"\n          "}
                <div className={"plan-top"}>
                  {"\n            "}
                  <div className={"plan-chips"}>
                    <span className={"plan-tier"}>
                      {"Scale"}
                    </span>
                  </div>
                  {"\n            "}
                  <div className={"plan-price"}>
                    {"₹25,000"}
                    <small>
                      {"one-time"}
                    </small>
                  </div>
                  {"\n          "}
                </div>
                {"\n          "}
                <div className={"plan-body"}>
                  {"\n            "}
                  <p className={"plan-tag"}>
                    {"For high volume across many numbers."}
                  </p>
                  {"\n            "}
                  <a className={"btn dark lg plan-cta"} href={"https://app.chamillion.si/signup"}>
                    {"Get started"}
                  </a>
                  {"\n            "}
                  <ul>
                    <li>
                      <svg width={"14"} height={"14"} aria-hidden={"true"}>
                        <use href={"#i-check"} />
                      </svg>
                      <span>
                        <b>
                          {"30,000"}
                        </b>
                        {" credits "}
                        <em>
                          {"+20% bonus"}
                        </em>
                      </span>
                    </li>
                    <li>
                      <svg width={"14"} height={"14"} aria-hidden={"true"}>
                        <use href={"#i-check"} />
                      </svg>
                      <span>
                        {"Unlimited WhatsApp numbers"}
                      </span>
                    </li>
                    <li>
                      <svg width={"14"} height={"14"} aria-hidden={"true"}>
                        <use href={"#i-check"} />
                      </svg>
                      <span>
                        {"Every feature included"}
                      </span>
                    </li>
                    <li>
                      <svg width={"14"} height={"14"} aria-hidden={"true"}>
                        <use href={"#i-check"} />
                      </svg>
                      <span>
                        {"Credits last 12 months"}
                      </span>
                    </li>
                  </ul>
                  {"\n          "}
                </div>
                {"\n        "}
              </div>
              {"\n        "}
              <div className={"plan custom"}>
                {"\n          "}
                <div className={"plan-top"}>
                  {"\n            "}
                  <div className={"plan-chips"}>
                    <span className={"plan-tier"}>
                      {"Enterprise"}
                    </span>
                  </div>
                  {"\n            "}
                  <div className={"plan-price"}>
                    {"Custom"}
                    <small>
                      {"priced for your volume"}
                    </small>
                  </div>
                  {"\n          "}
                </div>
                {"\n          "}
                <div className={"plan-body"}>
                  {"\n            "}
                  <p className={"plan-tag"}>
                    {"For agencies and large organisations."}
                  </p>
                  {"\n            "}
                  <a className={"btn line lg plan-cta"} href={"https://calendly.com/connect-sendon"} target={"_blank"} rel={"noopener"}>
                    {"Contact sales"}
                  </a>
                  {"\n            "}
                  <ul>
                    <li>
                      <svg width={"14"} height={"14"} aria-hidden={"true"}>
                        <use href={"#i-check"} />
                      </svg>
                      <span>
                        {"A credit volume built for you"}
                      </span>
                    </li>
                    <li>
                      <svg width={"14"} height={"14"} aria-hidden={"true"}>
                        <use href={"#i-check"} />
                      </svg>
                      <span>
                        {"Unlimited WhatsApp numbers"}
                      </span>
                    </li>
                    <li>
                      <svg width={"14"} height={"14"} aria-hidden={"true"}>
                        <use href={"#i-check"} />
                      </svg>
                      <span>
                        {"A workspace for every brand"}
                      </span>
                    </li>
                    <li>
                      <svg width={"14"} height={"14"} aria-hidden={"true"}>
                        <use href={"#i-check"} />
                      </svg>
                      <span>
                        {"Set up with our team"}
                      </span>
                    </li>
                  </ul>
                  {"\n          "}
                </div>
                {"\n        "}
              </div>
              {"\n      "}
            </div>
            {"\n      "}
            <div className={"rates"}>
              {"\n        "}
              <span className={"rates-h"}>
                {"What a credit buys"}
              </span>
              {"\n        "}
              <span>
                <b>
                  {"2"}
                </b>
                {" a marketing message"}
              </span>
              {"\n        "}
              <span>
                <b>
                  {"1"}
                </b>
                {" a utility or login message"}
              </span>
              {"\n        "}
              <span>
                <b>
                  {"1"}
                </b>
                {" an AI reply"}
              </span>
              {"\n        "}
              <span>
                <b>
                  {"Free"}
                </b>
                {" replies you type"}
              </span>
              {"\n        "}
              <span className={"rates-note"}>
                {"Failed messages give their credits back. Meta bills its own per-message fee to your WhatsApp Business Account."}
              </span>
              {"\n      "}
            </div>
            {"\n    "}
          </section>
          {"\n\n    "}
          {"\n    "}
          <section id={"faq"}>
            {"\n      "}
            <div className={"faq-layout"}>
              {"\n        "}
              <div className={"sec-head faq-head"}>
                {"\n          "}
                <span className={"mono"}>
                  {"FAQ"}
                </span>
                {"\n          "}
                <h2>
                  {"Questions, answered."}
                </h2>
                {"\n          "}
                <p>
                  {"The ones every team asks before they send their first campaign."}
                </p>
                {"\n          "}
                <a className={"feat-link"} href={"#contact"}>
                  {"Ask us something else"}
                  <svg width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2.2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <path d={"M5 12h14M13 6l6 6-6 6"} />
                  </svg>
                </a>
                {"\n        "}
              </div>
              {"\n        "}
              <div className={"qa-list"}>
                {"\n          "}
                <details className={"qa"} name={"faq"} open>
                  {"\n            "}
                  <summary>
                    <span>
                      {"Will my number get blocked?"}
                    </span>
                    <i className={"qa-mark"} aria-hidden={"true"} />
                  </summary>
                  {"\n            "}
                  <p>
                    {"Messages go through Meta's official WhatsApp Business API, using templates Meta has approved, and are sent at a safe pace. Each number's quality rating from Meta is shown in the app, so you can see how it's doing."}
                  </p>
                  {"\n          "}
                </details>
                {"\n          "}
                <details className={"qa"} name={"faq"}>
                  {"\n            "}
                  <summary>
                    <span>
                      {"Do I need a developer?"}
                    </span>
                    <i className={"qa-mark"} aria-hidden={"true"} />
                  </summary>
                  {"\n            "}
                  <p>
                    {"No. You need a WhatsApp Business number on Meta's Cloud API: its phone number ID and an access token from Meta Business Settings. Paste them under Numbers and the app checks them with Meta before saving."}
                  </p>
                  {"\n          "}
                </details>
                {"\n          "}
                <details className={"qa"} name={"faq"}>
                  {"\n            "}
                  <summary>
                    <span>
                      {"Can I message people who haven't messaged me first?"}
                    </span>
                    <i className={"qa-mark"} aria-hidden={"true"} />
                  </summary>
                  {"\n            "}
                  <p>
                    {"Yes, with a template Meta has approved. Once someone replies, you can write to them freely for 24 hours from the inbox."}
                  </p>
                  {"\n          "}
                </details>
                {"\n          "}
                <details className={"qa"} name={"faq"}>
                  {"\n            "}
                  <summary>
                    <span>
                      {"Do I have to create templates in Meta?"}
                    </span>
                    <i className={"qa-mark"} aria-hidden={"true"} />
                  </summary>
                  {"\n            "}
                  <p>
                    {"No. You can create and edit them in the app, with a live preview. They're sent to Meta for review and their status updates here by itself. Templates you already made in Meta sync in with one click."}
                  </p>
                  {"\n          "}
                </details>
                {"\n          "}
                <details className={"qa"} name={"faq"}>
                  {"\n            "}
                  <summary>
                    <span>
                      {"My lead sheets are messy. Is that a problem?"}
                    </span>
                    <i className={"qa-mark"} aria-hidden={"true"} />
                  </summary>
                  {"\n            "}
                  <p>
                    {"No. The app reads several numbers in one cell, ignores notes like “(unclear)”, treats “Not Captured” and “N/A” as empty unless you say otherwise, and shows you exactly which rows need attention."}
                  </p>
                  {"\n          "}
                </details>
                {"\n          "}
                <details className={"qa"} name={"faq"}>
                  {"\n            "}
                  <summary>
                    <span>
                      {"Can my team use it together?"}
                    </span>
                    <i className={"qa-mark"} aria-hidden={"true"} />
                  </summary>
                  {"\n            "}
                  <p>
                    {"Yes. Invite teammates to a workspace as owners or members. Each business gets its own workspace, and an owner can protect one with a password."}
                  </p>
                  {"\n          "}
                </details>
                {"\n          "}
                <details className={"qa"} name={"faq"}>
                  {"\n            "}
                  <summary>
                    <span>
                      {"Does the AI send messages on its own?"}
                    </span>
                    <i className={"qa-mark"} aria-hidden={"true"} />
                  </summary>
                  {"\n            "}
                  <p>
                    {"Only if you turn on auto-reply for a conversation. Otherwise it suggests a reply for you to send or edit. It never starts a campaign without your approval."}
                  </p>
                  {"\n          "}
                </details>
                {"\n        "}
              </div>
              {"\n      "}
            </div>
            {"\n    "}
          </section>
          {"\n\n    "}
          {"\n    "}
          <section id={"contact"}>
            {"\n      "}
            <div className={"ct"}>
              {"\n        "}
              <div>
                {"\n          "}
                <div className={"sec-head"}>
                  {"\n            "}
                  <span className={"mono"}>
                    {"Contact"}
                  </span>
                  {"\n            "}
                  <h2>
                    {"Talk to a person."}
                  </h2>
                  {"\n            "}
                  <p>
                    {"Questions about pricing, setup or Meta approvals? Send us a message, or reach us directly."}
                  </p>
                  {"\n          "}
                </div>
                {"\n          "}
                <div className={"ct-list"}>
                  {"\n            "}
                  <a className={"ct-row"} href={"https://wa.me/917207333883?text=Hi%20Chamillion%2C%20I%27d%20like%20to%20know%20more."} target={"_blank"} rel={"noopener"}>
                    <span className={"ct-ic wa"}>
                      <svg width={"26"} height={"26"} viewBox={"0 0 175.216 175.552"} aria-hidden={"true"}>
                        <defs>
                          <linearGradient id={"wa-g"} x1={"85.915"} x2={"86.535"} y1={"32.567"} y2={"137.092"} gradientUnits={"userSpaceOnUse"}>
                            <stop offset={"0"} stopColor={"#57d163"} />
                            <stop offset={"1"} stopColor={"#23b33a"} />
                          </linearGradient>
                          <filter id={"wa-s"} width={"1.115"} height={"1.114"} x={"-.057"} y={"-.057"} colorInterpolationFilters={"sRGB"}>
                            <feGaussianBlur stdDeviation={"3.531"} />
                          </filter>
                        </defs>
                        <path fill={"#b3b3b3"} filter={"url(#wa-s)"} d={"m54.532 138.45 2.235 1.324c9.387 5.571 20.15 8.518 31.126 8.523h.023c33.707 0 61.139-27.426 61.153-61.135.006-16.335-6.349-31.696-17.895-43.251A60.75 60.75 0 0 0 87.94 25.983c-33.733 0-61.166 27.423-61.178 61.13a60.98 60.98 0 0 0 9.349 32.535l1.455 2.312-6.179 22.558zm-40.811 23.544L24.16 123.88c-6.438-11.154-9.825-23.808-9.821-36.772.017-40.556 33.021-73.55 73.578-73.55 19.681.01 38.154 7.669 52.047 21.572s21.537 32.383 21.53 52.037c-.018 40.553-33.027 73.553-73.578 73.553h-.032c-12.313-.005-24.412-3.094-35.159-8.954zm0 0"} />
                        <path fill={"#fff"} d={"m12.966 161.238 10.439-38.114a73.42 73.42 0 0 1-9.821-36.772c.017-40.556 33.021-73.55 73.578-73.55 19.681.01 38.154 7.669 52.047 21.572s21.537 32.383 21.53 52.037c-.018 40.553-33.027 73.553-73.578 73.553h-.032c-12.313-.005-24.412-3.094-35.159-8.954z"} />
                        <path fill={"url(#wa-g)"} d={"M87.184 25.227c-33.733 0-61.166 27.423-61.178 61.13a60.98 60.98 0 0 0 9.349 32.535l1.455 2.313-6.179 22.558 23.146-6.069 2.235 1.324c9.387 5.571 20.15 8.517 31.126 8.523h.023c33.707 0 61.14-27.426 61.153-61.135a60.75 60.75 0 0 0-17.895-43.251 60.75 60.75 0 0 0-43.235-17.928z"} />
                        <path fill={"#fff"} fillRule={"evenodd"} d={"M68.772 55.603c-1.378-3.061-2.828-3.123-4.137-3.176l-3.524-.043c-1.226 0-3.218.46-4.902 2.3s-6.435 6.287-6.435 15.332 6.588 17.785 7.506 19.013 12.718 20.381 31.405 27.75c15.529 6.124 18.689 4.906 22.061 4.6s10.877-4.447 12.408-8.74 1.532-7.971 1.073-8.74-1.685-1.226-3.525-2.146-10.877-5.367-12.562-5.981-2.91-.919-4.137.921-4.746 5.979-5.819 7.206-2.144 1.381-3.984.462-7.76-2.861-14.784-9.124c-5.465-4.873-9.154-10.891-10.228-12.73s-.114-2.835.808-3.751c.825-.824 1.838-2.147 2.759-3.22s1.224-1.84 1.836-3.065.307-2.301-.153-3.22-4.032-10.011-5.666-13.647"} />
                      </svg>
                    </span>
                    <span>
                      <b>
                        {"WhatsApp us"}
                      </b>
                      <small>
                        {"+91 72073 33883"}
                      </small>
                    </span>
                    <svg className={"ct-arr"} width={"16"} height={"16"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2.2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                      <path d={"M7 17 17 7M8 7h9v9"} />
                    </svg>
                  </a>
                  {"\n            "}
                  <a className={"ct-row"} href={"https://calendly.com/connect-sendon"} target={"_blank"} rel={"noopener"}>
                    <span className={"ct-ic"}>
                      <svg width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.9"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                        <rect x={"3"} y={"5"} width={"18"} height={"16"} rx={"3"} />
                        <path d={"M3 10h18M8 3v4M16 3v4"} />
                      </svg>
                    </span>
                    <span>
                      <b>
                        {"Book a demo"}
                      </b>
                      <small>
                        {"Pick a time that suits you"}
                      </small>
                    </span>
                    <svg className={"ct-arr"} width={"16"} height={"16"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2.2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                      <path d={"M7 17 17 7M8 7h9v9"} />
                    </svg>
                  </a>
                  {"\n            "}
                  <a className={"ct-row"} href={"mailto:connect@sendon.si?subject=Chamillion"}>
                    <span className={"ct-ic"}>
                      <svg width={"19"} height={"19"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.9"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                        <rect x={"3"} y={"5"} width={"18"} height={"14"} rx={"3"} />
                        <path d={"m4 7 8 6 8-6"} />
                      </svg>
                    </span>
                    <span>
                      <b>
                        {"Email"}
                      </b>
                      <small>
                        {"connect@sendon.si"}
                      </small>
                    </span>
                    <svg className={"ct-arr"} width={"16"} height={"16"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2.2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                      <path d={"M7 17 17 7M8 7h9v9"} />
                    </svg>
                  </a>
                  {"\n            "}
                  <a className={"ct-row"} href={"tel:+917207333883"}>
                    <span className={"ct-ic"}>
                      <svg width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.9"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                        <path d={"M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"} />
                      </svg>
                    </span>
                    <span>
                      <b>
                        {"Call"}
                      </b>
                      <small>
                        {"+91 72073 33883"}
                      </small>
                    </span>
                    <svg className={"ct-arr"} width={"16"} height={"16"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2.2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                      <path d={"M7 17 17 7M8 7h9v9"} />
                    </svg>
                  </a>
                  {"\n          "}
                </div>
                {"\n          "}
                <p className={"ct-by"}>
                  {"Chamillion is built by "}
                  <a href={"https://spotmies.com"} target={"_blank"} rel={"noopener"}>
                    {"Spotmies"}
                  </a>
                  {"."}
                </p>
                {"\n        "}
              </div>
              {"\n        "}
              <div className={"ct-stage"}>
                {"\n          "}
                <i className={"hw-stripes"} />
                {"\n          "}
                <div className={"cf-card"}>
                  {"\n            "}
                  <form id={"contactForm"} noValidate>
                    {"\n              "}
                    <h3>
                      {"Send us a message"}
                    </h3>
                    {"\n              "}
                    <p className={"cf-sub"}>
                      {"We’ll reply by email, or on WhatsApp if you leave your number."}
                    </p>
                    {"\n              "}
                    <div className={"cf-grid"}>
                      {"\n                "}
                      <label className={"cf-f"} data-f={"name"}>
                        <span>
                          {"Name"}
                        </span>
                        <input name={"name"} autoComplete={"name"} maxLength={80} required placeholder={"Priya Sharma"} />
                      </label>
                      {"\n                "}
                      <label className={"cf-f"} data-f={"email"}>
                        <span>
                          {"Work email"}
                        </span>
                        <input name={"email"} type={"email"} autoComplete={"email"} maxLength={160} required placeholder={"priya@northwind.in"} />
                      </label>
                      {"\n                "}
                      <label className={"cf-f"} data-f={"phone"}>
                        <span>
                          {"WhatsApp number "}
                          <em>
                            {"(optional)"}
                          </em>
                        </span>
                        <input name={"phone"} type={"tel"} autoComplete={"tel"} maxLength={24} placeholder={"+91 98200 11001"} />
                      </label>
                      {"\n                "}
                      <label className={"cf-f"} data-f={"company"}>
                        <span>
                          {"Company "}
                          <em>
                            {"(optional)"}
                          </em>
                        </span>
                        <input name={"company"} autoComplete={"organization"} maxLength={120} placeholder={"Northwind"} />
                      </label>
                      {"\n              "}
                    </div>
                    {"\n              "}
                    <fieldset className={"cf-topics"}>
                      <legend>
                        {"What’s it about?"}
                      </legend>
                      <div className={"cf-chips"}>
                        <label>
                          <input type={"radio"} name={"topic"} value={"Starter pack"} />
                          <span>
                            {"Starter pack"}
                          </span>
                        </label>
                        <label>
                          <input type={"radio"} name={"topic"} value={"Growth pack"} />
                          <span>
                            {"Growth pack"}
                          </span>
                        </label>
                        <label>
                          <input type={"radio"} name={"topic"} value={"Scale pack"} />
                          <span>
                            {"Scale pack"}
                          </span>
                        </label>
                        <label>
                          <input type={"radio"} name={"topic"} value={"Enterprise"} />
                          <span>
                            {"Enterprise"}
                          </span>
                        </label>
                        <label>
                          <input type={"radio"} name={"topic"} value={"A demo"} />
                          <span>
                            {"A demo"}
                          </span>
                        </label>
                        <label>
                          <input type={"radio"} name={"topic"} value={"Email early access"} />
                          <span>
                            {"Email early access"}
                          </span>
                        </label>
                        <label>
                          <input type={"radio"} name={"topic"} value={"Something else"} defaultChecked />
                          <span>
                            {"Something else"}
                          </span>
                        </label>
                      </div>
                    </fieldset>
                    {"\n              "}
                    <label className={"cf-f cf-msg"} data-f={"message"}>
                      <span>
                        {"Message"}
                      </span>
                      <textarea name={"message"} rows={4} maxLength={3000} required placeholder={"Tell us roughly how many people you message, and what you’d like to do."} />
                    </label>
                    {"\n              "}
                    <input className={"cf-hp"} name={"website"} tabIndex={-1} autoComplete={"off"} aria-hidden={"true"} />
                    {"\n              "}
                    <div className={"cf-foot"}>
                      {"\n                "}
                      <p className={"cf-err"} id={"cfErr"} role={"alert"} />
                      {"\n                "}
                      <p className={"cf-note"}>
                        {"By sending, you agree we may contact you about your enquiry."}
                      </p>
                      {"\n                "}
                      <button className={"btn dark lg cf-send"} type={"submit"}>
                        <span className={"spin"} aria-hidden={"true"} />
                        <span className={"cf-label"}>
                          {"Send message"}
                        </span>
                        <svg width={"16"} height={"16"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2.2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                          <path d={"M5 12h14M13 6l6 6-6 6"} />
                        </svg>
                      </button>
                      {"\n              "}
                    </div>
                    {"\n            "}
                  </form>
                  {"\n            "}
                  <div className={"cf-done"} id={"cfDone"} hidden>
                    {"\n              "}
                    <span className={"cf-done-ic"}>
                      <svg width={"28"} height={"28"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"3"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                        <path d={"M20 6 9 17l-5-5"} />
                      </svg>
                    </span>
                    {"\n              "}
                    <h3 tabIndex={-1} id={"cfDoneH"}>
                      {"Thanks, we got it."}
                    </h3>
                    {"\n              "}
                    <p id={"cfDoneP"}>
                      {"We’ll get back to you soon."}
                    </p>
                    {"\n              "}
                    <button className={"btn line"} type={"button"} id={"cfAgain"}>
                      {"Send another message"}
                    </button>
                    {"\n            "}
                  </div>
                  {"\n          "}
                </div>
                {"\n        "}
              </div>
              {"\n      "}
            </div>
            {"\n    "}
          </section>
          {"\n\n    "}
          <div className={"band"}>
            {"\n      "}
            <span className={"mark band-mark"} id={"bandMark"} />
            {"\n      "}
            <span className={"mono"}>
              {"Ready when you are"}
            </span>
            {"\n      "}
            <h2>
              {"From the first message"}
              <br />
              {"to the "}
              <em>
                {"last reply."}
              </em>
            </h2>
            {"\n      "}
            <div className={"marquee"} aria-hidden={"true"}>
              {"\n        "}
              <div className={"track"}>
                {"\n          "}
                <span>
                  <svg width={"13"} height={"13"}>
                    <use href={"#i-check"} />
                  </svg>
                  {"Sheet cleaned"}
                </span>
                <span>
                  <svg width={"13"} height={"13"}>
                    <use href={"#i-check"} />
                  </svg>
                  {"Campaign scheduled"}
                </span>
                <span>
                  <svg width={"13"} height={"13"}>
                    <use href={"#i-check"} />
                  </svg>
                  {"Message delivered"}
                </span>
                <span>
                  <svg width={"13"} height={"13"}>
                    <use href={"#i-check"} />
                  </svg>
                  {"Read by Priya"}
                </span>
                <span>
                  <svg width={"13"} height={"13"}>
                    <use href={"#i-check"} />
                  </svg>
                  {"Reply answered"}
                </span>
                <span>
                  <svg width={"13"} height={"13"}>
                    <use href={"#i-check"} />
                  </svg>
                  {"Lead noted"}
                </span>
                <span>
                  <svg width={"13"} height={"13"}>
                    <use href={"#i-check"} />
                  </svg>
                  {"Link tapped"}
                </span>
                {"\n          "}
                <span>
                  <svg width={"13"} height={"13"}>
                    <use href={"#i-check"} />
                  </svg>
                  {"Sheet cleaned"}
                </span>
                <span>
                  <svg width={"13"} height={"13"}>
                    <use href={"#i-check"} />
                  </svg>
                  {"Campaign scheduled"}
                </span>
                <span>
                  <svg width={"13"} height={"13"}>
                    <use href={"#i-check"} />
                  </svg>
                  {"Message delivered"}
                </span>
                <span>
                  <svg width={"13"} height={"13"}>
                    <use href={"#i-check"} />
                  </svg>
                  {"Read by Priya"}
                </span>
                <span>
                  <svg width={"13"} height={"13"}>
                    <use href={"#i-check"} />
                  </svg>
                  {"Reply answered"}
                </span>
                <span>
                  <svg width={"13"} height={"13"}>
                    <use href={"#i-check"} />
                  </svg>
                  {"Lead noted"}
                </span>
                <span>
                  <svg width={"13"} height={"13"}>
                    <use href={"#i-check"} />
                  </svg>
                  {"Link tapped"}
                </span>
                {"\n        "}
              </div>
              {"\n        "}
              <div className={"track rev"}>
                {"\n          "}
                <span>
                  <svg width={"13"} height={"13"}>
                    <use href={"#i-check"} />
                  </svg>
                  {"Template approved"}
                </span>
                <span>
                  <svg width={"13"} height={"13"}>
                    <use href={"#i-check"} />
                  </svg>
                  {"Opt-out respected"}
                </span>
                <span>
                  <svg width={"13"} height={"13"}>
                    <use href={"#i-check"} />
                  </svg>
                  {"Follow-up sent"}
                </span>
                <span>
                  <svg width={"13"} height={"13"}>
                    <use href={"#i-check"} />
                  </svg>
                  {"Teammate invited"}
                </span>
                <span>
                  <svg width={"13"} height={"13"}>
                    <use href={"#i-check"} />
                  </svg>
                  {"Two numbers, one send"}
                </span>
                <span>
                  <svg width={"13"} height={"13"}>
                    <use href={"#i-check"} />
                  </svg>
                  {"Fallback name used"}
                </span>
                <span>
                  <svg width={"13"} height={"13"}>
                    <use href={"#i-check"} />
                  </svg>
                  {"Meeting booked"}
                </span>
                {"\n          "}
                <span>
                  <svg width={"13"} height={"13"}>
                    <use href={"#i-check"} />
                  </svg>
                  {"Template approved"}
                </span>
                <span>
                  <svg width={"13"} height={"13"}>
                    <use href={"#i-check"} />
                  </svg>
                  {"Opt-out respected"}
                </span>
                <span>
                  <svg width={"13"} height={"13"}>
                    <use href={"#i-check"} />
                  </svg>
                  {"Follow-up sent"}
                </span>
                <span>
                  <svg width={"13"} height={"13"}>
                    <use href={"#i-check"} />
                  </svg>
                  {"Teammate invited"}
                </span>
                <span>
                  <svg width={"13"} height={"13"}>
                    <use href={"#i-check"} />
                  </svg>
                  {"Two numbers, one send"}
                </span>
                <span>
                  <svg width={"13"} height={"13"}>
                    <use href={"#i-check"} />
                  </svg>
                  {"Fallback name used"}
                </span>
                <span>
                  <svg width={"13"} height={"13"}>
                    <use href={"#i-check"} />
                  </svg>
                  {"Meeting booked"}
                </span>
                {"\n        "}
              </div>
              {"\n      "}
            </div>
            {"\n      "}
            <p>
              {"Connect a number, upload a sheet, and send your first personal campaign today."}
            </p>
            {"\n      "}
            <div className={"hero-cta"}>
              <a className={"btn-go"} href={"https://app.chamillion.si/signup"}>
                <span className={"go-label"}>
                  {"Get started"}
                </span>
                <span className={"go-knob"} aria-hidden={"true"} />
              </a>
              <a className={"btn line lg"} href={"https://calendly.com/connect-sendon"} target={"_blank"} rel={"noopener"}>
                {"Book a demo"}
              </a>
            </div>
            {"\n    "}
          </div>
          {"\n  "}
        </div>
        {"\n"}
      </main>
      {"\n\n"}
      <footer className={"hwf"} id={"hwf"}>
        {"\n  "}
        <i className={"hw-stripes"} aria-hidden={"true"} />
        {"\n  "}
        <canvas aria-hidden={"true"} />
        {"\n  "}
        <span className={"hwf-sr"}>
          {"Chamillion"}
        </span>
        {"\n  "}
        <div className={"hwf-top"}>
          {"\n    "}
          <div className={"hwf-brand"}>
            {"\n      "}
            <strong>
              <a className={"brand"} href={"#top"} aria-label={"Chamillion home"}>
                <span className={"mark"} />
                <svg className={"brand-word"} viewBox={"18 12 1278 206"} aria-hidden={"true"}><use href={"#chm-word"} /></svg>
              </a>
            </strong>
            {"\n      "}
            <p>
              {"WhatsApp campaigns, handled. Built on the official WhatsApp Business API by Spotmies."}
            </p>
            {"\n      "}
            <a className={"hwf-wa"} href={"https://wa.me/917207333883?text=Hi%20Chamillion%2C%20I%27d%20like%20to%20know%20more."} target={"_blank"} rel={"noopener"}>
              <i>
                <svg width={"24"} height={"24"} viewBox={"0 0 175.216 175.552"} aria-hidden={"true"}>
                        <defs>
                          <linearGradient id={"wa-g2"} x1={"85.915"} x2={"86.535"} y1={"32.567"} y2={"137.092"} gradientUnits={"userSpaceOnUse"}>
                            <stop offset={"0"} stopColor={"#57d163"} />
                            <stop offset={"1"} stopColor={"#23b33a"} />
                          </linearGradient>
                          <filter id={"wa-s2"} width={"1.115"} height={"1.114"} x={"-.057"} y={"-.057"} colorInterpolationFilters={"sRGB"}>
                            <feGaussianBlur stdDeviation={"3.531"} />
                          </filter>
                        </defs>
                        <path fill={"#b3b3b3"} filter={"url(#wa-s2)"} d={"m54.532 138.45 2.235 1.324c9.387 5.571 20.15 8.518 31.126 8.523h.023c33.707 0 61.139-27.426 61.153-61.135.006-16.335-6.349-31.696-17.895-43.251A60.75 60.75 0 0 0 87.94 25.983c-33.733 0-61.166 27.423-61.178 61.13a60.98 60.98 0 0 0 9.349 32.535l1.455 2.312-6.179 22.558zm-40.811 23.544L24.16 123.88c-6.438-11.154-9.825-23.808-9.821-36.772.017-40.556 33.021-73.55 73.578-73.55 19.681.01 38.154 7.669 52.047 21.572s21.537 32.383 21.53 52.037c-.018 40.553-33.027 73.553-73.578 73.553h-.032c-12.313-.005-24.412-3.094-35.159-8.954zm0 0"} />
                        <path fill={"#fff"} d={"m12.966 161.238 10.439-38.114a73.42 73.42 0 0 1-9.821-36.772c.017-40.556 33.021-73.55 73.578-73.55 19.681.01 38.154 7.669 52.047 21.572s21.537 32.383 21.53 52.037c-.018 40.553-33.027 73.553-73.578 73.553h-.032c-12.313-.005-24.412-3.094-35.159-8.954z"} />
                        <path fill={"url(#wa-g2)"} d={"M87.184 25.227c-33.733 0-61.166 27.423-61.178 61.13a60.98 60.98 0 0 0 9.349 32.535l1.455 2.313-6.179 22.558 23.146-6.069 2.235 1.324c9.387 5.571 20.15 8.517 31.126 8.523h.023c33.707 0 61.14-27.426 61.153-61.135a60.75 60.75 0 0 0-17.895-43.251 60.75 60.75 0 0 0-43.235-17.928z"} />
                        <path fill={"#fff"} fillRule={"evenodd"} d={"M68.772 55.603c-1.378-3.061-2.828-3.123-4.137-3.176l-3.524-.043c-1.226 0-3.218.46-4.902 2.3s-6.435 6.287-6.435 15.332 6.588 17.785 7.506 19.013 12.718 20.381 31.405 27.75c15.529 6.124 18.689 4.906 22.061 4.6s10.877-4.447 12.408-8.74 1.532-7.971 1.073-8.74-1.685-1.226-3.525-2.146-10.877-5.367-12.562-5.981-2.91-.919-4.137.921-4.746 5.979-5.819 7.206-2.144 1.381-3.984.462-7.76-2.861-14.784-9.124c-5.465-4.873-9.154-10.891-10.228-12.73s-.114-2.835.808-3.751c.825-.824 1.838-2.147 2.759-3.22s1.224-1.84 1.836-3.065.307-2.301-.153-3.22-4.032-10.011-5.666-13.647"} />
                      </svg>
              </i>
              {"Chat with us on WhatsApp"}
            </a>
            {"\n    "}
          </div>
          {"\n    "}
          <nav className={"hwf-col"} aria-label={"Product"}>
            {"\n      "}
            <h3>
              {"Product"}
            </h3>
            {"\n      "}
            <ul>
              <li>
                <a href={"#how"}>
                  {"How it works"}
                </a>
              </li>
              <li>
                <a href={"#ai"}>
                  {"Super Intelligence"}
                </a>
              </li>
              <li>
                <a href={"#why"}>
                  {"Why switch"}
                </a>
              </li>
              <li>
                <a href={"#features"}>
                  {"Features"}
                </a>
              </li>
              <li>
                <a href={"#email"}>
                  {"Email campaigns"}
                </a>
              </li>
              <li>
                <a href={"#pricing"}>
                  {"Pricing"}
                </a>
              </li>
              <li>
                <a href={"#faq"}>
                  {"FAQ"}
                </a>
              </li>
              <li>
                <a href={"#contact"}>
                  {"Contact"}
                </a>
              </li>
            </ul>
            {"\n    "}
          </nav>
          {"\n    "}
          <nav className={"hwf-col"} aria-label={"Get started"}>
            {"\n      "}
            <h3>
              {"Get started"}
            </h3>
            {"\n      "}
            <ul>
              <li>
                <a href={"https://app.chamillion.si/signup"}>
                  {"Create an account"}
                </a>
              </li>
              <li>
                <a href={"https://app.chamillion.si/login"}>
                  {"Sign in"}
                </a>
              </li>
              <li>
                <a href={"https://calendly.com/connect-sendon"} target={"_blank"} rel={"noopener"}>
                  {"Book a demo"}
                </a>
              </li>
            </ul>
            {"\n    "}
          </nav>
          {"\n    "}
          <nav className={"hwf-col"} aria-label={"Contact"}>
            {"\n      "}
            <h3>
              {"Contact"}
            </h3>
            {"\n      "}
            <ul>
              <li>
                <a href={"tel:+917207333883"}>
                  {"+91 72073 33883"}
                </a>
              </li>
              <li>
                <a href={"mailto:connect@sendon.si"}>
                  {"connect@sendon.si"}
                </a>
              </li>
              <li>
                <a href={"https://spotmies.com"} target={"_blank"} rel={"noopener"}>
                  {"spotmies.com"}
                </a>
              </li>
            </ul>
            {"\n    "}
          </nav>
          {"\n    "}
          <nav className={"hwf-col"} aria-label={"Legal"}>
            {"\n      "}
            <h3>
              {"Legal"}
            </h3>
            {"\n      "}
            <ul>
              <li>
                <a href={"/terms"}>
                  {"Terms of Service"}
                </a>
              </li>
              <li>
                <a href={"/privacy"}>
                  {"Privacy Policy"}
                </a>
              </li>
            </ul>
            {"\n    "}
          </nav>
          {"\n  "}
        </div>
        {"\n  "}
        <div className={"hwf-rule"}>
          {"\n    "}
          <span>
            {"© "}
            <span id={"hwfYear"}>
              {"2026"}
            </span>
            {" · Made by Spotmies | Velmond Labs Private Limited"}
          </span>
          {"\n    "}
          <button type={"button"} className={"hwf-up"} id={"hwfUp"}>
            {"Back to top"}
            <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2.4"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
              <path d={"M12 19V5M6 11l6-6 6 6"} />
            </svg>
          </button>
          {"\n  "}
        </div>
        {"\n"}
      </footer>
      {"\n\n"}
      {"\n"}
      {"\n"}
      {"\n\n\n"}
      <IconsScript />
      <LegacyScripts scripts={SCRIPTS} />
    </>
  );
}
