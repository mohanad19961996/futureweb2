import { getDictionary } from '@/lib/i18n';
import ArticleForm from '@/components/sections/ArticleForm';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return { title: dict.dashboard.addArticle };
}

export default async function NewArticlePage({ params }) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return <ArticleForm locale={locale} dict={dict} mode="create" />;
}
