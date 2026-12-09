import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Landing from './_components/Landing';
import { fetchProjects } from '@/lib/projects/api';
import type { Project } from '@/lib/projects/schema';
import { createI18n } from '@/i18n/i18n';
import { parseLocale, type Locale } from '@/i18n/locale';
import { buildPageMetadata, SITE_NAME } from '@/lib/metadata';

/** Projektliste wird höchstens stündlich neu von der API geholt (ISR) */
export const revalidate = 3600;

export async function generateMetadata({ params }: PageProps<'/[lang]'>): Promise<Metadata> {
  const locale = parseLocale((await params).lang);
  if (locale === null) return {};
  const { t } = createI18n(locale);

  const metadata = buildPageMetadata({
    locale,
    title: `${SITE_NAME} — Code that ships.`,
    description: t('hero.description'),
    path: '/',
  });
  return { ...metadata, title: { absolute: `${SITE_NAME} — Code that ships.` } };
}

/** Ohne erreichbare API (z.B. im CI-Build) lädt der Client die Projekte selbst nach */
async function loadInitialProjects(locale: Locale): Promise<Project[] | undefined> {
  try {
    return await fetchProjects(locale);
  } catch {
    return undefined;
  }
}

export default async function LandingPage({ params }: PageProps<'/[lang]'>) {
  const locale = parseLocale((await params).lang);
  if (locale === null) notFound();

  return <Landing initialProjects={await loadInitialProjects(locale)} />;
}
