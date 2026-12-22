'use client';
import { useEffect, useState } from 'react';
import { wedding } from '@/lib/config';

export default function Countdown() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => { setNow(Date.now()); const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const s = now === null ? 0 : Math.max(0, Math.floor((Date.parse(wedding.date) - now) / 1000));
  const parts = [['Days', Math.floor(s / 86400)], ['Hours', Math.floor(s / 3600) % 24], ['Minutes', Math.floor(s / 60) % 60], ['Seconds', s % 60]] as const;
  return (
    <div className="count reveal">
      {parts.map(([label, n]) => <div key={label}><strong>{now === null ? '–' : n}</strong><span>{label}</span></div>)}
    </div>
  );
}
