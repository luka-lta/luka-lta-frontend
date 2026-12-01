import type { Metadata } from 'next';
import Links from './_components/Links';
import { createI18n } from '@/i18n/i18n';
import { parseLocale } from '@/i18n/locale';
import { buildPageMetadata } from '@/lib/metadata';

export async function generateMetadata({ params }: PageProps<'/[lang]/links'>): Promise<Metadata> {
  const locale = parseLocale((await params).lang);
  if (locale === null) return {};
  const { t } = createI18n(locale);

  return buildPageMetadata({ locale, title: t('seo.links_title'), description: t('seo.links_description'), path: '/links' });
}

export default function LinksPage() {
  return <Links />;
}
