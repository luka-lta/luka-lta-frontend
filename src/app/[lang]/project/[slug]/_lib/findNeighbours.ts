import type { Project } from "@/lib/projects/schema";

export interface ProjectNeighbours {
  previous: Project | null;
  next: Project | null;
}

/**
 * Nachbarn in der Reihenfolge der Startseite, am Ende geht es wieder von vorn los.
 * Bei zwei Projekten nur "Nächstes", sonst zeigten beide Karten dasselbe Projekt.
 */
export function findNeighbours(projects: Project[], slug: string): ProjectNeighbours {
  const index = projects.findIndex((project) => project.slug === slug);
  const count = projects.length;

  if (index === -1 || count < 2) return { previous: null, next: null };

  return {
    previous: count > 2 ? projects[(index - 1 + count) % count] : null,
    next: projects[(index + 1) % count],
  };
}
