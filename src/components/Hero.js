'use client';
import { useRef, useState, useCallback, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { hero, img } from '@/data/content';

gsap.registerPlugin(useGSAP);

// One primary transition: a "tide" wave reveal. The incoming photo washes in behind a soft,
// rolling wave edge (like the tide on Yeh Gangga's black sand). Only the direction changes per
// slide: sunrise rises from below, the shala and rooms sweep in from the sides, sunset sinks
// from above. Index = slide entering.
const DIRS = ['up', 'right', 'left', 'down'];
const AMP = 0.045; // wave height, as a fraction of the frame
const STEPS = 40;
const wave = (p, dir) => {
  const edge = p * (1 + 2 * AMP) - AMP; // fully hidden at p=0, fully covered at p=1
  const pts = [];
  for (let i = 0; i <= STEPS; i += 1) {
    const t = i / STEPS;
    const w = (edge + AMP * Math.sin(t * Math.PI * 3 + p * Math.PI * 2.5)) * 100;
    const along = (t * 100).toFixed(2);
    if (dir === 'up') pts.push(`${along}% ${(100 - w).toFixed(2)}%`);
    else if (dir === 'down') pts.push(`${(100 - t * 100).toFixed(2)}% ${w.toFixed(2)}%`);
    else if (dir === 'right') pts.push(`${w.toFixed(2)}% ${along}%`);
    else pts.push(`${(100 - w).toFixed(2)}% ${(100 - t * 100).toFixed(2)}%`);
  }
  if (dir === 'up') pts.push('100% 100%', '0% 100%');
  else if (dir === 'down') pts.push('0% 0%', '100% 0%');
  else if (dir === 'right') pts.push('0% 100%', '0% 0%');
  else pts.push('100% 0%', '100% 100%');
  return `polygon(${pts.join(', ')})`;
};
const TIDE = { dur: 1.8, ease: 'sine.inOut', clip: wave };

const HOLD = 6.5;

export default function Hero() {
  const root = useRef(null);
  const frames = useRef([]);
  const zooms = useRef([]);
  const state = useRef({ cur: 0, busy: false, call: null, kb: [] });
  const [active, setActive] = useState(0);
  // Slides after the first are requested only once the page has finished loading.
  const [loadRest, setLoadRest] = useState(false);
  useEffect(() => {
    if (document.readyState === 'complete') { setLoadRest(true); return undefined; }
    const on = () => setLoadRest(true);
    window.addEventListener('load', on, { once: true });
    return () => window.removeEventListener('load', on);
  }, []);

  const kenBurns = (i, from = 1) => {
    const s = state.current;
    s.kb[i]?.kill();
    gsap.set(zooms.current[i], { scale: from, force3D: true });
    s.kb[i] = gsap.to(zooms.current[i], { scale: 1.035, duration: 9, ease: 'sine.inOut', force3D: true });
  };

  const go = useCallback((next) => {
    const s = state.current;
    if (s.busy || next === s.cur) return;
    s.busy = true;
    s.call?.kill();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const prev = frames.current[s.cur];
    const el = frames.current[next];
    const at = DIRS[next % DIRS.length];
    setActive(next);

    gsap.set(prev, { zIndex: 1 });
    gsap.set(el, { zIndex: 2, opacity: reduce ? 0 : 1, clipPath: reduce ? 'none' : TIDE.clip(0, at) });

    const done = () => {
      gsap.set(prev, { opacity: 0, zIndex: 0, clipPath: 'none' });
      s.kb[s.cur]?.kill();
      gsap.set(zooms.current[s.cur], { scale: 1 });
      s.cur = next;
      s.busy = false;
      s.call = gsap.delayedCall(HOLD, () => go((s.cur + 1) % hero.slides.length));
    };

    if (reduce) {
      gsap.to(el, { opacity: 1, duration: 0.8, ease: 'sine.inOut', onComplete: done });
      return;
    }
    const img = el.querySelector('img');
    const ready = img && img.decode ? img.decode().catch(() => {}) : Promise.resolve();
    ready.then(() => {
      kenBurns(next, 1);
      const proxy = { p: 0 };
      gsap.to(proxy, {
        p: 1,
        duration: TIDE.dur,
        ease: TIDE.ease,
        onUpdate: () => { el.style.clipPath = TIDE.clip(proxy.p, at); },
        onComplete: () => { el.style.clipPath = 'none'; done(); },
      });
    });
  }, []);

  useGSAP(() => {
    const s = state.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    frames.current.forEach((f, i) => gsap.set(f, { opacity: i === 0 ? 1 : 0, zIndex: i === 0 ? 1 : 0 }));
    if (!reduce) {
      kenBurns(0, 1);
      gsap.from('.hero-line', { yPercent: 110, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.12, delay: 0.15 });
      gsap.from('.hero-sub, .hero-ctas, .hero-bar', { y: 18, opacity: 0, duration: 0.8, ease: 'power2.out', stagger: 0.1, delay: 0.55 });
    }
    s.call = gsap.delayedCall(HOLD, () => go(1));
    return () => { s.call?.kill(); s.kb.forEach((t) => t?.kill()); };
  }, { scope: root });

  return (
    <section id="home" className="hero" ref={root} aria-label="Shanti Boutique Retreat">
      <div className="hero-stage" aria-hidden="true">
        {hero.slides.map((s, i) => {
          const im = img(s.image);
          return (
            <div className="hero-frame" key={s.key} ref={(el) => (frames.current[i] = el)}>
              <div className="hero-zoom" ref={(el) => (zooms.current[i] = el)}>
                {(i === 0 || loadRest) && (
                  <img
                    src={im.src}
                    srcSet={`${img(s.image + '-m').src} 960w, ${im.src} ${im.w}w`}
                    sizes="100vw"
                    width={im.w}
                    height={im.h}
                    alt=""
                    fetchPriority={i === 0 ? 'high' : 'low'}
                    decoding="async"
                  />
                )}
              </div>
            </div>
          );
        })}
        <div className="hero-shade" />
      </div>

      <div className="hero-copy">
        <h1 className="hero-title">
          {hero.title.map((w, i) => (
            <span className="hero-mask" key={w}>
              <span className={`hero-line${i === 1 ? ' accent' : ''}`}>{w}</span>
            </span>
          ))}
        </h1>
        <p className="hero-sub">{hero.line}</p>
        <div className="hero-ctas">
          <a className="btn btn-clay" href="#immersions">Explore immersions</a>
          <a className="btn btn-ghost" href="#contact" data-topic="Stay">Book your stay</a>
        </div>
      </div>

      <div className="hero-bar">
        <ul className="hero-facts">
          {hero.facts.map((f) => <li key={f}>{f}</li>)}
        </ul>
        <div className="hero-dots" role="group" aria-label="Choose a view">
          {hero.slides.map((s, i) => (
            <button
              key={s.key}
              type="button"
              className={`hero-dot${active === i ? ' is-on' : ''}`}
              aria-label={`Show ${s.label}: ${s.alt}`}
              aria-pressed={active === i}
              onClick={() => go(i)}
            >
              <span className="hero-dot-label">{s.label}</span>
              <span className="hero-dot-track"><span className="hero-dot-fill" /></span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
