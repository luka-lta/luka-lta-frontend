"use client"

import React, {createContext, useCallback, useContext, useEffect, useSyncExternalStore} from "react"

import type {Theme} from "@/components/theme/themeScript"

type ThemeProviderProps = {
    children: React.ReactNode
    defaultTheme?: Theme
    storageKey?: string
}

type ThemeProviderState = {
    theme: Theme
    setTheme: (theme: Theme) => void
}

const initialState: ThemeProviderState = {
    theme: "system",
    setTheme: () => null,
}

const ThemeProviderContext = createContext<ThemeProviderState>(initialState)

/** Name des Events, mit dem setTheme andere Abonnenten im selben Tab benachrichtigt */
const THEME_CHANGE_EVENT = "theme-change"

function parseTheme(value: string | null): Theme | null {
    if (value === "dark" || value === "light" || value === "system") return value
    return null
}

function subscribe(onChange: () => void): () => void {
    window.addEventListener("storage", onChange)
    window.addEventListener(THEME_CHANGE_EVENT, onChange)
    return () => {
        window.removeEventListener("storage", onChange)
        window.removeEventListener(THEME_CHANGE_EVENT, onChange)
    }
}

function readStoredTheme(storageKey: string): string | null {
    try {
        return localStorage.getItem(storageKey)
    } catch {
        return null
    }
}

export function ThemeProvider({
                                  children,
                                  defaultTheme = "system",
                                  storageKey = "ui-theme",
                                  ...props
                              }: ThemeProviderProps) {
    const storedTheme = useSyncExternalStore(
        subscribe,
        () => readStoredTheme(storageKey),
        () => null,
    )
    const theme = parseTheme(storedTheme) ?? defaultTheme

    useEffect(() => {
        const root = window.document.documentElement

        root.classList.remove("light", "dark")

        if (theme === "system") {
            const systemTheme = window.matchMedia("(prefers-color-scheme: dark)")
                .matches
                ? "dark"
                : "light"
            root.classList.add(systemTheme)
            return
        }

        root.classList.add(theme)
    }, [theme])

    const setTheme = useCallback((next: Theme) => {
        try {
            localStorage.setItem(storageKey, next)
        } catch {
            // Ohne Storage gilt das Theme nur bis zum nächsten Laden
        }
        window.dispatchEvent(new Event(THEME_CHANGE_EVENT))
    }, [storageKey])

    return (
        <ThemeProviderContext.Provider {...props} value={{theme, setTheme}}>
            {children}
        </ThemeProviderContext.Provider>
    )
}

export const useTheme = () => {
    const context = useContext(ThemeProviderContext)

    if (context === undefined)
        throw new Error("useTheme must be used within a ThemeProvider")

    return context
}
