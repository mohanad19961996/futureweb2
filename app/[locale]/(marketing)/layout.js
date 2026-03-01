import { getDictionary } from '@/lib/i18n';
import Navbar from '@/components/sections/Navbar';
import Footer from '@/components/sections/Footer';

export default async function MarketingLayout({ children, params }) {
  const { locale } = await params;
  const dict = getDictionary(locale);

  return (
    <>
      <Navbar locale={locale} dict={dict} />
      <main className="min-h-screen">{children}</main>
      <Footer locale={locale} dict={dict} />
    </>
  );
}
