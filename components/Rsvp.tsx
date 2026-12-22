'use client';
import { useState, type FormEvent } from 'react';
import { wedding } from '@/lib/config';

export default function Rsvp() {
  const [coming, setComing] = useState(true);
  const [guests, setGuests] = useState(1);
  const [chosen, setChosen] = useState<string[]>([]);
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const all = chosen.length === wedding.events.length;
  const [status, setStatus] = useState('');
  const toggle = (n: string) => setChosen((c) => (c.includes(n) ? c.filter((x) => x !== n) : [...c, n]));
  const send = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setStatus('Please enter your name.');
    if (coming && !chosen.length) return setStatus('Please choose at least one function.');
    const text = coming ? `${name.trim()} will attend: ${chosen.join(', ')} (${guests} guest${guests > 1 ? 's' : ''}).` : `${name.trim()} cannot attend.`;
    const full = mobile ? `${text} Mobile: ${mobile}` : text;
    if (!wedding.whatsapp) return setStatus(`Demo only, nothing was sent. ${full}`);
    window.open(`https://wa.me/${wedding.whatsapp}?text=${encodeURIComponent(full)}`, '_blank', 'noopener');
    setStatus('WhatsApp opened. Press send there to confirm.');
  };
  return (
    <form className="panel ivory rsvp" onSubmit={send} noValidate>
      <div className="row" role="group" aria-label="Will you join us?">
        <button type="button" aria-pressed={coming} onClick={() => setComing(true)}>Joyfully yes</button>
        <button type="button" aria-pressed={!coming} onClick={() => setComing(false)}>Sorry, no</button>
      </div>
      {coming && (
        <>
          <fieldset>
            <legend>Which celebrations will you join?</legend>
            <label className="chip"><input type="checkbox" checked={all} onChange={() => setChosen(all ? [] : wedding.events.map((e) => e.name))} />All events</label>
            {wedding.events.map((e) => <label key={e.name} className="chip"><input type="checkbox" checked={chosen.includes(e.name)} onChange={() => toggle(e.name)} />{e.name}</label>)}
          </fieldset>
          <div className="row stepper">
            <span>Guests</span>
            <button type="button" aria-label="One guest fewer" disabled={guests === 1} onClick={() => setGuests(guests - 1)}>−</button>
            <output>{guests}</output>
            <button type="button" aria-label="One guest more" disabled={guests === 10} onClick={() => setGuests(guests + 1)}>+</button>
          </div>
        </>
      )}
      <label className="field">Your name<input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>
      <label className="field">Mobile number (optional)<input type="tel" inputMode="tel" value={mobile} onChange={(e) => setMobile(e.target.value.replace(/[^\d+ ]/g, '').slice(0, 16))} autoComplete="tel" placeholder="+91" /></label>
      <button className="primary" type="submit">Send RSVP</button>
      <p role="status">{status}</p>
    </form>
  );
}
