"use client"

import { useState, useEffect, Fragment } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useTheme } from "@/components/theme/ThemeProvider"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { MoonIcon, SunIcon, Menu, X } from "lucide-react"
import { LogoMark } from "@/components/vitrine/LogoMark"
import { useActiveSection } from "@/components/vitrine/useActiveSection"
import { useTranslation } from "react-i18next"
import { localizePath, locales, stripLocale, type Locale } from "@/i18n/locale"
import { persistLocale, useLocale, useLocalizedPath } from "@/i18n/useLocale"

function LanguageSwitcher() {
    const currentLang = useLocale()
    const pathname = usePathname()
    const router = useRouter()

    const change = (lang: Locale) => {
        persistLocale(lang)
        router.push(localizePath(lang, stripLocale(pathname ?? "/")) + window.location.hash)
    }

    return (
        <div className="vitrine-plate flex items-center rounded-full px-1">
            {locales.map((lang, idx) => (
                <Fragment key={lang}>
                    {idx > 0 && <span className="h-3 w-px bg-border/60" />}
                    <button
                        onClick={() => change(lang)}
                        aria-label={`Switch to ${lang.toUpperCase()}`}
                        className={`rounded-full px-2.5 py-1.5 text-xs font-semibold uppercase tracking-wide transition-colors ${
                            currentLang === lang
                                ? 'text-primary'
                                : 'text-muted-foreground hover:text-foreground'
                        }`}
                    >
                        {lang.toUpperCase()}
                    </button>
                </Fragment>
            ))}
        </div>
    )
}

/** Abschnitte der Startseite in der Reihenfolge der Logo-Quadrate */
const TRACKED_SECTIONS = ["services", "projects", "about", "contact"] as const

export default function Header() {
    const [mobileOpen, setMobileOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const { theme, setTheme } = useTheme()
    const { t } = useTranslation()
    const pathname = usePathname()
    const router = useRouter()
    const localizedPath = useLocalizedPath()
    const homePath = localizedPath('/')
    const activeSection = useActiveSection(TRACKED_SECTIONS, pathname === homePath)

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40)
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    const scrollToSection = (id: string) => {
        setMobileOpen(false)
        if (pathname === homePath) {
            document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
            return
        }
        router.push(`${homePath}#${id}`)
    }

    const navLinks = [
        { name: t('nav.services'), anchor: "services" },
        { name: t('nav.projects'), anchor: "projects" },
        { name: t('nav.about'),    anchor: "about" },
        { name: t('nav.contact'),  anchor: "contact" },
        { name: t('nav.links'),    to: localizedPath("/links") },
    ]

    return (
        <header className="sticky top-0 z-50 px-4 pt-3 sm:px-6 lg:px-8">
            <nav
                className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-3 py-2 transition-[background-color,border-color,box-shadow] duration-300 sm:px-4 ${
                    scrolled ? 'vitrine rounded-full [background-image:linear-gradient(hsl(var(--case-strong)),hsl(var(--case-strong)))]!' : 'border border-transparent'
                }`}
            >

                {/* Logo */}
                <Link href={homePath} className="flex items-center gap-2.5 rounded-full pr-2 text-foreground">
                    <LogoMark activeIndex={activeSection} className="h-7 w-7" />
                    <span className="text-sm font-semibold tracking-tight">Luka Dev Studio</span>
                </Link>

                {/* Desktop nav */}
                <div className="hidden items-center gap-1 md:flex">
                    {navLinks.map((link) => (
                        'anchor' in link ? (
                            <button
                                key={link.name}
                                onClick={() => scrollToSection(link.anchor!)}
                                aria-current={activeSection !== null && TRACKED_SECTIONS[activeSection] === link.anchor ? "true" : undefined}
                                className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground aria-[current=true]:text-foreground"
                            >
                                {link.name}
                            </button>
                        ) : (
                            <Link
                                key={link.name}
                                href={link.to!}
                                className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                            >
                                {link.name}
                            </Link>
                        )
                    ))}
                </div>

                {/* Right */}
                <div className="flex items-center gap-2">
                    <LanguageSwitcher />

                    <button
                        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                        aria-label="Toggle theme"
                        className="vitrine-plate flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground"
                    >
                        {theme === "dark"
                            ? <SunIcon className="h-4 w-4" />
                            : <MoonIcon className="h-4 w-4" />}
                    </button>

                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label="Toggle menu"
                        aria-expanded={mobileOpen}
                        className="vitrine-plate flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground md:hidden"
                    >
                        {mobileOpen ? <X size={18} /> : <Menu size={18} />}
                    </button>
                </div>
            </nav>

            {/* Mobile menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="vitrine mx-auto mt-2 max-w-7xl overflow-hidden md:hidden"
                    >
                        <div className="flex flex-col gap-1 px-6 py-4">
                            {navLinks.map((link) => (
                                'anchor' in link ? (
                                    <button
                                        key={link.name}
                                        onClick={() => scrollToSection(link.anchor!)}
                                        className="rounded-xl px-4 py-2.5 text-start text-sm font-medium text-muted-foreground transition-colors hover:bg-[hsl(var(--case-strong))] hover:text-foreground"
                                    >
                                        {link.name}
                                    </button>
                                ) : (
                                    <Link
                                        key={link.name}
                                        href={link.to!}
                                        onClick={() => setMobileOpen(false)}
                                        className="rounded-xl px-4 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-[hsl(var(--case-strong))] hover:text-foreground"
                                    >
                                        {link.name}
                                    </Link>
                                )
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    )
}