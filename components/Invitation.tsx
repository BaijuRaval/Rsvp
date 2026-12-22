'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Couple, Diya, Divider, Ganesha } from './Art';
import Countdown from './Countdown';
import Gallery from './Gallery';
import Music, { type MusicHandle } from './Music';
import Opening from './Opening';
import Petals from './Petals';
import Rsvp from './Rsvp';
import ScratchCard from './ScratchCard';
import { calendar, day, directions, wedding, when } from '@/lib/config';

const Head = ({ kicker, title }: { kicker: string; title: string }) => (
  <header className="reveal"><p className="kicker">{kicker}</p><h2>{title}</h2><Divider /></header>
);

export default function Invitation() {
  const root = useRef<HTMLElement>(null);
  const music = useRef<MusicHandle>(null);
  const [opened, setOpened] = useState(false);
  useEffect(() => {
    document.body.style.overflow = opened ? '' : 'hidden';
    if (!opened || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from('.hero > *:not(.toran)', { opacity: 0, y: 40, duration: 1, stagger: 0.22, delay: 0.3, ease: 'power3.out' });
      gsap.utils.toArray<HTMLElement>('.reveal').forEach((el) =>
        gsap.from(el, { opacity: 0, y: 48, duration: 0.9, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 90%' } }));
          }, root);
    return () => ctx.revert();
  }, [opened]);
  return (
    <>
      <Opening onStart={() => music.current?.play()} onOpen={() => setOpened(true)} />
      <Petals />
      <Music ref={music} />
      <main ref={root} inert={!opened}>
        <section className="hero">
          <img className="arch-top" src="/art/arch.webp" alt="" />
          <Ganesha />
          <p className="hindi" lang="hi">॥ श्री गणेशाय नमः ॥</p>
          <p className="shloka hindi" lang="sa">वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।<br />निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥</p>
          <h1><span>{wedding.groom.name}</span><i>&amp;</i><span>{wedding.bride.name}</span></h1>
          <p>are getting married</p>
          <p className="date">{day(wedding.date)} · {wedding.city}</p>
          <a className="scroll" href="#welcome">Scroll ↓</a>
        </section>
        <section id="welcome">
          <div className="portrait reveal">{wedding.couplePhoto ? <img src={wedding.couplePhoto} alt="The couple" /> : <video src="/video/couple.mp4" poster="/video/couple.jpg" autoPlay muted loop playsInline preload="metadata" aria-label="The couple under floating lanterns" />}</div>
          <div className="diyas reveal"><Diya /><Diya /><Diya /></div>
          <p className="welcome reveal">With happy hearts we invite you to celebrate with us. Your presence and blessings will make these days complete.</p>
        </section>
        <section>
          <Head kicker="Two families, one story" title="The Couple" />
          <div className="couple">
            {[['The Groom', wedding.groom], ['The Bride', wedding.bride]].map(([role, p]) => {
              const person = p as typeof wedding.groom;
              return <article className="card arch reveal" key={role as string}><div className="initial">{person.photo ? <img src={person.photo} alt={person.name} /> : <Couple only={role === 'The Groom' ? 'groom' : 'bride'} />}</div><p className="kicker">{role as string}</p><h3>{person.name}</h3><p>{person.family}</p></article>;
            })}
          </div>
        </section>
        <section><Head kicker="A little surprise" title="Save the Date" /><div className="reveal"><ScratchCard /></div></section>
        <section><Head kicker="Counting down" title="Until we say yes" /><Countdown /></section>
        <section><Head kicker="Captured moments" title="Our Memories" /><Gallery /></section>
        <section><img className="baraat reveal" src="/art/baraat.webp" alt="Painting of a royal wedding procession" /></section>
        <section>
          <Head kicker="Celebrations" title="Wedding Functions" />
          <div className="events">
            {wedding.events.map((e) => (
              <article className="card reveal" key={e.name}>
                <div className="icon" aria-hidden="true">{e.icon}</div>
                <h3>{e.name}</h3>
                <p>{e.text}</p>
                <p className="meta">{when(e.start)}<br />{e.place}</p>
                <div className="row">
                  <a href={directions(e.place)} target="_blank" rel="noopener noreferrer">Directions</a>
                  <a href={calendar(e)} target="_blank" rel="noopener noreferrer">Add to calendar</a>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section><Head kicker="Kindly respond" title="Will you join us?" /><Rsvp /></section>
        <footer className="reveal">
          <Ganesha />
          <p className="hindi" lang="sa">॥ शुभ विवाह ॥</p>
          <h2>{wedding.groom.name} &amp; {wedding.bride.name}</h2>
          <p>Thank you for being part of our celebration.</p>
        </footer>
      </main>
    </>
  );
}
