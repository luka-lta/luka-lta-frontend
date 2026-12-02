"use client"

import { useTranslation } from "react-i18next"

const events = [
    { year: 2021, key: 'graduated_school' },
    { year: 2022, key: 'apprenticeship_start' },
    { year: 2025, key: 'apprenticeship_end' },
] as const

export default function Timeline() {
    const { t } = useTranslation()

    return (
        <section aria-labelledby="timeline-heading" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 md:pb-28 lg:px-8">
            <h2 id="timeline-heading" className="mb-8 text-2xl font-semibold tracking-tight md:text-3xl">
                {t('timeline.headline')}
            </h2>

            <ol className="vitrine grid md:grid-cols-4">
                {events.map((event) => (
                    <li
                        key={event.key}
                        className="border-b border-[hsl(var(--case-edge))] p-7 md:border-b-0 md:border-r"
                    >
                        <p className="case-label text-[hsl(var(--primary-ink))]">{event.year}</p>
                        <h3 className="mt-4 font-semibold">{t(`timeline.events.${event.key}.title`)}</h3>
                        <p className="mt-2 text-sm text-muted-foreground">{t(`timeline.events.${event.key}.description`)}</p>
                    </li>
                ))}
                <li className="flex items-end p-7">
                    <p className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="h-2 w-2 rounded-full bg-teal" aria-hidden />
                        {t('timeline.continuing')}
                    </p>
                </li>
            </ol>
        </section>
    )
}
