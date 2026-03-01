import Button from '@/components/ui/Button';
import ScrollReveal from '@/components/ui/ScrollReveal';

export default function Hero({ locale, dict }) {
  const t = dict.hero;
  return (
    <section className="relative overflow-hidden bg-gradient-animated">
      <div className="absolute inset-0 bg-grid-pattern" />
      <div className="bg-blob blob-morph w-[500px] h-[500px] -top-40 -right-40 absolute" style={{ background: 'var(--color-primary)', opacity: 'var(--blob-opacity)' }} />
      <div className="bg-blob blob-morph w-[400px] h-[400px] -bottom-20 -left-20 absolute" style={{ background: 'var(--color-accent)', opacity: 'var(--blob-opacity)' }} />
      <div className="absolute top-16 right-10 w-24 h-24 dots-pattern opacity-30 hidden lg:block" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-14 md:pt-20 md:pb-20">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <ScrollReveal className={`reveal reveal-up ${locale === 'ar' ? 'text-right' : 'text-left'}`}>
            <div className="badge-pill mb-4">
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: 'var(--color-primary)' }} />
              {locale === 'ar' ? 'منصة بناء المواقع #1 عربياً' : '#1 Arabic Website Builder'}
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-4" style={{ color: 'var(--color-text)' }}>
              {t.title}{' '}<span className="text-shine">{t.titleHighlight}</span>
            </h1>
            <p className="text-base md:text-lg mb-6 max-w-xl leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>{t.subtitle}</p>
            <div className="flex flex-wrap gap-3">
              <Button href={`/${locale}/register`} size="lg">{t.cta1}</Button>
              <Button href="#templates" variant="secondary" size="lg">{t.cta2}</Button>
            </div>
            <div className="flex gap-3 mt-6 flex-wrap">
              {[
                { value: '10K+', label: locale === 'ar' ? 'عميل' : 'Clients' },
                { value: '50K+', label: locale === 'ar' ? 'موقع' : 'Sites' },
                { value: '99.9%', label: locale === 'ar' ? 'وقت تشغيل' : 'Uptime' },
              ].map((s, i) => (
                <ScrollReveal key={s.value} className={`reveal reveal-up stagger-${i + 2}`}>
                  <div className="stat-card px-4 py-2">
                    <div className="text-xl font-bold number-counter">{s.value}</div>
                    <div className="text-xs font-medium" style={{ color: 'var(--color-text-muted)' }}>{s.label}</div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>
          <ScrollReveal className="reveal reveal-scale relative hidden lg:block stagger-3">
            <div className="mock-browser float-slow group/hero rounded-2xl transition-all duration-500 hover:shadow-2xl" style={{ border: '2px solid color-mix(in srgb, var(--color-primary) 25%, var(--color-border))' }}>
              <div className="mock-browser-bar">
                <span className="mock-browser-dot" style={{ background: '#ff5f56' }} />
                <span className="mock-browser-dot" style={{ background: '#ffbd2e' }} />
                <span className="mock-browser-dot" style={{ background: '#27c93f' }} />
                <span className="mock-browser-url">future-web.com/builder</span>
              </div>
              <div className="mock-browser-body p-0 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1605379399642-870262d3d051?w=600&h=400&fit=crop&auto=format"
                  alt="Future-Web Dashboard"
                  loading="eager"
                  className="w-full h-auto block transition-transform duration-700 group-hover/hero:scale-105"
                />
                <div className="absolute inset-0 opacity-0 group-hover/hero:opacity-100 transition-opacity duration-500" style={{ background: 'linear-gradient(180deg, transparent 50%, color-mix(in srgb, var(--color-primary) 15%, transparent) 100%)' }} />
              </div>
            </div>
            <div className="absolute -bottom-4 -left-4 glass-card p-3 float-medium" style={{ animationDelay: '1s' }}>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'var(--gradient-primary)' }}>
                  <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m13 2-2 14h8l-8 8 2-14H5l8-8Z" /></svg>
                </div>
                <div>
                  <div className="text-xs font-bold" style={{ color: 'var(--color-text)' }}>{locale === 'ar' ? 'أداء فائق' : 'Lightning Fast'}</div>
                  <div className="text-[0.65rem]" style={{ color: 'var(--color-text-muted)' }}>{locale === 'ar' ? 'تحميل أقل من ثانية' : 'Sub-second loading'}</div>
                </div>
              </div>
            </div>
            <div className="absolute -top-3 -right-3 glass-card p-2.5 float-slow" style={{ animationDelay: '2s' }}>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: 'var(--gradient-primary)' }}>
                  <svg className="w-3.5 h-3.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" /><path d="m9 12 2 2 4-4" /></svg>
                </div>
                <div className="text-xs font-bold" style={{ color: 'var(--color-success)' }}>{locale === 'ar' ? 'SSL مجاني' : 'Free SSL'}</div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
      <div className="section-divider" />
    </section>
  );
}
