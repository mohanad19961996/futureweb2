import Link from 'next/link';
import SectionHeader from '@/components/ui/SectionHeader';
import Badge from '@/components/ui/Badge';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { blogPosts } from '@/content/blog/posts';
import { IconArrowRight, IconArrowLeft } from '@/components/icons';

/* Free Unsplash — programming / coding */
const BLOG_IMAGES = [
  'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=260&fit=crop&auto=format', // code on monitor
  'https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=600&h=260&fit=crop&auto=format', // JavaScript code
  'https://images.unsplash.com/photo-1484417894907-623942c8ee29?w=600&h=260&fit=crop&auto=format', // HTML code on screen
];

export default function BlogSection({ locale, dict }) {
  const t = dict.blog;
  const Arrow = locale === 'ar' ? IconArrowLeft : IconArrowRight;
  const posts = blogPosts.slice(0, 3);

  return (
    <section id="blog" className="py-10 md:py-14 relative overflow-hidden section-bg-tint">
      <div className="section-divider" />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <ScrollReveal className="reveal reveal-up">
          <SectionHeader title={t.title} subtitle={t.subtitle} />
        </ScrollReveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {posts.map((post, idx) => {
            const data = post[locale];
            return (
              <ScrollReveal key={post.slug} className={`reveal reveal-up stagger-${idx + 1}`}>
              <Link href={`/${locale}/blog/${post.slug}`} className="card-elevated overflow-hidden group block hover-line-reveal h-full" style={{ borderWidth: '2px' }}>
                <div className="relative h-32 overflow-hidden" style={{ backgroundColor: 'var(--color-bg-tertiary)' }}>
                  <img
                    src={BLOG_IMAGES[idx % BLOG_IMAGES.length]}
                    alt={data.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-2 left-2 rtl:left-auto rtl:right-2">
                    <Badge variant="primary">{data.category}</Badge>
                  </div>
                </div>
                <div className="p-3">
                  <h2 className="text-sm font-bold mb-1 transition-colors" style={{ color: 'var(--color-text)' }}>
                    <span className="group-hover:text-[var(--color-primary)] transition-colors">{data.title}</span>
                  </h2>
                  <p className="text-xs mb-2 line-clamp-2 leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>{data.excerpt}</p>
                  <div className="flex items-center justify-between pt-2" style={{ borderTop: '1px solid var(--color-border)' }}>
                    <span className="text-[0.6rem] font-medium" style={{ color: 'var(--color-text-muted)' }}>{data.date} · {data.readTime} {t.readTime}</span>
                    <span className="link-arrow text-xs py-0.5 px-1.5">
                      {t.readMore}
                      <Arrow className="w-3 h-3 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
      <div className="section-divider mt-8" />
    </section>
  );
}
