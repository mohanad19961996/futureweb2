'use client';

import { useEffect, useRef } from 'react';
import SectionHeader from '@/components/ui/SectionHeader';
import Button from '@/components/ui/Button';
import ScrollReveal from '@/components/ui/ScrollReveal';

const STEP_GRADIENTS = [
  'linear-gradient(135deg, #7c3aed, #a78bfa)',
  'linear-gradient(135deg, #2563eb, #60a5fa)',
  'linear-gradient(135deg, #059669, #34d399)',
];

const STEP_COLORS = ['#7c3aed', '#2563eb', '#059669'];

/* Animated connector line with traveling dot */
function StepConnector() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible');
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="hidden md:block step-connector"
      style={{ top: '72px', left: '20%', right: '20%' }}
    >
      <div className="step-connector-dot" />
    </div>
  );
}

function StepIllustration({ index }) {
  const steps = [
    /* 0: Choose Template */
    <div key={0} className="w-full h-full flex flex-col p-3 relative">
      <div className="step-illust-float-1 flex items-center gap-1.5 mb-2">
        <div className="w-4 h-4 rounded bg-white/25" />
        <div className="h-1.5 w-10 rounded-full bg-white/20" />
      </div>
      <div className="grid grid-cols-3 gap-1.5 flex-1">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className={`step-illust-float-${n} rounded-lg p-1.5 transition-all duration-300 ${
              n === 2 ? 'bg-white/25 ring-2 ring-white/40 scale-105' : 'bg-white/10'
            }`}
          >
            <div className="w-full h-4 rounded bg-white/15 mb-1" />
            <div className="h-1 w-3/4 rounded-full bg-white/10" />
          </div>
        ))}
      </div>
    </div>,

    /* 1: Customize Design */
    <div key={1} className="w-full h-full flex flex-col p-3 relative">
      <div className="step-illust-float-1 flex items-center gap-1.5 px-2 py-1 mb-2 rounded-lg" style={{ background: 'rgba(255,255,255,0.1)' }}>
        <span className="w-2 h-2 rounded-full" style={{ background: '#ff5f56' }} />
        <span className="w-2 h-2 rounded-full" style={{ background: '#ffbd2e' }} />
        <span className="w-2 h-2 rounded-full" style={{ background: '#27c93f' }} />
      </div>
      <div className="flex-1 flex gap-2">
        <div className="w-1/4 space-y-1.5">
          {[1, 2, 3, 4].map(n => (
            <div key={n} className={`step-illust-float-${(n % 3) + 1} w-full h-2.5 rounded bg-white/15`} />
          ))}
        </div>
        <div className="flex-1 rounded-lg bg-white/10 p-2">
          <div className="step-illust-float-2 h-3 w-3/4 rounded bg-white/20 mb-1.5" />
          <div className="step-illust-float-3 h-1.5 w-1/2 rounded-full bg-white/15 mb-2" />
          <div className="flex gap-1.5">
            {[0.3, 0.2, 0.15].map((o, i) => (
              <div key={i} className={`step-illust-float-${i + 1} w-3.5 h-3.5 rounded-md`} style={{ background: `rgba(255,255,255,${o})` }} />
            ))}
          </div>
        </div>
      </div>
    </div>,

    /* 2: Publish & Launch */
    <div key={2} className="w-full h-full flex flex-col items-center justify-center p-3 relative">
      <div className="step-illust-float-1 w-10 h-10 rounded-full flex items-center justify-center mb-2" style={{ background: 'rgba(255,255,255,0.2)', border: '2px solid rgba(255,255,255,0.3)' }}>
        <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m22 2-7 20-4-9-9-4 20-7Z" /><path d="m22 2-11 11" /></svg>
      </div>
      <div className="w-full space-y-1">
        {['DNS', 'SSL', 'CDN'].map((s, i) => (
          <div key={s} className={`step-illust-float-${i + 1} flex items-center gap-2 px-2 py-1 rounded-lg`} style={{ background: 'rgba(255,255,255,0.1)' }}>
            <span className="w-3 h-3 rounded-full bg-white/30 flex items-center justify-center">
              <svg className="w-2 h-2 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="m5 12 5 5L20 7" /></svg>
            </span>
            <span className="text-[0.5rem] font-bold text-white/70">{s}</span>
          </div>
        ))}
      </div>
    </div>,
  ];
  return steps[index % steps.length];
}

export default function HowItWorks({ locale, dict }) {
  const t = dict.howItWorks;

  return (
    <section id="how-it-works" className="py-10 md:py-14 relative overflow-hidden section-bg-radial-top">
      <div className="section-divider" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <ScrollReveal className="reveal reveal-up">
          <SectionHeader title={t.sectionTitle} subtitle={t.sectionSubtitle} />
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6 relative">
          {/* Animated connector line */}
          <StepConnector />

          {t.steps.map((step, i) => (
            <ScrollReveal key={i} className={`reveal reveal-up stagger-${i + 1}`}>
              <div className="step-card group">
                {/* Glow behind illustration */}
                <div className="step-glow" style={{ background: STEP_COLORS[i % STEP_COLORS.length] }} />

                {/* Illustration */}
                <div className="step-illustration" style={{ background: STEP_GRADIENTS[i % STEP_GRADIENTS.length] }}>
                  <StepIllustration index={i} />
                </div>

                {/* Number badge with pulse ring */}
                <div className="step-badge">
                  <span className="step-badge-ring" />
                  {i + 1}
                </div>

                {/* Text content */}
                <h3
                  className="text-base font-bold mb-1.5 transition-colors duration-300 group-hover:text-[var(--color-primary)]"
                  style={{ color: 'var(--color-text)' }}
                >
                  {step.title}
                </h3>
                <p
                  className="text-sm leading-relaxed max-w-[220px] mx-auto"
                  style={{ color: 'var(--color-text-secondary)' }}
                >
                  {step.desc}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* CTA Buttons */}
        <ScrollReveal className="reveal reveal-up stagger-4">
          <div className="flex flex-wrap items-center justify-center gap-3 mt-10">
            <Button href={`/${locale}/register`} size="lg">
              {locale === 'ar' ? 'ابدأ البناء الآن' : 'Start Building Now'}
            </Button>
            <Button href="#features" variant="secondary" size="lg">
              {locale === 'ar' ? 'شاهد المميزات' : 'See Features'}
            </Button>
          </div>
        </ScrollReveal>
      </div>
      <div className="section-divider mt-8" />
    </section>
  );
}
