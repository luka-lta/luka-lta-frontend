import { z } from "zod";
import type { Locale } from "@/i18n/locale";

/**
 * Dummy-Daten statt API-Aufrufen, nur in der Entwicklung und nur mit VITE_USE_DUMMY_DATA=true.
 * Jeder Loader prüft NODE_ENV direkt vor dem Import: Der Wert wird beim Build fest eingesetzt,
 * dadurch fallen die JSON-Dateien aus dem Produktions-Build heraus.
 */
export const isDummyDataEnabled =
  process.env.NODE_ENV === "development" && process.env.VITE_USE_DUMMY_DATA === "true";

const NOT_AVAILABLE = "Dummy data is only available in development";

/** Felder, die die API für `?lang=en` durch `translations.en` ersetzt */
const TRANSLATED_FIELDS = ["shortDescription", "description", "role", "liveLabel"] as const;

/** Bildet das Verhalten der API nach: englischer Text, sonst Fallback auf den deutschen */
const dummyTranslationsSchema = z.object({
  translations: z.object({ en: z.record(z.string(), z.string().nullable()) }),
});

function localizeDummyProject(project: Record<string, unknown>): Record<string, unknown> {
  const parsed = dummyTranslationsSchema.safeParse(project);
  const english = parsed.success ? parsed.data.translations.en : {};
  const localized = { ...project };

  for (const field of TRANSLATED_FIELDS) {
    const value = english[field];
    if (typeof value === "string") localized[field] = value;
  }

  return localized;
}

export async function loadDummyProjects(locale: Locale): Promise<unknown> {
  if (process.env.NODE_ENV !== "development") throw new Error(NOT_AVAILABLE);
  const data = (await import("./projects.json")).default;
  if (locale !== "en") return data;

  return { ...data, projects: data.projects.map((project) => localizeDummyProject(project)) };
}

export async function loadDummyLinks(): Promise<unknown> {
  if (process.env.NODE_ENV !== "development") throw new Error(NOT_AVAILABLE);
  return (await import("./links.json")).default;
}

export async function loadDummyRedirectUrl(): Promise<string> {
  if (process.env.NODE_ENV !== "development") throw new Error(NOT_AVAILABLE);
  return (await import("./misc.json")).default.redirectUrl;
}

export async function loadDummyGithubStats() {
  if (process.env.NODE_ENV !== "development") throw new Error(NOT_AVAILABLE);
  return (await import("./misc.json")).default.githubStats;
}
