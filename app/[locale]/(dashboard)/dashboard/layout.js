import { getDictionary } from '@/lib/i18n';
import DashboardSidebar from '@/components/sections/DashboardSidebar';
import DashboardHeader from '@/components/sections/DashboardHeader';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return { title: dict.nav.dashboard };
}

export default async function DashboardLayout({ children, params }) {
  const { locale } = await params;
  const dict = getDictionary(locale);

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: 'var(--color-bg-secondary)' }}>
      <DashboardSidebar locale={locale} dict={dict} />
      <div className="flex-1 flex flex-col min-h-screen">
        <DashboardHeader locale={locale} dict={dict} />
        <main className="flex-1 p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}
