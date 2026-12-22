'use client';
import { useEffect, useRef } from 'react';

export default function Petals() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!, x = c.getContext('2d')!;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let id = 0;
    const size = () => { c.width = innerWidth; c.height = innerHeight; };
    size(); addEventListener('resize', size);
    const petals = Array.from({ length: 22 }, () => ({ x: Math.random(), y: Math.random(), r: 4 + Math.random() * 6, v: 0.015 + Math.random() * 0.03, p: Math.random() * 6 }));
    let last = performance.now();
    const draw = (t: number) => {
      const dt = Math.min((t - last) / 1000, 0.05); last = t;
      x.clearRect(0, 0, c.width, c.height);
      for (const p of petals) {
        p.y = (p.y + p.v * dt * 2) % 1.05; p.p += dt;
        x.save(); x.translate(p.x * c.width + Math.sin(p.p) * 24, p.y * c.height); x.rotate(p.p);
        x.fillStyle = 'rgba(214,62,92,.45)'; x.beginPath(); x.ellipse(0, 0, p.r, p.r / 2, 0, 0, 7); x.fill(); x.restore();
      }
      id = requestAnimationFrame(draw);
    };
    id = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(id); removeEventListener('resize', size); };
  }, []);
  return <canvas ref={ref} className="petals" aria-hidden="true" />;
}
