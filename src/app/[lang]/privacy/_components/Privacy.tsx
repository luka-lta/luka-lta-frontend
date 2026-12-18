"use client"

import type { ComponentType } from "react"
import { Activity, BarChart3, Cookie, Mail, Megaphone, MousePointerClick, Scale, Server, ShoppingBag, Smartphone, Type, UserRound } from "lucide-react"
import { LuGithub } from "react-icons/lu"
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { GlassCard } from "@/components/vitrine/GlassCard"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import { useTranslation } from "react-i18next"

interface PolicyLink {
    href: string
    label: string
}

interface PolicySection {
    key: string
    icon: ComponentType<{ className?: string; "aria-hidden"?: boolean }>
    /** Link, der den letzten Absatz des Abschnitts ergänzt */
    link?: PolicyLink
}

const CONTACT_EMAIL = "info@luka-lta.dev"

const sections: PolicySection[] = [
    { key: "controller", icon: UserRound },
    { key: "hosting", icon: Server, link: { href: "https://vercel.com/legal/privacy-policy", label: "vercel.com/legal/privacy-policy" } },
    { key: "contact", icon: Mail },
    { key: "analytics", icon: BarChart3 },
    { key: "redirect", icon: MousePointerClick, link: { href: "https://ipwhois.io/privacy", label: "ipwhois.io/privacy" } },
    { key: "github", icon: LuGithub, link: { href: "https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement", label: "GitHub General Privacy Statement" } },
    { key: "storage", icon: Cookie },
    { key: "fonts", icon: Type },
    { key: "dj_guide", icon: Smartphone },
    { key: "dj_guide_firebase", icon: Activity, link: { href: "https://firebase.google.com/support/privacy", label: "firebase.google.com/support/privacy" } },
    { key: "dj_guide_ads", icon: Megaphone, link: { href: "https://policies.google.com/technologies/ads", label: "policies.google.com/technologies/ads" } },
    { key: "dj_guide_purchases", icon: ShoppingBag },
    { key: "rights", icon: Scale, link: { href: `mailto:${CONTACT_EMAIL}`, label: CONTACT_EMAIL } },
]

const linkClassName = "text-foreground underline decoration-[hsl(var(--case-edge))] underline-offset-4 transition-colors hover:decoration-teal"

function Privacy() {
    const { t } = useTranslation()

    return (
        <div className="min-h-screen">
            <Header />
            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
                    <div className="lg:col-span-1">
                        <GlassCard className="sticky top-24">
                            <CardHeader>
                                <CardTitle className="text-lg leading-7">{t('privacy.toc_title')}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <nav aria-label={t('privacy.toc_title')} className="space-y-1">
                                    {sections.map((section) => (
                                        <a
                                            key={section.key}
                                            href={`#${section.key}`}
                                            className="block text-sm text-muted-foreground transition-colors hover:text-foreground"
                                        >
                                            {t(`privacy.sections.${section.key}.title`)}
                                        </a>
                                    ))}
                                </nav>
                            </CardContent>
                        </GlassCard>
                    </div>

                    <div className="space-y-8 lg:col-span-3">
                        <div>
                            <h1 className="text-4xl font-semibold tracking-[-0.03em] md:text-5xl">{t('privacy.title')}</h1>
                            <p className="case-label mt-3 text-muted-foreground">{t('privacy.updated')}</p>
                        </div>

                        {sections.map((section) => {
                            const Icon = section.icon
                            const paragraphs = t(`privacy.sections.${section.key}.paragraphs`, { returnObjects: true }) as string[]
                            const lastIndex = paragraphs.length - 1

                            return (
                                <section key={section.key} id={section.key} className="scroll-mt-24">
                                    <GlassCard>
                                        <CardHeader>
                                            <div className="flex items-center gap-2">
                                                <Icon className="h-5 w-5 text-[hsl(var(--primary-ink))]" aria-hidden />
                                                <CardTitle className="leading-7">{t(`privacy.sections.${section.key}.title`)}</CardTitle>
                                            </div>
                                        </CardHeader>
                                        <CardContent className="max-w-[72ch] space-y-3 text-sm leading-relaxed text-muted-foreground">
                                            {paragraphs.map((paragraph, index) => (
                                                <p key={paragraph}>
                                                    {paragraph}
                                                    {index === lastIndex && section.link && (
                                                        <>
                                                            {" "}
                                                            <a
                                                                href={section.link.href}
                                                                target={section.link.href.startsWith("http") ? "_blank" : undefined}
                                                                rel="noopener noreferrer"
                                                                className={linkClassName}
                                                            >
                                                                {section.link.label}
                                                            </a>
                                                        </>
                                                    )}
                                                </p>
                                            ))}

                                            {section.key === "controller" && (
                                                <CardDescription className="space-y-0.5 pt-1 text-sm">
                                                    <span className="block font-semibold text-foreground">{t('impressum.owner')}</span>
                                                    <span className="block">{t('impressum.street')}</span>
                                                    <span className="block">{t('impressum.city')}</span>
                                                    <span className="block">{t('impressum.country')}</span>
                                                    <a href={`mailto:${CONTACT_EMAIL}`} className={`mt-2 inline-block ${linkClassName}`}>
                                                        {CONTACT_EMAIL}
                                                    </a>
                                                </CardDescription>
                                            )}
                                        </CardContent>
                                    </GlassCard>
                                </section>
                            )
                        })}
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    )
}

export default Privacy
