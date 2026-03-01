import Button from '@/components/ui/Button';
import ScrollReveal from '@/components/ui/ScrollReveal';

export default function FinalCTA({ locale, dict }) {
  const t = dict.finalCTA;
  return (
    <section className="py-12 md:py-16 relative overflow-hidden bg-gradient-animated">
      <div className="bg-blob blob-morph w-[400px] h-[400px] top-0 left-1/4 absolute" style={{ background: 'var(--color-primary)', opacity: 'var(--blob-opacity)' }} />
      <div className="bg-blob blob-morph w-[300px] h-[300px] bottom-0 right-1/4 absolute" style={{ background: 'var(--color-accent)', opacity: 'var(--blob-opacity)' }} />
      <div className="section-divider" />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <ScrollReveal className="reveal reveal-scale">
        <div className="section-box text-center py-10 px-6" style={{ backgroundColor: 'var(--color-bg-elevated)' }}>
          <div className="badge-pill mb-4 mx-auto w-fit">
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: 'var(--color-primary)' }} />
            {locale === 'ar' ? 'ابدأ رحلتك الآن' : 'Start your journey now'}
          </div>
          <h2 className="text-2xl md:text-4xl font-bold mb-3" style={{ color: 'var(--color-text)' }}>{t.title}</h2>
          <p className="text-base md:text-lg mb-8 max-w-xl mx-auto" style={{ color: 'var(--color-text-secondary)' }}>{t.subtitle}</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button href={`/${locale}/register`} size="lg">{t.cta}</Button>
            <Button href="#features" variant="secondary" size="lg">{locale === 'ar' ? 'اكتشف المميزات' : 'Explore Features'}</Button>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-5 mt-6 pt-6" style={{ borderTop: '1px solid var(--color-border)' }}>
            {[
              { text: locale === 'ar' ? 'مجاني للأبد' : 'Free Forever Plan' },
              { text: locale === 'ar' ? 'بدون بطاقة ائتمان' : 'No Credit Card' },
              { text: locale === 'ar' ? 'إعداد في دقائق' : 'Setup in Minutes' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-1.5">
                <span className="w-4 h-4 rounded-full flex items-center justify-center" style={{ backgroundColor: 'color-mix(in srgb, var(--color-success) 15%, transparent)' }}>
                  <svg className="w-2.5 h-2.5" style={{ color: 'var(--color-success)' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="m5 12 5 5L20 7" /></svg>
                </span>
                <span className="text-xs font-medium" style={{ color: 'var(--color-text-secondary)' }}>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
