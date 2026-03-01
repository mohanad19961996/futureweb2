'use client';

import { useState } from 'react';
import SectionHeader from '@/components/ui/SectionHeader';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { getIcon, IconCheck } from '@/components/icons';

/* Unsplash — all coding / web development / programming */
const CARD_IMAGES = [
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=600&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=600&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=600&h=600&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=600&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&h=600&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=600&fit=crop&auto=format',
];

const ALT_CLASSES = ['', 'alt-1', 'alt-2', '', 'alt-1', 'alt-2'];
const FLIP_VARIANTS = ['', 'flip-x', 'flip-diag', 'flip-zoom', 'flip-x-reverse', 'flip-diag-reverse'];

function FlipCard({ item, index, locale }) {
  const [flipped, setFlipped] = useState(false);
  const Icon = getIcon(item.icon);
  const flipClass = FLIP_VARIANTS[index % FLIP_VARIANTS.length];

  return (
    <div
      className={`flip-card ${flipClass}${flipped ? ' flipped' : ''}`}
      onClick={() => setFlipped(!flipped)}
    >
      <div className="flip-card-inner">
        {/* ── FRONT ── */}
        <div className="flip-card-front">
          <img
            src={CARD_IMAGES[index % CARD_IMAGES.length]}
            alt={item.title}
            loading="lazy"
          />
          {/* STRONG dark overlay for contrast */}
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.7) 45%, rgba(0,0,0,0.4) 70%, rgba(0,0,0,0.25) 100%)' }} />

          {/* Content pinned to bottom */}
          <div className="absolute inset-0 flex flex-col justify-between p-5">
            {/* Top — badge + tag */}
            <div className="flex items-center justify-between">
              <span className="px-3 py-1.5 rounded-full text-[0.6rem] font-bold text-white uppercase tracking-wider" style={{ background: 'var(--color-primary)', boxShadow: '0 4px 15px color-mix(in srgb, var(--color-primary) 40%, transparent)' }}>
                {item.tag}
              </span>
              <span className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.15)' }}>
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>

            {/* Bottom — title, icon, desc, hint */}
            <div>
              <div className="flex items-center gap-3 mb-2.5">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white shrink-0" style={{ background: 'var(--color-primary)', boxShadow: '0 4px 15px color-mix(in srgb, var(--color-primary) 40%, transparent)' }}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-white font-bold text-lg leading-snug">{item.title}</h3>
              </div>
              <p className="text-white/80 text-sm leading-relaxed mb-3">{item.desc}</p>
              <div className="flex items-center gap-2 pt-3" style={{ borderTop: '1px solid rgba(255,255,255,0.12)' }}>
                <svg className="w-4 h-4 text-white/40 animate-pulse shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 1l4 4-4 4" /><path d="M3 11V9a4 4 0 0 1 4-4h14" /><path d="M7 23l-4-4 4-4" /><path d="M21 13v2a4 4 0 0 1-4 4H3" /></svg>
                <span className="text-white/40 text-xs font-medium">
                  {locale === 'ar' ? 'مرر الماوس لاكتشاف التفاصيل' : 'Hover to discover details'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ── BACK ── */}
        <div className={`flip-card-back flip-card-back-bg ${ALT_CLASSES[index % ALT_CLASSES.length]} flex flex-col p-6`} style={{ border: '2px solid rgba(255,255,255,0.15)' }}>
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-48 h-48 rounded-full -translate-y-1/2 translate-x-1/3" style={{ background: 'rgba(255,255,255,0.05)' }} />
          <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full translate-y-1/3 -translate-x-1/3" style={{ background: 'rgba(255,255,255,0.04)' }} />

          <div className="relative z-10 flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white shrink-0" style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.25)' }}>
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg leading-tight">{item.title}</h3>
                <span className="text-white/50 text-[0.65rem] font-semibold uppercase tracking-wider">{item.tag}</span>
              </div>
            </div>

            {/* Divider */}
            <div className="h-px mb-4" style={{ background: 'linear-gradient(90deg, rgba(255,255,255,0.2), transparent)' }} />

            {/* Description */}
            <p className="text-white/85 text-sm leading-relaxed mb-4">{item.desc}</p>

            {/* Feature bullets */}
            <ul className="space-y-2.5 mb-5 flex-1">
              {item.features.map((f, j) => (
                <li key={j} className="flex items-center gap-2.5 text-sm text-white/80">
                  <span className="w-5 h-5 rounded-full flex items-center justify-center shrink-0" style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.1)' }}>
                    <IconCheck className="w-3 h-3 text-white" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            {/* CTA buttons */}
            <div className="flex items-center gap-2.5 mt-auto">
              <button className="flex-1 py-2.5 px-5 rounded-xl text-sm font-bold transition-all duration-200 hover:scale-[1.02] hover:shadow-lg cursor-pointer" style={{ background: '#fff', color: 'var(--color-primary)' }}>
                {locale === 'ar' ? 'ابدأ الآن' : 'Get Started'}
              </button>
              <button className="py-2.5 px-5 rounded-xl text-sm font-semibold text-white transition-all duration-200 hover:bg-white/20 cursor-pointer" style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.25)' }}>
                {locale === 'ar' ? 'التفاصيل' : 'Details'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FlipCards({ locale, dict }) {
  const t = dict.flipCards;

  return (
    <section id="showcase" className="py-10 md:py-14 relative overflow-hidden section-bg-diagonal">
      <div className="section-divider" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <ScrollReveal className="reveal reveal-up">
          <SectionHeader title={t.sectionTitle} subtitle={t.sectionSubtitle} />
        </ScrollReveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {t.items.map((item, i) => (
            <ScrollReveal key={i} className={`reveal reveal-up stagger-${i + 1}`}>
              <FlipCard item={item} index={i} locale={locale} />
            </ScrollReveal>
          ))}
        </div>
      </div>
      <div className="section-divider mt-8" />
    </section>
  );
}
