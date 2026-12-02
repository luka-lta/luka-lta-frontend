import { projectListSchema, projectResultSchema, type Project } from "@/lib/projects/schema";
import { isDummyDataEnabled, loadDummyProjects } from "@/lib/dummy/dummyData";

const API_URL = process.env.VITE_API_URL ?? "";

/** Ohne Basis-URL würde fetch einen relativen Pfad anfragen, der auf dem Server ins Leere läuft */
function projectsUrl(path: string): string {
    if (API_URL === "") {
        throw new Error("Projects API error: VITE_API_URL is not set");
    }
    return `${API_URL}${path}`;
}

export async function fetchProjects(): Promise<Project[]> {
    if (isDummyDataEnabled) {
        return projectListSchema.parse(await loadDummyProjects()).projects;
    }

    const response = await fetch(projectsUrl("/projects"));

    if (!response.ok) {
        throw new Error(`Projects API error: ${response.status} ${response.statusText}`);
    }

    const body = await response.json();

    return projectListSchema.parse(body.data).projects;
}

export async function fetchProject(slug: string): Promise<Project | null> {
    if (isDummyDataEnabled) {
        const projects = projectListSchema.parse(await loadDummyProjects()).projects;
        return projects.find((project) => project.slug === slug) ?? null;
    }

    const response = await fetch(projectsUrl(`/projects/${encodeURIComponent(slug)}`));

    // Ein unbekannter oder unsichtbarer Slug ist kein Fehler, sondern "nicht da" —
    // die Detailseite zeigt dafuer ihren eigenen Nicht-gefunden-Zustand.
    if (response.status === 404) {
        return null;
    }

    if (!response.ok) {
        throw new Error(`Project API error: ${response.status} ${response.statusText}`);
    }

    const body = await response.json();

    return projectResultSchema.parse(body.data).project;
}
