'use client';
// The email demo: a thread that plays itself, modelled on the CRM's email view. A campaign email goes out and its
// tracking lights up (sent, delivered, opened 3 times, link clicked); the lead replies; the older message folds to
// one line as the CRM does; "Draft with AI" shimmers and types a reply; Send posts it into the thread. One clock
// (`t`, seconds) drives everything. Plays only while on screen; reduced motion gets the finished thread.
import { useEffect, useRef, useState } from 'react';
import { GmailIcon } from './brand-icons';
import './email-demo.css';

const LOOP = 24;
const REPLY_AT = 8;
const DRAFT_AT = 10;
const TYPE_FROM = 11.6;
const TYPE_TO = 15.4;
const SEND_AT = 16.2;
const DRAFT = 'Hi Rahul, Thursday at 4 PM it is. The invite is on its way. Looking forward to it.';

const STEPS = [
  { at: 2.2, label: 'Sent' },
  { at: 3.2, label: 'Delivered' },
  { at: 4.6, label: 'Opened' },
  { at: 6.4, label: 'Clicked' },
] as const;

function Ava({ name, tone }: { name: string; tone: 'us' | 'them' }) {
  return <span className={`ed-ava ${tone}`}>{name.split(' ').map((p) => p[0]).join('')}</span>;
}

export function EmailDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const [t, setT] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) { setT(SEND_AT + 3); return; }
    let timer: number | undefined;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && timer === undefined) timer = window.setInterval(() => setT((x) => (x + 0.1 >= LOOP ? 0 : x + 0.1)), 100);
      if (!e.isIntersecting && timer !== undefined) { window.clearInterval(timer); timer = undefined; }
    }, { threshold: 0.35 });
    io.observe(el);
    return () => { io.disconnect(); if (timer !== undefined) window.clearInterval(timer); };
  }, []);

  const replied = t >= REPLY_AT;
  const sent = t >= SEND_AT;
  const drafting = t >= DRAFT_AT && t < TYPE_FROM;
  const typed = t >= TYPE_FROM && !sent ? DRAFT.slice(0, Math.round(((Math.min(t, TYPE_TO) - TYPE_FROM) / (TYPE_TO - TYPE_FROM)) * DRAFT.length)) : '';
  const opens = t >= 8 ? 3 : t >= 5.6 ? 2 : t >= 4.6 ? 1 : 0;
  const ready = t >= TYPE_TO && !sent;

  return (
    <div className="em-stage ed-stage" ref={ref} role="img" aria-label="An email thread: a campaign email is sent and tracked as opened and clicked, the lead replies, and an AI-drafted answer is sent.">
      <i className="hw-stripes" aria-hidden="true" />
      <div className="ed-card" aria-hidden="true">
        <div className="ed-head">
          <div>
            <b className="ed-subj">Three quick wins for Northwind</b>
            <small>From the campaign “Diwali outreach”</small>
          </div>
          <span className="ed-pill"><GmailIcon size={15} />Email</span>
        </div>

        <div className="ed-thread">
          {/* Message 1: ours, folds to one line once they reply */}
          <div className={`ed-msg${replied ? ' folded' : ''}`}>
            <div className="ed-row">
              <Ava name="Priya Sharma" tone="us" />
              <span className="ed-who"><b>Priya Sharma</b> <i>&lt;priya@chamillion.in&gt;</i></span>
              <span className="ed-time">{t >= 2.2 ? (replied ? '2 min ago' : 'just now') : ''}</span>
            </div>
            <div className="ed-fold">
              <div>
                <p className="ed-body">Hi Rahul, I looked at Northwind’s site and found three quick wins before the festive season. They’re in a short audit: <span className="ed-link">View the audit</span>. Worth ten minutes this week?</p>
                <div className="ed-track">
                  {STEPS.map((s) => (
                    <span key={s.label} className={`ed-step${t >= s.at ? ' on' : ''}${s.label === 'Clicked' ? ' click' : ''}`}>
                      <i />{s.label}{s.label === 'Opened' && opens > 0 ? ` ${opens}×` : ''}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Message 2: theirs */}
          <div className={`ed-msg them${replied ? ' show' : ''}${sent ? ' folded' : ''}`}>
            <div className="ed-row">
              <Ava name="Rahul Mehta" tone="them" />
              <span className="ed-who"><b>Rahul Mehta</b> <i>&lt;rahul@northwind.in&gt;</i></span>
              <span className="ed-time">{t >= REPLY_AT ? (sent ? '1 min ago' : 'just now') : ''}</span>
              {replied && !sent && <span className="ed-new">New reply</span>}
            </div>
            <div className="ed-fold">
              <div>
                <p className="ed-body">Sounds good. Thursday after 3 PM works for me. Please send an invite.</p>
              </div>
            </div>
          </div>

          {/* Message 3: ours, sent from the composer */}
          <div className={`ed-msg${sent ? ' show' : ''}`}>
            <div className="ed-row">
              <Ava name="Priya Sharma" tone="us" />
              <span className="ed-who"><b>Priya Sharma</b> <i>&lt;priya@chamillion.in&gt;</i></span>
              <span className="ed-time">{sent ? 'just now' : ''}</span>
            </div>
            <div className="ed-fold">
              <div>
                <p className="ed-body">{DRAFT}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Composer */}
        <div className="ed-compose">
          <p className="ed-to">Reply to Rahul Mehta</p>
          <div className="ed-field">
            {typed ? <span>{typed}<i className="ed-caret" /></span> : drafting ? <span className="ed-shim">Writing a reply from the thread…</span> : <span className="ed-ph">Write your reply</span>}
          </div>
          <div className="ed-bar">
            <span className={`ed-ai${drafting ? ' busy' : ''}`}><i className="ed-orb" />{drafting ? <span className="ed-shim">Drafting…</span> : 'Draft with AI'}</span>
            <span className={`ed-send${ready ? ' ready' : ''}${t >= SEND_AT - 0.4 && !sent && t < SEND_AT ? ' press' : ''}`}>Send</span>
          </div>
        </div>
      </div>
    </div>
  );
}
