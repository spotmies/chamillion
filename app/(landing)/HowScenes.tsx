'use client';
// The "How it works" scenes that are about more than one channel, drawn like the CRM: Personalise (WhatsApp, email and
// a call opener from one brief), Send (progress and results per channel) and Inbox (replies from all three channels,
// each with an AI suggestion). Each scene animates from its own clock and restarts every time its step opens.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { GmailIcon, PhoneIcon, WhatsAppIcon } from './brand-icons';
import './how-scenes.css';

function useSceneClock(loop: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [t, setT] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) { setT(loop * 0.9); return; }
    const scene = el.closest('.hw-scene');
    let timer: number | undefined;
    let was = false;
    const stop = () => { if (timer !== undefined) { window.clearInterval(timer); timer = undefined; } };
    const sync = () => {
      const now = scene ? scene.classList.contains('is-active') : true;
      if (now && !was) setT(0);
      was = now;
      if (now) { if (timer === undefined) timer = window.setInterval(() => setT((x) => (x + 0.1 >= loop ? 0 : x + 0.1)), 100); } else stop();
    };
    const mo = new MutationObserver(sync);
    if (scene) mo.observe(scene, { attributes: true, attributeFilter: ['class'] });
    sync();
    return () => { mo.disconnect(); stop(); };
  }, [loop]);
  return [ref, t] as const;
}

const Ico = {
  wa: <WhatsAppIcon size={16} />,
  mail: <GmailIcon size={16} />,
  call: <PhoneIcon size={15} />,
};
type Ch = 'wa' | 'mail' | 'call';
const CH_NAME: Record<Ch, string> = { wa: 'WhatsApp', mail: 'Email', call: 'Call' };
const BadgeIco = { wa: <WhatsAppIcon size={20} />, mail: <GmailIcon size={20} />, call: <PhoneIcon size={16} /> };
const Badge = ({ ch }: { ch: Ch }) => <span className={`hs-badge ${ch}`}>{BadgeIco[ch]}</span>;

/* A value that changed fades in; because this is a stable component, a re-render with the same value leaves it alone. */
function Slot({ children }: { children: ReactNode }) {
  return <span className="hs-slot">{children}</span>;
}

