import Link from 'next/link';
import { IconTwitter, IconGithub } from '@/components/icons';

export default function Footer({ locale, dict }) {
  const t = dict.footer;
  return (
    <footer style={{ backgroundColor: 'var(--color-bg-secondary)', borderTop: '2px solid var(--color-border)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-2">
            <Link href={`/${locale}`} className="flex items-center gap-2 mb-4">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-white text-sm logo-badge"
                style={{ background: 'var(--gradient-primary)' }}
              >
                F
              </div>
              <span className="font-bold text-lg logo-text">
                Future-Web
              </span>
            </Link>
            <p className="text-sm mb-6 max-w-xs" style={{ color: 'var(--color-text-secondary)' }}>
              {t.description}
            </p>
            <div className="flex gap-3">
              <a href="#" className="p-2 rounded-lg transition-all duration-200 hover:scale-110" style={{ color: 'var(--color-text-muted)', backgroundColor: 'var(--color-bg-tertiary)' }}>
                <IconTwitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg transition-all duration-200 hover:scale-110" style={{ color: 'var(--color-text-muted)', backgroundColor: 'var(--color-bg-tertiary)' }}>
                <IconGithub className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Product — anchor links */}
          <div>
            <h4 className="font-semibold text-sm mb-4" style={{ color: 'var(--color-text)' }}>{t.product}</h4>
            <ul className="space-y-2.5">
              <li><a href={`/${locale}#features`} className="text-sm transition-colors hover:text-[var(--color-primary)]" style={{ color: 'var(--color-text-secondary)' }}>{dict.nav.features}</a></li>
              <li><a href={`/${locale}#templates`} className="text-sm transition-colors hover:text-[var(--color-primary)]" style={{ color: 'var(--color-text-secondary)' }}>{dict.nav.templates}</a></li>
              <li><a href={`/${locale}#pricing`} className="text-sm transition-colors hover:text-[var(--color-primary)]" style={{ color: 'var(--color-text-secondary)' }}>{dict.nav.pricing}</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-sm mb-4" style={{ color: 'var(--color-text)' }}>{t.company}</h4>
            <ul className="space-y-2.5">
              <li><a href={`/${locale}#about`} className="text-sm transition-colors hover:text-[var(--color-primary)]" style={{ color: 'var(--color-text-secondary)' }}>{dict.nav.about}</a></li>
              <li><a href={`/${locale}#blog`} className="text-sm transition-colors hover:text-[var(--color-primary)]" style={{ color: 'var(--color-text-secondary)' }}>{dict.nav.blog}</a></li>
              <li><a href={`/${locale}#contact`} className="text-sm transition-colors hover:text-[var(--color-primary)]" style={{ color: 'var(--color-text-secondary)' }}>{dict.nav.contact}</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-sm mb-4" style={{ color: 'var(--color-text)' }}>{t.support}</h4>
            <ul className="space-y-2.5">
              <li><a href="#" className="text-sm transition-colors hover:text-[var(--color-primary)]" style={{ color: 'var(--color-text-secondary)' }}>{t.helpCenter}</a></li>
              <li><a href="#" className="text-sm transition-colors hover:text-[var(--color-primary)]" style={{ color: 'var(--color-text-secondary)' }}>{t.documentation}</a></li>
              <li><a href="#" className="text-sm transition-colors hover:text-[var(--color-primary)]" style={{ color: 'var(--color-text-secondary)' }}>{t.community}</a></li>
            </ul>
          </div>
        </div>

        <div className="separator my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
            &copy; {new Date().getFullYear()} Future-Web. {t.rights}.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-xs transition-colors hover:opacity-80" style={{ color: 'var(--color-text-muted)' }}>{t.privacy}</a>
            <a href="#" className="text-xs transition-colors hover:opacity-80" style={{ color: 'var(--color-text-muted)' }}>{t.terms}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
