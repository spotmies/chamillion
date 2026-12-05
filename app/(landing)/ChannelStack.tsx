'use client';
// A fanned stack of the three channel app icons (WhatsApp, Gmail, Phone). Every few seconds the tiles trade places:
// the one in front steps back and fades, the next swings forward. Each tile also drifts gently on its own.
// Reduced motion keeps the fan still.
import { useEffect, useState } from 'react';
import { GmailIcon, PhoneIcon, WhatsAppIcon } from './brand-icons';
import './channel-stack.css';

const STEP_MS = 2600;

export function ChannelStack() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => setStep((s) => (s + 1) % 3), STEP_MS);
    return () => window.clearInterval(id);
  }, []);
  const slot = (i: number) => (i + step) % 3; // 0 front, 1 left, 2 right
  return (
    <span className="chs" aria-hidden="true">
      <span className="chs-t wa" data-slot={slot(0)} style={{ ['--f' as string]: '0s' }}><span><WhatsAppIcon size={26} /></span></span>
      <span className="chs-t mail" data-slot={slot(1)} style={{ ['--f' as string]: '-1.1s' }}><span><GmailIcon size={23} /></span></span>
      <span className="chs-t call" data-slot={slot(2)} style={{ ['--f' as string]: '-2.2s' }}><span><PhoneIcon size={23} /></span></span>
    </span>
  );
}
