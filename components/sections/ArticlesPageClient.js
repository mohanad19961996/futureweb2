'use client';

import { useState } from 'react';
import SectionHeader from '@/components/ui/SectionHeader';
import ScrollReveal from '@/components/ui/ScrollReveal';
import ArticleCard from '@/components/sections/ArticleCard';
import { useArticles } from '@/hooks/useArticles';
import { ARTICLE_CATEGORIES } from '@/content/articles/articles';

export default function ArticlesPageClient({ locale, dict }) {
  const { articles, loaded } = useArticles();
  const [filter, setFilter] = useState('all');
  const t = dict.articles;

  const published = articles.filter((a) => a.status === 'published');
  const filtered =
    filter === 'all'
      ? published
      : published.filter((a) => (a[locale] || a.en).category === filter);

  return (
    <section className="py-16 md:py-24 section-bg-tint min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="reveal reveal-up">
          <SectionHeader title={t.title} subtitle={t.subtitle} />
        </ScrollReveal>

        {/* Category filter */}
        <ScrollReveal className="reveal reveal-up stagger-1">
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            <button
              onClick={() => setFilter('all')}
              className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer"
              style={{
                backgroundColor: filter === 'all' ? 'var(--color-primary)' : 'var(--color-bg-tertiary)',
                color: filter === 'all' ? '#fff' : 'var(--color-text-secondary)',
              }}
            >
              {t.allCategories}
            </button>
            {ARTICLE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer"
                style={{
                  backgroundColor: filter === cat ? 'var(--color-primary)' : 'var(--color-bg-tertiary)',
                  color: filter === cat ? '#fff' : 'var(--color-text-secondary)',
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Articles grid */}
        {!loaded ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="rounded-2xl border h-72 animate-pulse"
                style={{ backgroundColor: 'var(--color-bg-tertiary)', borderColor: 'var(--color-border)' }}
              />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-base" style={{ color: 'var(--color-text-muted)' }}>
              {t.noArticles}
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((article, idx) => (
              <ScrollReveal key={article.id} className={`reveal reveal-up stagger-${(idx % 3) + 1}`}>
                <ArticleCard article={article} locale={locale} dict={dict} />
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
