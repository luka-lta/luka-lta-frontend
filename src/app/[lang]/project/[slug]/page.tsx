import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import Project from './_components/Project';
import ProjectDescription from './_components/ProjectDescription';
import { fetchProject, fetchProjects } from '@/lib/projects/api';
import { parseLocale } from '@/i18n/locale';
import { buildPageMetadata } from '@/lib/metadata';
import { buildProjectGraph, serializeJsonLd } from '@/lib/structuredData';
import { markdownToPlainText } from './_lib/markdownToPlainText';
import { findNeighbours } from './_lib/findNeighbours';
import type { Locale } from '@/i18n/locale';
import type { Project as ProjectData } from '@/lib/projects/schema';

/** Projektseiten werden höchstens stündlich neu gerendert (ISR) */
export const revalidate = 3600;

// Neue Projekte, die beim Build noch nicht existierten, werden beim ersten Aufruf gerendert
export const dynamicParams = true;

/** Metadata und Seite teilen sich einen API-Aufruf pro Request */
const loadProject = cache((slug: string, locale: Locale) => fetchProject(slug, locale));

/** Fehlt die Liste (API nicht erreichbar), entfällt nur die Navigation, nicht die Seite */
async function loadNeighbourCandidates(locale: Locale): Promise<ProjectData[]> {
  try {
    return await fetchProjects(locale);
  } catch {
    return [];
  }
}

/** Kurzbeschreibung, sonst die Langbeschreibung als Klartext; für Meta-Description und JSON-LD */
function summarize(project: ProjectData): string | undefined {
  if (project.shortDescription !== null) return project.shortDescription;
  if (project.description !== null) return markdownToPlainText(project.description);
  return undefined;
}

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
  if (locale === null) return {};
  const project = await loadProject(slug, locale);
  if (project === null) return {};

  return buildPageMetadata({
    locale,
    title: project.name,
    description: summarize(project),
    path: `/project/${project.slug}`,
    image: project.cover?.url ?? project.screenshots[0]?.url ?? project.logo?.url,
  });
}

export default async function ProjectPage({ params }: PageProps<'/[lang]/project/[slug]'>) {
  const { lang, slug } = await params;
  const locale = parseLocale(lang);
  if (locale === null) notFound();

  const [project, projects] = await Promise.all([loadProject(slug, locale), loadNeighbourCandidates(locale)]);
  if (project === null) notFound();

  const description = project.description !== null
    ? <ProjectDescription markdown={project.description} />
    : null;

  const structuredData = buildProjectGraph({ locale, project, description: summarize(project) });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }} />
      <Project project={project} description={description} neighbours={findNeighbours(projects, project.slug)} />
    </>
  );
}
