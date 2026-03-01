import { getDictionary } from '@/lib/i18n';
import { blogPosts } from '@/content/blog/posts';
import Link from 'next/link';
import Badge from '@/components/ui/Badge';
import { IconArrowRight, IconArrowLeft } from '@/components/icons';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  const params = [];
  for (const post of blogPosts) {
    params.push({ locale: 'ar', slug: post.slug });
    params.push({ locale: 'en', slug: post.slug });
  }
  return params;
}

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  const data = post[locale];
  return { title: data.title, description: data.excerpt };
}

export default async function BlogPostPage({ params }) {
  const { locale, slug } = await params;
  const dict = getDictionary(locale);
  const t = dict.blog;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();
  const data = post[locale];
  const Arrow = locale === 'ar' ? IconArrowLeft : IconArrowRight;

  // Related posts (other posts)
  const related = blogPosts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <section className="py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back link */}
        <Link
          href={`/${locale}/blog`}
          className="inline-flex items-center gap-1.5 text-sm font-medium mb-8 transition-opacity hover:opacity-80"
          style={{ color: 'var(--color-primary)' }}
        >
          {locale === 'ar' ? <IconArrowRight className="w-4 h-4" /> : <IconArrowLeft className="w-4 h-4" />}
          {t.backToBlog}
        </Link>

        {/* Header */}
        <div className="mb-8">
          <Badge variant="primary" className="mb-4">{data.category}</Badge>
          <h1 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: 'var(--color-text)' }}>
            {data.title}
          </h1>
          <div className="flex items-center gap-4 text-sm" style={{ color: 'var(--color-text-muted)' }}>
            <span>{t.publishedOn} {data.date}</span>
            <span>{data.readTime} {t.readTime}</span>
          </div>
        </div>

        {/* Table of Contents */}
        <div className="mb-10 p-5 rounded-2xl" style={{ backgroundColor: 'var(--color-bg-secondary)', border: '1px solid var(--color-border)' }}>
          <h3 className="font-semibold text-sm mb-3" style={{ color: 'var(--color-text)' }}>{t.tableOfContents}</h3>
          <ul className="space-y-2">
            {data.content.map((section, i) => (
              <li key={i}>
                <a href={`#section-${i}`} className="text-sm transition-opacity hover:opacity-80" style={{ color: 'var(--color-primary)' }}>
                  {section.heading}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Content */}
        <div className="prose-custom mb-16">
          {data.content.map((section, i) => (
            <div key={i} id={`section-${i}`}>
              <h2>{section.heading}</h2>
              <p>{section.text}</p>
            </div>
          ))}
        </div>

        {/* Separator */}
        <div className="separator mb-16" />

        {/* Related Posts */}
        <div>
          <h3 className="text-2xl font-bold mb-6" style={{ color: 'var(--color-text)' }}>{t.relatedPosts}</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {related.map((rp) => {
              const rd = rp[locale];
              return (
                <Link
                  key={rp.slug}
                  href={`/${locale}/blog/${rp.slug}`}
                  className="card-bordered p-4 block group"
                >
                  <Badge variant="primary" className="mb-2">{rd.category}</Badge>
                  <h4 className="font-semibold text-sm mb-1 group-hover:opacity-80 transition-opacity" style={{ color: 'var(--color-text)' }}>
                    {rd.title}
                  </h4>
                  <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{rd.date}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
