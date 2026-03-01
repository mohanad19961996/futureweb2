import SectionHeader from '@/components/ui/SectionHeader';
import Button from '@/components/ui/Button';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { getIcon } from '@/components/icons';

const ICON_GRADIENTS = [
  'linear-gradient(135deg, #7c3aed, #a78bfa)',
  'linear-gradient(135deg, #2563eb, #60a5fa)',
  'linear-gradient(135deg, #059669, #34d399)',
  'linear-gradient(135deg, #e11d48, #fb7185)',
  'linear-gradient(135deg, #d97706, #fbbf24)',
  'linear-gradient(135deg, #0891b2, #22d3ee)',
  'linear-gradient(135deg, #7c3aed, #ec4899)',
  'linear-gradient(135deg, #059669, #2563eb)',
  'linear-gradient(135deg, #e11d48, #d97706)',
];

export default function FeatureGrid({ locale, dict }) {
  const t = dict.features;

  return (
    <section id="features" className="py-10 md:py-14 section-bg-gradient-down">
      <div className="section-divider" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <ScrollReveal className="reveal reveal-up">
          <SectionHeader title={t.sectionTitle} subtitle={t.sectionSubtitle} />
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {t.items.map((item, i) => {
            const Icon = getIcon(item.icon);
            return (
              <ScrollReveal key={i} className={`reveal reveal-up stagger-${(i % 3) + 1}`}>
                <div
                  className="group relative p-5 rounded-2xl border h-full transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                  style={{
                    backgroundColor: 'var(--color-bg-elevated)',
                    borderColor: 'var(--color-border)',
                  }}
                >
                  {/* Subtle gradient glow on hover */}
                  <div
                    className="absolute -top-10 -end-10 w-28 h-28 rounded-full opacity-0 group-hover:opacity-[0.07] transition-opacity duration-500"
                    style={{ background: ICON_GRADIENTS[i % ICON_GRADIENTS.length] }}
                  />

                  {/* Icon */}
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 text-white transition-transform duration-300 group-hover:scale-110"
                    style={{ background: ICON_GRADIENTS[i % ICON_GRADIENTS.length] }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>

                  {/* Content */}
                  <h3
                    className="text-[15px] font-bold mb-1.5"
                    style={{ color: 'var(--color-text)' }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: 'var(--color-text-secondary)' }}
                  >
                    {item.desc}
                  </p>

                  {/* Bottom accent line */}
                  <div
                    className="absolute bottom-0 start-0 h-[2px] w-0 group-hover:w-full transition-all duration-500"
                    style={{ background: ICON_GRADIENTS[i % ICON_GRADIENTS.length] }}
                  />
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal className="reveal reveal-up">
          <div className="text-center mt-8">
            <Button href={`/${locale}/register`} size="lg">
              {locale === 'ar' ? 'ابدأ الآن مجاناً' : 'Get Started Free'}
            </Button>
          </div>
        </ScrollReveal>
      </div>
      <div className="section-divider mt-8" />
    </section>
  );
}
