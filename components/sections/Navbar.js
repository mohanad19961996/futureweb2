'use client';

import { useState, useRef, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { NAV_LINKS } from '@/lib/constants';
import { IconChevronDown } from '@/components/icons';
import AppearanceMenu from '@/components/ui/AppearanceMenu';
import LanguageSwitcher from '@/components/ui/LanguageSwitcher';
import MobileMenu from '@/components/sections/MobileMenu';
import ScrollProgress from '@/components/ui/ScrollProgress';
import Button from '@/components/ui/Button';

function scrollToSection(href) {
  const id = href.replace('#', '');
  if (id === 'home') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

/* Collect all section IDs from nav links (flat + nested) */
function getAllSectionIds() {
  const ids = [];
  for (const link of NAV_LINKS) {
    if (link.href) ids.push(link.href.replace('#', ''));
    if (link.children) {
      for (const child of link.children) {
        if (child.href) ids.push(child.href.replace('#', ''));
      }
    }
  }
  return ids;
}

/* Check if a link or any of its children match the active section */
function isLinkActive(link, activeSection) {
  if (link.href && link.href.replace('#', '') === activeSection) return true;
  if (link.children) {
    return link.children.some((c) => c.href && c.href.replace('#', '') === activeSection);
  }
  return false;
}

function useActiveSection() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const ids = getAllSectionIds();
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
    );

    els.forEach((el) => observer.observe(el));

    function handleScroll() {
      if (window.scrollY < 100) setActiveSection('home');
    }
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return activeSection;
}

function NavLink({ link, locale, dict, isHome, active }) {
  return link.anchor ? (
    <button
      onClick={() => {
        if (isHome) {
          scrollToSection(link.href);
        } else {
          window.location.href = `/${locale}${link.href}`;
        }
      }}
      className={`nav-link px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200${active ? ' nav-link-active' : ''}`}
      style={{ color: active ? 'var(--color-primary)' : 'var(--color-text-secondary)' }}
    >
      {dict.nav[link.key]}
    </button>
  ) : (
    <Link
      href={`/${locale}${link.href}`}
      className={`nav-link px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200${active ? ' nav-link-active' : ''}`}
      style={{ color: active ? 'var(--color-primary)' : 'var(--color-text-secondary)' }}
    >
      {dict.nav[link.key]}
    </Link>
  );
}

function DropdownMenu({ link, locale, dict, isHome, active }) {
  const [open, setOpen] = useState(false);
  const timeoutRef = useRef(null);

  function handleEnter() {
    clearTimeout(timeoutRef.current);
    setOpen(true);
  }

  function handleLeave() {
    timeoutRef.current = setTimeout(() => setOpen(false), 150);
  }

  useEffect(() => {
    return () => clearTimeout(timeoutRef.current);
  }, []);

  return (
    <div
      className="relative"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <button
        className={`nav-link flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200${active ? ' nav-link-active' : ''}`}
        style={{ color: active ? 'var(--color-primary)' : 'var(--color-text-secondary)' }}
        onClick={() => setOpen((v) => !v)}
      >
        {dict.nav[link.key]}
        <IconChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      <div
        className={`absolute top-full pt-2 ${open ? 'visible' : 'invisible'}`}
        style={{ minWidth: '180px', right: 0 }}
      >
        <div
          className={`rounded-xl border py-1.5 shadow-lg backdrop-blur-xl transition-all duration-200 origin-top ${
            open
              ? 'opacity-100 scale-100 translate-y-0'
              : 'opacity-0 scale-95 -translate-y-1'
          }`}
          style={{
            backgroundColor: 'var(--color-bg-elevated)',
            borderColor: 'var(--color-border)',
          }}
        >
          {link.children.map((child) =>
            child.anchor ? (
              <button
                key={child.key}
                onClick={() => {
                  setOpen(false);
                  if (isHome) {
                    scrollToSection(child.href);
                  } else {
                    window.location.href = `/${locale}${child.href}`;
                  }
                }}
                className="w-full text-start px-4 py-2.5 text-sm font-medium transition-colors duration-150"
                style={{ color: 'var(--color-text-secondary)' }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = 'var(--color-text)')
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = 'var(--color-text-secondary)')
                }
              >
                {dict.nav[child.key]}
              </button>
            ) : (
              <Link
                key={child.key}
                href={`/${locale}${child.href}`}
                onClick={() => setOpen(false)}
                className="block px-4 py-2.5 text-sm font-medium transition-colors duration-150"
                style={{ color: 'var(--color-text-secondary)' }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = 'var(--color-text)')
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = 'var(--color-text-secondary)')
                }
              >
                {dict.nav[child.key]}
              </Link>
            )
          )}
        </div>
      </div>
    </div>
  );
}

export default function Navbar({ locale, dict }) {
  const pathname = usePathname();
  const isHome = pathname === `/${locale}` || pathname === `/${locale}/`;
  const activeSection = useActiveSection();

  return (
    <header className="sticky top-0 z-50 glass">
      <ScrollProgress />

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo + Appearance */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <button onClick={() => { if (isHome) scrollToSection('#home'); else window.location.href = `/${locale}`; }} className="flex items-center gap-2.5 group">
              <div
                className="logo-badge w-8 h-8 rounded-lg flex items-center justify-center font-bold text-white text-sm transition-transform duration-200 group-hover:scale-110"
                style={{ background: 'var(--gradient-primary)' }}
              >
                F
              </div>
              <span className="font-bold text-lg" style={{ color: 'var(--color-text)' }}>
                Future<span className="logo-text">-Web</span>
              </span>
            </button>
            <div className="w-px h-5 mx-1" style={{ backgroundColor: 'var(--color-border)' }} />
            <AppearanceMenu dict={dict} />
          </div>

          {/* Mobile Logo */}
          <button onClick={() => { if (isHome) scrollToSection('#home'); else window.location.href = `/${locale}`; }} className="flex lg:hidden items-center gap-2.5 group shrink-0">
            <div
              className="logo-badge w-8 h-8 rounded-lg flex items-center justify-center font-bold text-white text-sm transition-transform duration-200 group-hover:scale-110"
              style={{ background: 'var(--gradient-primary)' }}
            >
              F
            </div>
            <span className="font-bold text-lg" style={{ color: 'var(--color-text)' }}>
              Future<span className="logo-text">-Web</span>
            </span>
          </button>

          {/* Desktop Nav — centered */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) =>
              link.dropdown ? (
                <DropdownMenu
                  key={link.key}
                  link={link}
                  locale={locale}
                  dict={dict}
                  isHome={isHome}
                  active={isLinkActive(link, activeSection)}
                />
              ) : (
                <NavLink
                  key={link.key}
                  link={link}
                  locale={locale}
                  dict={dict}
                  isHome={isHome}
                  active={isLinkActive(link, activeSection)}
                />
              )
            )}
          </div>

          {/* Desktop Auth + Language */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <LanguageSwitcher locale={locale} dict={dict} />
            <Link
              href={`/${locale}/login`}
              className="btn-ghost px-3 py-2 rounded-lg text-sm font-medium"
            >
              {dict.nav.login}
            </Link>
            <Button href={`/${locale}/register`} size="sm">
              {dict.nav.register}
            </Button>
          </div>

          {/* Mobile */}
          <div className="flex lg:hidden items-center gap-2">
            <AppearanceMenu dict={dict} />
            <MobileMenu locale={locale} dict={dict} />
          </div>
        </div>
      </nav>
    </header>
  );
}
