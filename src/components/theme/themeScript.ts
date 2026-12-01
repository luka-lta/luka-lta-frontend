export type Theme = "dark" | "light" | "system"

/**
 * Inline-Script für den <head>: setzt die Theme-Klasse vor dem ersten Paint,
 * damit Nutzer mit hellem Theme kein dunkles Aufblitzen sehen.
 */
export function themeInitScript(storageKey: string, defaultTheme: Theme): string {
    return `(function(){try{var t=localStorage.getItem(${JSON.stringify(storageKey)})||${JSON.stringify(defaultTheme)};`
        + `if(t==="system"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}`
        + `var c=document.documentElement.classList;c.remove("light","dark");c.add(t)}catch(e){}})()`
}
