import { Inter, Cairo } from 'next/font/google';
import { getDictionary, getDirection } from '@/lib/i18n';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  variable: '--font-cairo',
  display: 'swap',
});

export async function generateStaticParams() {
  return [{ locale: 'ar' }, { locale: 'en' }];
}

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return {
    title: {
      default: dict.meta.siteTitle,
      template: `%s | Future-Web`,
    },
    description: dict.meta.siteDescription,
    openGraph: {
      title: dict.meta.siteTitle,
      description: dict.meta.siteDescription,
      siteName: 'Future-Web',
      locale: locale === 'ar' ? 'ar_SA' : 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: dict.meta.siteTitle,
      description: dict.meta.siteDescription,
    },
  };
}

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;
  const dir = getDirection(locale);
  const isArabic = locale === 'ar';

  return (
    <html lang={locale} dir={dir} data-theme="light" data-accent="violet" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var t = localStorage.getItem('fw-theme');
                var a = localStorage.getItem('fw-accent');
                if (t) document.documentElement.setAttribute('data-theme', t);
                if (a) document.documentElement.setAttribute('data-accent', a);
              } catch(e) {}
            `,
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${cairo.variable} antialiased`}
        style={{ fontFamily: isArabic ? 'var(--font-cairo), system-ui, sans-serif' : 'var(--font-inter), system-ui, sans-serif' }}
      >
        {children}
      </body>
    </html>
  );
}
