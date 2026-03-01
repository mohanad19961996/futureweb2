import { getDictionary } from '@/lib/i18n';
import Navbar from '@/components/sections/Navbar';

export default async function AuthLayout({ children, params }) {
  const { locale } = await params;
  const dict = getDictionary(locale);

  return (
    <>
      <Navbar locale={locale} dict={dict} />
      <main className="min-h-screen">{children}</main>
    </>
  );
}
