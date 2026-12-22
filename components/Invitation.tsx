'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Couple, Diya, Ganesha } from './Art';
import Countdown from './Countdown';
import { Corners, EventArt, Lantern, Ornament } from './Decor';
import Gallery from './Gallery';
import Music, { type MusicHandle } from './Music';
import Opening from './Opening';
import Rsvp from './Rsvp';
import ScratchCard from './ScratchCard';
import Venues from './Venues';
import { calendar, clock, date, day, directions, wedding } from '@/lib/config';

const Head = ({ kicker, title, text }: { kicker: string; title: string; text?: string }) => (
  <header className="head"><Ornament /><p className="kicker">{kicker}</p><h2>{title}</h2>{text && <p className="lead">{text}</p>}</header>
);

export default function Invitation() {
  const root = useRef<HTMLElement>(null);
  const music = useRef<MusicHandle>(null);
  const [opened, setOpened] = useState(false);
  useEffect(() => {
    document.body.style.overflow = opened ? '' : 'hidden';
    if (!opened || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    // Movement only, never opacity: text is always fully readable.
    const ctx = gsap.context(() => {
      gsap.from('.hero .names > *', { y: 34, duration: 1, stagger: 0.15, ease: 'power3.out' });
      gsap.from('.hero .altar', { scale: 0.86, duration: 1.6, ease: 'power2.out' });
      gsap.utils.toArray<HTMLElement>('.rise').forEach((el) =>
        gsap.from(el, { y: 60, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 95%' } }));
    }, root);
    const refresh = setTimeout(() => ScrollTrigger.refresh(), 1200);
    return () => { clearTimeout(refresh); ctx.revert(); };
  }, [opened]);
  const { groom, bride } = wedding;
  return (
    <>
      <Opening onStart={() => music.current?.play()} onOpen={() => setOpened(true)} />
      <Music ref={music} />
      <main ref={root} inert={!opened}>
        <section className="hero">
          <img className="arch-top" src="/art/arch.webp" alt="" />
          <Lantern className="left" /><Lantern className="right" />
          <div className="names">
            <p className="hindi" lang="hi">॥ श्री गणेशाय नमः ॥</p>
            <h1><span>{groom.name}</span><i>&amp;</i><span>{bride.name}</span></h1>
            <p className="caps">are getting married</p>
            <p className="date">{day(wedding.date)} · {wedding.city}</p>
          </div>
          <div className="altar">
            <Ganesha />
            <div className="diyas"><Diya /><Diya /></div>
          </div>
          <a className="scroll" href="#welcome">Scroll ↓</a>
        </section>

        <section id="welcome" className="blush">
          <Ornament />
          <p className="shloka hindi" lang="sa">वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।<br />निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥</p>
          <p className="welcome rise">With immense happiness we invite you to celebrate with us. Your presence and blessings will make these days complete.</p>
          <div className="portrait rise"><video src="/video/couple.mp4" poster="/video/couple.jpg" autoPlay muted loop playsInline preload="metadata" aria-label="The couple under floating lanterns" /></div>
        </section>

        <section className="blush">
          <div className="panel ivory">
            <Corners />
            <Head kicker="Getting to know us" title="Meet the Couple" text="Two hearts, one beautiful journey together." />
            <p className="tag">{wedding.hashtag}</p>
            <div className="couple">
              {([['The Groom', groom, 'groom'], ['The Bride', bride, 'bride']] as const).map(([role, p, who]) => (
                <article className="person rise" key={who}>
                  <div className="niche">{p.photo ? <img src={p.photo} alt={p.name} /> : <Couple only={who} />}</div>
                  <p className="caps gold">{role}</p><h3>{p.name}</h3><p>{p.family}</p>
                </article>
              ))}
            </div>
            <p className="quote">“{wedding.quote}”</p>
          </div>
        </section>

        <section className="peach">
          <Corners />
          <Head kicker="A little surprise" title="Save the Date" text="Scratch the golden card to see the day our forever begins." />
          <div className="rise"><ScratchCard /></div>
        </section>

        <section className="mint">
          <Head kicker="Counting down" title="To our new beginning" />
          <Countdown />
        </section>

        <section className="pattern">
          <Head kicker="Captured moments" title="Photo Memories" />
          <Gallery />
        </section>

        <section className="ivory"><img className="baraat rise" src="/art/baraat.webp" alt="Painting of a royal wedding procession" loading="lazy" /></section>

        <section className="ivory">
          <Head kicker="Celebrations" title="Wedding Functions" text="We would love to see you at each one." />
          <div className="events">
            {wedding.events.map((e, i) => (
              <article className={`panel event tone${i % 5} rise`} key={e.name}>
                <Corners />
                <div className="niche wide"><EventArt name={e.name} /></div>
                <p className="caps gold">Wedding event · {String(i + 1).padStart(2, '0')}</p>
                <h3>{e.name}</h3>
                <p>{e.text}</p>
                <ul>
                  <li><b aria-hidden="true">📅</b>{date(e.start)}</li>
                  <li><b aria-hidden="true">🕒</b>{clock(e.start)}</li>
                  <li><b aria-hidden="true">📍</b>{e.place}</li>
                </ul>
                <a className="btn solid" href={directions(e.place)} target="_blank" rel="noopener noreferrer">Get Directions</a>
                <a className="btn" href={calendar(e)} target="_blank" rel="noopener noreferrer">Add to Calendar</a>
              </article>
            ))}
          </div>
        </section>

        <section className="blush">
          <Head kicker="Kindly respond" title="Will you be joining us?" text="We would love to know if you will celebrate with us." />
          <Rsvp />
        </section>

        <section className="peach">
          <Head kicker="Find your way" title="Our Venues" />
          <Venues />
        </section>

        <section className="ivory closing"><Ornament /><p className="quote">“Two souls, one heart, one beautiful journey.”</p></section>

        <footer>
          <Ganesha />
          <p className="script">{groom.name} &amp; {bride.name}</p>
          <p>Thank you for being part of our celebration.</p>
          <p>{day(wedding.date)} · {wedding.city}</p>
          <div className="diyas"><Diya /><Diya /><Diya /></div>
        </footer>
      </main>
    </>
  );
}
