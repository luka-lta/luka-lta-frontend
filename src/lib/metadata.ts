import type { Metadata } from 'next';
import { localizePath, locales, type Locale } from '@/i18n/locale';

export const BASE_URL = 'https://luka-lta.dev';

export const SITE_NAME = 'Luka Dev Studio';

/** Standard-Vorschaubild für Link-Vorschauen, wenn eine Seite kein eigenes hat */
export const DEFAULT_OG_IMAGE = 'https://avatars.githubusercontent.com/u/67432564?s=400';

interface PageMetadataOptions {
  locale: Locale;
  title: string;
  description?: string;
  /** Pfad ohne Sprach-Präfix, z.B. `/privacy` */
  path: string;
  image?: string;
  noIndex?: boolean;
}

/** Title, Description, Canonical, hreflang und OG/Twitter für eine Seite */
export function buildPageMetadata({
  locale,
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const canonical = localizePath(locale, path);
  const languages = Object.fromEntries(locales.map((lang) => [lang, localizePath(lang, path)]));

  return {
    title,
    description,
    alternates: noIndex ? undefined : {
      canonical,
      languages: { ...languages, 'x-default': localizePath('de', path) },
    },
    robots: noIndex ? { index: false, follow: false } : undefined,
    openGraph: {
      type: 'website',
      url: canonical,
      siteName: SITE_NAME,
      title,
      description,
      locale: locale === 'de' ? 'de_DE' : 'en_US',
      images: [image],
    },
    twitter: {
      card: 'summary',
      title,
      description,
      images: [image],
    },
  };
}
