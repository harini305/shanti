'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { brand } from '@/data/content';
import Icon from './Icon';

gsap.registerPlugin(ScrollTrigger);

// Global motion: [data-reveal] fade-ups with a failsafe, reload-to-top, and the
// "at footer" / "past hero" flags that hide the header and the WhatsApp button.
export default function Motion() {
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    if (!window.location.hash) window.scrollTo(0, 0);

    const html = document.documentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const els = gsap.utils.toArray('[data-reveal]');
    let failsafe;
    if (!reduce) {
      gsap.set(els, { opacity: 0, y: 18 });
      ScrollTrigger.batch(els, {
        start: 'top 92%',
        once: true,
        onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', stagger: 0.08, overwrite: true }),
      });
      // Failsafe: anything still hidden that is on screen after 2s is shown.
      failsafe = setTimeout(() => {
        els.forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.top < window.innerHeight && r.bottom > 0 && Number(gsap.getProperty(el, 'opacity')) < 1) gsap.to(el, { opacity: 1, y: 0, duration: 0.3 });
        });
      }, 2000);
    }

    const footer = document.querySelector('.site-footer');
    const hero = document.getElementById('home');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.target === footer) html.classList.toggle('at-footer', e.isIntersecting);
        if (e.target === hero) html.classList.toggle('past-hero', !e.isIntersecting);
      });
    }, { threshold: 0 });
    if (footer) io.observe(footer);
    if (hero) io.observe(hero);

    const fonts = document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => { clearTimeout(failsafe); io.disconnect(); ScrollTrigger.getAll().forEach((t) => t.vars.once && t.kill()); void fonts; };
  }, []);

  return (
    <a className="wa-fab" href={`https://wa.me/${brand.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="Chat with Shanti on WhatsApp">
      <Icon name="whatsapp" />
    </a>
  );
}
