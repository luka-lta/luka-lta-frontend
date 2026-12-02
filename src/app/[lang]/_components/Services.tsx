"use client"

import { ArrowRight } from "lucide-react"
import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"
import { CaseLabel } from "@/components/vitrine/CaseLabel"
import { track } from "@/lib/analytics"

/** Hauptleistung bekommt die breite Vitrine, Wartung die schmale */
const services = [
    { key: 'websites', className: 'lg:col-span-7' },
    { key: 'maintenance', className: 'lg:col-span-4' },
] as const

export default function Services() {
    const { t } = useTranslation()

    return (
        <section id="services" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6 md:py-28 lg:px-8">
            <div className="mb-12 grid gap-6 lg:grid-cols-11 lg:items-end lg:gap-6">
                <h2 className="text-balance text-4xl font-semibold tracking-[-0.03em] md:text-6xl lg:col-span-7">
                    {t('services.headline')}
                </h2>
                <div className="flex flex-col items-start gap-5 lg:col-span-4">
                    <p className="max-w-sm text-muted-foreground">{t('services.subheadline')}</p>
                    <Button asChild className="gap-2 rounded-full px-6">
                        <a href="#contact" onClick={() => track('service_cta_click', { service: 'section' })}>
                            {t('services.cta')}
                            <ArrowRight className="h-4 w-4" aria-hidden />
                        </a>
                    </Button>
                </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-11 lg:items-start lg:gap-6">
                {services.map(({ key, className }) => {
                    const terms = t(`services.${key}.terms`, { returnObjects: true }) as string[]
                    const bullets = t(`services.${key}.bullets`, { returnObjects: true }) as string[]

                    return (
                        <article key={key} className={`vitrine vitrine-interactive flex flex-col gap-8 p-7 sm:p-10 ${className}`}>
                            <div>
                                <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">{t(`services.${key}.title`)}</h3>
                                <p className="mt-3 max-w-[46ch] text-muted-foreground">{t(`services.${key}.description`)}</p>
                            </div>
                            <CaseLabel
                                className="items-baseline border-t border-[hsl(var(--case-edge))] pt-5"
                                hasProseValues
                                fields={terms.map((term, index) => ({ term, value: bullets[index] }))}
                            />
                        </article>
                    )
                })}
            </div>
        </section>
    )
}
