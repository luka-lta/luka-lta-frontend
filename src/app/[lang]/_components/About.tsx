"use client"

import { useTranslation } from "react-i18next"

const principles = ['fullstack', 'fast', 'direct'] as const

export default function About() {
    const { t } = useTranslation()

    return (
        <section id="about" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6 md:py-28 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-11 lg:gap-6">
                <div className="lg:col-span-6 lg:pr-10">
                    <h2 className="text-balance text-4xl font-semibold leading-[1.02] tracking-[-0.03em] md:text-6xl">
                        {t('about.headline_1')}{" "}
                        <span className="text-[hsl(var(--primary-ink))]">{t('about.headline_2')}</span>
                    </h2>
                    <p className="mt-7 max-w-[60ch] text-lg leading-relaxed text-muted-foreground">
                        {t('about.body')}
                    </p>
                </div>

                <dl className="vitrine divide-y divide-[hsl(var(--case-edge))] px-7 sm:px-9 lg:col-span-5">
                    {principles.map((key) => (
                        <div key={key} className="grid gap-1 py-6 sm:grid-cols-[9rem_1fr] sm:gap-6">
                            <dt className="font-semibold">{t(`about.principle_${key}_title`)}</dt>
                            <dd className="text-muted-foreground">{t(`about.principle_${key}_body`)}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    )
}
