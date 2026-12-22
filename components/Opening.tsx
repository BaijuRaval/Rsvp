'use client';
import { useEffect, useRef, useState } from 'react';
import { Swastik, Toran } from './Art';
import { wedding } from '@/lib/config';

// Tap the swastik: the door video plays, then the invitation appears.
export default function Opening({ onStart, onOpen }: { onStart: () => void; onOpen: () => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const timer = useRef<number>(undefined);
  const [stage, setStage] = useState<'closed' | 'playing' | 'leaving' | 'gone'>('closed');
  const finish = () => {
    clearTimeout(timer.current);
    onOpen();
    setStage((s) => (s === 'gone' ? s : 'leaving'));
    timer.current = window.setTimeout(() => setStage('gone'), 700);
  };
  useEffect(() => () => clearTimeout(timer.current), []);
  const open = () => {
    setStage('playing');
    onStart();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return finish();
    // Never leave a guest stuck if the video is slow or cannot play.
    timer.current = window.setTimeout(finish, 12000);
    video.current?.play().catch(finish);
  };
  if (stage === 'gone') return null;
  return (
    <div className={`opening ${stage}`}>
      <video ref={video} src="/video/door.mp4" poster="/video/door.jpg" muted playsInline preload="auto" onEnded={finish} onError={finish} aria-hidden="true" />
      {stage === 'closed' ? (
        <>
          <Toran />
          <p className="invocation hindi" lang="hi">॥ श्री गणेशाय नमः ॥</p>
          <button className="seal" onClick={open}>
            <Swastik />
            <small>Tap to open</small>
          </button>
          <p className="names-closed">{wedding.groom.name} &amp; {wedding.bride.name}</p>
        </>
      ) : (
        <button className="skip" onClick={finish}>Skip</button>
      )}
    </div>
  );
}
