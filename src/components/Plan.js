'use client';
import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { plan, img } from '@/data/content';

gsap.registerPlugin(useGSAP);

export default function Plan() {
  const root = useRef(null);
  const [tab, setTab] = useState(0);
  const [open, setOpen] = useState(0);
  const [allDist, setAllDist] = useState(false);
  const tabs = useRef([]);
  const { contextSafe } = useGSAP({ scope: root });

  const fade = contextSafe((sel) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    requestAnimationFrame(() => gsap.fromTo(sel, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out', stagger: 0.04, clearProps: 'transform' }));
  });

  const changeTab = (i) => { setTab(i); setOpen(0); fade('.faq-item'); };
  const onTabKey = (e, i) => {
    const n = plan.faq.length;
    let j = null;
    if (e.key === 'ArrowRight') j = (i + 1) % n;
    if (e.key === 'ArrowLeft') j = (i - 1 + n) % n;
    if (j != null) { e.preventDefault(); changeTab(j); tabs.current[j]?.focus(); }
  };

  const group = plan.faq[tab];

  return (
    <section id="plan" className="screen plan" ref={root} aria-labelledby="plan-title">
      <div className="plan-grid">
        <div className="plan-panel">
          <h2 id="plan-title" className="h2" data-reveal>plan your <span className="accent">visit</span></h2>
          <p className="lead">{plan.location}</p>
          <div className="copy-stack plan-stack">
            <div className={`plan-map${allDist ? ' is-off' : ''}`} inert={allDist}>
              <iframe
                title="Map showing Shanti Boutique Retreat in Sudimara, Tabanan"
                src="https://maps.google.com/maps?q=Shanti%20Boutique%20Retreat%2C%20Jl.%20Yeh%20Gangga%20III%2C%20Sudimara%2C%20Tabanan%2C%20Bali&z=13&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <table className="dist">
                <caption className="sr-only">Travel times from Shanti</caption>
                <tbody>
                  {plan.distances.slice(0, 4).map(([p, m, k]) => (
                    <tr key={p}><th scope="row">{p}</th><td>{m}</td><td>{k}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className={`plan-dist${allDist ? '' : ' is-off'}`} inert={!allDist}>
              <table className="dist dist-all">
                <caption className="sr-only">All travel times from Shanti</caption>
                <tbody>
                  {plan.distances.map(([p, m, k]) => (
                    <tr key={p}><th scope="row">{p}</th><td>{m}</td><td>{k}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <button type="button" className="text-btn" aria-expanded={allDist} onClick={() => { setAllDist((v) => !v); fade(allDist ? '.plan-map' : '.dist-all tr'); }}>
            {allDist ? 'back to the map' : 'all travel times'}
          </button>
        </div>

        <div className="faq">
          <div className="tabs" role="tablist" aria-label="Questions">
            {plan.faq.map((g, i) => (
              <button
                key={g.key}
                ref={(el) => (tabs.current[i] = el)}
                type="button"
                role="tab"
                id={`ft-${g.key}`}
                aria-selected={tab === i}
                aria-controls="faq-panel"
                tabIndex={tab === i ? 0 : -1}
                onClick={() => changeTab(i)}
                onKeyDown={(e) => onTabKey(e, i)}
              >
                {g.label}
              </button>
            ))}
          </div>
          <div className="faq-list" id="faq-panel" role="tabpanel" aria-labelledby={`ft-${group.key}`}>
            {group.items.map(([q, a], i) => (
              <div className={`faq-item${open === i ? ' is-open' : ''}`} key={q}>
                <h3>
                  <button type="button" aria-expanded={open === i} aria-controls={`fa-${group.key}-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
                    <span>{q}</span>
                    <span className="plus" aria-hidden="true" />
                  </button>
                </h3>
                <div className="faq-a" id={`fa-${group.key}-${i}`} role="region" aria-label={q}>
                  <div><p>{a}</p></div>
                </div>
              </div>
            ))}
          </div>
          <div className="faq-photo">
            <img src={img('gallery/nature-4').src} alt="The black-sand shore of Yeh Gangga Beach at dusk" loading="lazy" decoding="async" />
            <a className="btn btn-linen" href="#contact" data-topic="General question">ask us anything</a>
          </div>
        </div>
      </div>
    </section>
  );
}
