export const locales = ['de', 'en'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'de';

/** Cookie, in dem die zuletzt gewählte Sprache für die Weiterleitung von `/` steht */
export const LOCALE_COOKIE = 'i18n-lang';

export function parseLocale(value: string | undefined | null): Locale | null {
  if (value === undefined || value === null) return null;
  return locales.find((locale) => locale === value) ?? null;
}

/** Setzt die Sprache vor einen Pfad: `('en', '/links')` → `/en/links`, `('de', '/')` → `/de` */
export function localizePath(locale: Locale, path: string): string {
  if (path === '/' || path === '') return `/${locale}`;
  return `/${locale}${path.startsWith('/') ? path : `/${path}`}`;
}

/** Entfernt ein Sprach-Präfix: `/en/links` → `/links`, `/de` → `/` */
export function stripLocale(pathname: string): string {
  const [, first, ...rest] = pathname.split('/');
  if (parseLocale(first) === null) return pathname;
  return `/${rest.join('/')}`;
}
