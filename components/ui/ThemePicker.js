'use client';

import { useState, useEffect, useRef } from 'react';
import { ACCENT_THEMES } from '@/lib/constants';

export default function ThemePicker({ dict }) {
  const [accent, setAccent] = useState('violet');
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const savedAccent = localStorage.getItem('fw-accent') || 'violet';
    setAccent(savedAccent);
    document.documentElement.setAttribute('data-accent', savedAccent);
  }, []);

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  function changeAccent(a) {
    setAccent(a);
    localStorage.setItem('fw-accent', a);
    document.documentElement.setAttribute('data-accent', a);
    setOpen(false);
  }

  const currentTheme = ACCENT_THEMES.find((t) => t.name === accent);
  const color = currentTheme?.color || '#7c3aed';

  return (
    <div ref={ref} className="relative">
      {/* Trigger — small color dot button */}
      <button
        onClick={() => setOpen(!open)}
        className="w-7 h-7 rounded-full flex items-center justify-center cursor-pointer transition-all duration-200 hover:scale-110 active:scale-90"
        style={{
          background: `linear-gradient(135deg, ${color}, ${color}bb)`,
          boxShadow: open
            ? `0 0 0 2px var(--color-bg), 0 0 0 3.5px ${color}`
            : `0 1px 4px ${color}40`,
        }}
        aria-label={dict?.theme?.accent || 'Theme'}
      >
        <svg className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="13.5" cy="6.5" r="2.5" />
          <circle cx="6.5" cy="12" r="2.5" />
          <circle cx="13.5" cy="17.5" r="2.5" />
          <circle cx="17.5" cy="12" r="2" />
        </svg>
      </button>

      {/* Panel — compact row of color dots */}
      <div
        className={`absolute top-full mt-2.5 z-50 transition-all duration-200 origin-top ${
          open
            ? 'visible opacity-100 scale-100 translate-y-0'
            : 'invisible opacity-0 scale-95 -translate-y-1 pointer-events-none'
        }`}
        style={{ right: 0 }}
      >
        <div
          className="rounded-full border backdrop-blur-xl px-2 py-1.5 flex items-center gap-1.5"
          style={{
            backgroundColor: 'var(--color-bg-elevated)',
            borderColor: 'var(--color-border)',
            boxShadow: '0 8px 24px rgba(0,0,0,0.1), 0 2px 8px rgba(0,0,0,0.06)',
          }}
        >
          {ACCENT_THEMES.map((t) => {
            const active = accent === t.name;
            return (
              <button
                key={t.name}
                onClick={() => changeAccent(t.name)}
                className="w-6 h-6 rounded-full flex items-center justify-center cursor-pointer transition-all duration-200 hover:scale-125 active:scale-90"
                style={{
                  background: `linear-gradient(135deg, ${t.color}, ${t.color}cc)`,
                  boxShadow: active
                    ? `0 0 0 2px var(--color-bg-elevated), 0 0 0 3.5px ${t.color}`
                    : 'none',
                }}
                aria-label={t.label}
                title={t.label}
              >
                {active && (
                  <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
