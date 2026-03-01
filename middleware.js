import { NextResponse } from 'next/server';

const locales = ['ar', 'en'];
const defaultLocale = 'ar';

function getLocale(request) {
  const acceptLang = request.headers.get('accept-language') || '';
  if (acceptLang.includes('ar')) return 'ar';
  if (acceptLang.includes('en')) return 'en';
  return defaultLocale;
}

export function middleware(request) {
  const { pathname } = request.nextUrl;

  // Skip internal paths
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/illustrations') ||
    pathname.startsWith('/templates') ||
    pathname.startsWith('/logos') ||
    pathname.startsWith('/avatars') ||
    pathname.includes('.') // static files
  ) {
    return;
  }

  // Check if locale is in pathname
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (pathnameHasLocale) return;

  // Redirect to locale
  const locale = getLocale(request);
  request.nextUrl.pathname = `/${locale}${pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: ['/((?!_next|api|illustrations|templates|logos|avatars|.*\\..*).*)'],
};
