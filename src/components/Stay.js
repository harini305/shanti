'use client';
import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { stay, img } from '@/data/content';
import Lightbox from './Lightbox';

gsap.registerPlugin(useGSAP);

const photo = (key, n, thumb) => img(`gallery/${key}-${n}${thumb ? '-t' : ''}`);

export default function Stay() {
  const root = useRef(null);
  const [tab, setTab] = useState(0);
  const [more, setMore] = useState(false);
  const [lb, setLb] = useState(null);
  const tabs = useRef([]);
  const { contextSafe } = useGSAP({ scope: root });

  const cat = stay.gallery[tab];
  // lightbox order: the six tiles first, then the rest of the category
  const allFor = (c) => {
    const rest = Array.from({ length: c.count }, (_, k) => k + 1).filter((k) => !c.order.includes(k));
    return [...c.order, ...rest].map((k) => {
      const p = photo(c.key, k);
      return { src: p.src, w: p.w, h: p.h, alt: `${c.label} at Shanti Boutique Retreat, photo ${k}` };
    });
  };

  const change = contextSafe((i) => {
    if (i === tab) return;
    setTab(i);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    requestAnimationFrame(() => {
      // clip-path mosaic: each tile opens from its own centre, in a diagonal wave
      gsap.fromTo('.tile', { clipPath: 'inset(50% 50% 50% 50% round 8px)' }, {
        clipPath: 'inset(0% 0% 0% 0% round 8px)', duration: 0.7, ease: 'power3.out',
        stagger: { grid: [2, 3], from: 'start', amount: 0.35 },
      });
    });
  });

  const onTabKey = (e, i) => {
    const n = stay.gallery.length;
    let j = null;
    if (e.key === 'ArrowRight') j = (i + 1) % n;
    if (e.key === 'ArrowLeft') j = (i - 1 + n) % n;
    if (e.key === 'Home') j = 0;
    if (e.key === 'End') j = n - 1;
    if (j != null) { e.preventDefault(); change(j); tabs.current[j]?.focus(); }
  };

  const toggleMore = contextSafe((open) => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setMore(open);
    if (reduce) return;
    requestAnimationFrame(() => gsap.fromTo(open ? '.stay-more' : '.stay-main', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out', clearProps: 'transform' }));
  });

  return (
    <section id="stay" className="screen stay" ref={root} aria-labelledby="stay-title">
      <div className="stay-grid">
        <div className="stay-panel">
          <h2 id="stay-title" className="h2" data-reveal>accommodation</h2>
          <div className="copy-stack">
            <div className={`stay-main${more ? ' is-off' : ''}`} inert={more}>
              <p className="lead">{stay.lead}</p>
              <ul className="chips">
                {stay.chips.map((c) => <li key={c}>{c}</li>)}
              </ul>
              <button type="button" className="text-btn" onClick={() => toggleMore(true)} aria-expanded={more}>all features &amp; services</button>
              <div className="arch stay-photo">
                <img src={img('gallery/rooms-9-t').src} alt="The open-air tropical rain shower in a Shanti room" loading="lazy" decoding="async" />
              </div>
            </div>
            <div className={`stay-more${more ? '' : ' is-off'}`} inert={!more}>
              <div className="lists">
                {stay.lists.map((l) => (
                  <div key={l.title}>
                    <h3 className="mini-title">{l.title}</h3>
                    <ul>{l.items.map((x) => <li key={x}>{x}</li>)}</ul>
                  </div>
                ))}
              </div>
              <button type="button" className="text-btn" onClick={() => toggleMore(false)} aria-expanded={more}>back to the rooms</button>
            </div>
          </div>
          <a className="btn btn-clay" href="#contact" data-topic="Stay">book your stay</a>
        </div>

        <div className="gallery">
          <div className="tabs" role="tablist" aria-label="Gallery">
            {stay.gallery.map((g, i) => (
              <button
                key={g.key}
                ref={(el) => (tabs.current[i] = el)}
                type="button"
                role="tab"
                id={`gt-${g.key}`}
                aria-selected={tab === i}
                aria-controls="gallery-panel"
                tabIndex={tab === i ? 0 : -1}
                onClick={() => change(i)}
                onKeyDown={(e) => onTabKey(e, i)}
              >
                {g.label}
              </button>
            ))}
          </div>
          <div className="tiles" id="gallery-panel" role="tabpanel" aria-labelledby={`gt-${cat.key}`}>
            {cat.order.map((k, j) => {
              const p = photo(cat.key, k, true);
              return (
                <button key={`${cat.key}-${k}`} type="button" className="tile" onClick={() => setLb(j)} aria-label={`Open ${cat.label} photo ${j + 1} of ${cat.count}`}>
                  <img src={p.src} width={p.w} height={p.h} alt="" loading="lazy" decoding="async" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
      {lb != null && <Lightbox items={allFor(cat)} start={lb} onClose={() => setLb(null)} label={`${cat.label} photos`} />}
    </section>
  );
}
