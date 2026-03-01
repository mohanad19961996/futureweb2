import { getDictionary } from '@/lib/i18n';
import DashboardArticlesList from '@/components/sections/DashboardArticlesList';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return { title: dict.dashboard.articles };
}

export default async function DashboardArticlesPage({ params }) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return <DashboardArticlesList locale={locale} dict={dict} />;
}
