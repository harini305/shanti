'use client';
import { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { practices, img } from '@/data/content';

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Sun position along the arc for t in [0,1] (0 = sunrise on the left, 1 = sunset on the right),
// in the arc box's own pixel space. The arc is half an ellipse sitting on the box's bottom edge.
const sunXY = (t, w, h) => {
  const a = Math.PI * (1 - t);
  return { x: w / 2 + 0.48 * w * Math.cos(a), y: 0.99 * h - 0.94 * h * Math.sin(a) };
};

export default function Practices() {
  const root = useRef(null);
  const arcBox = useRef(null);
  const sun = useRef(null);
  const frames = useRef([]);
  const pos = useRef({ t: practices.items[0].t });
  const [active, setActive] = useState(0);
  const { contextSafe } = useGSAP(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    frames.current.forEach((f, i) => gsap.set(f, { opacity: i === 0 ? 1 : 0 }));
    placeSun();
    if (!reduce) {
      gsap.fromTo('.arc-path', { strokeDashoffset: 1 }, {
        strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut',
        scrollTrigger: { trigger: root.current, start: 'top 70%', once: true },
      });
      gsap.from(sun.current, { scale: 0, opacity: 0, duration: 0.6, ease: 'back.out(2)', delay: 0.9, scrollTrigger: { trigger: root.current, start: 'top 70%', once: true } });
    }
  }, { scope: root });

  const placeSun = () => {
    const box = arcBox.current;
    if (!box || !sun.current) return;
    const w = box.clientWidth;
    const h = box.clientHeight;
    const svg = box.querySelector('svg');
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    box.querySelector('.arc-path').setAttribute('d', `M ${w * 0.02} ${h * 0.99} A ${w * 0.48} ${h * 0.94} 0 0 1 ${w * 0.98} ${h * 0.99}`);
    const { x, y } = sunXY(pos.current.t, w, h);
    gsap.set(sun.current, { x, y, xPercent: -50, yPercent: -50, force3D: true });
  };

  useEffect(() => {
    const ro = new ResizeObserver(placeSun);
    if (arcBox.current) ro.observe(arcBox.current);
    return () => ro.disconnect();
  }, []);

  const select = contextSafe((i) => {
    if (i === active) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const prev = active;
    setActive(i);
    gsap.killTweensOf(pos.current);
    gsap.to(pos.current, { t: practices.items[i].t, duration: reduce ? 0 : 0.8, ease: 'power2.inOut', onUpdate: placeSun });
    gsap.to(frames.current[prev], { opacity: 0, duration: reduce ? 0 : 0.6, ease: 'sine.inOut' });
    gsap.fromTo(frames.current[i], { opacity: 0, scale: reduce ? 1 : 1.04 }, { opacity: 1, scale: 1, duration: reduce ? 0 : 0.8, ease: 'power2.out', force3D: true });
  });

  const fine = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  return (
    <section id="practices" className="screen practices" ref={root} aria-labelledby="pr-title">
      <div className="pr-grid">
        <div className="pr-list">
          <h2 id="pr-title" className="h2" data-reveal>{practices.title[0]}<span className="accent">{practices.title[1]}</span></h2>
          <p className="lead">{practices.line}</p>
          <ul className="pr-rows">
            {practices.items.map((p, i) => (
              <li key={p.key} className={`pr-row${active === i ? ' is-on' : ''}`} onMouseEnter={() => fine() && select(i)}>
                <button
                  type="button"
                  className="pr-head"
                  aria-expanded={active === i}
                  aria-controls={`pr-${p.key}`}
                  onClick={() => select(i)}
                  onFocus={() => select(i)}
                >
                  <span className="pr-time">{p.time}</span>
                  <span className="pr-title">{p.title}</span>
                </button>
                <div className="pr-detail" id={`pr-${p.key}`} role="region" aria-label={p.title}>
                  <div className="pr-detail-inner">
                    <img className="pr-thumb" src={img(p.image).src} alt="" loading="lazy" decoding="async" />
                    <p>{p.detail}</p>
                    {p.prices && (
                      <dl className="spa-prices">
                        {p.prices.map(([m, v]) => <div key={m}><dt>{m}</dt><dd>{v}</dd></div>)}
                      </dl>
                    )}
                    <a className="text-btn" href="#contact" data-topic={p.topic} tabIndex={active === i ? 0 : -1}>Enquire</a>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="pr-stage" aria-hidden="false">
          <div className="arc-box" ref={arcBox} aria-hidden="true">
            <svg className="arc-svg" viewBox="0 0 100 50">
              <path className="arc-path" d="M 2 49.5 A 48 47 0 0 1 98 49.5" pathLength="1" />
            </svg>
            <span className="sun" ref={sun}><span className="sun-glow" /></span>
          </div>
          <div className="pr-frame arch">
            {practices.items.map((p, i) => {
              const im = img(p.image);
              return (
                <img
                  key={p.key}
                  ref={(el) => (frames.current[i] = el)}
                  src={im.src}
                  width={im.w}
                  height={im.h}
                  alt={active === i ? p.alt : ''}
                  loading="lazy"
                  decoding="async"
                />
              );
            })}
            <span className="pr-caption">{practices.items[active].time}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
