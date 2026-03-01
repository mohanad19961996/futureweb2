import SectionHeader from '@/components/ui/SectionHeader';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { IconStar } from '@/components/icons';

/* Free Unsplash portrait photos */
const AVATAR_IMAGES = [
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&auto=format', // man
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&auto=format', // woman
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&auto=format', // man 2
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&auto=format', // woman 2
];

export default function Testimonials({ dict }) {
  const t = dict.testimonials;
  return (
    <section id="testimonials" className="py-10 md:py-14 relative overflow-hidden section-bg-radial-center">
      <div className="section-divider" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <ScrollReveal className="reveal reveal-up">
          <SectionHeader title={t.sectionTitle} subtitle={t.sectionSubtitle} />
        </ScrollReveal>
        <div className="grid md:grid-cols-2 gap-5">
          {t.items.map((item, i) => (
            <ScrollReveal key={i} className={`reveal reveal-up stagger-${i + 1}`}>
            <div className="card-bordered glass-hover p-5 relative overflow-hidden group h-full" style={{ borderWidth: '2px' }}>
              <span className="quote-mark" style={{ fontSize: '3.5rem', top: '4px', left: '12px' }}>&ldquo;</span>
              <div className="relative z-10">
                <div className="flex gap-0.5 mb-2">
                  {[...Array(5)].map((_, j) => (
                    <IconStar key={j} className="w-3.5 h-3.5" style={{ color: 'var(--color-warn)' }} />
                  ))}
                </div>
                <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--color-text-secondary)' }}>
                  &ldquo;{item.text}&rdquo;
                </p>
                <div className="pt-3 flex items-center gap-2.5" style={{ borderTop: '1px solid var(--color-border)' }}>
                  <img
                    src={AVATAR_IMAGES[i % AVATAR_IMAGES.length]}
                    alt={item.name}
                    loading="lazy"
                    className="w-10 h-10 rounded-full object-cover shrink-0"
                    style={{ border: '2px solid var(--color-border)' }}
                  />
                  <div>
                    <div className="font-bold text-sm" style={{ color: 'var(--color-text)' }}>{item.name}</div>
                    <div className="text-xs font-medium" style={{ color: 'var(--color-primary)' }}>{item.role}</div>
                  </div>
                </div>
              </div>
            </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
      <div className="section-divider mt-8" />
    </section>
  );
}
