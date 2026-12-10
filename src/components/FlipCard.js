'use client';
import { useState } from 'react';

// 3D card that turns around when the cursor touches it (fine pointers), on tap (touch),
// and when it or its back-face button has keyboard focus. Reduced motion: opacity swap (CSS).
export default function FlipCard({ front, back, className = '', label }) {
  const [flipped, setFlipped] = useState(false);

  const onClick = (e) => {
    if (e.target.closest('a, button')) return;
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    setFlipped((f) => !f);
  };

  return (
    <div
      className={`flip ${className}${flipped ? ' is-flipped' : ''}`}
      tabIndex={0}
      role="group"
      aria-label={label}
      onClick={onClick}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && e.target === e.currentTarget) {
          e.preventDefault();
          setFlipped((f) => !f);
        }
      }}
    >
      <div className="flip-inner">
        <div className="flip-face flip-front">{front}</div>
        <div className="flip-face flip-back">{back}</div>
      </div>
    </div>
  );
}
