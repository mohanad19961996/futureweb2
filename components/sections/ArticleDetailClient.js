'use client';

import Link from 'next/link';
import Badge from '@/components/ui/Badge';
import ScrollReveal from '@/components/ui/ScrollReveal';
import ArticleCard from '@/components/sections/ArticleCard';
import { useArticles } from '@/hooks/useArticles';
import { IconArrowRight, IconArrowLeft } from '@/components/icons';

export default function ArticleDetailClient({ locale, dict, slug }) {
  const { articles, loaded } = useArticles();
  const t = dict.articles;
  const BackArrow = locale === 'ar' ? IconArrowRight : IconArrowLeft;

  const article = articles.find((a) => a.slug === slug);

  if (!loaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-3 border-t-transparent rounded-full animate-spin" style={{ borderColor: 'var(--color-primary)', borderTopColor: 'transparent' }} />
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-lg font-medium" style={{ color: 'var(--color-text-muted)' }}>
          {locale === 'ar' ? 'المقال غير موجود' : 'Article not found'}
        </p>
        <Link href={`/${locale}/articles`} className="text-sm font-medium" style={{ color: 'var(--color-primary)' }}>
          {t.backToArticles}
        </Link>
      </div>
    );
  }

  const data = article[locale] || article.en;

  const related = articles
    .filter((a) => a.id !== article.id && a.status === 'published')
    .slice(0, 3);

  return (
    <article className="py-12 md:py-20 section-bg-tint min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back link */}
        <ScrollReveal className="reveal reveal-up">
          <Link
            href={`/${locale}/articles`}
            className="inline-flex items-center gap-2 text-sm font-medium mb-8 transition-colors hover:text-[var(--color-primary)]"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            <BackArrow className="w-4 h-4" />
            {t.backToArticles}
          </Link>
        </ScrollReveal>

        {/* Header */}
        <ScrollReveal className="reveal reveal-up stagger-1">
          <Badge variant="primary" className="mb-3">{data.category}</Badge>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 leading-tight" style={{ color: 'var(--color-text)' }}>
            {data.title}
          </h1>
          <div className="flex items-center gap-4 text-sm mb-8" style={{ color: 'var(--color-text-muted)' }}>
            <span>{t.publishedOn} {data.date}</span>
            <span>·</span>
            <span>{data.readTime} {t.readTime}</span>
          </div>
        </ScrollReveal>

        {/* Cover image */}
        {article.imageUrl && (
          <ScrollReveal className="reveal reveal-up stagger-2">
            <div className="rounded-2xl overflow-hidden mb-10 border" style={{ borderColor: 'var(--color-border)' }}>
              <img src={article.imageUrl} alt={data.title} className="w-full h-auto" />
            </div>
          </ScrollReveal>
        )}

        {/* Table of contents */}
        {data.content && data.content.length > 1 && (
          <ScrollReveal className="reveal reveal-up stagger-2">
            <div
              className="rounded-xl border p-5 mb-10"
              style={{ backgroundColor: 'var(--color-bg-elevated)', borderColor: 'var(--color-border)' }}
            >
              <h2 className="text-sm font-bold mb-3" style={{ color: 'var(--color-text)' }}>
                {t.tableOfContents}
              </h2>
              <nav className="space-y-1.5">
                {data.content.map((section, i) => (
                  <a
                    key={i}
                    href={`#section-${i}`}
                    className="block text-sm transition-colors hover:text-[var(--color-primary)]"
                    style={{ color: 'var(--color-text-secondary)' }}
                  >
                    {section.heading}
                  </a>
                ))}
              </nav>
            </div>
          </ScrollReveal>
        )}

        {/* Content sections */}
        {data.content && data.content.map((section, i) => (
          <ScrollReveal key={i} className={`reveal reveal-up stagger-${(i % 3) + 1}`}>
            <div id={`section-${i}`} className="mb-8">
              <h2 className="text-xl font-bold mb-3" style={{ color: 'var(--color-text)' }}>
                {section.heading}
              </h2>
              <p className="text-base leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                {section.text}
              </p>
            </div>
          </ScrollReveal>
        ))}

        {/* Divider */}
        <div className="h-px my-12" style={{ background: 'linear-gradient(90deg, transparent, var(--color-border), transparent)' }} />

        {/* Related articles */}
        {related.length > 0 && (
          <div>
            <h2 className="text-xl font-bold mb-6" style={{ color: 'var(--color-text)' }}>
              {t.relatedArticles}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {related.map((a, idx) => (
                <ScrollReveal key={a.id} className={`reveal reveal-up stagger-${idx + 1}`}>
                  <ArticleCard article={a} locale={locale} dict={dict} />
                </ScrollReveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
