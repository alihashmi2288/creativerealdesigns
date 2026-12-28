'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode, type RefObject } from 'react';
import { AD, MARKS, WAYS, clamp, drawPost, drawSet, drawTin, inOut, loadArt, makeKit, mix, span, type Brand, type Kit } from './growth-engine';
import { BOARD, FILM, drawFilm } from './growth-film';
import './home-sections.css';
import './growth-services.css';

type Art = { brand: Brand; kit: Kit | null; ready: number };
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const dpr = () => Math.min(2, window.devicePixelRatio || 1);
const vars = (v: Record<string, string>) => v as CSSProperties;

function Say({ title, text, href, link, children }: { title: string; text: string; href: string; link: string; children?: ReactNode }) {
  return (
    <div className="gsay">
      <h3>{title}</h3>
      <p>{text}</p>
      {children}
      <p className="glink"><Link className="txt" href={href}>{link}</Link><span>Quoted per project</span></p>
    </div>
  );
}
const ICONS = {
  grid: 'M3 3h18v18H3zM9 3v18M15 3v18M3 9h18M3 15h18', reel: 'M4 4h16v16H4zM4 9h16M9 4l3 5M14 4l3 5M10.5 12v5l4-2.500z', tag: 'M4 5h5l3-3 3 3h5v16H4zM12 10.500a2 2 0 1 0 .01 0M8 18a4.200 4.200 0 0 1 8 0',
  stack: 'M8 8h12v12H8zM16 8V4H4v12h4', heart: 'M12 20.500C5 15.500 2.500 12 2.500 8.500A5 5 0 0 1 12 6.500 5 5 0 0 1 21.500 8.500C21.500 12 19 15.500 12 20.500z', clock: 'M12 3a9 9 0 1 0 .01 0M12 7.500V12l3 2',
  like: 'M7 10.500V20H3.500v-9.500zM7 11l4-7.500c2.200 0 2.800 1.500 2.300 3.500L12.700 9.500h6a1.800 1.800 0 0 1 1.700 2.200l-1.600 6.800A2 2 0 0 1 16.800 20H7', talk: 'M12 3.500c5 0 9 3.200 9 7.500s-4 7.500-9 7.500c-1 0-2-.1-2.900-.4L4.500 20.500l1-3.800C4 15.300 3 13.300 3 11c0-4.300 4-7.500 9-7.500z', share: 'M13 5l8 6.500-8 6.500v-4c-5 0-8 1.500-10 4.500.5-5 3.500-9 10-9.500z',
  globe: 'M12 3a9 9 0 1 0 .01 0M3.500 9.500h17M3.500 14.500h17M12 3c-5 5-5 13 0 18M12 3c5 5 5 13 0 18', find: 'M10.500 4a6.500 6.500 0 1 0 .01 0M15.500 15.500L21 21', link: 'M10 14a4 4 0 0 0 6 .4l3-3a4 4 0 0 0-5.700-5.700L11.800 7.200M14 10a4 4 0 0 0-6-.4l-3 3a4 4 0 0 0 5.700 5.700l1.500-1.500', dots: 'M5 12h.01M12 12h.01M19 12h.01',
};
function Icon({ name }: { name: keyof typeof ICONS }) {
  return <svg className={`gi gi-${name}`} viewBox="0 0 24 24" aria-hidden="true"><path d={ICONS[name]} /></svg>;
}
/** The brand's name as an account name. */
const handle = (n: string) => n.toLowerCase().normalize('NFKD').replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '') || 'yourname';
function MarkIcon({ mark }: { mark: number }) {
  return <svg viewBox="-50 -50 100 100" aria-hidden="true">{MARKS[mark].d.map(d => <path key={d} d={d} />)}</svg>;
}

