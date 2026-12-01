import type { Metadata } from 'next';
import Privacy from './_components/Privacy';
import { createI18n } from '@/i18n/i18n';
import { parseLocale } from '@/i18n/locale';
import { buildPageMetadata } from '@/lib/metadata';

export async function generateMetadata({ params }: PageProps<'/[lang]/privacy'>): Promise<Metadata> {
  const locale = parseLocale((await params).lang);
  if (locale === null) return {};
  const { t } = createI18n(locale);

  return buildPageMetadata({
    locale,
    title: t('seo.privacy_title'),
    description: t('seo.privacy_description'),
    path: '/privacy',
  });
}

export default function PrivacyPage() {
  return <Privacy />;
}
