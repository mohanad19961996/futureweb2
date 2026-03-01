'use client';

import { useState } from 'react';
import SectionHeader from '@/components/ui/SectionHeader';
import Button from '@/components/ui/Button';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { IconChevronDown } from '@/components/icons';

function FAQItem({ question, answer, index }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq-item ${open ? 'faq-open' : ''}`}>
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between p-4 text-start cursor-pointer">
        <div className="flex items-center gap-2.5">
          <span className="w-6 h-6 rounded-full flex items-center justify-center text-[0.65rem] font-bold shrink-0" style={{ background: open ? 'var(--gradient-primary)' : 'var(--color-bg-tertiary)', color: open ? '#fff' : 'var(--color-text-muted)', transition: 'all 0.3s ease' }}>
            {index + 1}
          </span>
          <span className="font-semibold text-sm" style={{ color: 'var(--color-text)' }}>{question}</span>
        </div>
        <span className="transition-transform duration-300 shrink-0 ms-3 w-7 h-7 rounded-full flex items-center justify-center" style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)', color: open ? 'var(--color-primary)' : 'var(--color-text-muted)', backgroundColor: open ? 'var(--color-primary-light)' : 'var(--color-bg-tertiary)' }}>
          <IconChevronDown className="w-3.5 h-3.5" />
        </span>
      </button>
      <div className={`accordion-body ${open ? 'is-open' : ''}`}>
        <div>
          <div className="px-4 pb-4">
            <div className="h-px mb-3 ms-9" style={{ background: 'linear-gradient(90deg, var(--color-primary), transparent)', opacity: 0.2 }} />
            <p className="text-sm leading-relaxed ms-9" style={{ color: 'var(--color-text-secondary)' }}>{answer}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FAQ({ locale, dict }) {
  const t = dict.faq;
  return (
    <section id="faq" className="py-10 md:py-14 relative overflow-hidden section-bg-sandwich">
      <div className="section-divider" />
      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <ScrollReveal className="reveal reveal-up">
          <SectionHeader title={t.sectionTitle} />
        </ScrollReveal>
        <div className="space-y-2.5">
          {t.items.map((item, i) => (
            <ScrollReveal key={i} className={`reveal reveal-up stagger-${i + 1}`}>
              <FAQItem question={item.q} answer={item.a} index={i} />
            </ScrollReveal>
          ))}
        </div>
        <ScrollReveal className="reveal reveal-up text-center mt-8">
          <div className="section-box p-5" style={{ backgroundColor: 'var(--color-bg-elevated)' }}>
            <p className="text-sm mb-3 font-medium" style={{ color: 'var(--color-text-secondary)' }}>
              {locale === 'ar' ? 'لم تجد إجابتك؟ تواصل معنا' : "Didn't find your answer? Contact us"}
            </p>
            <Button href="#contact" variant="secondary">{locale === 'ar' ? 'تواصل معنا' : 'Contact Us'}</Button>
          </div>
        </ScrollReveal>
      </div>
      <div className="section-divider mt-8" />
    </section>
  );
}