/* ---------- 1. Brand identity ---------- */
function BrandPanel({ brand, set, slot, grab }: { brand: Brand; set: (b: Partial<Brand>) => void; slot: RefObject<HTMLDivElement | null>; grab: (e: PointerEvent<HTMLDivElement>) => void }) {
  const dark = brand.way.pop === '#17171c'; // a dark accent needs light text on it
  return (
    <article className="g-brand">
      <Say title="Brand identity" text="Distinctive visual identity systems, typography, color rules, and brand guidelines so your website, apps, and marketing look unmistakably yours." href="/services/brand-identity" link="About brand identity">
        <div className="gtools">
          <label htmlFor="crs-name">Put your own name on this tea shop</label>
          <input id="crs-name" type="text" maxLength={14} autoComplete="off" spellCheck={false} placeholder="Your name" value={brand.name} onChange={e => set({ name: e.target.value })} />
          <fieldset>
            <legend>Color</legend>
            {WAYS.map(w => (
              <label key={w.name} className="gway" style={vars({ '--a': w.tin, '--b': w.pop })}>
                <input type="radio" name="crs-way" checked={w === brand.way} onChange={() => set({ way: w })} /><span>{w.name}</span>
              </label>
            ))}
          </fieldset>
          <fieldset>
            <legend>Mark</legend>
            {MARKS.map((m, i) => (
              <label key={m.name} className="gmark">
                <input type="radio" name="crs-mark" checked={i === brand.mark} onChange={() => set({ mark: i })} /><MarkIcon mark={i} /><span>{m.name}</span>
              </label>
            ))}
          </fieldset>
        </div>
      </Say>
      <div className="gboard">
        <div className="b-mark"><MarkIcon mark={brand.mark} /></div>
        <div className="b-type" aria-hidden="true"><b>Aa</b><span>Fraunces Black</span></div>
        <div className="b-pal" aria-hidden="true"><i style={{ background: brand.way.tin, color: brand.way.text }}>{brand.way.tin}</i><i style={{ background: brand.way.pop, color: dark ? '#ffffff' : undefined }}>{brand.way.pop}</i></div>
        <div className="b-card" aria-hidden="true" style={dark ? vars({ '--pop': brand.way.tin }) : undefined}><MarkIcon mark={brand.mark} /><b>{brand.name || 'Your name'}</b></div>
        <div className="gslot s1" ref={slot} onPointerDown={grab} role="img" aria-label={`A tea tin in the ${brand.name || 'your'} brand. Drag to turn it.`}><canvas /></div>
      </div>
    </article>
  );
}

