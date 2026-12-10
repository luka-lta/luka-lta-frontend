import { describe, expect, test } from 'bun:test';
import { buildProjectGraph, buildSiteGraph, serializeJsonLd } from './structuredData';
import type { Project } from '@/lib/projects/schema';

const baseProject: Project = {
  id: 'f2b6c1a0-0000-4000-8000-000000000001',
  name: 'Beispielprojekt',
  slug: 'beispielprojekt',
  shortDescription: 'Ein Werkzeug für Beispiele.',
  description: null,
  status: 'active',
  isVisible: true,
  category: null,
  tags: [],
  techStack: ['TypeScript', 'PHP'],
  websiteUrl: 'https://example.tld',
  liveLabel: null,
  repositoryUrl: null,
  repositoryOwner: null,
  repositoryName: null,
  demoUrl: null,
  documentationUrl: null,
  role: null,
  year: 2025,
  isClientProject: false,
  sortOrder: 0,
  logo: null,
  cover: { id: 'a1', type: 'cover', url: '/static/cover.png', alt: null, sortOrder: 0 },
  screenshots: [],
  createdAt: null,
  updatedAt: null,
};

function buildWork(project: Project, description: string | undefined) {
  const graph = buildProjectGraph({ locale: 'en', project, description });
  return graph['@graph'][0];
}

describe('buildProjectGraph', () => {
  test('shouldLinkProjectToSiteNodesById', () => {
    const work = buildWork(baseProject, baseProject.shortDescription ?? undefined);

    expect(work.creator).toEqual({ '@id': 'https://luka-lta.dev/#person' });
    expect(work.isPartOf).toEqual({ '@id': 'https://luka-lta.dev/#website' });
  });

  test('shouldResolveRelativeAssetUrlsAgainstBaseUrl', () => {
    const work = buildWork(baseProject, baseProject.shortDescription ?? undefined);

    expect(work.image).toEqual(['https://luka-lta.dev/static/cover.png']);
  });

  test('shouldListImageOnlyOnceWhenCoverIsAlsoScreenshot', () => {
    const screenshot = { id: 'a2', type: 'screenshot' as const, url: '/static/cover.png', alt: null, sortOrder: 0 };

    const work = buildWork({ ...baseProject, screenshots: [screenshot] }, undefined);

    expect(work.image).toEqual(['https://luka-lta.dev/static/cover.png']);
  });

  test('shouldOmitEmptyFieldsInsteadOfWritingNull', () => {
    const work = buildWork({ ...baseProject, techStack: [], year: null, cover: null, websiteUrl: null }, undefined);

    expect(Object.keys(work)).not.toContain('keywords');
    expect(Object.keys(work)).not.toContain('dateCreated');
    expect(Object.keys(work)).not.toContain('image');
    expect(Object.keys(work)).not.toContain('sameAs');
    expect(Object.keys(work)).not.toContain('description');
  });

  test('shouldBuildLocalizedBreadcrumb', () => {
    const graph = buildProjectGraph({
      locale: 'de',
      project: baseProject,
      description: undefined,
    });

    expect(graph['@graph'][1].itemListElement).toEqual([
      { '@type': 'ListItem', position: 1, name: 'Luka Dev Studio', item: 'https://luka-lta.dev/de' },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Beispielprojekt',
        item: 'https://luka-lta.dev/de/project/beispielprojekt',
      },
    ]);
  });
});

describe('serializeJsonLd', () => {
  test('shouldEscapeClosingScriptTagFromApiText', () => {
    const graph = buildProjectGraph({
      locale: 'de',
      project: { ...baseProject, name: '</script><script>alert(1)</script>' },
      description: undefined,
    });

    const json = serializeJsonLd(graph);

    expect(json).not.toContain('</script>');
    expect(JSON.parse(json)['@graph'][0].name).toBe('</script><script>alert(1)</script>');
  });

  test('shouldProduceParsableSiteGraphWithLocalizedJobTitle', () => {
    const json = serializeJsonLd(buildSiteGraph('de', 'Webentwicklung für Unternehmen'));

    expect(JSON.parse(json)['@graph'][0].jobTitle).toBe('Freiberuflicher Full-Stack-Entwickler');
  });
});
