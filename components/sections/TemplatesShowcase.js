import SectionHeader from '@/components/ui/SectionHeader';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { templates } from '@/content/templates/data';
import { IconExternalLink } from '@/components/icons';

/* Free Unsplash — programming / web development */
const TEMPLATE_IMAGES = [
  'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=340&fit=crop&auto=format', // hands on laptop coding
  'https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=600&h=340&fit=crop&auto=format', // JavaScript code
  'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=600&h=340&fit=crop&auto=format', // colorful syntax highlighting
  'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=340&fit=crop&auto=format', // monitor with code
  'https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?w=600&h=340&fit=crop&auto=format', // coding close-up
  'https://images.unsplash.com/photo-1550439062-609e1531270e?w=600&h=340&fit=crop&auto=format', // developer workspace
];

export default function TemplatesShowcase({ locale, dict }) {
  const t = dict.templatesShowcase;
  const showcaseTemplates = templates.slice(0, 6);

  return (
    <section id="templates" className="py-10 md:py-14 relative overflow-hidden section-bg-mesh">
      <div className="section-divider" />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <ScrollReveal className="reveal reveal-up">
          <SectionHeader title={t.sectionTitle} subtitle={t.sectionSubtitle} />
        </ScrollReveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {showcaseTemplates.map((tpl, idx) => {
            const data = tpl[locale];
            return (
              <ScrollReveal key={tpl.id} className={`reveal reveal-up stagger-${idx + 1}`}>
              <div className="card-elevated overflow-hidden group hover-line-reveal h-full" style={{ borderWidth: '2px' }}>
                <div className="relative aspect-video overflow-hidden" style={{ backgroundColor: 'var(--color-bg-tertiary)' }}>
                  <img
                    src={TEMPLATE_IMAGES[idx % TEMPLATE_IMAGES.length]}
                    alt={data.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                    <span className="text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/20 backdrop-blur-sm border border-white/20">
                      <IconExternalLink className="w-3 h-3" />{t.preview}
                    </span>
                  </div>
                  <div className="absolute top-2 left-2 rtl:left-auto rtl:right-2">
                    <Badge variant="primary">{dict.templates[tpl.category] || tpl.category}</Badge>
                  </div>
                </div>
                <div className="p-3">
                  <h3 className="font-bold text-sm mb-0.5" style={{ color: 'var(--color-text)' }}>{data.name}</h3>
                  <p className="text-xs mb-2 line-clamp-1" style={{ color: 'var(--color-text-secondary)' }}>{data.desc}</p>
                  <Button variant="secondary" size="sm" className="w-full">
                    {t.useTemplate || (locale === 'ar' ? 'استخدم القالب' : 'Use Template')}
                  </Button>
                </div>
              </div>
              </ScrollReveal>
            );
          })}
        </div>
        <div className="text-center mt-8">
          <Button href={`/${locale}/register`} size="lg">{locale === 'ar' ? 'تصفح جميع القوالب' : 'Browse All Templates'}</Button>
        </div>
      </div>
      <div className="section-divider mt-8" />
    </section>
  );
}