/* ---------- 2. Social media ---------- */
const DAYS = ['Mon 2', 'Wed 4', 'Fri 6', 'Mon 9', 'Wed 11', 'Fri 13', 'Mon 16', 'Wed 18', 'Fri 20'];
const POSTS = ['cup from above', 'new in this week', 'tin close up', 'mark', 'the tin', 'tea leaves', 'name', 'slow down, have a cup', 'see you Sunday'];
const LIKES = [412, 268, 530, 301, 874, 645, 219, 758, 336];
const KIND: Record<number, 'stack' | 'reel'> = { 2: 'stack', 5: 'reel' };
const REELS = [['New in', 2], ['Brewing', 0], ['Leaves', 5], ['Fridays', 8]] as const;
function Post({ i, second, art, tin }: { i: number; second: boolean; art: Art; tin: boolean | 'bare' }) {
  const el = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!art.kit || !el.current) return;
    const s = Math.round(Math.max(200, el.current.clientWidth) * dpr());
    el.current.width = s; el.current.height = Math.round((s * 4) / 3);
    drawPost(el.current.getContext('2d')!, s, i, second, art.brand, art.kit, tin);
  }, [i, second, art, tin]);
  return <canvas ref={el} />;
}
function SocialPanel({ art, slot, tin }: { art: Art; slot: RefObject<HTMLDivElement | null>; tin: boolean | 'bare' }) {
  const [second, setSecond] = useState<boolean[]>(() => Array(9).fill(false));
  const [posted, setPosted] = useState(0);
  const timer = useRef(0);
  useEffect(() => () => clearInterval(timer.current), []);
  const approve = () => {
    clearInterval(timer.current);
    if (posted) { setPosted(0); return; }
    if (calm()) { setPosted(9); return; }
    setPosted(1);
    timer.current = window.setInterval(() => setPosted(n => { if (n >= 8) clearInterval(timer.current); return Math.min(9, n + 1); }), 210);
  };
  const { brand } = art;
  return (
    <article className="g-social">
      <Say title="Social media marketing" text="Cohesive social media graphics, educational carousels, and consistent monthly publishing that keep your brand active and trustworthy." href="/services/social-media" link="About social media">
        <p className="ghint">You see the whole month before anything goes live. Tap a post to swap it for another version, then approve.</p>
      </Say>
      <div className="gmonth">
        <div className="gprofile">
          <span className="gring"><span className="gface"><MarkIcon mark={brand.mark} /></span></span>
          <div className="gwho">
            <p className="ghandle">{handle(brand.name)}<Icon name="dots" /></p>
            <ul className="gstats"><li><b>{(128 + posted).toLocaleString('en-US')}</b> posts</li><li><b>8,412</b> followers</li><li><b>96</b> following</li></ul>
          </div>
          <div className="gbio"><b>{brand.name || 'Your name'}</b><span>Tea shop</span><p>Loose leaf black tea, blended by hand.<br />Fresh batches every Friday.</p></div>
          <div className="gact">
            <button type="button" onClick={approve}>{posted ? 'Start over' : 'Approve the month'}</button>
            <p role="status">{posted === 0 ? '9 posts are scheduled and wait for your yes' : posted < 9 ? `Publishing ${posted} of 9` : 'All 9 posts are live'}</p>
          </div>
        </div>
        <ul className="gstories" aria-hidden="true">{REELS.map(([n, i]) => <li key={n}><span><Post i={i} second={i !== 2} art={art} tin /></span>{n}</li>)}</ul>
        <div className="gtabs" aria-hidden="true"><span><Icon name="grid" /></span><span><Icon name="reel" /></span><span><Icon name="tag" /></span></div>
        <div className="gfeed">
          {DAYS.map((d, i) => (
            <button type="button" key={d} className={i < posted ? 'live' : undefined} disabled={posted > 0} onClick={() => setSecond(s => s.map((v, n) => (n === i ? !v : v)))} aria-label={`${d}, ${POSTS[i]} post. Show another version`}>
              <span className="gpic"><Post i={i} second={second[i]} art={art} tin={i === 4 ? tin : true} />{i === 4 && <span className="gslot s2" ref={slot as RefObject<HTMLDivElement>} />}{KIND[i] && <Icon name={KIND[i]} />}
                <span className="gday">{i < posted ? <><Icon name="heart" />{LIKES[i]}</> : <><Icon name="clock" />{d}</>}</span></span>
            </button>
          ))}
        </div>
      </div>
    </article>
  );
}

