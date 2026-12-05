'use client';
// "See it in a minute": the 60-second product film, with our own controls and an ambient glow.
//
// Two cuts: wide (16:9) on desktops, tall (9:16) on phones. CSS shows the right one from the first paint; the component
// follows the same media query to know which <video> it drives. Nothing downloads until someone presses play.
//
// Ambient glow: a canvas behind the player, larger than it on every side, gets every decoded frame of the video
// (requestVideoFrameCallback, so it changes on exactly the frames the picture does). The frame is drawn where the
// player sits with a real Gaussian blur inside the canvas, and the margins are wider than the blur's reach (3σ), so the
// light fades to nothing well before the canvas edge: no hard edges, however it is clipped. Browsers without canvas
// filters get the old CSS blur, softened by a radial mask. Before playback it shows the poster.
//
// Controls, one row: play/pause, mute, time (current / total), the scrubber (buffered range, hover time, drag to seek),
// fullscreen. They
// fade out while playing once the pointer rests, and come back on any movement or focus. Keys on the player: Space/K
// play-pause, ←/→ 5 s, M mute, F fullscreen. The bar and the time are written straight to the DOM on each frame, so the
// progress moves smoothly without re-rendering React 60 times a second.
import { useCallback, useEffect, useRef, useState } from 'react';
import './product-video.css';

const CUTS = {
  wide: { src: '/video/chamillion-16x9.mp4', poster: '/video/chamillion-16x9-poster.jpg', w: 1920, h: 1080 },
  tall: { src: '/video/chamillion-9x16.mp4', poster: '/video/chamillion-9x16-poster.jpg', w: 720, h: 1280 },
} as const;
type Cut = keyof typeof CUTS;
const PHONE = '(max-width: 640px)';
const IDLE_MS = 2200;
const FALLBACK_DURATION = 60;

// Glow geometry, per cut: margins around the player (as a share of its width / height) and the canvas width in pixels.
// The player is GLOW_W / (1 + 2·padX) pixels wide inside it; σ is a share of that, kept under a third of the margin.
const GLOW = { wide: { padX: 0.3, padY: 0.5 }, tall: { padX: 0.3, padY: 0.2 } } as const;
const GLOW_W = 320;
const SIGMA = 0.09;

let canvasFilter: boolean | undefined;
const supportsCanvasFilter = () => {
  if (canvasFilter !== undefined) return canvasFilter;
  try {
    const c = document.createElement('canvas'); c.width = c.height = 20;
    const x = c.getContext('2d')!;
    x.filter = 'blur(4px)'; x.fillStyle = '#000'; x.fillRect(8, 8, 4, 4);
    canvasFilter = x.getImageData(2, 10, 1, 1).data[3] > 0; // a blur reaches pixels outside the square
  } catch { canvasFilter = false; }
  return canvasFilter;
};

const fmt = (s: number) => {
  const t = Math.max(0, Math.floor(s || 0));
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
};

type VideoWithFrames = HTMLVideoElement & {
  requestVideoFrameCallback?: (cb: () => void) => number;
  cancelVideoFrameCallback?: (id: number) => void;
  webkitEnterFullscreen?: () => void;
};

const Icon = {
  play: <path d="M8 5.5v13a1 1 0 0 0 1.52.85l10.4-6.5a1 1 0 0 0 0-1.7L9.52 4.65A1 1 0 0 0 8 5.5Z" fill="currentColor" />,
  pause: <><rect x="6.5" y="5" width="4" height="14" rx="1.2" fill="currentColor" /><rect x="13.5" y="5" width="4" height="14" rx="1.2" fill="currentColor" /></>,
  replay: <path d="M12 5V2L7 6l5 4V7a5 5 0 1 1-5 5H5a7 7 0 1 0 7-7Z" fill="currentColor" />,
  vol: <><path d="M4 9.5h3.2L11.5 6v12l-4.3-3.5H4z" fill="currentColor" /><path d="M15 9a4 4 0 0 1 0 6M17.6 6.5a7.5 7.5 0 0 1 0 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none" /></>,
  mute: <><path d="M4 9.5h3.2L11.5 6v12l-4.3-3.5H4z" fill="currentColor" /><path d="m15.5 9.5 5 5m0-5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></>,
  full: <path d="M4 9V5a1 1 0 0 1 1-1h4M15 4h4a1 1 0 0 1 1 1v4M20 15v4a1 1 0 0 1-1 1h-4M9 20H5a1 1 0 0 1-1-1v-4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" fill="none" />,
  exitFull: <path d="M9 4v4a1 1 0 0 1-1 1H4M20 9h-4a1 1 0 0 1-1-1V4M15 20v-4a1 1 0 0 1 1-1h4M4 15h4a1 1 0 0 1 1 1v4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" fill="none" />,
};
const Svg = ({ children }: { children: React.ReactNode }) => <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">{children}</svg>;

