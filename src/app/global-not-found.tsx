import type { Metadata } from 'next';
import Link from 'next/link';
import { dmMono, sora } from '@/app/fonts';
import { themeInitScript } from '@/components/theme/themeScript';
import { createI18n } from '@/i18n/i18n';
import { localizePath, locales } from '@/i18n/locale';
import { SITE_NAME } from '@/lib/metadata';
import '@/app/globals.css';

export const metadata: Metadata = {
  title: `404 | ${SITE_NAME}`,
  robots: { index: false, follow: false },
};

/**
 * 404 für URLs ohne passende Route. Hier gibt es kein `[lang]`-Segment,
 * daher stehen beide Sprachen untereinander.
 */
export default function GlobalNotFound() {
  return (
    <html lang="de" className={`dark ${sora.variable} ${dmMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript('ui-theme', 'dark') }} />
      </head>
      <body>
        <main className="flex min-h-dvh flex-col items-center justify-center bg-background px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-md text-center">
            <h1 className="text-9xl font-bold tracking-tight text-primary">404</h1>
            {locales.map((locale) => {
              const { t } = createI18n(locale);
              return (
                <div key={locale} lang={locale} className="mt-6">
                  <p className="text-2xl font-semibold tracking-tight text-foreground">
                    {t('seo.not_found_text')}
                  </p>
                  <Link
                    href={localizePath(locale, '/')}
                    className="mt-4 inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-xs transition-colors hover:bg-primary/90 focus:outline-hidden focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  >
                    {t('seo.not_found_back')}
                  </Link>
                </div>
              );
            })}
          </div>
        </main>
      </body>
    </html>
  );
}
