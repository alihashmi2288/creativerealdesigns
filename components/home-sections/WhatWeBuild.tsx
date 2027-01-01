'use client';

import Link from 'next/link';
import { Pause, Play } from 'lucide-react';
import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import './home-sections.css';

const A = '/home-sections'; // public/home-sections
const vars = (v: Record<string, string | number>) => v as CSSProperties;
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function Say({ title, text, price, href, link }: { title: string; text: string; price: string; href: string; link: string }) {
  return (
    <div className="say">
      <h3>{title}</h3>
      <p>{text}</p>
      <p className="from">From {price}</p>
      <Link className="txt" href={href}>{link}</Link>
    </div>
  );
}

/* 1. A film of a site that leans towards the pointer */
function CustomWebsites({ price }: { price: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const held = useRef(false); // the visitor pressed pause, so scrolling back must not restart it
  const [playing, setPlaying] = useState(false);
  const toggle = () => {
    const v = video.current;
    if (!v) return;
    held.current = !v.paused;
    if (v.paused) v.play().catch(() => {}); else v.pause();
  };
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (calm()) return; // stays on the poster until the visitor presses play
    // Updates can arrive in groups, so only the newest one counts
    const io = new IntersectionObserver(es => { if (es[es.length - 1].isIntersecting && !held.current) v.play().catch(() => {}); else v.pause(); });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  const lean = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    video.current?.style.setProperty('--tx', String((e.clientX - r.left) / r.width - 0.5));
    video.current?.style.setProperty('--ty', String(0.5 - (e.clientY - r.top) / r.height));
  };
  return (
    <article className="c-web" onPointerMove={lean}>
      <Say title="Custom websites" text="Hand-coded sites built around your brand so pages open in under a second with zero monthly builder fees." price={price} href="/services/websites" link="About custom websites" />
      <button type="button" className="hold" onClick={toggle} aria-label={playing ? 'Pause the film' : 'Play the film'}>
        {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
      </button>
      <div className="film">
        <video ref={video} src={`${A}/tall-d.mp4`} poster={`${A}/tall.webp`} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} muted loop playsInline preload="none" width={1200} height={750} aria-label="A burger bar website: press the burger and the headline squashes with it" />
      </div>
    </article>
  );
}

/* 2. A store page the visitor edits */
const GROUNDS = [
  { name: 'Mist', bg: '#e8edeb', ink: '#19332c' },
  { name: 'Coral', bg: '#ffad9b', ink: '#17171c' },
  { name: 'Pine', bg: '#003c33', ink: '#ffffff' },
];
function EasyEditing({ price }: { price: string }) {
  const [headline, setHeadline] = useState('Small house. Big weekends.');
  const [button, setButton] = useState('Build yours');
  const [ground, setGround] = useState(0);
  const g = GROUNDS[ground];
  return (
    <article className="c-cms">
      <Say title="WordPress, Shopify & Wix" text="Custom-branded stores and business sites your team can edit easily, delivered with short walkthrough videos." price={price} href="/services/websites" link="About stores and CMS sites" />
      <div className="cms">
        <div className="page" style={vars({ '--pc': g.bg, '--pi': g.ink })}>
          <p>{headline || 'Your headline'}</p>
          <span><b>{button || 'Button'}</b></span>
          <img src={`${A}/camper.webp`} alt="Yellow two-person camper trailer" width={930} height={590} loading="lazy" />
        </div>
        <div className="edit">
          <label htmlFor="crs-headline">Headline</label>
          <input id="crs-headline" type="text" maxLength={38} autoComplete="off" value={headline} onChange={e => setHeadline(e.target.value)} />
          <label htmlFor="crs-button">Button</label>
          <input id="crs-button" type="text" maxLength={18} autoComplete="off" value={button} onChange={e => setButton(e.target.value)} />
          <fieldset>
            <legend>Background</legend>
            {GROUNDS.map((x, i) => (
              <label key={x.name} className="sw" style={vars({ '--c': x.bg })}>
                <input type="radio" name="crs-ground" checked={i === ground} onChange={() => setGround(i)} />
                <span>{x.name}</span>
              </label>
            ))}
          </fieldset>
        </div>
      </div>
    </article>
  );
}

