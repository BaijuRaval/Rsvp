'use client';
import { useRef, useState } from 'react';
import { wedding } from '@/lib/config';

export default function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const photo = wedding.photos[index];
  const step = (d: number) => setIndex((i) => (i + d + wedding.photos.length) % wedding.photos.length);
  return (
    <>
      <div className="gallery">
        {wedding.photos.map((p, i) => (
          <button key={p.src} className="polaroid rise" aria-label={`${p.caption}, open`} onClick={() => { setIndex(i); dialog.current?.showModal(); }}>
            <img src={p.src} alt="" loading="lazy" /><span>{p.caption}</span>
          </button>
        ))}
      </div>
      <dialog ref={dialog} className="lightbox" aria-label="Photo viewer">
        <img src={photo.src} alt={photo.caption} />
        <p>{photo.caption}</p>
        <div className="row">
          <button onClick={() => step(-1)} aria-label="Previous photo">‹</button>
          <button onClick={() => dialog.current?.close()}>Close</button>
          <button onClick={() => step(1)} aria-label="Next photo">›</button>
        </div>
      </dialog>
    </>
  );
}
