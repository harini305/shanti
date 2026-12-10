'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { brand, contact, topics, img, nav } from '@/data/content';
import Icon from './Icon';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Contact() {
  const root = useRef(null);
  const topicRef = useRef(null);
  const formRef = useRef(null);
  const [f, setF] = useState({ name: '', email: '', topic: 'Stay', date: '', guests: '1', message: '' });
  const [err, setErr] = useState('');
  const sunset = img('contact/sunset');

  // Every [data-topic] link on the page pre-fills the topic here.
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest('[data-topic]');
      if (!a) return;
      const t = a.getAttribute('data-topic');
      setF((v) => ({ ...v, topic: t }));
      if (topicRef.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.fromTo(topicRef.current, { backgroundColor: 'rgba(217,135,94,0.5)' }, { backgroundColor: 'rgba(241,237,230,0.06)', duration: 1.6, delay: 0.6, ease: 'sine.out' });
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo('.lotus path', { strokeDashoffset: 1 }, {
      strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut', stagger: 0.08,
      scrollTrigger: { trigger: root.current, start: 'top 75%', once: true },
    });
  }, { scope: root });

  const set = (k) => (e) => setF((v) => ({ ...v, [k]: e.target.value }));

  const compose = () => [
    `Hello Shanti, my name is ${f.name}.`,
    `Topic: ${f.topic}`,
    f.date && `Arrival date: ${f.date}`,
    `Guests: ${f.guests}`,
    f.email && `Email: ${f.email}`,
    f.message && `\n${f.message}`,
  ].filter(Boolean).join('\n');

  const send = (via) => {
    const form = formRef.current;
    if (!form.reportValidity()) { setErr('Please add your name and a valid email so we can reply.'); return; }
    setErr('');
    const text = compose();
    if (via === 'whatsapp') {
      window.open(`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    } else {
      window.location.href = `mailto:${brand.email}?subject=${encodeURIComponent(`Enquiry: ${f.topic}`)}&body=${encodeURIComponent(text)}`;
    }
  };

  return (
    <>
      <section id="contact" className="screen contact" ref={root} aria-labelledby="contact-title">
        <div className="contact-grid">
          <div className="contact-panel">
            <div className="arch contact-photo">
              <img src={sunset.src} width={sunset.w} height={sunset.h} alt="Sunset glowing through the trees at Shanti" loading="lazy" decoding="async" />
            </div>
            <div className="contact-copy">
              <svg className="lotus" viewBox="0 0 120 80" aria-hidden="true">
                <path pathLength="1" d="M60 74 C50 58 50 30 60 6 C70 30 70 58 60 74 Z" />
                <path pathLength="1" d="M58 72 C40 64 30 44 32 22 C48 32 57 50 58 72" />
                <path pathLength="1" d="M62 72 C80 64 90 44 88 22 C72 32 63 50 62 72" />
                <path pathLength="1" d="M56 74 C36 72 18 60 8 44 C28 42 46 54 56 74" />
                <path pathLength="1" d="M64 74 C84 72 102 60 112 44 C92 42 74 54 64 74" />
              </svg>
              <h2 id="contact-title" className="h2">{contact.title[0]}<span className="accent">{contact.title[1]}</span></h2>
              <p className="lead">{contact.lead}</p>
              <ul className="contact-lines">
                <li><Icon name="whatsapp" /><a href={brand.phoneHref}>{brand.phone}</a><span className="small">phone &amp; WhatsApp</span></li>
                <li><Icon name="mail" /><a href={`mailto:${brand.email}`}>{brand.email}</a></li>
                <li><Icon name="pin" /><a href={brand.maps} target="_blank" rel="noopener noreferrer">{brand.address}</a></li>
              </ul>
            </div>
          </div>

          <form className="composer" ref={formRef} onSubmit={(e) => { e.preventDefault(); send('whatsapp'); }} noValidate={false}>
            <div className="field">
              <label htmlFor="c-name">Name</label>
              <input id="c-name" name="name" autoComplete="name" required value={f.name} onChange={set('name')} />
            </div>
            <div className="field">
              <label htmlFor="c-email">Email</label>
              <input id="c-email" name="email" type="email" autoComplete="email" required value={f.email} onChange={set('email')} />
            </div>
            <div className="field field-wide">
              <label htmlFor="c-topic">I’m asking about</label>
              <select ref={topicRef} id="c-topic" name="topic" value={f.topic} onChange={set('topic')}>
                {topics.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="c-date">Arrival date</label>
              <input id="c-date" name="date" type="date" value={f.date} onChange={set('date')} />
            </div>
            <div className="field">
              <label htmlFor="c-guests">Guests</label>
              <select id="c-guests" name="guests" value={f.guests} onChange={set('guests')}>
                {Array.from({ length: 10 }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}
              </select>
            </div>
            <div className="field field-wide field-grow">
              <label htmlFor="c-msg">Message</label>
              <textarea id="c-msg" name="message" value={f.message} onChange={set('message')} placeholder="Your dates, special requests, or simply hello" />
            </div>
            <p className="small form-note field-wide">{contact.note}</p>
            {err && <p className="form-err field-wide" role="alert">{err}</p>}
            <div className="form-actions field-wide">
              <button type="submit" className="btn btn-clay">send on whatsapp</button>
              <button type="button" className="btn btn-ghost" onClick={() => send('email')}>send by email</button>
            </div>
          </form>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-row">
          <a href="#home" className="footer-logo" aria-label="Back to top">
            <img src="/img/shanti-logo.png" width="500" height="297" alt="Shanti Boutique Retreat" loading="lazy" />
          </a>
          <nav className="footer-nav" aria-label="Footer">
            {nav.map((n) => <a key={n.id} href={`#${n.id}`}>{n.label}</a>)}
            <a href="#contact">contact</a>
          </nav>
          <div className="footer-social">
            {brand.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`Shanti on ${s.label}`}>
                <Icon name={s.icon} />
              </a>
            ))}
          </div>
        </div>
        <div className="footer-base">
          <span>© 2026 Shanti Boutique Retreat</span>
          <span>{brand.addressShort}</span>
        </div>
      </footer>
    </>
  );
}
