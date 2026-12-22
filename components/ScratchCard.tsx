'use client';
import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { day, wedding } from '@/lib/config';

export default function ScratchCard() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [done, setDone] = useState(false);
  const moves = useRef(0);
  useEffect(() => {
    const c = ref.current!, x = c.getContext('2d')!;
    const g = x.createLinearGradient(0, 0, c.width, c.height);
    g.addColorStop(0, '#b88a35'); g.addColorStop(0.5, '#f6dc9a'); g.addColorStop(1, '#a57422');
    x.fillStyle = g; x.fillRect(0, 0, c.width, c.height);
    x.fillStyle = '#5a0f1c'; x.font = '600 30px serif'; x.textAlign = 'center'; x.fillText('✦ Scratch here ✦', c.width / 2, c.height / 2 + 10);
  }, []);
  const scratch = (e: PointerEvent<HTMLCanvasElement>) => {
    if (e.pointerType === 'mouse' && e.buttons !== 1) return;
    const c = ref.current!, x = c.getContext('2d')!, r = c.getBoundingClientRect();
    x.globalCompositeOperation = 'destination-out';
    x.beginPath(); x.arc(((e.clientX - r.left) * c.width) / r.width, ((e.clientY - r.top) * c.height) / r.height, 34, 0, 7); x.fill();
    if (++moves.current % 10) return;
    const d = x.getImageData(0, 0, c.width, c.height).data;
    let clear = 0;
    for (let i = 3; i < d.length; i += 160) if (!d[i]) clear++;
    if (clear / (d.length / 160) > 0.45) setDone(true);
  };
  return (
    <div className="scratch-wrap">
      <div className="scratch">
        <p>Save the date</p>
        <strong>{day(wedding.date)}</strong>
        <canvas ref={ref} width={600} height={320} className={done ? 'gone' : ''} onPointerMove={scratch} onPointerDown={scratch} aria-hidden="true" />
      </div>
      {!done && <button className="link" onClick={() => setDone(true)}>Or tap to reveal</button>}
    </div>
  );
}
