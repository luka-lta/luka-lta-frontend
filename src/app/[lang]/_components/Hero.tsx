"use client"

import Image from "next/image"
import { ArrowRight, Mail } from "lucide-react"
import { LuGithub, LuLinkedin } from "react-icons/lu"
import { Button } from "@/components/ui/button"
import { CaseLabel } from "@/components/vitrine/CaseLabel"
import { useTranslation } from "react-i18next"

const socials = [
    { icon: LuGithub, href: "https://github.com/luka-lta", label: "GitHub", platform: "github" },
    { icon: LuLinkedin, href: "https://www.linkedin.com/in/luka-liebenthal-aa047931b/", label: "LinkedIn", platform: "linkedin" },
    { icon: Mail, href: "mailto:info@luka-lta.dev", label: "E-Mail", platform: "email" },
]

/** Eigene Größe des Porträts in px (GitHub-Profilbild) */
const PORTRAIT_SIZE = 460
/** Darstellungsgröße des kompakten Porträts auf Mobil in px */
const PORTRAIT_THUMB_SIZE = 44

export default function Hero() {
    const { t } = useTranslation()

    return (
        <section className="mx-auto w-full max-w-7xl px-4 pb-16 pt-6 sm:px-6 lg:px-8 lg:pb-24">
            <div className="grid gap-4 lg:min-h-[min(calc(100svh-7rem),42rem)] lg:grid-cols-11 lg:gap-6">

                {/* Hauptvitrine: Angebot und Kontakt */}
                <div className="vitrine animate-case-rise flex flex-col justify-between gap-10 p-7 sm:p-10 lg:col-span-7 lg:px-10 lg:py-12">
                    <div>
                        {/* "Webanwendungen." bestimmt die Größe: rund 9,6em breit, größer passt es nicht in die Vitrine */}
                        <h1 className="text-balance text-[min(8.4vw,4.4rem)] font-semibold leading-[0.98] tracking-[-0.035em] lg:text-[min(4.9vw,4.4rem)]">
                            {t('hero.headline_1')}
                            <br />
                            {t('hero.headline_2')}
                            <br />
                            <span className="text-[hsl(var(--primary-ink))]">{t('hero.headline_3')}</span>
                        </h1>
                        <p className="mt-7 max-w-[34rem] text-base leading-relaxed text-muted-foreground sm:text-lg">
                            {t('hero.description')}
                        </p>

                        {/* Auf Mobil liegt die Porträtvitrine unter dem Falz: Person kompakt im Angebot zeigen */}
                        <div className="mt-6 flex items-center gap-3 lg:hidden">
                            <Image
                                src="/static/luka-portrait.jpg"
                                alt=""
                                width={PORTRAIT_THUMB_SIZE}
                                height={PORTRAIT_THUMB_SIZE}
                                className="h-11 w-11 rounded-full object-cover"
                            />
                            <p className="case-label text-muted-foreground">
                                <span className="text-foreground">Luka Liebenthal</span> · Hameln, DE
                            </p>
                        </div>
                    </div>

                    {/* Schild der Vitrine */}
                    <div className="flex flex-col gap-4 border-t border-[hsl(var(--case-edge))] pt-6">
                        <div className="flex flex-wrap items-center gap-3">
                            <Button asChild size="lg" className="gap-2 rounded-full px-7 font-semibold">
                                <a
                                    href="#contact"
                                    data-trackspire-event="cta_click"
                                    data-trackspire-prop-type="contact"
                                    data-trackspire-prop-source="hero"
                                >
                                    {t('services.cta')}
                                    <ArrowRight className="h-4 w-4" aria-hidden />
                                </a>
                            </Button>
                            <Button
                                asChild
                                size="lg"
                                variant="ghost"
                                className="rounded-full border border-[hsl(var(--case-edge))] px-6 font-semibold hover:bg-[hsl(var(--case-strong))]"
                            >
                                <a
                                    href="#projects"
                                    data-trackspire-event="cta_click"
                                    data-trackspire-prop-type="projects"
                                    data-trackspire-prop-source="hero"
                                >
                                    {t('hero.cta_projects')}
                                </a>
                            </Button>
                        </div>
                        <p className="case-label flex items-center gap-2 text-muted-foreground">
                            <span className="h-2 w-2 rounded-full bg-teal" aria-hidden />
                            {t('hero.available')} · {t('hero.response')}
                        </p>
                    </div>
                </div>

                {/* Porträtvitrine */}
                <div
                    className="vitrine animate-case-rise flex flex-col gap-5 p-3 sm:p-4 lg:col-span-4"
                    style={{ animationDelay: "140ms" }}
                >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-xl sm:aspect-[16/10] lg:aspect-auto lg:flex-1">
                        <Image
                            src="/static/luka-portrait.jpg"
                            alt={t('hero.portrait_alt')}
                            width={PORTRAIT_SIZE}
                            height={PORTRAIT_SIZE}
                            priority
                            sizes="(min-width: 1024px) 34vw, 100vw"
                            className="h-full w-full object-cover"
                        />
                    </div>
                    <div className="flex items-end justify-between gap-4 px-2 pb-2">
                        <CaseLabel
                            fields={[
                                { term: t('hero.label_name'), value: "Luka Liebenthal" },
                                { term: t('hero.label_location'), value: "Hameln, DE" },
                                { term: t('hero.label_stack'), value: "PHP · TypeScript · Next.js" },
                            ]}
                        />
                        <div className="flex flex-col gap-2">
                            {socials.map((social) => (
                                <a
                                    key={social.href}
                                    href={social.href}
                                    aria-label={social.label}
                                    target={social.href.startsWith("http") ? "_blank" : undefined}
                                    rel="noopener noreferrer"
                                    className="vitrine-plate flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground"
                                    data-trackspire-event="social_click"
                                    data-trackspire-prop-platform={social.platform}
                                    data-trackspire-prop-source="hero"
                                >
                                    <social.icon className="h-4 w-4" aria-hidden />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
