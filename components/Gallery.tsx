'use client';
import { useRef, useState } from 'react';
import { Couple, Diya, Ganesha } from './Art';
import { wedding } from '@/lib/config';

const Photo = ({ i }: { i: number }) => wedding.photos[i]
  ? <img src={wedding.photos[i]} alt={`Memory ${i + 1}`} />
  : <span className={`placeholder p${i % 3}`}>{[<Couple />, <Ganesha />, <Diya />, <Couple only="bride" />, <img src="/art/mandap.webp" alt="Wedding mandap" />, <Couple only="groom" />][i % 6]}<em>{['Together', 'Blessings', 'Light', 'The bride', 'Mandap', 'The groom'][i % 6]}</em></span>;

export default function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const step = (d: number) => setIndex((i) => (i + d + wedding.photos.length) % wedding.photos.length);
  return (
    <>
      <div className="gallery">
        {wedding.photos.map((_, i) => (
          <button key={i} className="frame reveal" aria-label={wedding.photos[i] ? `Open photo ${i + 1}` : `${['Together', 'Blessings', 'Light', 'The bride', 'Mandap', 'The groom'][i % 6]}, open`} onClick={() => { setIndex(i); dialog.current?.showModal(); }}><Photo i={i} /></button>
        ))}
      </div>
      <dialog ref={dialog} className="lightbox" aria-label="Photo viewer">
        <div className="frame"><Photo i={index} /></div>
        <div className="row">
          <button onClick={() => step(-1)} aria-label="Previous photo">‹</button>
          <button onClick={() => dialog.current?.close()}>Close</button>
          <button onClick={() => step(1)} aria-label="Next photo">›</button>
        </div>
      </dialog>
    </>
  );
}