/* ───────── Step 2: make it personal ───────── */
const PEOPLE = [
  { name: 'Vijay', company: 'ICS Additive', lang: 'Telugu' },
  { name: 'Priya', company: 'Northwind', lang: 'Hindi' },
  { name: 'Arjun', company: 'LakshyaSpace', lang: 'English' },
];
export function PersonaliseScene() {
  const [ref, t] = useSceneClock(12);
  const ch: Ch = (['wa', 'mail', 'call'] as const)[Math.floor(t / 4) % 3]!;
  const pi = Math.floor(t / 2) % 3;
  const p = PEOPLE[pi]!;
  return (
    <div className="hw-card hs-card" ref={ref}>
      <div className="hw-head">
        <b className="hs-title">Write it once</b>
        <span className="hp">353 people</span>
      </div>
      <div className="hs-tabs" role="presentation">
        {(['wa', 'mail', 'call'] as const).map((c) => (
          <span key={c} className={c === ch ? 'on' : ''}>{Ico[c]}{CH_NAME[c]}</span>
        ))}
      </div>
      <div className="hs-vars">
        <span><i>Name</i><Slot key={p.name}>{p.name}</Slot></span>
        <span><i>Company</i><Slot key={p.company}>{p.company}</Slot></span>
        {ch === 'call' && <span><i>Language</i><Slot key={p.lang}>{p.lang}</Slot></span>}
      </div>
      <div className="hs-pv" key={ch}>
        {ch === 'wa' && (
          <div className="ps-chat" style={{ marginTop: 0 }}>
            <div className="ps-bubble">
              Hi <Slot key={p.name}>{p.name}</Slot>, I came across <Slot key={p.company}>{p.company}</Slot> and loved what your team is building. Could we show you what we do in 15 minutes?
              <div className="meta">10:42 am</div>
            </div>
            <div className="ps-btns"><span>Book a call</span><span>Not now</span></div>
          </div>
        )}
        {ch === 'mail' && (
          <div className="hs-mail">
            <p className="hs-mail-s"><Slot key={p.company}>{p.company}</Slot> × Chamillion: three quick wins</p>
            <p>Hi <Slot key={p.name}>{p.name}</Slot>,</p>
            <p>I looked at <Slot key={p.company}>{p.company}</Slot>’s site and found three quick wins before the festive season. They’re in a short audit.</p>
            <span className="hs-mail-btn">View the audit</span>
          </div>
        )}
        {ch === 'call' && (
          <div className="hs-script">
            <p className="hs-script-k">Call opener</p>
            <p className="hs-script-q">“Hello, am I speaking with <Slot key={p.name}>{p.name}</Slot>? This is Priya from Chamillion. You’d asked about a website for <Slot key={p.company}>{p.company}</Slot>.”</p>
            <div className="hs-langs">
              {PEOPLE.map((x) => <span key={x.lang} className={x.lang === p.lang ? 'on' : ''}>{x.lang}</span>)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ───────── Step 3: reach out, and step away ───────── */
const ROWS: { ch: Ch; label: string; total: number; unit: string; rate: number; metric: string }[] = [
  { ch: 'wa', label: 'WhatsApp', total: 177, unit: 'sent', rate: 0.759, metric: 'read' },
  { ch: 'mail', label: 'Email', total: 120, unit: 'sent', rate: 0.42, metric: 'opened' },
  { ch: 'call', label: 'Calls', total: 56, unit: 'placed', rate: 0.73, metric: 'answered' },
];
export function SendScene() {
  const [ref, t] = useSceneClock(14);
  const p = Math.max(0, Math.min(1, (t - 0.5) / 8));
  const done = p >= 1;
  const n = (v: number) => Math.round(v * p);
  return (
    <div className="hw-card hs-card" ref={ref}>
      <div className="hw-head">
        <div>
          <b className="hs-title">Diwali Offer</b>
          <p className="hw-sub">Campaign today at 9:00 AM</p>
        </div>
        <span className={`hp ${done ? 'ok' : 'info'}`}>{!done && <i className="live" />}{done ? 'done' : 'running'}</span>
      </div>
      <div className="hs-stats">
        <div><span>Sent</span><b>{n(353)}</b><small>100%</small></div>
        <div><span>Delivered</span><b>{n(341)}</b><small>96.6%</small></div>
        <div><span>Read / opened</span><b>{n(268)}</b><small>75.9%</small></div>
        <div><span>Replies</span><b>{n(37)}</b><small>10.5%</small></div>
      </div>
      <div className="hs-chs">
        {ROWS.map((r) => (
          <div key={r.ch} className="hs-ch">
            <Badge ch={r.ch} />
            <div className="hs-ch-main">
              <p><b>{r.label}</b><span>{n(r.total)} {r.unit}</span><em>{Math.round(r.rate * 100 * p)}% {r.metric}</em></p>
              <div className={`hs-bar ${r.ch}`}><i style={{ width: `${p * 100}%` }} /><u style={{ width: `${p * r.rate * 100}%` }} /></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ───────── Step 4: answer every reply ───────── */
const CONVS: { ch: Ch; name: string; sub: string; at: string; preview: string; tag: string; label: string; suggest: string; body: ReactNode }[] = [
  {
    ch: 'wa', name: 'Priya Sharma', sub: 'Northwind', at: '9:52', preview: 'Interested! Can you share pricing…', tag: 'Lead · wants pricing', label: 'Suggested reply',
    suggest: 'Of course! Sending the pricing for 10 now. Free for a quick call on Thursday?',
    body: <div className="hs-in">Interested! Can you share pricing for a team of 10?<span>9:52 AM</span></div>,
  },
  {
    ch: 'mail', name: 'Rahul Mehta', sub: 'Northwind', at: '10:20', preview: 'Re: Three quick wins for Northwind', tag: 'Lead · ready to meet', label: 'Suggested reply',
    suggest: 'Thursday at 4 PM it is. The invite is on its way. Looking forward to it.',
    body: <div className="hs-in mail"><b>Re: Three quick wins for Northwind</b>Sounds good. Thursday after 3 PM works for me. Please send an invite.<span>10:20 AM</span></div>,
  },
  {
    ch: 'call', name: 'Anita Rao', sub: 'LakshyaSpace', at: '11:05', preview: 'Call · 2:14 · Connected', tag: 'Lead · warm', label: 'Next step',
    suggest: 'Send the proposal by email and book a demo for Thursday at 11:00.',
    body: <div className="hs-in call"><b>Call summary · 2:14</b>Wants pricing on email and a demo for her two outlets. Recording and transcript saved.<span>11:05 AM</span></div>,
  },
];
export function InboxScene() {
  const [ref, t] = useSceneClock(15);
  const sel = Math.floor(t / 5) % 3;
  const c = CONVS[sel]!;
  const local = t % 5;
  const typed = c.suggest.slice(0, Math.round(Math.max(0, Math.min(1, (local - 1.2) / 2.2)) * c.suggest.length));
  const thinking = local >= 0.5 && local < 1.2;
  return (
    <div className="hw-card hs-card" ref={ref}>
      <div className="hw-head">
        <b className="hs-title">Inbox</b>
        <span className="hs-filter"><span className="on">All</span><span>{Ico.wa}</span><span>{Ico.mail}</span><span>{Ico.call}</span></span>
      </div>
      <div className="hs-list">
        {CONVS.map((x, i) => (
          <div key={x.name} className={`hs-conv${i === sel ? ' on' : ''}`}>
            <Badge ch={x.ch} />
            <span className="hs-conv-t"><b>{x.name}</b><small>{x.preview}</small></span>
            <span className="hs-conv-at">{x.at}</span>
          </div>
        ))}
      </div>
      <div className="hs-detail" key={sel}>
        <div className="hs-detail-h"><b>{c.name}</b><span>{c.sub} · {CH_NAME[c.ch]}</span><span className="hp ok">{c.tag}</span></div>
        {c.body}
        <div className="hs-sugg">
          <p><i className="hs-orb" />{thinking ? <span className="hs-shim">Reading the thread…</span> : c.label}</p>
          <span className="hs-sugg-t">{typed}</span>
          <span className="hs-send">Send</span>
        </div>
      </div>
    </div>
  );
}
