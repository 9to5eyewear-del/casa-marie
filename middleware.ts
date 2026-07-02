import { NextRequest, NextResponse } from 'next/server';
import { locales, defaultLocale } from './lib/i18n';

const PUBLIC_FILE = /\.(.*)$/;

/**
 * Locale routing:
 *   - `/`            → `/he` (default, Hebrew RTL)
 *   - `/en`, `/he`   → served as-is
 *   - everything else without a locale prefix is redirected under a locale,
 *     honouring the visitor's Accept-Language when possible.
 */
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.includes('/assets') ||
    PUBLIC_FILE.test(pathname)
  ) {
    return;
  }

  const hasLocale = locales.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`),
  );
  if (hasLocale) return;

  const accept = req.headers.get('accept-language') ?? '';
  const preferred = accept.toLowerCase().startsWith('he') ? 'he' : defaultLocale;

  const url = req.nextUrl.clone();
  url.pathname = `/${preferred}${pathname === '/' ? '' : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ['/((?!_next|api|favicon.ico).*)'],
};
