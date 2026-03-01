'use client';

import { useState, useEffect } from 'react';

export default function DarkModeToggle() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const saved = localStorage.getItem('fw-theme') || 'light';
    setTheme(saved);
    document.documentElement.setAttribute('data-theme', saved);
  }, []);

  function toggle() {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    localStorage.setItem('fw-theme', next);
    document.documentElement.setAttribute('data-theme', next);
  }

  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggle}
      className="relative w-[52px] h-[28px] rounded-full cursor-pointer transition-colors duration-300 shrink-0"
      style={{
        backgroundColor: isDark ? 'var(--color-primary)' : 'var(--color-bg-tertiary)',
        border: '1.5px solid',
        borderColor: isDark ? 'var(--color-primary)' : 'var(--color-border)',
      }}
      aria-label="Toggle dark mode"
    >
      {/* Sun — left side */}
      <span
        className="absolute top-1/2 -translate-y-1/2 transition-opacity duration-300"
        style={{ insetInlineStart: 8, opacity: isDark ? 0.4 : 0, color: '#fbbf24' }}
      >
        <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
        </svg>
      </span>
      {/* Moon — right side */}
      <span
        className="absolute top-1/2 -translate-y-1/2 transition-opacity duration-300"
        style={{ insetInlineEnd: 8, opacity: isDark ? 0 : 0.35, color: 'var(--color-text-muted)' }}
      >
        <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      </span>
      {/* Knob */}
      <span
        className="absolute top-1/2 w-5 h-5 rounded-full flex items-center justify-center transition-all duration-300"
        style={{
          transform: 'translateY(-50%)',
          insetInlineStart: isDark ? 'calc(100% - 24px)' : '3px',
          backgroundColor: isDark ? '#fff' : 'var(--color-bg-elevated)',
          boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
        }}
      >
        {isDark
          ? <svg className="w-2.5 h-2.5" style={{ color: 'var(--color-primary)' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>
          : <svg className="w-2.5 h-2.5" style={{ color: '#f59e0b' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="5" /></svg>
        }
      </span>
    </button>
  );
}
