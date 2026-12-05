'use client';
// "See it in a minute": the 60-second product film. The wide cut shows on desktops and the tall cut on phones (CSS
// picks one). Nothing downloads until someone presses play; then that video takes over with its own controls.
import { useState } from 'react';
import './product-video.css';

const CUTS = [
  { key: 'wide', src: '/video/chamillion-16x9.mp4', poster: '/video/chamillion-16x9-poster.jpg', w: 1920, h: 1080 },
  { key: 'tall', src: '/video/chamillion-9x16.mp4', poster: '/video/chamillion-9x16-poster.jpg', w: 720, h: 1280 },
] as const;

export function ProductVideo() {
  const [playing, setPlaying] = useState(false);

  const play = (e: React.MouseEvent<HTMLButtonElement>) => {
    const frame = e.currentTarget.closest('.pv-frame');
    const video = [...(frame?.querySelectorAll('video') ?? [])].find((v) => v.offsetParent !== null);
    if (!video) return;
    setPlaying(true);
    video.play().catch(() => setPlaying(false));
  };

  return (
    <div className={`pv-frame${playing ? ' is-playing' : ''}`}>
      {CUTS.map((c) => (
        <video
          key={c.key}
          className={`pv-video pv-${c.key}`}
          src={c.src}
          poster={c.poster}
          width={c.w}
          height={c.h}
          preload="none"
          playsInline
          controls={playing}
          aria-label="Chamillion product film, 1 minute"
        />
      ))}
      {!playing && (
        <button type="button" className="pv-play" onClick={play} aria-label="Play the 1-minute Chamillion film">
          <span className="pv-play-ic" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5.5v13a1 1 0 0 0 1.52.85l10.4-6.5a1 1 0 0 0 0-1.7L9.52 4.65A1 1 0 0 0 8 5.5Z" fill="currentColor" /></svg>
          </span>
          <span className="pv-play-txt">Watch the film <small>1:00</small></span>
        </button>
      )}
    </div>
  );
}
