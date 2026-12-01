import type { MetadataRoute } from 'next';
import { fetchProjects } from '@/lib/projects/api';
import { localizePath, locales } from '@/i18n/locale';
import { BASE_URL } from '@/lib/metadata';

/** Sitemap wird wie die Projektseiten höchstens stündlich neu erzeugt */
export const revalidate = 3600;

interface SitemapPage {
  path: string;
  changeFrequency: 'monthly' | 'yearly';
  priority: number;
  lastModified?: string;
}

const staticPages: SitemapPage[] = [
  { path: '/', changeFrequency: 'monthly', priority: 1.0 },
  { path: '/links', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/privacy', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/impressum', changeFrequency: 'yearly', priority: 0.3 },
];

async function loadProjectPages(): Promise<SitemapPage[]> {
  try {
    const projects = await fetchProjects();
    return projects.map((project) => ({
      path: `/project/${project.slug}`,
      changeFrequency: 'monthly',
      priority: 0.6,
      // Zeitstempel kommen als SQL-UTC ohne Zonen-Marker
      lastModified: project.updatedAt ? `${project.updatedAt.replace(' ', 'T')}Z` : undefined,
    }));
  } catch {
    return [];
  }
}

/** Jede Seite einmal pro Sprache, jeweils mit hreflang-Verweisen auf die anderen Fassungen */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = [...staticPages, ...await loadProjectPages()];

  return pages.flatMap((page) => locales.map((locale) => ({
    url: `${BASE_URL}${localizePath(locale, page.path)}`,
    lastModified: page.lastModified,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
    alternates: {
      languages: Object.fromEntries(locales.map((lang) => [lang, `${BASE_URL}${localizePath(lang, page.path)}`])),
    },
  })));
}
