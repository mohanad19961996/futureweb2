'use client';

import { useState } from 'react';
import SectionHeader from '@/components/ui/SectionHeader';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { IconCheck } from '@/components/icons';
import { PLAN_PRICES } from '@/lib/constants';

export default function PricingPreview({ locale, dict }) {
  const t = dict.pricing;
  const [yearly, setYearly] = useState(false);
  const priceKeys = ['free', 'pro', 'business'];
  const ctaLabels = [t.startFree, t.subscribe, t.contactSales];

  return (
    <section id="pricing" className="py-10 md:py-14 relative overflow-hidden section-bg-corner-glow">
      <div className="section-divider" />
      <div className="absolute top-0 left-0 w-24 h-24 dots-pattern opacity-15 hidden lg:block" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <ScrollReveal className="reveal reveal-up">
          <SectionHeader title={t.sectionTitle} subtitle={t.sectionSubtitle} />
        </ScrollReveal>

        {/* Toggle */}
        <div className="flex items-center justify-center gap-3 mb-8 py-2 px-5 rounded-full mx-auto w-fit" style={{ backgroundColor: 'var(--color-bg-secondary)', border: '2px solid var(--color-border)' }}>
          <span className="text-sm font-semibold" style={{ color: !yearly ? 'var(--color-primary)' : 'var(--color-text-muted)' }}>{t.monthly}</span>
          <button
            onClick={() => setYearly(!yearly)}
            className="relative w-12 h-6 rounded-full transition-colors cursor-pointer"
            style={{ backgroundColor: yearly ? 'var(--color-primary)' : 'var(--color-border)' }}
          >
            <span className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform" style={{ transform: yearly ? 'translateX(26px)' : 'translateX(2px)' }} />
          </button>
          <span className="text-sm font-semibold" style={{ color: yearly ? 'var(--color-primary)' : 'var(--color-text-muted)' }}>{t.yearly}</span>
          {yearly && <Badge variant="success">{t.yearlyDiscount}</Badge>}
        </div>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {t.plans.map((plan, i) => {
            const popular = i === 1;
            const price = yearly ? Math.round(PLAN_PRICES[priceKeys[i]].yearly / 12) : PLAN_PRICES[priceKeys[i]].monthly;
            return (
              <ScrollReveal
                key={i}
                className={`reveal reveal-up stagger-${i + 1}`}
              >
              <div
                className={`relative rounded-2xl p-5 transition-all duration-300 group hover-line-reveal h-full ${popular ? 'pricing-popular' : ''}`}
                style={{
                  backgroundColor: 'var(--color-bg-elevated)',
                  border: popular ? undefined : '2px solid var(--color-border)',
                  boxShadow: popular ? undefined : 'var(--shadow-sm)',
                }}
              >
                {popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <div className="badge-pill text-xs font-bold" style={{ background: 'var(--gradient-primary)', color: '#fff', border: 'none' }}>{t.popular}</div>
                  </div>
                )}
                <h3 className="text-lg font-bold mb-0.5" style={{ color: 'var(--color-text)' }}>{plan.name}</h3>
                <p className="text-xs mb-3" style={{ color: 'var(--color-text-muted)' }}>{plan.desc}</p>
                <div className="mb-4">
                  <span className="text-3xl font-bold" style={{ color: popular ? 'var(--color-primary)' : 'var(--color-text)' }}>
                    {price === 0 ? (locale === 'ar' ? 'مجاني' : 'Free') : `${t.currency}${price}`}
                  </span>
                  {price > 0 && <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{t.perMonth}</span>}
                </div>
                <Button href={`/${locale}/register`} variant={popular ? 'primary' : 'secondary'} className="w-full mb-4">{ctaLabels[i]}</Button>
                <div className="h-px mb-3" style={{ background: 'linear-gradient(90deg, transparent, var(--color-border), transparent)' }} />
                <ul className="space-y-2">
                  {plan.features.slice(0, 5).map((f, j) => (
                    <li key={j} className="flex items-start gap-2 text-xs" style={{ color: 'var(--color-text-secondary)' }}>
                      <div className="w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5" style={{ backgroundColor: 'color-mix(in srgb, var(--color-success) 15%, transparent)' }}>
                        <IconCheck className="w-2.5 h-2.5" style={{ color: 'var(--color-success)' }} />
                      </div>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
      <div className="section-divider mt-8" />
    </section>
  );
}
