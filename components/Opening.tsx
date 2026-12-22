'use client';
import { useRef, useState } from 'react';
import gsap from 'gsap';
import { Ganesha, Toran } from './Art';
import { wedding } from '@/lib/config';

export default function Opening({ onOpen }: { onOpen: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);
  const [busy, setBusy] = useState(false);
  const open = () => {
    if (busy) return;
    setBusy(true);
    onOpen();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return setGone(true);
    const q = gsap.utils.selector(root);
    gsap.timeline({ onComplete: () => setGone(true) })
      .to(q('.seal'), { rotate: 180, scale: 1.15, duration: 0.6, ease: 'power2.inOut' })
      .to(q('.seal, .invocation, .names-closed, .toran'), { opacity: 0, scale: 1.6, duration: 0.4 })
      .to(q('.door.left'), { rotateY: -105, duration: 1.6, ease: 'power3.inOut' }, '-=0.1')
      .to(q('.door.right'), { rotateY: 105, duration: 1.6, ease: 'power3.inOut' }, '<')
      .to(root.current, { opacity: 0, duration: 0.5 }, '-=0.5');
  };
  if (gone) return null;
  return (
    <div className="opening" ref={root}>
      {['left', 'right'].map((side) => <div key={side} className={`door ${side}`}><img src="/art/door.webp" alt="" /></div>)}
      <Toran />
      <p className="invocation hindi" lang="hi">॥ श्री गणेशाय नमः ॥</p>
      <button className="seal" onClick={open}>
        <Ganesha />
        <small>Tap to open</small>
      </button>
      <p className="names-closed">{wedding.groom.name} &amp; {wedding.bride.name}</p>
    </div>
  );
}
