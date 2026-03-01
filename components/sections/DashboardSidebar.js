'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { IconHome, IconDomain, IconTemplates, IconAnalytics, IconSettings, IconArticle } from '@/components/icons';

const sidebarItems = [
  { key: 'overview', icon: IconHome, href: '' },
  { key: 'sites', icon: IconDomain, href: 'sites' },
  { key: 'articles', icon: IconArticle, href: 'articles' },
  { key: 'templates', icon: IconTemplates, href: 'templates' },
  { key: 'domains', icon: IconDomain, href: 'domains' },
  { key: 'analytics', icon: IconAnalytics, href: 'analytics' },
  { key: 'settings', icon: IconSettings, href: 'settings' },
];

export default function DashboardSidebar({ locale, dict }) {
  const t = dict.dashboard;
  const pathname = usePathname();
  const basePath = `/${locale}/dashboard`;

  function isActive(href) {
    if (href === '') return pathname === basePath || pathname === `${basePath}/`;
    return pathname.startsWith(`${basePath}/${href}`);
  }

  return (
    <aside
      className="hidden md:flex flex-col w-64 shrink-0 p-4 h-screen sticky top-0"
      style={{ backgroundColor: 'var(--color-bg-elevated)', borderInlineEnd: '1px solid var(--color-border)' }}
    >
      {/* Logo */}
      <Link href={`/${locale}`} className="flex items-center gap-2 px-3 py-4 mb-4">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-white text-sm" style={{ background: 'var(--gradient-primary)' }}>
          F
        </div>
        <span className="font-bold" style={{ color: 'var(--color-text)' }}>Future-Web</span>
      </Link>

      {/* Nav items */}
      <nav className="flex-1 space-y-1">
        {sidebarItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          const href = item.href === '' ? basePath : `${basePath}/${item.href}`;
          return (
            <Link
              key={item.key}
              href={href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors"
              style={{
                backgroundColor: active ? 'var(--color-primary-light)' : 'transparent',
                color: active ? 'var(--color-primary)' : 'var(--color-text-secondary)',
              }}
            >
              <Icon className="w-5 h-5" />
              {t[item.key]}
            </Link>
          );
        })}
      </nav>

      {/* Upgrade card */}
      <div className="p-4 rounded-2xl mt-4" style={{ background: 'var(--gradient-primary)' }}>
        <p className="text-white text-sm font-semibold mb-1">{t.upgrade}</p>
        <p className="text-white/70 text-xs mb-3">{t.proPlan}</p>
        <button className="w-full py-2 rounded-lg text-sm font-medium bg-white cursor-pointer" style={{ color: 'var(--color-primary)' }}>
          {t.upgrade}
        </button>
      </div>
    </aside>
  );
}
