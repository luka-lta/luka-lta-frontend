import { NextResponse, type NextRequest } from 'next/server';
import { defaultLocale, LOCALE_COOKIE, localizePath, parseLocale, type Locale } from '@/i18n/locale';

/** Erste unterstützte Sprache aus dem Accept-Language-Header, sortiert nach q-Wert */
function detectLocale(request: NextRequest): Locale {
  const fromCookie = parseLocale(request.cookies.get(LOCALE_COOKIE)?.value);
  if (fromCookie !== null) return fromCookie;

  const header = request.headers.get('accept-language');
  if (header === null) return defaultLocale;

  const ranked = header
    .split(',')
    .map((part) => {
      const [tag, ...params] = part.trim().split(';');
      const quality = params.find((param) => param.trim().startsWith('q='));
      return { language: tag.slice(0, 2).toLowerCase(), q: quality ? Number(quality.trim().slice(2)) : 1.0 };
    })
    .sort((a, b) => b.q - a.q);

  for (const { language } of ranked) {
    const locale = parseLocale(language);
    if (locale !== null) return locale;
  }
  return defaultLocale;
}

/**
 * Jede Seite liegt unter `/de/...` oder `/en/...`. Pfade ohne Präfix werden umgeleitet:
 * `/` temporär nach Browsersprache, alte URLs (`/privacy`, `/project/x`, geteilte
 * `/redirect/...`-Links) dauerhaft auf die deutsche Fassung, die vorher die einzige URL war.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const [, firstSegment] = pathname.split('/');
  if (parseLocale(firstSegment) !== null) return NextResponse.next();

  const url = request.nextUrl.clone();
  if (pathname === '/') {
    url.pathname = localizePath(detectLocale(request), '/');
    return NextResponse.redirect(url, 307);
  }

  url.pathname = localizePath(defaultLocale, pathname);
  return NextResponse.redirect(url, 308);
}

export const config = {
  // API, Next-Interna und Dateien mit Endung (app-ads.txt, robots.txt, sitemap.xml, Icons) nicht anfassen
  matcher: ['/((?!api/|_next/|.*\\..*).*)'],
};
