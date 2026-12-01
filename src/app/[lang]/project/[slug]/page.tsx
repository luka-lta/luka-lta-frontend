import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import Project from './_components/Project';
import { fetchProject, fetchProjects } from '@/lib/projects/api';
import { parseLocale } from '@/i18n/locale';
import { buildPageMetadata } from '@/lib/metadata';

/** Projektseiten werden höchstens stündlich neu gerendert (ISR) */
export const revalidate = 3600;

// Neue Projekte, die beim Build noch nicht existierten, werden beim ersten Aufruf gerendert
export const dynamicParams = true;

/** Metadata und Seite teilen sich einen API-Aufruf pro Request */
const loadProject = cache(fetchProject);

export async function generateStaticParams() {
  try {
    const projects = await fetchProjects();
    return projects.map((project) => ({ slug: project.slug }));
  } catch {
    // Ohne erreichbare API (z.B. im CI-Build) wird jede Projektseite beim ersten Aufruf gerendert
    return [];
  }
}

export async function generateMetadata({ params }: PageProps<'/[lang]/project/[slug]'>): Promise<Metadata> {
  const { lang, slug } = await params;
  const locale = parseLocale(lang);
  const project = await loadProject(slug);
  if (locale === null || project === null) return {};

  return buildPageMetadata({
    locale,
    title: project.name,
    description: project.shortDescription ?? project.description ?? undefined,
    path: `/project/${project.slug}`,
    image: project.cover?.url ?? project.screenshots[0]?.url ?? project.logo?.url,
  });
}

export default async function ProjectPage({ params }: PageProps<'/[lang]/project/[slug]'>) {
  const project = await loadProject((await params).slug);
  if (project === null) notFound();

  return <Project project={project} />;
}
