'use client';
import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { immersions, img } from '@/data/content';
import FlipCard from './FlipCard';
import Lightbox from './Lightbox';

gsap.registerPlugin(useGSAP);

const schedule = [img('schedule/desktop'), img('schedule/mobile')];

export default function Immersions() {
  const root = useRef(null);
  const [occ, setOcc] = useState('single');
  const [showSchedule, setShowSchedule] = useState(false);
  const { contextSafe } = useGSAP({ scope: root });

  const switchOcc = contextSafe((next) => {
    if (next === occ) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setOcc(next); return; }
    gsap.to('.price-num', {
      opacity: 0, y: -8, duration: 0.18, ease: 'power2.in', stagger: 0.04,
      onComplete: () => {
        setOcc(next);
        gsap.fromTo('.price-num', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out', stagger: 0.05 });
      },
    });
  });

  return (
    <section id="immersions" className="screen immersions" ref={root} aria-labelledby="imm-title">
      <div className="imm-grid">
        <div className="imm-intro">
          <div className="imm-head">
            <h2 id="imm-title" className="h2" data-reveal>immersions</h2>
            <p className="lead">{immersions.intro}</p>
          </div>

          <div className="seg" role="group" aria-label="Show prices for">
            <button type="button" aria-pressed={occ === 'single'} onClick={() => switchOcc('single')}>per person</button>
            <button type="button" aria-pressed={occ === 'double'} onClick={() => switchOcc('double')}>double occupancy</button>
          </div>

          <div>
            <h3 className="mini-title">every immersion includes</h3>
            <ul className="checks">
              {immersions.included.map((i) => <li key={i}>{i}</li>)}
            </ul>
          </div>
          <div className="imm-foot">
            <p className="small">{immersions.note}</p>
            <div className="imm-actions">
              <a className="btn btn-clay" href="#contact" data-topic="Immersion 1 – 3 days">plan my immersion</a>
              <button type="button" className="text-btn" onClick={() => setShowSchedule(true)}>see the weekly schedule</button>
            </div>
          </div>
        </div>

        <div className="imm-cards">
          <div className="pkg-row">
            {immersions.packages.map((p) => {
              const im = img(p.image);
              return (
                <FlipCard
                  key={p.key}
                  className="pkg"
                  label={`${p.name}, ${p.days}`}
                  front={
                    <>
                      <img src={im.src} width={im.w} height={im.h} alt={p.alt} loading="lazy" decoding="async" />
                      <div className="pkg-front-copy">
                        <h3 className="h3">{p.days}</h3>
                        <p className="pkg-price">
                          <span className="price-num">{occ === 'single' ? p.single : p.double}</span>
                          <span className="price-unit">million IDR {occ === 'single' ? 'per person' : 'double occupancy'}</span>
                        </p>
                      </div>
                    </>
                  }
                  back={
                    <>
                      <span className="pkg-name">{p.name}</span>
                      <h3 className="h3">{p.days}{p.nights ? `, ${p.nights}` : ''}</h3>
                      <dl className="pkg-prices">
                        <div><dt>per person</dt><dd>{p.single} million IDR</dd></div>
                        <div><dt>double occupancy</dt><dd>{p.double} million IDR</dd></div>
                      </dl>
                      <p className="small">Begins on any day you choose, with airport pick-up, daily practices, a Balinese massage and a cleansing ceremony with Toekik.</p>
                      <a className="btn btn-clay" href="#contact" data-topic={p.topic}>enquire</a>
                    </>
                  }
                />
              );
            })}
          </div>
          <div className="extra-row">
            {immersions.extras.map((x) => {
              const im = img(x.image);
              return (
                <FlipCard
                  key={x.key}
                  className="extra"
                  label={x.title}
                  front={
                    <>
                      <img src={im.src} width={im.w} height={im.h} alt={x.alt} loading="lazy" decoding="async" />
                      <h3 className="h3 extra-title">{x.title}</h3>
                    </>
                  }
                  back={
                    <>
                      <h3 className="h3">{x.title}</h3>
                      <p>{x.text}</p>
                      <a className="btn btn-linen" href="#contact" data-topic={x.topic}>{x.cta}</a>
                    </>
                  }
                />
              );
            })}
          </div>
        </div>
      </div>

      {showSchedule && (
        <Lightbox
          items={[{ src: schedule[0].src, alt: 'Shanti weekly schedule with class times and prices', w: schedule[0].w, h: schedule[0].h, mobile: schedule[1].src }]}
          start={0}
          onClose={() => setShowSchedule(false)}
          label="Weekly schedule"
        />
      )}
    </section>
  );
}
