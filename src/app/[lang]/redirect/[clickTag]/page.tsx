import type { Metadata } from 'next';
import RedirectLink from './_components/RedirectLink';
import { createI18n } from '@/i18n/i18n';
import { parseLocale } from '@/i18n/locale';
import { buildPageMetadata } from '@/lib/metadata';

export async function generateMetadata({ params }: PageProps<'/[lang]/redirect/[clickTag]'>): Promise<Metadata> {
  const { lang, clickTag } = await params;
  const locale = parseLocale(lang);
  if (locale === null) return {};
  const { t } = createI18n(locale);

  return buildPageMetadata({ locale, title: t('redirect.title'), path: `/redirect/${clickTag}`, noIndex: true });
}

export default async function RedirectPage({ params }: PageProps<'/[lang]/redirect/[clickTag]'>) {
  const { clickTag } = await params;

  return <RedirectLink clickTag={clickTag} />;
}
