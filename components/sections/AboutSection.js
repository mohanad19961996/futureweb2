import SectionHeader from '@/components/ui/SectionHeader';
import Button from '@/components/ui/Button';
import ScrollReveal from '@/components/ui/ScrollReveal';

export default function AboutSection({ locale, dict }) {
  const t = dict.about;
  return (
    <section id="about" className="py-10 md:py-14 relative overflow-hidden section-bg-gradient-up">
      <div className="section-divider" />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <ScrollReveal className="reveal reveal-up">
          <SectionHeader title={t.title} subtitle={t.subtitle} />
        </ScrollReveal>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {t.stats.map((stat, i) => (
            <ScrollReveal key={i} className={`reveal reveal-up stagger-${i + 1}`}>
            <div className="stat-card group py-2.5 px-3">
              <div className="text-xl md:text-2xl font-bold number-counter mb-0.5">{stat.value}</div>
              <div className="text-[0.65rem] font-medium" style={{ color: 'var(--color-text-muted)' }}>{stat.label}</div>
            </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <ScrollReveal className="reveal reveal-left stagger-1">
          <div className="card-glow p-5 group h-full">
            <div className="icon-box w-9 h-9 mb-2 text-white" style={{ background: 'var(--gradient-primary)', color: '#fff' }}>
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" /></svg>
            </div>
            <h3 className="text-base font-bold mb-1" style={{ color: 'var(--color-text)' }}>{t.mission}</h3>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>{t.missionText}</p>
          </div>
          </ScrollReveal>
          <ScrollReveal className="reveal reveal-right stagger-2">
          <div className="card-glow p-5 group h-full">
            <div className="icon-box w-9 h-9 mb-2 text-white" style={{ background: 'var(--gradient-primary)', color: '#fff' }}>
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" /></svg>
            </div>
            <h3 className="text-base font-bold mb-1" style={{ color: 'var(--color-text)' }}>{t.vision}</h3>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>{t.visionText}</p>
          </div>
          </ScrollReveal>
        </div>

        {/* Values + Team combined row */}
        <div className="grid md:grid-cols-2 gap-4">
          {/* Values compact */}
          <div>
            <h3 className="text-base font-bold mb-3" style={{ color: 'var(--color-text)' }}>{t.values}</h3>
            <div className="space-y-2">
              {t.valueItems.map((v, i) => (
                <div key={i} className="card-accent p-3 flex items-start gap-3 group hover-line-reveal">
                  <div className="w-7 h-7 rounded-full shrink-0 flex items-center justify-center text-xs font-bold text-white" style={{ background: 'var(--gradient-primary)' }}>
                    {i + 1}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold mb-0.5" style={{ color: 'var(--color-text)' }}>{v.title}</h4>
                    <p className="text-[0.65rem] leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Team compact */}
          <div className="section-box py-5 px-5" style={{ backgroundColor: 'var(--color-bg-elevated)' }}>
            <h3 className="text-base font-bold text-center mb-4" style={{ color: 'var(--color-text)' }}>{t.team}</h3>
            <div className="grid grid-cols-2 gap-4">
              {t.teamMembers.map((m, i) => (
                <div key={i} className="text-center group">
                  <div className="team-avatar w-12 h-12 rounded-full mx-auto mb-1.5 flex items-center justify-center text-lg font-bold text-white cursor-pointer relative" style={{ background: 'var(--gradient-primary)' }}>
                    {m.name.charAt(0)}
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2" style={{ background: 'var(--color-success)', borderColor: 'var(--color-bg-elevated)' }} />
                  </div>
                  <h4 className="font-bold text-[0.65rem]" style={{ color: 'var(--color-text)' }}>{m.name}</h4>
                  <p className="text-[0.6rem] font-medium" style={{ color: 'var(--color-primary)' }}>{m.role}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-4">
              <Button href="#contact" variant="secondary" size="sm">{locale === 'ar' ? 'تواصل معنا' : 'Get in Touch'}</Button>
            </div>
          </div>
        </div>
      </div>
      <div className="section-divider mt-8" />
    </section>
  );
}
