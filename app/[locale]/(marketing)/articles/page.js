import { getDictionary } from '@/lib/i18n';
import ArticlesPageClient from '@/components/sections/ArticlesPageClient';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return {
    title: dict.articles.title,
    description: dict.articles.subtitle,
  };
}

export default async function ArticlesPage({ params }) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return <ArticlesPageClient locale={locale} dict={dict} />;
}
