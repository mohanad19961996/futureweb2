import ScrollReveal from '@/components/ui/ScrollReveal';

const MOCK_BRANDS = [
  { name: 'TechCorp', letters: 'TC' },
  { name: 'CloudBase', letters: 'CB' },
  { name: 'DataFlow', letters: 'DF' },
  { name: 'NetScale', letters: 'NS' },
  { name: 'AppForge', letters: 'AF' },
  { name: 'DevSync', letters: 'DS' },
];

export default function SocialProof({ dict }) {
  return (
    <section className="py-12 section-bg-tint">
      <ScrollReveal className="reveal reveal-up max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <p
          className="text-center text-sm font-medium mb-8"
          style={{ color: 'var(--color-text-muted)' }}
        >
          {dict.socialProof.title}
        </p>
        <div
          className="relative overflow-hidden"
          style={{
            maskImage:
              'linear-gradient(90deg, transparent, black 15%, black 85%, transparent)',
            WebkitMaskImage:
              'linear-gradient(90deg, transparent, black 15%, black 85%, transparent)',
          }}
        >
          <div className="marquee-track">
            {[...MOCK_BRANDS, ...MOCK_BRANDS].map((brand, i) => (
              <div
                key={i}
                className="flex items-center gap-3 shrink-0 px-6 opacity-50 hover:opacity-100 transition-opacity duration-300 cursor-default"
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold shrink-0"
                  style={{ background: 'var(--gradient-primary)' }}
                >
                  {brand.letters}
                </div>
                <span
                  className="text-sm font-semibold whitespace-nowrap"
                  style={{ color: 'var(--color-text-secondary)' }}
                >
                  {brand.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
