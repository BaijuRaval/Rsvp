'use client';
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';

// Original soft melody made in the browser, so no music licence is needed.
const NOTES = [293.66, 329.63, 369.99, 440, 493.88, 440, 369.99, 329.63, 293.66, 369.99, 440, 587.33, 493.88, 440, 369.99, 329.63];
export type MusicHandle = { play: () => void };

const Music = forwardRef<MusicHandle>(function Music(_, ref) {
  const audio = useRef<{ ctx: AudioContext; timer: ReturnType<typeof setInterval> } | null>(null);
  const [on, setOn] = useState(false);
  const stop = () => { if (audio.current) { clearInterval(audio.current.timer); audio.current.ctx.close(); audio.current = null; } setOn(false); };
  const play = () => {
    if (audio.current) return;
    const ctx = new AudioContext();
    let i = 0;
    const tone = (f: number, len: number, vol: number) => {
      const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
      o.type = 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.05); g.gain.exponentialRampToValueAtTime(0.001, t + len);
      o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + len);
    };
    const tick = () => { tone(NOTES[i % NOTES.length], 1.4, 0.09); if (i % 4 === 0) tone(146.83, 2.6, 0.05); i++; };
    tick();
    audio.current = { ctx, timer: setInterval(tick, 620) };
    setOn(true);
  };
  useImperativeHandle(ref, () => ({ play }));
  useEffect(() => () => stop(), []);
  return (
    <button className="music" aria-pressed={on} aria-label={on ? 'Stop music' : 'Play music'} onClick={on ? stop : play}>
      {on ? '❚❚' : '♫'}
    </button>
  );
});
export default Music;
