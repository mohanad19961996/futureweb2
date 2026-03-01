'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';

export default function LanguageSwitcher({ locale, dict }) {
  const pathname = usePathname();
  const targetLocale = locale === 'ar' ? 'en' : 'ar';
  const targetPath = pathname.replace(`/${locale}`, `/${targetLocale}`);
  const label = targetLocale === 'en' ? 'English' : 'العربية';

  return (
    <Link
      href={targetPath}
      className="flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-semibold border transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
      style={{
        color: 'var(--color-primary)',
        borderColor: 'color-mix(in srgb, var(--color-primary) 30%, transparent)',
        backgroundColor: 'color-mix(in srgb, var(--color-primary) 8%, transparent)',
      }}
    >
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
      {label}
    </Link>
  );
}
