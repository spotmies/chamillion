'use client';
// The AI-calls demo: a phone call that plays itself, modelled on the CRM's dialer and transcript. It rings, connects,
// records (live waveform), shows the Telugu transcript line by line, shimmers while it translates to English, then
// ends with the recording saved, an AI summary and a booked meeting. Everything is derived from one clock (`t`, in
// seconds), so each moment is a pure function of time. It plays only while on screen, and shows the finished call
// for people who prefer reduced motion.
import { useEffect, useRef, useState } from 'react';
import './calls-demo.css';

const LOOP = 25;
const RING_END = 3.4;
const END_AT = 16;
const TRANSLATE_FROM = 12.6;
const TRANSLATE_TO = 14.2;
const SUMMARY_AT = 17.2;

const LINES = [
  { at: 4.2, who: 'rep', te: 'నమస్కారం, Rahul గారేనా మాట్లాడుతున్నది? నేను Chamillion నుండి Priya.', en: 'Hello, am I speaking with Rahul? This is Priya from Chamillion.' },
  { at: 6.2, who: 'lead', te: 'అవునండి, చెప్పండి.', en: 'Yes, tell me.' },
  { at: 7.8, who: 'rep', te: 'Northwind వెబ్‌సైట్ గురించి మీరు అడిగారు. ఇప్పుడు రెండు నిమిషాలు మాట్లాడొచ్చా?', en: "You'd asked about a website for Northwind. Is now a good time for two minutes?" },
  { at: 10.4, who: 'lead', te: 'చెప్పండి. పండగ సీజన్ కంటే ముందే మాకు కొత్త వెబ్‌సైట్ కావాలి.', en: 'Go ahead. We want a new website before the festive season.' },
] as const;

// Fixed bar heights (0–1) so the recorded waveform is the same every time.
const BARS = [0.35, 0.6, 0.45, 0.8, 0.55, 0.9, 0.5, 0.7, 0.4, 0.85, 0.6, 0.3, 0.75, 0.95, 0.5, 0.65, 0.4, 0.8, 0.55, 0.7, 0.35, 0.9, 0.6, 0.45, 0.8, 0.5, 0.7, 0.4, 0.85, 0.55, 0.65, 0.35, 0.75, 0.5, 0.6, 0.4];

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export function CallDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const [t, setT] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) { setT(SUMMARY_AT + 4); return; }
    let visible = false;
    let timer: number | undefined;
    const tick = () => setT((x) => (x + 0.1 >= LOOP ? 0 : x + 0.1));
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && timer === undefined) timer = window.setInterval(tick, 100);
      if (!visible && timer !== undefined) { window.clearInterval(timer); timer = undefined; }
    }, { threshold: 0.35 });
    io.observe(el);
    return () => { io.disconnect(); if (timer !== undefined) window.clearInterval(timer); };
  }, []);

  const phase = t < RING_END ? 'ring' : t < END_AT ? 'live' : 'ended';
  const elapsed = Math.max(0, Math.min(t, END_AT) - RING_END);
  const translating = t >= TRANSLATE_FROM && t < TRANSLATE_TO;
  const english = t >= TRANSLATE_TO;
  const shown = LINES.filter((l) => t >= l.at);
  const speaking = phase === 'live' ? [...LINES].reverse().find((l) => t >= l.at && t < l.at + 2.2)?.who : undefined;
  const play = t >= END_AT + 1 ? Math.min(1, (t - END_AT - 1) / 5) : 0;
  const summary = t >= SUMMARY_AT;

  return (
    <div className="cd-stage" ref={ref} role="img" aria-label="An AI call placed to a lead: it rings, connects, is recorded and transcribed in Telugu, translated to English, then summarised with a meeting booked.">
      <i className="hw-stripes" aria-hidden="true" />
      <div className="cd-card" aria-hidden="true">
        {/* The call */}
        <div className={`cd-phone ${phase}`}>
          <div className="cd-who">
            <span className="cd-ava">
              <i className="cd-ring r1" /><i className="cd-ring r2" /><i className="cd-ring r3" />
              <b>RM</b>
            </span>
            <p className="cd-name">Rahul Mehta</p>
            <p className="cd-num">Northwind · +91 98•• ••• 210</p>
            <p className="cd-status">
              {phase === 'ring' && <span className="cd-ringing">Ringing<span className="cd-dots"><i>.</i><i>.</i><i>.</i></span></span>}
              {phase === 'live' && <span className="cd-live"><i className="cd-dot-live" />{mmss(elapsed)}</span>}
              {phase === 'ended' && <span className="cd-ended">Call ended · {mmss(elapsed)}</span>}
            </p>
          </div>

          <div className="cd-wave" data-who={speaking ?? 'none'}>
            <span className={`cd-rec-pill ${phase}`}>
              {phase === 'live' && <><i />Recording</>}
              {phase === 'ended' && 'Recording saved'}
            </span>
            <div className={`cd-bars ${phase}`}>
              {BARS.map((h, i) => (
                <span
                  key={i}
                  className={phase === 'ended' && i / BARS.length <= play ? 'on' : ''}
                  style={{ ['--h' as string]: h, ['--d' as string]: `${(i % 9) * 0.07}s`, ['--s' as string]: `${0.55 + (i % 5) * 0.12}s` }}
                />
              ))}
            </div>
          </div>

          <span className="cd-end"><svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg></span>
        </div>

        {/* The transcript */}
        <div className={`cd-tr${translating ? ' working' : ''}`}>
          <div className="cd-tr-head">
            <b>Transcript</b>
            <span className="cd-chip">
              {translating ? (
                <><i className="cd-orb" /><span className="cd-shim">Translating…</span></>
              ) : english ? (
                <>Telugu → English</>
              ) : (
                <>Telugu · detected</>
              )}
            </span>
          </div>
          <ol className="cd-lines">
            {shown.length === 0 && <li className="cd-wait">{phase === 'ring' ? 'Waiting for Rahul to pick up…' : 'Listening…'}</li>}
            {shown.map((l, i) => (
              <li key={i} className={speaking && l.at === [...LINES].reverse().find((x) => t >= x.at && t < x.at + 2.2)?.at ? 'now' : ''}>
                <b className={l.who}>{l.who === 'rep' ? 'Priya' : 'Rahul'}</b>
                <span key={english ? 'en' : 'te'} className={`cd-txt${translating ? ' cd-shim' : ''}`} lang={english ? 'en' : 'te'}>{english ? l.en : l.te}</span>
              </li>
            ))}
          </ol>
          <div className={`cd-sum${summary ? ' in' : ''}`}>
            <p className="cd-sum-k"><i className="cd-orb still" />AI summary<span className="cd-tag ok">Meeting booked · Thu 11:00</span></p>
            <p className="cd-sum-t">Wants a new website before the festive season. Budget around ₹40–60k.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
