'use client';

import { useParams } from 'next/navigation';
import { defaultLocale, LOCALE_COOKIE, localizePath, parseLocale, type Locale } from '@/i18n/locale';

/** Sprachwahl ein Jahr merken, damit `/` beim nächsten Besuch direkt in die richtige Sprache führt */
const LOCALE_COOKIE_MAX_AGE_SECONDS = 365 * 24 * 60 * 60;

/** Aktuelle Sprache aus dem `[lang]`-Segment der URL */
export function useLocale(): Locale {
  const params = useParams<{ lang: string }>();
  return parseLocale(params?.lang) ?? defaultLocale;
}

/** Liefert eine Funktion, die interne Pfade mit der aktuellen Sprache präfixiert */
export function useLocalizedPath(): (path: string) => string {
  const locale = useLocale();
  return (path: string) => localizePath(locale, path);
}

/** Merkt die gewählte Sprache für die Weiterleitung von `/` im Proxy */
export function persistLocale(locale: Locale): void {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${LOCALE_COOKIE_MAX_AGE_SECONDS}; samesite=lax`;
}
