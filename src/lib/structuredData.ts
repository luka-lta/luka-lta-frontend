import { localizePath, type Locale } from '@/i18n/locale';
import { BASE_URL, DEFAULT_OG_IMAGE, SITE_NAME } from '@/lib/metadata';
import type { Project } from '@/lib/projects/schema';

/** Ein schema.org-Knoten; bewusst offen, die Bausteine unten geben die Struktur vor */
type JsonLdNode = { '@type': string; '@id'?: string } & Record<string, unknown>;

interface JsonLdGraph {
  '@context': 'https://schema.org';
  '@graph': JsonLdNode[];
}

/** Stabile IDs, über die sich Knoten seitenübergreifend referenzieren */
const PERSON_ID = `${BASE_URL}/#person`;
const ORGANIZATION_ID = `${BASE_URL}/#organization`;
const WEBSITE_ID = `${BASE_URL}/#website`;

const PERSON_NAME = 'Luka Liebenthal';
const CONTACT_EMAIL = 'info@luka-lta.dev';
const PROFILE_URLS = [
  'https://github.com/luka-lta',
  'https://www.linkedin.com/in/luka-liebenthal-aa047931b/',
];

/** Absolute URL; API-Assets können relativ ankommen, JSON-LD braucht aber volle URLs */
function toAbsoluteUrl(url: string): string {
  return new URL(url, BASE_URL).href;
}

function pageUrl(locale: Locale, path: string): string {
  return `${BASE_URL}${localizePath(locale, path)}`;
}

/** Entfernt `null`/`undefined`-Felder, damit keine leeren Properties im Markup landen */
function compact(node: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(Object.entries(node).filter(([, value]) => value !== null && value !== undefined));
}

/** Person, Studio und Website: gilt für jede Seite und wird über `@id` von Seiten-Knoten referenziert */
export function buildSiteGraph(locale: Locale, description: string): JsonLdGraph {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: PERSON_NAME,
        jobTitle: locale === 'de' ? 'Freiberuflicher Full-Stack-Entwickler' : 'Freelance Full Stack Developer',
        url: pageUrl(locale, '/'),
        worksFor: { '@id': ORGANIZATION_ID },
        sameAs: PROFILE_URLS,
      },
      {
        '@type': 'ProfessionalService',
        '@id': ORGANIZATION_ID,
        name: SITE_NAME,
        url: `${BASE_URL}/`,
        logo: `${BASE_URL}/lds-icon.svg`,
        image: DEFAULT_OG_IMAGE,
        description,
        email: CONTACT_EMAIL,
        founder: { '@id': PERSON_ID },
        address: { '@type': 'PostalAddress', addressCountry: 'DE' },
        areaServed: 'DE',
        knowsLanguage: ['de', 'en'],
        sameAs: PROFILE_URLS,
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        name: SITE_NAME,
        url: `${BASE_URL}/`,
        inLanguage: ['de', 'en'],
        publisher: { '@id': ORGANIZATION_ID },
      },
    ],
  };
}

interface ProjectGraphOptions {
  locale: Locale;
  project: Project;
  description: string | undefined;
}

/**
 * Projekt als CreativeWork plus Breadcrumb Start › Projekt. Ohne eigene Projektübersicht gibt es keine
 * Zwischenstufe; ein Anker auf `#projects` wäre für Google nur die Startseite noch einmal.
 */
export function buildProjectGraph({ locale, project, description }: ProjectGraphOptions): JsonLdGraph {
  const url = pageUrl(locale, `/project/${project.slug}`);
  // Das Cover kann zugleich als Screenshot hinterlegt sein, daher Duplikate entfernen
  const image = [...new Set([project.cover, ...project.screenshots, project.logo]
    .filter((asset) => asset !== null)
    .map((asset) => toAbsoluteUrl(asset.url)))];
  const externalUrls = [project.websiteUrl, project.repositoryUrl].filter((link) => link !== null);

  const work: JsonLdNode = {
    '@type': 'CreativeWork',
    ...compact({
      '@id': `${url}#project`,
      name: project.name,
      url,
      description,
      inLanguage: locale,
      image: image.length > 0 ? image : undefined,
      keywords: project.techStack.length > 0 ? project.techStack.join(', ') : undefined,
      dateCreated: project.year !== null ? String(project.year) : undefined,
      creator: { '@id': PERSON_ID },
      publisher: { '@id': ORGANIZATION_ID },
      isPartOf: { '@id': WEBSITE_ID },
      sameAs: externalUrls.length > 0 ? externalUrls : undefined,
    }),
  };

  const breadcrumb = {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: SITE_NAME, item: pageUrl(locale, '/') },
      { '@type': 'ListItem', position: 2, name: project.name, item: url },
    ],
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [work, breadcrumb],
  };
}

/**
 * Serialisiert für `<script type="application/ld+json">`. `<` wird escaped, weil Projekttexte aus der API
 * kommen und ein `</script>` darin sonst das Script-Tag schließen würde.
 */
export function serializeJsonLd(graph: JsonLdGraph): string {
  return JSON.stringify(graph).replace(/</g, '\\u003c');
}
