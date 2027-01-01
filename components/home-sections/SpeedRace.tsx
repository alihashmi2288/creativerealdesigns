'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { SPEED_BENCHMARK } from '@/lib/speedMetrics';
import './home-sections.css';

const { fastLoadSeconds: OURS, slowLoadSeconds: SLOW, targetScore } = SPEED_BENCHMARK; // seconds
const LEAVERS = [13, 4, 18, 7, 1, 15, 10, 6, 19, 2, 12]; // 11 of 20 people, in the order they walk away
const leavesAt = (person: number) => { const n = LEAVERS.indexOf(person); return n < 0 ? Infinity : 1.9 + n * 0.13; };

/* An unbranded page for the slow phone, so no real client's site is shown as slow */
function PlainPage() {
  const bar = (x: number, y: number, w: number, h: number, fill: string, r = h / 2) => <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} />;
  const dark = '#93939f', mid = '#c9c7c1', pale = '#eeece7';
  return (
    <svg viewBox="0 0 268 560" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <rect width="268" height="560" fill="#fff" />
      {bar(18, 28, 78, 12, dark)}{bar(228, 26, 22, 3, dark)}{bar(228, 33, 22, 3, dark)}{bar(228, 40, 22, 3, dark)}
      <rect y="62" width="268" height="172" fill={pale} />
      <circle cx="196" cy="112" r="15" fill={mid} />
      <path d="M0 234v-34l66-62 58 54 34-30 110 72z" fill={mid} />
      {bar(18, 258, 206, 14, dark)}{bar(18, 280, 142, 14, dark)}
      {bar(18, 310, 232, 7, mid)}{bar(18, 324, 220, 7, mid)}{bar(18, 338, 164, 7, mid)}
      {bar(18, 364, 112, 34, dark, 6)}
      {[18, 140].map(x => <g key={x}>{bar(x, 426, 110, 78, pale, 6)}{bar(x, 514, 84, 7, mid)}{bar(x, 528, 58, 7, mid)}</g>)}
    </svg>
  );
}
function Phone({ shown, children }: { shown: boolean; children: ReactNode }) {
  return (
    <div className="phone"><div className="screen">
      <div className="site" style={{ visibility: shown ? 'visible' : 'hidden' }}>{children}</div>
      {!shown && <span className="spin" />}
    </div></div>
  );
}
function Crowd({ gone }: { gone: (i: number) => boolean }) {
  return <div className="crowd" aria-hidden="true">{Array.from({ length: 20 }, (_, i) => <i key={i} className={gone(i) ? 'gone' : undefined}><b /></i>)}</div>;
}

export default function SpeedRace() {
  // Starts finished, so the server-rendered page reads correctly before any script runs.
  const [t, setT] = useState<number>(SLOW);
  const race = useRef<HTMLDivElement>(null);
  const raf = useRef(0);
  const run = useCallback(() => {
    cancelAnimationFrame(raf.current);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setT(SLOW); return; }
    const t0 = performance.now();
    const tick = (now: number) => {
      const s = Math.min(SLOW, Math.max(0, (now - t0) / 1000));
      setT(Math.floor(s * 20 + 0.001) / 20); // 20 updates a second is plenty
      if (s < SLOW) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  }, []);
  useEffect(() => {
    const el = race.current;
    if (!el) return;
    // Updates can arrive in groups, so only the newest one counts
    const io = new IntersectionObserver(es => { if (es[es.length - 1].isIntersecting) { io.disconnect(); run(); } }, { threshold: 0.45 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf.current); };
  }, [run]);

  return (
    <section className="crs crs-speed" aria-labelledby="crs-speed-title">
      <div className="wrap">
        <div className="head">
          <h2 id="crs-speed-title">Slow websites lose half your mobile visitors before they read a word.</h2>
          <p>Most customers check your business on their phone first. When a page takes more than three seconds to open, they tap back and call a competitor.</p>
        </div>
        <div className="race" ref={race}>
          <div className="lane">
            <Phone shown={t >= OURS}><img src="/home-sections/salwa-m.webp" alt="" width={494} height={1070} loading="lazy" /></Phone>
            <div className="tell"><h3>Creative Realm website</h3><p className="clock">{Math.min(t, OURS).toFixed(1)} s</p><Crowd gone={() => false} /><p className="end">Ready in under a second. Visitors see your services right away.</p></div>
          </div>
          <div className="lane slow">
            <Phone shown={t >= SLOW}><PlainPage /></Phone>
            <div className="tell"><h3>Typical slow website</h3><p className="clock">{t.toFixed(1)} s</p><Crowd gone={i => t >= leavesAt(i)} /><p className="end">Over half of visitors leave. Most are gone by the 3 second mark.</p></div>
          </div>
        </div>
        <div className="foot">
          <button type="button" className="btn" onClick={run}>Replay speed test</button>
          <p>Simulated on an everyday mobile connection.</p>
          <dl><div><dt>out of 100 on Google</dt><dd>{targetScore}</dd></div><div><dt>faster than templates</dt><dd>{Math.round(SLOW / OURS)} times</dd></div></dl>
        </div>
      </div>
    </section>
  );
}
