'use client';

import { useState, useEffect, useRef } from 'react';
import { ACCENT_THEMES } from '@/lib/constants';

export default function AppearanceMenu({ dict }) {
  const [theme, setTheme] = useState('light');
  const [accent, setAccent] = useState('violet');
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem('fw-theme') || 'light';
    const savedAccent = localStorage.getItem('fw-accent') || 'violet';
    setTheme(savedTheme);
    setAccent(savedAccent);
    document.documentElement.setAttribute('data-theme', savedTheme);
    document.documentElement.setAttribute('data-accent', savedAccent);
  }, []);

  useEffect(() => {
    return () => clearTimeout(timeoutRef.current);
  }, []);

  function handleEnter() {
    clearTimeout(timeoutRef.current);
    setOpen(true);
  }

  function handleLeave() {
    timeoutRef.current = setTimeout(() => setOpen(false), 150);
  }

  function setMode(mode) {
    setTheme(mode);
    localStorage.setItem('fw-theme', mode);
    document.documentElement.setAttribute('data-theme', mode);
  }

  function changeAccent(a) {
    setAccent(a);
    localStorage.setItem('fw-accent', a);
    document.documentElement.setAttribute('data-accent', a);
  }

  const isDark = theme === 'dark';
  const currentColor = ACCENT_THEMES.find((t) => t.name === accent)?.color || '#7c3aed';

  return (
    <div ref={ref} className="relative" onMouseEnter={handleEnter} onMouseLeave={handleLeave}>
      {/* Trigger */}
      <button
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-all duration-150 hover:scale-105 active:scale-95"
        style={{
          color: 'var(--color-text-secondary)',
          borderColor: 'var(--color-border)',
          backgroundColor: 'var(--color-bg-tertiary)',
        }}
        aria-label="Appearance"
      >
        <span
          className="w-3.5 h-3.5 rounded-full shrink-0"
          style={{ background: `linear-gradient(135deg, ${currentColor}, ${currentColor}bb)`, boxShadow: `0 0 6px ${currentColor}40` }}
        />
        {isDark ? (dict?.theme?.dark || 'Dark') : (dict?.theme?.light || 'Light')}
      </button>

      {/* Panel */}
      <div
        className={`absolute top-full pt-2 z-50 transition-all duration-200 origin-top ${
          open
            ? 'visible opacity-100 scale-100 translate-y-0'
            : 'invisible opacity-0 scale-95 -translate-y-1 pointer-events-none'
        }`}
        style={{ insetInlineEnd: 0, width: 220 }}
      >
        <div
          className="rounded-2xl border backdrop-blur-xl overflow-hidden"
          style={{
            backgroundColor: 'var(--color-bg-elevated)',
            borderColor: 'var(--color-border)',
            boxShadow: '0 12px 40px rgba(0,0,0,0.12), 0 4px 12px rgba(0,0,0,0.06)',
          }}
        >
          {/* Mode selector */}
          <div className="p-3 pb-2">
            <p className="text-[10px] font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--color-text-muted)' }}>
              {dict?.theme?.accent ? (isDark ? dict.theme.dark : dict.theme.light) : 'Mode'}
            </p>
            <div
              className="flex rounded-lg p-0.5"
              style={{ backgroundColor: 'var(--color-bg-tertiary)' }}
            >
              <button
                onClick={() => setMode('light')}
                className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-all duration-150"
                style={{
                  backgroundColor: !isDark ? 'var(--color-bg-elevated)' : 'transparent',
                  color: !isDark ? 'var(--color-text)' : 'var(--color-text-muted)',
                  boxShadow: !isDark ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
                }}
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" /></svg>
                {dict?.theme?.light || 'Light'}
              </button>
              <button
                onClick={() => setMode('dark')}
                className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-all duration-150"
                style={{
                  backgroundColor: isDark ? 'var(--color-bg-elevated)' : 'transparent',
                  color: isDark ? 'var(--color-text)' : 'var(--color-text-muted)',
                  boxShadow: isDark ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
                }}
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>
                {dict?.theme?.dark || 'Dark'}
              </button>
            </div>
          </div>

          {/* Divider */}
          <div className="mx-3 h-px" style={{ backgroundColor: 'var(--color-border)' }} />

          {/* Color picker */}
          <div className="p-3 pt-2">
            <p className="text-[10px] font-semibold uppercase tracking-wider mb-2.5" style={{ color: 'var(--color-text-muted)' }}>
              {dict?.theme?.accent || 'Accent'}
            </p>
            <div className="flex items-center justify-between">
              {ACCENT_THEMES.map((t) => {
                const active = accent === t.name;
                return (
                  <button
                    key={t.name}
                    onClick={() => changeAccent(t.name)}
                    className="w-7 h-7 rounded-full flex items-center justify-center cursor-pointer transition-transform duration-150 hover:scale-115 active:scale-90"
                    style={{
                      background: `linear-gradient(135deg, ${t.color}, ${t.color}bb)`,
                      boxShadow: active
                        ? `0 0 0 2px var(--color-bg-elevated), 0 0 0 3.5px ${t.color}`
                        : 'none',
                    }}
                    title={t.label}
                  >
                    {active && (
                      <svg className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