/* ---------- 3. 2D animation ---------- */
const SHAPES = [{ id: 'wide', name: '16:9', use: 'Website' }, { id: 'square', name: '1:1', use: 'Feed' }, { id: 'tall', name: '9:16', use: 'Stories' }];
function FilmPanel({ art, slot, landed, tin }: { art: Art; slot: RefObject<HTMLDivElement | null>; landed: boolean; tin: boolean | 'bare' }) {
  const [shape, setShape] = useState('wide');
  const [on, setOn] = useState(false);
  const [now, setNow] = useState(0);
  const el = useRef<HTMLCanvasElement>(null);
  const t = useRef(0);
  const seen = useRef(false);
  const latest = useRef({ ...art, tin });
  const paint = useCallback(() => {
    const c = el.current, { kit, brand, tin: there } = latest.current;
    if (!c || !kit) return;
    const w = Math.round(c.clientWidth * dpr()), h = Math.round(c.clientHeight * dpr());
    if (!w || !h) return;
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    drawFilm(c.getContext('2d')!, w, h, t.current, brand, kit, there);
  }, []);
  useEffect(() => { latest.current = { ...art, tin }; paint(); }, [art, tin, paint]);
  useEffect(() => { const ro = new ResizeObserver(paint); if (el.current) ro.observe(el.current); return () => ro.disconnect(); }, [paint]);
  const seek = useCallback((v: number) => { t.current = v; setNow(v); paint(); }, [paint]);
  useEffect(() => {
    if (!on) return;
    let id = 0, last = performance.now();
    const tick = (n: number) => {
      const v = Math.min(FILM, t.current + (n - last) / 1000); last = n;
      seek(v);
      if (v >= FILM) setOn(false); else id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [on, seek]);
  useEffect(() => {
    if (!landed || seen.current) return;
    seen.current = true;
    if (calm()) { seek(FILM); return; }
    const id = window.setTimeout(() => setOn(true), 350);
    return () => clearTimeout(id);
  }, [landed, seek]);
  const play = () => { if (on) { setOn(false); return; } if (t.current >= FILM) seek(0); setOn(true); };
  return (
    <article className="g-film">
      <div className="gscreen" data-shape={shape}>
        <canvas ref={el} role="img" aria-label={`Seven second logo reveal: the tin opens, tea leaves fly out and gather into the ${MARKS[art.brand.mark].name.toLowerCase()} mark, and a sweep of light turns it into metal foil beside the name`} />
        <div className="gslot s3" ref={slot} />
      </div>
      <div className="gdeck">
        <button type="button" className="gplay" onClick={play}>{on ? 'Pause' : now >= FILM ? 'Replay' : 'Play'}</button>
        <div className="gline">
          <div className="gthumbs">{BOARD.map(f => <Thumb key={f.name} t={f.t} name={f.name} art={art} here={now >= f.t - 0.01} go={() => { setOn(false); seek(f.t); }} />)}</div>
          <input type="range" min={0} max={FILM} step={0.01} value={now} onChange={e => { setOn(false); seek(+e.target.value); }} aria-label="Position in the film" aria-valuetext={`${now.toFixed(1)} of 7 seconds`} style={vars({ '--p': `${(now / FILM) * 100}%` })} />
        </div>
        <fieldset className="gshapes">
          <legend>Cut for</legend>
          {SHAPES.map(s => <label key={s.id}><input type="radio" name="crs-shape" checked={s.id === shape} onChange={() => setShape(s.id)} /><span><b>{s.use}</b> {s.name}</span></label>)}
        </fieldset>
      </div>
      <Say title="2D animation and motion" text="Clean 2D explainer animations and crisp logo reveals that explain your product in seconds across websites, decks, and social channels." href="/services/2d-animation" link="About 2D animation" />
    </article>
  );
}
function Thumb({ t, name, art, here, go }: { t: number; name: string; art: Art; here: boolean; go: () => void }) {
  const el = useRef<HTMLCanvasElement>(null);
  useEffect(() => { if (art.kit && el.current) drawFilm(el.current.getContext('2d')!, 288, 162, t, art.brand, art.kit); }, [t, art]);
  return <button type="button" className={here ? 'here' : undefined} onClick={go}><canvas ref={el} width={288} height={162} /><span>{name}</span></button>;
}

/* ---------- 4. Paid ads ---------- */
const TERMS = [
  { q: 'buy loose leaf tea', spend: 120, got: 12 },
  { q: 'free tea samples', spend: 85, got: 0 },
  { q: 'tea gift box delivery', spend: 90, got: 10 },
  { q: 'how to remove tea stains', spend: 70, got: 0 },
  { q: 'wholesale tea supplier', spend: 60, got: 5 },
  { q: 'tea plantation jobs', spend: 55, got: 0 },
];
function AdsPanel({ art, slot, here }: { art: Art; slot: RefObject<HTMLDivElement | null>; here: boolean }) {
  const [off, setOff] = useState<boolean[]>(() => TERMS.map(() => false));
  const [look, setLook] = useState(0); // the search shown in the example result
  const [liked, setLiked] = useState(false);
  const { brand } = art, shot = useRef<HTMLCanvasElement>(null), name = brand.name || 'Your name';
  useEffect(() => {
    const c = shot.current; if (!art.kit || !c) return;
    const paint = () => { const s = Math.round(c.clientWidth * dpr()); if (!s) return; c.width = c.height = s; drawSet(c.getContext('2d')!, s, s, art.kit!, art.brand, here ? false : 'bare', AD); };
    const ro = new ResizeObserver(paint); ro.observe(c); return () => ro.disconnect();
  }, [art, here]);
  const spend = TERMS.reduce((s, x, i) => s + (off[i] ? 0 : x.spend), 0), got = TERMS.reduce((s, x, i) => s + (off[i] ? 0 : x.got), 0);
  const cost = got ? spend / got : 0;
  const shown = useCount(cost);
  const waste = TERMS.filter((x, i) => !x.got && !off[i]).length, lost = TERMS.some((x, i) => x.got && off[i]);
  const flip = (i: number) => { setOff(o => o.map((v, n) => (n === i ? !v : v))); setLook(i); };
  return (
    <article className="g-ads">
      <Say title="Paid ads on Google and Meta" text="Targeted Google Search and Meta ad campaigns structured to turn your website and landing pages into steady, trackable client inquiries." href="/services/paid-ads" link="About paid ads">
        <p className="ghint">One Google Ads account in our portfolio brought 49.7K conversions at $9.47 each.</p>
      </Say>
      <div className="gad">
        <div className="gtop"><span className="gface"><MarkIcon mark={brand.mark} /></span><p><b>{name}</b><span>Sponsored <Icon name="globe" /></span></p><Icon name="dots" /></div>
        <p className="gcopy">Our new evening blend is in. Malt, dark honey and a little orange peel, packed by hand this week. Order today and drink it on Friday.</p>
        <div className="gshot"><canvas className="gset" ref={shot} /><div className="gslot s4" ref={slot}><canvas /></div></div>
        <div className="gcta"><p><span>{handle(brand.name)}.example</span><b>Good tea, by Friday</b><span>Free delivery on your first tin</span></p><span className="gbuy">Shop now</span></div>
        <p className="gcount" aria-hidden="true"><i><Icon name="like" /></i><i><Icon name="heart" /></i><span>{liked ? 'You and 1,204 others' : '1,204'}</span><span>86 comments</span><span>31 shares</span></p>
        <div className="gdo"><button type="button" aria-pressed={liked} onClick={() => setLiked(v => !v)}><Icon name="like" />Like</button><span><Icon name="talk" />Comment</span><span><Icon name="share" />Share</span></div>
      </div>
      <div className="gterms">
        <div className="gcost"><p><b>${shown.toFixed(2)}</b> for each inquiry</p><p role="status">{waste ? `${['', 'One search', 'Two searches', 'Three searches'][waste]} below cost${waste === 1 ? 's' : ''} money and bring${waste === 1 ? 's' : ''} no one. Switch ${waste === 1 ? 'it' : 'them'} off.` : lost ? 'The waste is gone, but one of your good searches is off too.' : 'Same 27 inquiries, $210 less spent.'}</p></div>
        <div className="gtable">
          <p className="ghead" aria-hidden="true"><span>Search keyword</span><span>Cost</span><span>Inquiries</span><span>Cost each</span></p>
          <ul>
            {TERMS.map((x, i) => (
              <li key={x.q} className={[off[i] && 'off', !x.got && 'waste', look === i && 'look'].filter(Boolean).join(' ') || undefined} onPointerEnter={() => setLook(i)}>
                <label>
                  <input type="checkbox" role="switch" checked={!off[i]} onFocus={() => setLook(i)} onChange={() => flip(i)} />
                  <span className="gq">{x.q}<small>{off[i] ? 'Paused' : x.got ? 'Eligible' : 'Eligible, no inquiries'}</small></span>
                  <span className="gn" data-l="Cost">${x.spend}.00</span>
                  <span className="gn" data-l="Inquiries">{x.got}</span>
                  <span className="gn" data-l="Cost each">{x.got ? `$${(x.spend / x.got).toFixed(2)}` : 'None'}</span>
                </label>
              </li>
            ))}
          </ul>
          <p className="ghead gsum"><span>Total</span><span>${spend}.00</span><span>{got}</span><span>{got ? `$${cost.toFixed(2)}` : 'None'}</span></p>
        </div>
        <div className={off[look] ? 'gserp off' : 'gserp'} aria-hidden="true">
          <p className="gsearch"><Icon name="find" />{TERMS[look].q}</p>
          <div className="gresult">
            <b>Sponsored</b>
            <p className="gsite"><span className="gface"><MarkIcon mark={brand.mark} /></span><span>{name}<small>https://www.{handle(brand.name)}.example › tea</small></span></p>
            <p className="gtitle">Loose Leaf Tea Online | {name} | Delivered by Friday</p>
            <p>Small-batch black tea, blended and packed by hand. Free delivery on your first tin. Order before noon and it ships today.</p>
          </div>
          <p className="gnone">Your ad stays out of this search now, so it costs you nothing.</p>
        </div>
        <p className="gfine">Example figures for the tea shop.</p>
      </div>
    </article>
  );
}
function useCount(to: number) {
  const [v, setV] = useState(to);
  const from = useRef(to);
  useEffect(() => {
    const a = from.current;
    if (a === to) return;
    let id = 0; const t0 = performance.now(), len = calm() ? 1 : 500;
    const tick = (n: number) => { const k = clamp((n - t0) / len), x = mix(a, to, 1 - (1 - k) ** 3); from.current = x; setV(x); if (k < 1) id = requestAnimationFrame(tick); };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [to]);
  return v;
}

/* ---------- The section, and the tin that travels through it ---------- */
export default function GrowthServices() {
  const [brand, setBrand] = useState<Brand>({ name: 'Dusk Tea', way: WAYS[0], mark: 0 });
  const [art, setArt] = useState<Art>({ brand, kit: null, ready: 0 });
  const [near, setNear] = useState(false);
  const [landed, setLanded] = useState(false); // the tin has reached the film
  const [feed, setFeed] = useState<boolean | 'bare'>('bare'); // what the middle post shows: no tin yet, room for it, or its own
  const [stage, setStage] = useState<boolean | 'bare'>('bare'); // the same for the first shot of the film
  const [sold, setSold] = useState(false); // the tin has reached the ad
  const root = useRef<HTMLElement>(null);
  const flyer = useRef<HTMLCanvasElement>(null);
  const s1 = useRef<HTMLDivElement>(null), s2 = useRef<HTMLDivElement>(null), s3 = useRef<HTMLDivElement>(null), s4 = useRef<HTMLDivElement>(null);
  const slots = useMemo(() => [s1, s2, s3, s4], []);
  const live = useRef({ brand, kit: null as Kit | null, spin: 0, speed: 0, from: 0, t0: 0, dirty: true, drag: false });

  // Nothing is drawn until the section is close to the screen. Updates can arrive in groups, so only the newest one counts
  useEffect(() => {
    const el = root.current; if (!el) return;
    const io = new IntersectionObserver(es => { if (es[es.length - 1].isIntersecting) { io.disconnect(); loadArt().then(() => setNear(true), () => {}); } }, { rootMargin: '900px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // The tin updates at once; the posts, film and ad follow a moment later
  useEffect(() => {
    if (!near) return;
    const L = live.current;
    L.kit = makeKit(brand, L.kit, L.brand.way === brand.way); L.brand = brand; L.dirty = true;
    const kit = L.kit;
    const id = window.setTimeout(() => setArt(a => ({ brand, kit, ready: a.ready + 1 })), 90);
    return () => clearTimeout(id);
  }, [brand, near]);

  const change = useCallback((b: Partial<Brand>) => {
    setBrand(old => ({ ...old, ...b }));
    if (b.name === undefined && !calm()) { const L = live.current; L.from = -Math.PI * 2; L.t0 = performance.now(); L.speed = 0; L.spin = 0; }
  }, []);

  useEffect(() => {
    const sec = root.current, cv = flyer.current;
    if (!near || !sec || !cv) return;
    const L = live.current, c = cv.getContext('2d')!;
    const still = calm();
    sec.classList.toggle('still', still);
    let at: { x: number; y: number; h: number }[] = [], top = 0, big = 0, last = '';
    const drawStill = () => {
      for (const s of [s1, s4]) {
        const k = s.current?.querySelector('canvas'); if (!k || !L.kit) continue;
        const h = s.current!.clientHeight, d = dpr(); k.width = h * 1.3 * d; k.height = h * 1.3 * d;
        drawTin(k.getContext('2d')!, L.kit, L.brand, { x: k.width / 2, y: k.height / 2, h: h * d, shadow: s === s1 ? 1 : 0, rot: L.spin });
      }
    };
    const measure = () => {
      const r = sec.getBoundingClientRect(); top = r.top + window.scrollY;
      at = slots.map(s => { const b = s.current!.getBoundingClientRect(); return { x: b.left - r.left + b.width / 2, y: b.top - r.top + b.height / 2, h: b.height }; });
      const size = Math.ceil(Math.max(...at.map(a => a.h)) * 1.3);
      if (size !== big) { big = size; cv.width = cv.height = Math.round(size * dpr()); cv.style.width = cv.style.height = `${size}px`; }
      L.dirty = true;
    };
    if (L.t0 === 0) { L.from = -Math.PI * 2.5; L.t0 = Infinity; } // the opening turn waits until the tin is seen
    let id = 0, on = false, was = 0;
    const frame = (now: number) => {
      if (!on) return;
      id = requestAnimationFrame(frame);
      const beat = Math.min(4, (now - was) / 16.7); was = now; // time since the last frame, so the spin settles equally fast on every screen
      if (!L.kit) return;
      if (still) { if (L.dirty || L.speed) { L.spin += L.speed; L.speed = Math.abs(L.speed) > 0.002 ? L.speed * 0.95 : 0; drawStill(); L.dirty = false; } return; }
      const vh = window.innerHeight, v = window.scrollY + vh / 2 - top;
      if (L.t0 === Infinity && v > at[0].y - vh * 0.6) L.t0 = now;
      const kick = L.t0 === Infinity ? L.from : L.from * (1 - (1 - (1 - clamp((now - L.t0) / 1300)) ** 4));
      if (!L.drag) { L.spin += L.speed * beat; L.speed *= 0.95 ** beat; if (Math.abs(L.speed) < 0.012) { L.speed = 0; const home = Math.round(L.spin / (Math.PI * 2)) * Math.PI * 2; L.spin += (home - L.spin) * (1 - 0.92 ** beat); if (Math.abs(home - L.spin) < 0.002) L.spin = 0; } }
      // Which leg of the trip are we on?
      let k = 0, p = 0;
      for (let i = 0; i < 3; i++) {
        let a = at[i].y + vh * 0.3, b = at[i + 1].y - vh * 0.16; if (b - a < vh * 0.3) { const m = (at[i].y + at[i + 1].y) / 2; a = m - vh * 0.15; b = m + vh * 0.15; }
        const q = span(v, a, b); if (q > 0) { k = i; p = q; }
      }
      const A = at[k], B = at[k + 1], narrow = window.innerWidth <= 1000, e = inOut(p), arc = narrow ? 0 : Math.sin(p * Math.PI);
      // On one-column screens the tin would cross the text, so it changes places while both spots are out of sight
      const q = narrow ? (p > 0.5 ? 1 : 0) : e, there = k === 1 && (narrow ? p > 0.5 : p === 1), gone = k === 2 && (narrow ? p <= 0.5 : p === 0);
      let h = mix(A.h, B.h, q);
      const show = there || gone ? 0 : 1, x = mix(A.x, B.x, q), y = mix(A.y, B.y, narrow ? q : mix(p, e, 0.6 + 0.4 * span(p, 0.7, 0.95)));
      if (k === 2 && !narrow) h *= mix(0.2, 1, 1 - (1 - span(p, 0, 0.2)) ** 3);
      setLanded(there || k === 2); setStage(there || k === 2 ? true : k === 1 && p > 0.95 ? false : 'bare'); setFeed(k === 2 || (k === 1 && p > (narrow ? 0.5 : 0)) ? true : k === 1 || p > 0.95 ? false : 'bare'); setSold(k === 2 && p > 0.95);
      const rot = L.spin + kick + e * Math.PI * 2 * (k % 2 ? -1 : 1), lean = arc * (k % 2 ? 0.3 : -0.3);
      const sh = k ? 0 : 1 - span(p, 0, 0.3), key = `${rot.toFixed(3)}|${sh.toFixed(2)}`; // the photos bring their own shadow
      cv.style.opacity = String(show);
      cv.style.transform = `translate(${x - big / 2}px,${y - big / 2}px) rotate(${lean}rad) scale(${h / (big / 1.3)})`;
      if (show && (L.dirty || key !== last)) {
        const s = cv.width; c.clearRect(0, 0, s, s);
        drawTin(c, L.kit, L.brand, { x: s / 2, y: s / 2, h: s / 1.3, rot, shadow: sh });
        last = key; L.dirty = false;
      }
    };
    const ro = new ResizeObserver(measure); ro.observe(sec); slots.forEach(s => s.current && ro.observe(s.current)); ro.observe(document.body);
    const io = new IntersectionObserver(es => { const before = on; on = es[es.length - 1].isIntersecting; if (on && !before) { measure(); id = requestAnimationFrame(frame); } else if (!on) cancelAnimationFrame(id); }, { rootMargin: '200px 0px' });
    io.observe(sec); measure();
    if (still) { setLanded(true); setFeed(true); setStage(true); setSold(true); }
    return () => { on = false; cancelAnimationFrame(id); ro.disconnect(); io.disconnect(); };
  }, [near, slots]);

  const grab = useCallback((e: PointerEvent<HTMLDivElement>) => {
    const L = live.current, el = e.currentTarget, R = el.clientHeight / 2.74; let x = e.clientX;
    el.setPointerCapture(e.pointerId); L.drag = true; L.speed = 0;
    const move = (m: globalThis.PointerEvent) => { const d = (m.clientX - x) / R; x = m.clientX; L.spin += d; L.speed = clamp(d, -0.35, 0.35); L.dirty = true; };
    const end = () => { L.drag = false; el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', end); el.removeEventListener('pointercancel', end); };
    el.addEventListener('pointermove', move); el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
  }, []);

  const w = brand.way;
  return (
    <section className="crs crs-growth" ref={root} aria-labelledby="crs-growth-title" style={vars({ '--tin': w.tin, '--on': w.on, '--pop': w.pop, '--ground': w.ground, '--onn': w.text })}>
      <div className="wrap head">
        <div>
          <span className="mono-label text-coral-ink mb-2.5 block">Growth services</span>
          <h2 id="crs-growth-title">Keep growing once you go live</h2>
        </div>
        <p>When your site or app is live, we can bring it traffic and keep your brand consistent everywhere else. Design a brand here and follow it through all four services.</p>
      </div>
      <BrandPanel brand={brand} set={change} slot={s1} grab={grab} />
      <SocialPanel art={art} slot={s2} tin={feed} />
      <FilmPanel art={art} slot={s3} landed={landed} tin={stage} />
      <AdsPanel art={art} slot={s4} here={sold} />
      <canvas className="gfly" ref={flyer} aria-hidden="true" />
    </section>
  );
}
