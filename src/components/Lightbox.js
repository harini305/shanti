'use client';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';

// Accessible photo viewer: Esc closes, arrow keys and swipe move, focus returns to the opener.
export default function Lightbox({ items, start = 0, onClose, label = 'Photo viewer' }) {
  const [i, setI] = useState(start);
  const box = useRef(null);
  const pic = useRef(null);
  const closeBtn = useRef(null);
  const touch = useRef(null);
  const opener = useRef(null);
  const n = items.length;

  const move = (d) => setI((v) => (v + d + n) % n);

  useEffect(() => {
    opener.current = document.activeElement;
    closeBtn.current?.focus();
    document.documentElement.classList.add('lb-open');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce) gsap.fromTo(box.current, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power2.out' });
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') move(1);
      if (e.key === 'ArrowLeft') move(-1);
      if (e.key === 'Tab') {
        const f = box.current.querySelectorAll('button');
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('lb-open');
      opener.current?.focus?.({ preventScroll: true });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!pic.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(pic.current, { opacity: 0, scale: 0.985 }, { opacity: 1, scale: 1, duration: 0.4, ease: 'power2.out' });
  }, [i]);

  const it = items[i];
  return createPortal(
    <div
      className="lightbox"
      ref={box}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onPointerDown={(e) => { touch.current = e.clientX; }}
      onPointerUp={(e) => {
        if (touch.current == null) return;
        const dx = e.clientX - touch.current;
        touch.current = null;
        if (Math.abs(dx) > 50 && n > 1) move(dx < 0 ? 1 : -1);
      }}
    >
      <figure className="lb-figure">
        <picture>
          {it.mobile && <source media="(max-width: 700px)" srcSet={it.mobile} />}
          <img ref={pic} src={it.src} alt={it.alt} width={it.w} height={it.h} draggable="false" />
        </picture>
      </figure>
      <div className="lb-bar">
        {n > 1 && <button type="button" className="lb-btn" onClick={() => move(-1)}>Previous</button>}
        {n > 1 && <span className="lb-count" aria-live="polite">{i + 1} / {n}</span>}
        {n > 1 && <button type="button" className="lb-btn" onClick={() => move(1)}>Next</button>}
        <button type="button" className="lb-btn lb-close" ref={closeBtn} onClick={onClose}>Close</button>
      </div>
    </div>,
    document.body
  );
}