/* 3. A phone prototype to tap through */
const DOGS = ['Biscuit', 'Honey', 'Radar', 'Pip'];
const DAYS = ['Tuesday', 'Wednesday', 'Friday'];
function AppPrototype({ price }: { price: string }) {
  const [dog, setDog] = useState<number | null>(null);
  const [day, setDay] = useState<string | null>(null);
  const screen = useRef<HTMLDivElement>(null);
  const tapped = useRef(false);
  const step = dog === null ? 0 : day === null ? 1 : 2;
  useEffect(() => { // keep keyboard users inside the phone when its screen changes
    if (tapped.current) screen.current?.querySelector('button')?.focus({ preventScroll: true });
  }, [step]);
  const tap = (fn: () => void) => () => { tapped.current = true; fn(); };
  const home = tap(() => { setDog(null); setDay(null); });
  const pic = (i: number, c?: string) => <img className={c} src={`${A}/dog${i + 1}.webp`} alt="" width={290} height={380} loading="lazy" />;
  return (
    <article className="c-app">
      <Say title="iOS & Android apps" text="Clickable phone prototypes before code, followed by full engineering and App Store and Google Play launch." price={price} href="/services/mobile-apps" link="About mobile apps" />
      <div className="phone">
        <div className="screen app" ref={screen}>
          {dog === null && (
            <>
              <h4>Who&apos;s coming to play?</h4>
              <div className="dogs">{DOGS.map((d, i) => <button type="button" key={d} onClick={tap(() => setDog(i))}><span>{d}</span>{pic(i)}</button>)}</div>
            </>
          )}
          {dog !== null && day === null && (
            <>
              <button type="button" className="back" onClick={home}>Back</button>
              <h4>Which day for {DOGS[dog]}?</h4>
              <div className="days">{DAYS.map(d => <button type="button" key={d} onClick={tap(() => setDay(d))}>{d}<span>Book</span></button>)}</div>
              {pic(dog, 'solo')}
            </>
          )}
          {dog !== null && day !== null && (
            <>
              <div className="push" role="status"><b>Muckabout</b>{DOGS[dog]} is booked for {day}.</div>
              <h4 className="low">See you {day}, {DOGS[dog]}.</h4>
              <button type="button" className="back" onClick={home}>Book another dog</button>
              {pic(dog, 'solo')}
            </>
          )}
        </div>
      </div>
    </article>
  );
}

/* 4. A search result that climbs to the top */
const PLACES = ['Google', 'ChatGPT', 'Copilot'];
const BARS = [[46, 80], [58, 70], [38, 86], [52, 64]];
function SearchClimb({ price }: { price: string }) {
  const [place, setPlace] = useState(0);
  const [rank, setRank] = useState(4); // 4 is last, 0 is first
  const list = useRef<HTMLOListElement>(null);
  const timers = useRef<number[]>([]);
  const climb = useCallback(() => {
    timers.current.forEach(clearTimeout);
    if (calm()) { setRank(0); return; }
    setRank(4);
    timers.current = [3, 2, 1, 0].map((r, n) => window.setTimeout(() => setRank(r), 700 + n * 620));
  }, []);
  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const io = new IntersectionObserver(es => { if (es[es.length - 1].isIntersecting) { io.disconnect(); climb(); } }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); timers.current.forEach(clearTimeout); };
  }, [climb]);
  const thumb = <img src={`${A}/odile.webp`} alt="" width={1280} height={800} loading="lazy" />;
  return (
    <article className="c-seo">
      <Say title="SEO & AI search" text="Google Search, local maps, and AI citation optimization so buyers find you on Google, ChatGPT, and Copilot." price={price} href="/services/seo" link="About SEO and AI search" />
      <div className="serp">
        <div className="tabs" role="group" aria-label="Where people search">
          {PLACES.map((p, i) => <button type="button" key={p} aria-pressed={i === place} onClick={() => { setPlace(i); if (i === 0) climb(); }}>{p}</button>)}
        </div>
        <p className="q">wedding florist near me</p>
        <ol className="rank" ref={list} hidden={place !== 0}>
          {BARS.map(([a, b], i) => (
            <li key={i} style={vars({ '--i': i >= rank ? i + 1 : i })}><i /><div><b style={{ width: `${a}%` }} /><b style={{ width: `${b}%` }} /></div></li>
          ))}
          <li className="us" style={vars({ '--i': rank })}>{thumb}<div><strong>Odile Verran</strong><span>Wedding and weekly florist</span></div></li>
        </ol>
        <div className="ans" hidden={place === 0}>
          <p>For wedding flowers nearby, look at <mark>Odile Verran</mark>, a florist who does weddings and weekly bunches, cut the same morning.</p>
          <p className="src">{thumb}Source: Odile Verran, weddings page</p>
        </div>
        <p className="tiny">An illustration using one of our studio concepts.</p>
      </div>
    </article>
  );
}

export type ServicePrices = { websites: string; cms: string; apps: string; seo: string };
const PKR: ServicePrices = { websites: 'PKR 45,000', cms: 'PKR 45,000', apps: 'PKR 105,000', seo: 'PKR 52,000' };

/** Pass `prices` already formatted in the visitor's currency. Without it, PKR is shown. */
export default function WhatWeBuild({ prices = PKR }: { prices?: ServicePrices }) {
  return (
    <section className="crs crs-services" aria-labelledby="crs-services-title">
      <div className="wrap head">
        <div>
          <span className="mono-label text-coral-ink mb-2.5 block">Core services</span>
          <h2 id="crs-services-title">What we build</h2>
        </div>
        <p>Everything you need to win customers online. These are working samples, so go ahead and use them.</p>
      </div>
      <div className="quilt">
        <CustomWebsites price={prices.websites} />
        <EasyEditing price={prices.cms} />
        <AppPrototype price={prices.apps} />
        <SearchClimb price={prices.seo} />
      </div>
    </section>
  );
}