export function ProductVideo() {
  const [cut, setCut] = useState<Cut>('wide');
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);
  const [muted, setMuted] = useState(false);
  const [idle, setIdle] = useState(false);
  const [full, setFull] = useState(false);
  const [hover, setHover] = useState<{ x: number; t: number } | null>(null);

  const frameRef = useRef<HTMLDivElement>(null);
  const videos = useRef<Record<Cut, VideoWithFrames | null>>({ wide: null, tall: null });
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const bufRef = useRef<HTMLDivElement>(null);
  const timeRef = useRef<HTMLSpanElement>(null);
  const scrubbing = useRef(false);
  const idleTimer = useRef<number | undefined>(undefined);

  const video = () => videos.current[cut];
  const duration = () => { const d = video()?.duration; return d && Number.isFinite(d) ? d : FALLBACK_DURATION; };

  // Which cut is on screen (the same query the CSS uses). Switching cuts stops the other one.
  useEffect(() => {
    const mq = matchMedia(PHONE);
    const pick = () => setCut(mq.matches ? 'tall' : 'wide');
    pick();
    mq.addEventListener('change', pick);
    return () => mq.removeEventListener('change', pick);
  }, []);
  useEffect(() => {
    (Object.keys(videos.current) as Cut[]).forEach((k) => { if (k !== cut) videos.current[k]?.pause(); });
    setStarted(false); setPlaying(false); setEnded(false);
  }, [cut]);

  // --- Ambient glow ---------------------------------------------------------------------------------------------
  const glowCss = useRef(false);
  const paint = useCallback((src: CanvasImageSource) => {
    const c = canvasRef.current; const ctx = c?.getContext('2d');
    if (!c || !ctx) return;
    const { padX, padY } = GLOW[cut];
    const pw = c.width / (1 + 2 * padX), ph = c.height / (1 + 2 * padY);
    const x = pw * padX, y = ph * padY;
    ctx.clearRect(0, 0, c.width, c.height);
    try {
      if (glowCss.current) { ctx.drawImage(src, x, y, pw, ph); return; }
      const sigma = pw * SIGMA;
      ctx.globalAlpha = 1;
      ctx.filter = `blur(${sigma.toFixed(1)}px) saturate(3.2)`; // the wide wash
      ctx.drawImage(src, x, y, pw, ph);
      ctx.globalAlpha = 0.7;
      ctx.filter = `blur(${(sigma / 2).toFixed(1)}px) saturate(3.2)`; // a tighter, brighter halo close to the card
      ctx.drawImage(src, x, y, pw, ph);
      ctx.globalAlpha = 1; ctx.filter = 'none';
    } catch { /* frame not ready yet */ }
  }, [cut]);

  // Poster first, so the glow is there before anyone presses play.
  useEffect(() => {
    const c = canvasRef.current; if (!c) return;
    glowCss.current = !supportsCanvasFilter();
    c.classList.toggle('pv-glow-css', glowCss.current);
    const { w, h } = CUTS[cut]; const { padX, padY } = GLOW[cut];
    c.style.setProperty('--px', `${padX * 100}%`); c.style.setProperty('--py', `${padY * 100}%`);
    c.width = GLOW_W;
    c.height = Math.round(GLOW_W * ((h * (1 + 2 * padY)) / (w * (1 + 2 * padX))));
    const img = new Image();
    img.onload = () => { if (!videos.current[cut] || videos.current[cut]!.readyState < 2) paint(img); };
    img.src = CUTS[cut].poster;
  }, [cut, paint]);

  // Every frame the video presents, the glow repaints (and the progress bar and time move with it).
  useEffect(() => {
    const v = videos.current[cut]; if (!v) return;
    let id = 0; let raf = 0;
    const tick = () => {
      paint(v);
      if (!scrubbing.current) {
        const p = v.currentTime / duration();
        trackRef.current?.style.setProperty('--p', String(Math.min(1, p)));
        if (timeRef.current) timeRef.current.textContent = `${fmt(v.currentTime)} / ${fmt(duration())}`;
      }
    };
    const loop = () => { tick(); id = v.requestVideoFrameCallback ? v.requestVideoFrameCallback(loop) : 0; };
    const rafLoop = () => { tick(); raf = requestAnimationFrame(rafLoop); };
    const start = () => { if (v.requestVideoFrameCallback) id = v.requestVideoFrameCallback(loop); else raf = requestAnimationFrame(rafLoop); };
    const stop = () => { if (id && v.cancelVideoFrameCallback) v.cancelVideoFrameCallback(id); cancelAnimationFrame(raf); id = 0; raf = 0; };
    const once = () => tick();
    const buffered = () => {
      const b = v.buffered; if (!bufRef.current || !b.length) return;
      bufRef.current.style.transform = `scaleX(${Math.min(1, b.end(b.length - 1) / duration())})`;
    };
    v.addEventListener('play', start); v.addEventListener('pause', stop); v.addEventListener('ended', stop);
    v.addEventListener('seeked', once); v.addEventListener('loadeddata', once); v.addEventListener('progress', buffered);
    if (!v.paused) start();
    return () => {
      stop();
      v.removeEventListener('play', start); v.removeEventListener('pause', stop); v.removeEventListener('ended', stop);
      v.removeEventListener('seeked', once); v.removeEventListener('loadeddata', once); v.removeEventListener('progress', buffered);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cut, paint]);

  // --- Playback ---------------------------------------------------------------------------------------------------
  const toggle = useCallback(() => {
    const v = video(); if (!v) return;
    if (v.paused || v.ended) { setStarted(true); v.play().catch(() => setPlaying(false)); } else v.pause();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cut]);

  const seekTo = (t: number) => { const v = video(); if (v) v.currentTime = Math.max(0, Math.min(duration() - 0.05, t)); };

  const toggleMute = () => {
    const v = video(); if (!v) return;
    const m = !v.muted; v.muted = m; setMuted(m);
  };

  const toggleFull = () => {
    const f = frameRef.current; const v = video();
    if (document.fullscreenElement) { document.exitFullscreen(); return; }
    if (f?.requestFullscreen) f.requestFullscreen().catch(() => {});
    else v?.webkitEnterFullscreen?.(); // iPhone: only the video itself can go full screen
  };
  useEffect(() => {
    const on = () => setFull(document.fullscreenElement === frameRef.current);
    document.addEventListener('fullscreenchange', on);
    return () => document.removeEventListener('fullscreenchange', on);
  }, []);

  // --- Scrubber ---------------------------------------------------------------------------------------------------
  const frac = (clientX: number) => {
    const r = trackRef.current!.getBoundingClientRect();
    return Math.max(0, Math.min(1, (clientX - r.left) / r.width));
  };
  const scrubAt = (clientX: number) => {
    const f = frac(clientX);
    trackRef.current?.style.setProperty('--p', String(f));
    if (timeRef.current) timeRef.current.textContent = `${fmt(f * duration())} / ${fmt(duration())}`;
    seekTo(f * duration());
  };
  const onTrackDown = (e: React.PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    scrubbing.current = true; trackRef.current?.classList.add('is-scrubbing'); setStarted(true); scrubAt(e.clientX);
  };
  const onTrackMove = (e: React.PointerEvent) => {
    const r = trackRef.current!.getBoundingClientRect();
    setHover({ x: Math.max(0, Math.min(r.width, e.clientX - r.left)), t: frac(e.clientX) * duration() });
    if (scrubbing.current) scrubAt(e.clientX);
  };
  const onTrackUp = () => { scrubbing.current = false; trackRef.current?.classList.remove('is-scrubbing'); };

  // --- Show / hide the controls -----------------------------------------------------------------------------------
  const wake = useCallback(() => {
    setIdle(false);
    window.clearTimeout(idleTimer.current);
    idleTimer.current = window.setTimeout(() => setIdle(true), IDLE_MS);
  }, []);
  useEffect(() => () => window.clearTimeout(idleTimer.current), []);

  const onKey = (e: React.KeyboardEvent) => {
    const k = e.key.toLowerCase();
    if (k === ' ' || k === 'k') { e.preventDefault(); toggle(); }
    else if (k === 'arrowright') { e.preventDefault(); seekTo((video()?.currentTime ?? 0) + 5); }
    else if (k === 'arrowleft') { e.preventDefault(); seekTo((video()?.currentTime ?? 0) - 5); }
    else if (k === 'm') toggleMute();
    else if (k === 'f') toggleFull();
    else return;
    wake();
  };

  const hideBar = started && playing && idle && !scrubbing.current;

  return (
    <div className="pv">
      <canvas ref={canvasRef} className="pv-glow" aria-hidden="true" />
      <div
        ref={frameRef}
        className={`pv-frame${started ? ' is-started' : ''}${playing ? ' is-playing' : ''}${hideBar ? ' is-idle' : ''}${full ? ' is-full' : ''}`}
        tabIndex={-1}
        onKeyDown={onKey}
        onPointerMove={wake}
        onPointerLeave={() => playing && setIdle(true)}
        onFocus={wake}
      >
        {(Object.keys(CUTS) as Cut[]).map((k) => (
          <video
            key={k}
            ref={(el) => { videos.current[k] = el as VideoWithFrames | null; }}
            className={`pv-video pv-${k}`}
            src={CUTS[k].src}
            poster={CUTS[k].poster}
            width={CUTS[k].w}
            height={CUTS[k].h}
            preload="none"
            playsInline
            aria-label="Chamillion product film, 1 minute"
            onClick={() => { toggle(); wake(); }}
            onPlay={() => { if (k === cut) { setPlaying(true); setEnded(false); wake(); } }}
            onPause={() => { if (k === cut) { setPlaying(false); setIdle(false); } }}
            onEnded={() => { if (k === cut) { setEnded(true); setPlaying(false); setIdle(false); } }}
            onVolumeChange={(e) => { if (k === cut) setMuted(e.currentTarget.muted); }}
          />
        ))}

        {!started && (
          <button type="button" className="pv-play" onClick={toggle} aria-label="Play the 1-minute Chamillion film">
            <span className="pv-play-ic" aria-hidden="true"><Svg>{Icon.play}</Svg></span>
            <span className="pv-play-txt">Watch the film <small>1:00</small></span>
          </button>
        )}

        {started && (
          <div className="pv-bar" onPointerDown={wake}>
            <button type="button" className="pv-btn" onClick={toggle} aria-label={playing ? 'Pause' : ended ? 'Replay' : 'Play'}>
              <Svg>{playing ? Icon.pause : ended ? Icon.replay : Icon.play}</Svg>
            </button>
            <button type="button" className="pv-btn" onClick={toggleMute} aria-label={muted ? 'Unmute' : 'Mute'}>
              <Svg>{muted ? Icon.mute : Icon.vol}</Svg>
            </button>
            <span ref={timeRef} className="pv-time">0:00 / {fmt(FALLBACK_DURATION)}</span>
            <div
              ref={trackRef}
              className="pv-track"
              role="slider"
              tabIndex={0}
              aria-label="Seek"
              aria-valuemin={0}
              aria-valuemax={Math.round(duration())}
              aria-valuenow={Math.round(video()?.currentTime ?? 0)}
              aria-valuetext={fmt(video()?.currentTime ?? 0)}
              onPointerDown={onTrackDown}
              onPointerMove={onTrackMove}
              onPointerUp={onTrackUp}
              onPointerCancel={onTrackUp}
              onPointerLeave={() => setHover(null)}
            >
              <div className="pv-rail">
                <div ref={bufRef} className="pv-buf" />
                <div className="pv-fill" />
              </div>
              <span className="pv-head" aria-hidden="true" />
              {hover && <span className="pv-tip" style={{ left: hover.x }}>{fmt(hover.t)}</span>}
            </div>
            <button type="button" className="pv-btn" onClick={toggleFull} aria-label={full ? 'Exit full screen' : 'Full screen'}>
              <Svg>{full ? Icon.exitFull : Icon.full}</Svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
