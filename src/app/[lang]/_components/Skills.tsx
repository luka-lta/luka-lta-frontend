"use client"

import { useTranslation } from "react-i18next"

const skillGroups = [
    { titleKey: 'skills.frontend', skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vite"] },
    { titleKey: 'skills.backend', skills: ["PHP", "Slim Framework", "Node.js", "REST APIs"] },
    { titleKey: 'skills.database', skills: ["MySQL", "MongoDB", "Redis", "Elasticsearch"] },
    { titleKey: 'skills.devops', skills: ["Docker", "Git", "GitHub", "Linux"] },
    { titleKey: 'skills.design', skills: ["Figma", "UI/UX"] },
    { titleKey: 'skills.methodology', skills: ["Agile", "Scrum", "Clean Code"] },
] as const

export default function Skills() {
    const { t } = useTranslation()

    return (
        <section id="skills" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6 md:py-28 lg:px-8">
            <h2 className="mb-12 text-4xl font-semibold tracking-[-0.03em] md:text-6xl">
                {t('skills.headline')}
            </h2>

            <div className="vitrine grid sm:grid-cols-2 lg:grid-cols-3">
                {skillGroups.map((group) => (
                    <div
                        key={group.titleKey}
                        className="border-b border-[hsl(var(--case-edge))] p-7 last:border-b-0 sm:odd:border-r sm:[&:nth-last-child(-n+2)]:border-b-0 lg:border-r lg:[&:nth-child(3n)]:border-r-0 lg:[&:nth-last-child(-n+3)]:border-b-0"
                    >
                        <h3 className="case-label text-muted-foreground">{t(group.titleKey)}</h3>
                        <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-lg font-semibold tracking-tight">
                            {group.skills.map((skill) => (
                                <li key={skill}>{skill}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    )
}
