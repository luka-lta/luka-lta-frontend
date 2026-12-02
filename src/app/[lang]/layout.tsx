import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Script from 'next/script';
import { dmMono, sora } from '@/app/fonts';
import Providers from './_components/Providers';
import { themeInitScript } from '@/components/theme/themeScript';
import { createI18n } from '@/i18n/i18n';
import { locales, parseLocale } from '@/i18n/locale';
import { BASE_URL, buildPageMetadata, SITE_NAME } from '@/lib/metadata';
import '@/app/globals.css';

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      name: 'Luka Liebenthal',
      jobTitle: 'Freelance Full Stack Developer',
      url: `${BASE_URL}/`,
      description: 'Founder of Luka Dev Studio. Freelance Full Stack Web Developer specializing in websites, '
        + 'landing pages, and web application development for businesses.',
      email: 'info@luka-lta.dev',
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'DE',
      },
      sameAs: [
        'https://github.com/luka-lta',
        'https://www.linkedin.com/in/luka-liebenthal-aa047931b/',
      ],
    },
    {
      '@type': 'Service',
      name: 'Freelance Web Development',
      provider: {
        '@type': 'Organization',
        name: SITE_NAME,
      },
      serviceType: 'Web Development',
      areaServed: 'DE',
      description: 'Custom websites, landing pages, and web application development with ongoing maintenance '
        + 'and support.',
      url: `${BASE_URL}/`,
    },
  ],
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<'/[lang]'>): Promise<Metadata> {
  const locale = parseLocale((await params).lang);
  if (locale === null) return {};
  const { t } = createI18n(locale);

  return {
    ...buildPageMetadata({
      locale,
      title: `${SITE_NAME} — Code that ships.`,
      description: t('seo.default_description'),
      path: '/',
    }),
    metadataBase: new URL(BASE_URL),
    title: {
      template: `%s | ${SITE_NAME}`,
      default: `${SITE_NAME} — Code that ships.`,
    },
    authors: [{ name: 'Luka Liebenthal' }],
    keywords: t('seo.keywords'),
    icons: {
      icon: [
        { url: '/lds-icon.svg', type: 'image/svg+xml' },
        { url: '/favicon.ico', type: 'image/x-icon' },
      ],
    },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const locale = parseLocale((await params).lang);
  if (locale === null) notFound();

  return (
    <html lang={locale} className={`dark ${sora.variable} ${dmMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript('ui-theme', 'dark') }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
        />
        <Providers locale={locale}>{children}</Providers>
        {process.env.VITE_SCRIPT_URL && (
          // Trackspire-Embed-Script: zählt Seitenaufrufe, Klicks auf data-trackspire-* und legt window.trackspire an
          <Script src={process.env.VITE_SCRIPT_URL} data-site-id={process.env.VITE_SITE_ID} strategy="afterInteractive" />
        )}
      </body>
    </html>
  );
}
