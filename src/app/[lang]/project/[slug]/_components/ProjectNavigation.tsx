"use client"

import { ArrowLeft, ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useTranslation } from "react-i18next"
import type { Project } from "@/lib/projects/schema"
import { useLocalizedPath } from "@/i18n/useLocale"
import { cn } from "@/lib/utils"
import type { ProjectNeighbours } from "@/app/[lang]/project/[slug]/_lib/findNeighbours"

type ProjectNavigationProps = ProjectNeighbours

function ProjectNavigation({ previous, next }: ProjectNavigationProps) {
    const { t } = useTranslation()

    if (previous === null && next === null) return null

    return (
        <nav aria-label={t('project_page.more_projects')} className="mt-16 border-t border-border pt-10">
            <div className="grid gap-4 md:grid-cols-2">
                {previous && <NeighbourCard project={previous} direction="previous" />}
                {next && <NeighbourCard project={next} direction="next" className={previous ? "" : "md:col-start-2"} />}
            </div>
        </nav>
    )
}

interface NeighbourCardProps {
    project: Project
    direction: "previous" | "next"
    className?: string
}

function NeighbourCard({ project, direction, className }: NeighbourCardProps) {
    const { t } = useTranslation()
    const localizedPath = useLocalizedPath()
    const isNext = direction === "next"
    const imageUrl = project.cover?.url ?? project.screenshots[0]?.url ?? project.logo?.url ?? null
    const Arrow = isNext ? ArrowRight : ArrowLeft

    return (
        <Link
            href={localizedPath(`/project/${project.slug}`)}
            className={cn(
                "vitrine vitrine-interactive group flex items-center gap-4 p-3 sm:p-4",
                isNext && "flex-row-reverse text-right",
                className,
            )}
        >
            {imageUrl && (
                <div className="vitrine-plate relative aspect-16/10 w-28 shrink-0 overflow-hidden rounded-lg sm:w-36">
                    <Image src={imageUrl} alt="" fill sizes="144px" className="object-cover" />
                </div>
            )}
            <div className="min-w-0 flex-1">
                <span className={cn("case-label mb-1.5 flex items-center gap-1.5 text-muted-foreground", isNext && "justify-end")}>
                    {!isNext && <Arrow className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden />}
                    {t(isNext ? 'project_page.next' : 'project_page.previous')}
                    {isNext && <Arrow className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />}
                </span>
                <span className="block truncate text-lg font-semibold text-foreground">{project.name}</span>
                {project.shortDescription && (
                    <span className="mt-1 line-clamp-2 block text-sm text-muted-foreground">{project.shortDescription}</span>
                )}
            </div>
        </Link>
    )
}

export default ProjectNavigation
