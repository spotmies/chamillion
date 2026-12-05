'use client';
// The Super Intelligence demo, modelled on the CRM's assistant. Part one: you ask in plain words, it reads the sheet and
// plans a campaign across WhatsApp, email and calls, and waits for your OK. Part two: a lead replies, it drafts the
// answer from your playbook (auto-reply stays off) and writes the notes on the lead. One clock (`t`, seconds) drives
// it; it plays only while on screen, and reduced motion gets the finished plan.
import { useEffect, useRef, useState } from 'react';
import { GmailIcon, PhoneIcon, WhatsAppIcon } from './brand-icons';
import './si-demo.css';

const LOOP = 27;
const ASK = 'Reach everyone in leads_october.xlsx: WhatsApp first, email on day 2, then call anyone who hasn’t replied. Start Saturday 10 AM.';
const DRAFT = 'Of course! Sending the pricing for 10 now. Free for a quick call on Thursday?';
const B = 13.2; // part two starts

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

export function SuperIntelligenceDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const [t, setT] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) { setT(9.6); return; }
    let timer: number | undefined;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && timer === undefined) timer = window.setInterval(() => setT((x) => (x + 0.1 >= LOOP ? 0 : x + 0.1)), 100);
      if (!e.isIntersecting && timer !== undefined) { window.clearInterval(timer); timer = undefined; }
    }, { threshold: 0.35 });
    io.observe(el);
    return () => { io.disconnect(); if (timer !== undefined) window.clearInterval(timer); };
  }, []);

  const partB = t >= B;
  const asked = ASK.slice(0, Math.round(clamp01((t - 0.5) / 3) * ASK.length));
  const thinking = t >= 3.7 && t < 5;
  const plan = t >= 5;
  const rowOn = (i: number) => t >= 5.7 + i * 0.6;
  const chkOn = (i: number) => t >= 7.9 + i * 0.6;
  const press = t >= 10.1 && t < 10.5;
  const scheduled = t >= 10.5;

  const reading = t >= B + 2.2 && t < B + 3.4;
  const draftOn = t >= B + 3.4;
  const drafted = DRAFT.slice(0, Math.round(clamp01((t - (B + 3.6)) / 3) * DRAFT.length));
  const notes = t >= B + 6.2;

  return (
    <div className="sx" ref={ref} aria-hidden="true">
      {!partB && (
        <div className="sx-part" key="a">
          <div className="sx-me">{asked}{asked.length < ASK.length && <i className="sx-caret" />}</div>
          {thinking && <div className="sx-think"><i className="sx-orb" /><span className="sx-shim">Reading the sheet, templates and playbook…</span></div>}
          {plan && (
            <div className="sx-plan">
              <div className="sx-plan-h">
                <i className="sx-orb still" /><b>Campaign plan ready</b>
                <span className={`hp${scheduled ? ' ok' : ''}`}>{scheduled ? 'Scheduled' : 'Needs your OK'}</span>
              </div>
              <div className="sx-grid">
                <div><span>People</span><b>348</b></div>
                <div><span>Starts</span><b>Sat, 10:00 AM</b></div>
                <div><span>Stops</span><b>On reply</b></div>
              </div>
              <ol className="sx-seq">
                <li className={rowOn(0) ? 'on' : ''}><span className="sx-ic"><WhatsAppIcon size={18} /></span><span><b>Day 0 · WhatsApp</b><small>diwali_offer · 2 numbers</small></span></li>
                <li className={rowOn(1) ? 'on' : ''}><span className="sx-ic"><GmailIcon size={18} /></span><span><b>Day 2 · Email</b><small>“Your Diwali offer” · from your domain</small></span></li>
                <li className={rowOn(2) ? 'on' : ''}><span className="sx-ic call"><PhoneIcon size={16} /></span><span><b>Day 4 · Call</b><small>AI caller · only if no reply</small></span></li>
              </ol>
              <ul className="sx-checks">
                <li className={chkOn(0) ? 'on' : ''}><i className="ok">✓</i>Every number and email checked</li>
                <li className={chkOn(1) ? 'on' : ''}><i className="ok">✓</i>WhatsApp template approved by Meta</li>
                <li className={chkOn(2) ? 'on' : ''}><i className="warn">!</i>5 people left out: they opted out</li>
              </ul>
              <div className="sx-acts">
                {scheduled ? <span className="sx-done">✓ Scheduled for Saturday, 10:00 AM</span> : <><span className={`sx-approve${press ? ' press' : ''}`}>Approve &amp; schedule</span><span className="sx-edit">Change something</span></>}
              </div>
            </div>
          )}
        </div>
      )}

      {partB && (
        <div className="sx-part" key="b">
          <div className="sx-in">
            <span className="sx-ic"><WhatsAppIcon size={18} /></span>
            <div><p><b>Priya Sharma</b><small>Northwind · WhatsApp</small></p><span className="sx-bubble">Interested! Can you share pricing for a team of 10?</span></div>
          </div>
          {reading && <div className="sx-think"><i className="sx-orb" /><span className="sx-shim">Reading your playbook…</span></div>}
          {draftOn && (
            <div className="sx-draft">
              <p><i className="sx-orb still" /><b>Draft ready</b><span className="hp">You approve every send</span></p>
              <span className="sx-draft-t">{drafted}{drafted.length < DRAFT.length && <i className="sx-caret" />}</span>
              <div className="sx-acts"><span className="sx-approve">Send</span><span className="sx-edit">Edit</span></div>
            </div>
          )}
          {notes && (
            <div className="sx-notes">
              <p><b>Notes on Priya</b><span className="hp ok">Qualified</span></p>
              <ul>
                <li><span>Needs</span>Pricing for a team of 10</li>
                <li><span>Budget</span>₹40–60k</li>
                <li><span>Next step</span>Call on Thursday</li>
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
