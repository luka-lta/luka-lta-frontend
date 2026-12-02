/**
 * Dummy-Daten statt API-Aufrufen, nur in der Entwicklung und nur mit VITE_USE_DUMMY_DATA=true.
 * Jeder Loader prüft NODE_ENV direkt vor dem Import: Der Wert wird beim Build fest eingesetzt,
 * dadurch fallen die JSON-Dateien aus dem Produktions-Build heraus.
 */
export const isDummyDataEnabled =
  process.env.NODE_ENV === "development" && process.env.VITE_USE_DUMMY_DATA === "true";

const NOT_AVAILABLE = "Dummy data is only available in development";

export async function loadDummyProjects(): Promise<unknown> {
  if (process.env.NODE_ENV !== "development") throw new Error(NOT_AVAILABLE);
  return (await import("./projects.json")).default;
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
