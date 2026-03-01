import { getDictionary } from '@/lib/i18n';
import { seedArticles } from '@/content/articles/articles';
import ArticleDetailClient from '@/components/sections/ArticleDetailClient';

export async function generateStaticParams() {
  const params = [];
  for (const article of seedArticles) {
    for (const locale of ['ar', 'en']) {
      params.push({ locale, slug: article.slug });
    }
  }
  return params;
}

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const dict = getDictionary(locale);
  const article = seedArticles.find((a) => a.slug === slug);
  if (!article) return { title: dict.articles.title };
  const data = article[locale] || article.en;
  return { title: data.title, description: data.excerpt };
}

export default async function ArticleDetailPage({ params }) {
  const { locale, slug } = await params;
  const dict = getDictionary(locale);
  return <ArticleDetailClient locale={locale} dict={dict} slug={slug} />;
}
