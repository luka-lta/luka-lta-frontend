import type { Metadata } from 'next';
import Impressum from './_components/Impressum';
import { createI18n } from '@/i18n/i18n';
import { parseLocale } from '@/i18n/locale';
import { buildPageMetadata } from '@/lib/metadata';

export async function generateMetadata({ params }: PageProps<'/[lang]/impressum'>): Promise<Metadata> {
  const locale = parseLocale((await params).lang);
  if (locale === null) return {};
  const { t } = createI18n(locale);

  return buildPageMetadata({
    locale,
    title: t('seo.impressum_title'),
    description: t('seo.impressum_description'),
    path: '/impressum',
  });
}

export default function ImpressumPage() {
  return <Impressum />;
}
