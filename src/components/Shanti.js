'use client';
import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { shanti, img } from '@/data/content';
import FlipCard from './FlipCard';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Pic = ({ name, alt, className, sizes }) => {
  const im = img(name);
  return <img className={className} src={im.src} width={im.w} height={im.h} alt={alt} loading="lazy" decoding="async" sizes={sizes} />;
};

export default function Shanti() {
  const root = useRef(null);
  const [story, setStory] = useState(false);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference) and (min-width: 900px)', () => {
      gsap.to('.arch-small', { y: -14, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.to('.arch-trio', { y: 10, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    return () => mm.revert();
  }, { scope: root });

  const toggle = (open) => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const out = root.current.querySelector(open ? '.copy-default' : '.copy-story');
    const inn = root.current.querySelector(open ? '.copy-story' : '.copy-default');
    if (reduce) { setStory(open); return; }
    gsap.to(out, {
      opacity: 0, y: -10, duration: 0.25, ease: 'power2.in',
      onComplete: () => {
        setStory(open);
        gsap.fromTo(inn, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out', clearProps: 'transform' });
        requestAnimationFrame(() => inn.querySelector('button')?.focus({ preventScroll: true }));
      },
    });
  };

  return (
    <section id="shanti" className="screen shanti" ref={root} aria-labelledby="shanti-title">
      <div className="shanti-grid">
        <div className="shanti-collage" data-reveal>
          <div className="arch arch-big"><Pic name="shanti/shannon" alt="Shannon Divall, founder of Shanti Boutique Retreat, at golden hour" /></div>
          <div className="arch arch-small"><Pic name="shanti/shala-roof" alt="The curved bamboo roof of the Yoga Shala among the palms" /></div>
          <div className="arch-trio" aria-hidden="true">
            <span className="arch"><Pic name="shanti/staff" alt="" /></span>
            <span className="arch"><Pic name="practices/cacao" alt="" /></span>
            <span className="arch"><Pic name="practices/walk" alt="" /></span>
          </div>
        </div>

        <div className="shanti-text">
          <h2 id="shanti-title" className="h2" data-reveal>
            {shanti.title[0]}<span className="accent">{shanti.title[1]}</span>
          </h2>

          <div className="copy-stack">
            <div className={`copy-default${story ? " is-off" : ""}`} inert={story}>
              <p className="lead">{shanti.intro}</p>
              <blockquote className="quote">
                <p>“{shanti.quote}”</p>
                <footer>{shanti.founder}</footer>
              </blockquote>
              <p className="muted">{shanti.community}</p>
              <button type="button" className="text-btn" onClick={() => toggle(true)} aria-expanded={story}>Read Shannon’s story</button>
            </div>
            <div className={`copy-story${story ? "" : " is-off"}`} inert={!story}>
              {shanti.story.map((s) => <p key={s}>{s}</p>)}
              <button type="button" className="text-btn" onClick={() => toggle(false)} aria-expanded={story}>Close the story</button>
            </div>
          </div>

          <div className="people">
            {shanti.people.map((p) => {
              const im = img(p.image);
              return (
                <FlipCard
                  key={p.name}
                  className="person"
                  label={`${p.name}, ${p.role}`}
                  front={
                    <>
                      <img src={im.src} width={im.w} height={im.h} alt={`${p.name}, ${p.role} at Shanti`} loading="lazy" decoding="async" />
                      <span className="person-tag"><strong>{p.name}</strong><span>{p.role}</span></span>
                    </>
                  }
                  back={
                    <>
                      <strong className="person-name">{p.name}</strong>
                      <p>{p.bio}</p>
                      <a href="#contact" data-topic={p.topic} className="text-btn">Practise with {p.name}</a>
                    </>
                  }
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
