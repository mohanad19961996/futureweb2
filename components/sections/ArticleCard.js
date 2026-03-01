import Link from 'next/link';
import Badge from '@/components/ui/Badge';
import { IconArrowRight, IconArrowLeft } from '@/components/icons';

export default function ArticleCard({ article, locale, dict }) {
  const data = article[locale] || article.en;
  const Arrow = locale === 'ar' ? IconArrowLeft : IconArrowRight;

  return (
    <Link
      href={`/${locale}/articles/${article.slug}`}
      className="group block rounded-2xl border overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
      style={{ backgroundColor: 'var(--color-bg-elevated)', borderColor: 'var(--color-border)' }}
    >
      {/* Image */}
      <div className="relative h-44 overflow-hidden">
        <img
          src={article.imageUrl}
          alt={data.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        <div className="absolute top-3 start-3">
          <Badge variant="primary">{data.category}</Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3
          className="text-base font-bold mb-1.5 line-clamp-2 transition-colors duration-200 group-hover:text-[var(--color-primary)]"
          style={{ color: 'var(--color-text)' }}
        >
          {data.title}
        </h3>
        <p
          className="text-sm leading-relaxed line-clamp-2 mb-3"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          {data.excerpt}
        </p>
        <div className="flex items-center justify-between text-xs" style={{ color: 'var(--color-text-muted)' }}>
          <div className="flex items-center gap-3">
            <span>{data.date}</span>
            <span>{data.readTime} {dict.articles.readTime}</span>
          </div>
          <span className="flex items-center gap-1 font-medium transition-colors group-hover:text-[var(--color-primary)]">
            {dict.articles.readMore}
            <Arrow className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  );
}
