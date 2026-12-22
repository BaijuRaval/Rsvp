'use client';
import { useState } from 'react';
import { directions, wedding } from '@/lib/config';

const places = [...new Set(wedding.events.map((e) => e.place))];

export default function Venues() {
  const [place, setPlace] = useState(places[0]);
  return (
    <div className="venues">
      <div className="row" role="group" aria-label="Choose a venue">
        {places.map((p) => <button key={p} type="button" aria-pressed={p === place} onClick={() => setPlace(p)}>{p}</button>)}
      </div>
      <p className="meta">{wedding.events.filter((e) => e.place === place).map((e) => e.name).join(' · ')}</p>
      <iframe title={`Map of ${place}`} src={`https://www.google.com/maps?q=${encodeURIComponent(place)}&output=embed`} loading="lazy" referrerPolicy="no-referrer" />
      <div className="row"><a href={directions(place)} target="_blank" rel="noopener noreferrer">Open in Maps</a></div>
    </div>
  );
}
