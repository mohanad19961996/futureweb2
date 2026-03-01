'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { NAV_LINKS } from '@/lib/constants';
import { IconMenu, IconX, IconChevronDown } from '@/components/icons';
import Button from '@/components/ui/Button';

export default function MobileMenu({ locale, dict }) {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [expanded, setExpanded] = useState({});
  const pathname = usePathname();
  const isHome = pathname === `/${locale}` || pathname === `/${locale}/`;

  function handleClose() {
    setClosing(true);
    setTimeout(() => {
      setOpen(false);
      setClosing(false);
    }, 250);
  }

  function handleAnchorClick(href) {
    handleClose();
    const id = href.replace('#', '');
    if (isHome) {
      setTimeout(() => {
        if (id === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const el = document.getElementById(id);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 300);
    } else {
      window.location.href = `/${locale}${href}`;
    }
  }

  function toggleGroup(key) {
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  function renderLink(link) {
    return link.anchor ? (
      <button
        key={link.key}
        onClick={() => handleAnchorClick(link.href)}
        className="text-lg font-medium py-2 transition-colors text-start cursor-pointer"
        style={{ color: 'var(--color-text)', borderBottom: '1px solid var(--color-border)' }}
      >
        {dict.nav[link.key]}
      </button>
    ) : (
      <Link
        key={link.key}
        href={`/${locale}${link.href}`}
        onClick={handleClose}
        className="text-lg font-medium py-2 transition-colors"
        style={{ color: 'var(--color-text)', borderBottom: '1px solid var(--color-border)' }}
      >
        {dict.nav[link.key]}
      </Link>
    );
  }

  return (
    <>
      <button
        onClick={() => (open ? handleClose() : setOpen(true))}
        className="p-2 cursor-pointer"
        style={{ color: 'var(--color-text)' }}
        aria-label="Menu"
      >
        {open ? <IconX /> : <IconMenu />}
      </button>

      {open && (
        <>
          <div
            className={`fixed inset-0 top-16 z-30 bg-black/30 ${closing ? '' : 'mobile-overlay'}`}
            onClick={handleClose}
            style={closing ? { opacity: 0, transition: 'opacity 0.25s ease' } : undefined}
          />
          <div
            className={`fixed inset-y-0 end-0 top-16 z-40 w-[280px] p-6 overflow-y-auto mobile-drawer ${closing ? 'is-closing' : ''}`}
            style={{ backgroundColor: 'var(--color-bg)' }}
          >
            <div className="flex flex-col gap-4">
              {NAV_LINKS.map((link) =>
                link.dropdown ? (
                  <div key={link.key}>
                    <button
                      onClick={() => toggleGroup(link.key)}
                      className="flex items-center justify-between w-full text-lg font-medium py-2 cursor-pointer"
                      style={{ color: 'var(--color-text)', borderBottom: '1px solid var(--color-border)' }}
                    >
                      {dict.nav[link.key]}
                      <IconChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          expanded[link.key] ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <div className={`accordion-body ${expanded[link.key] ? 'is-open' : ''}`}>
                      <div>
                        <div className="flex flex-col gap-2 ps-4 pt-2 pb-1">
                          {link.children.map((child) =>
                            child.anchor ? (
                              <button
                                key={child.key}
                                onClick={() => handleAnchorClick(child.href)}
                                className="text-base py-1.5 transition-colors text-start cursor-pointer"
                                style={{ color: 'var(--color-text-secondary)' }}
                              >
                                {dict.nav[child.key]}
                              </button>
                            ) : (
                              <Link
                                key={child.key}
                                href={`/${locale}${child.href}`}
                                onClick={handleClose}
                                className="text-base py-1.5 transition-colors"
                                style={{ color: 'var(--color-text-secondary)' }}
                              >
                                {dict.nav[child.key]}
                              </Link>
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  renderLink(link)
                )
              )}
              <div className="flex flex-col gap-3 mt-4">
                <Button href={`/${locale}/login`} variant="secondary" onClick={handleClose}>
                  {dict.nav.login}
                </Button>
                <Button href={`/${locale}/register`} onClick={handleClose}>
                  {dict.nav.register}
                </Button>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
