import { useState } from "react"
import { ArrowUpRight, ChevronDown } from "lucide-react"
import { LuGithub } from "react-icons/lu"
import Image from "next/image"
import Link from "next/link"
import { useLocalizedPath } from "@/i18n/useLocale"
import { useProjects } from "@/lib/projects/useProjects"
import type { Project } from "@/lib/projects/schema"
import { useTranslation } from "react-i18next"
import { track } from "@/lib/analytics"
import { CaseLabel } from "@/components/vitrine/CaseLabel"

const INITIAL_VISIBLE = 2
/** Maximal angezeigte Technologien auf dem Schild einer Vitrine */
const MAX_STACK_ITEMS = 4

interface CaseProps {
    project: Project
    featured?: boolean
}

interface CasePlateProps {
    project: Project
    sizes: string
}

/**
 * Bildfläche einer Vitrine. Das Cover ist genau für diese Darstellung gedacht und hat Vorrang.
 * Ohne Cover steht das Logo zentriert auf der Fläche, beim Hovern (bzw. Fokus) blendet der
 * erste Screenshot darüber. Ohne Logo bleibt der Screenshot als einziges Bild.
 */
function CasePlate({ project, sizes }: CasePlateProps) {
    const screenshot = project.screenshots[0] ?? null

    if (project.cover) {
        return <Image src={project.cover.url} alt={project.name} fill sizes={sizes} className="object-cover" />
    }

    if (!project.logo) {
        if (!screenshot) return null
        return <Image src={screenshot.url} alt={project.name} fill sizes={sizes} className="object-cover" />
    }

    return (
        <>
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative aspect-square w-1/4">
                    <Image src={project.logo.url} alt={project.name} fill sizes="25vw" className="object-contain" />
                </div>
            </div>
            {screenshot && (
                <Image
                    src={screenshot.url}
                    alt={screenshot.alt ?? ""}
                    fill
                    sizes={sizes}
                    className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none"
                />
            )}
        </>
    )
}

function ProjectCase({ project, featured = false }: CaseProps) {
    const localizedPath = useLocalizedPath()
    const projectPath = localizedPath(`/project/${project.slug}`)
    const { t } = useTranslation()
    const stack = project.techStack.slice(0, MAX_STACK_ITEMS).join(" · ")
    // Ohne Bild trägt das Schild die Vitrine allein, statt einer leeren Glasfläche
    const hasImage = project.cover !== null || project.logo !== null || project.screenshots.length > 0
    const isWide = featured && hasImage

    return (
        <article
            className={`vitrine vitrine-interactive group grid gap-6 p-3 sm:p-4 ${
                isWide ? 'lg:grid-cols-11 lg:gap-8' : ''
            }`}
        >
            {hasImage && (
                <div className={`vitrine-plate relative aspect-16/10 overflow-hidden rounded-xl ${isWide ? 'lg:col-span-7' : ''}`}>
                    <CasePlate
                        project={project}
                        sizes={featured ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 768px) 50vw, 100vw"}
                    />
                </div>
            )}

            <div className={`flex flex-col justify-between gap-6 px-3 pb-3 ${isWide ? 'lg:col-span-4 lg:py-6 lg:pr-6' : ''} ${hasImage ? '' : 'pt-4 sm:pt-6'}`}>
                <div>
                    <h3 className={`font-semibold tracking-tight ${featured ? 'text-3xl md:text-4xl' : 'text-xl'}`}>
                        {/* Gestreckter Link: das ::after deckt die ganze Vitrine ab, so bleibt sie ein echter,
                            crawlbarer Link, ohne den GitHub-Link darin zu verschachteln */}
                        <Link
                            href={projectPath}
                            aria-label={`${t('projects.view_details')} — ${project.name}`}
                            onClick={() => track('project_click', { id: project.slug, title: project.name, featured })}
                            className="after:absolute after:inset-0 after:rounded-[1.25rem] focus-visible:outline-hidden focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-teal"
                        >
                            {project.name}
                        </Link>
                    </h3>
                    {project.shortDescription && (
                        <p className={`mt-3 leading-relaxed text-muted-foreground ${featured ? '' : 'line-clamp-2 text-sm'}`}>
                            {project.shortDescription}
                        </p>
                    )}
                </div>

                <div className="flex items-end justify-between gap-4 border-t border-[hsl(var(--case-edge))] pt-4">
                    <CaseLabel
                        fields={[
                            { term: t('projects.label_type'), value: t(project.isClientProject ? 'projects.type_client' : 'projects.type_own') },
                            ...(project.year ? [{ term: t('projects.label_year'), value: project.year }] : []),
                            ...(stack ? [{ term: t('projects.label_stack'), value: stack }] : []),
                        ]}
                    />
                    <div className="relative z-10 flex shrink-0 gap-2">
                        {project.repositoryUrl && (
                            <a
                                href={project.repositoryUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${project.name} GitHub`}
                                className="vitrine-plate flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground"
                            >
                                <LuGithub className="h-4 w-4" aria-hidden />
                            </a>
                        )}
                        <span aria-hidden className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors group-hover:bg-teal group-hover:text-[#0D0D0F]">
                            <ArrowUpRight className="h-4 w-4" />
                        </span>
                    </div>
                </div>
            </div>
        </article>
    )
}

function CaseSkeleton({ featured = false }: { featured?: boolean }) {
    return (
        <div className={`vitrine grid animate-pulse gap-6 p-4 ${featured ? 'lg:grid-cols-11' : ''}`}>
            <div className={`vitrine-plate aspect-16/10 rounded-xl ${featured ? 'lg:col-span-7' : ''}`} />
            <div className={`space-y-3 px-3 pb-3 ${featured ? 'lg:col-span-4 lg:py-6' : ''}`}>
                <div className="vitrine-plate h-7 w-2/3 rounded-md" />
                <div className="vitrine-plate h-12 w-full rounded-md" />
            </div>
        </div>
    )
}

interface ProjectsProps {
    /** Auf dem Server vorgeladene Projekte, damit die Liste im HTML steht */
    initialProjects?: Project[]
}

function ProjectsHeading({ count }: { count?: number }) {
    const { t } = useTranslation()

    return (
        <div className="mb-12 grid gap-6 md:grid-cols-11 md:items-end">
            <h2 className="text-balance text-4xl font-semibold tracking-[-0.03em] md:col-span-7 md:text-6xl">
                {t('projects.headline')}
            </h2>
            {count !== undefined && (
                <p className="max-w-sm text-muted-foreground md:col-span-4">{t('projects.count', { count })}</p>
            )}
        </div>
    )
}

const sectionClassName = "mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6 md:py-28 lg:px-8"

function Projects({ initialProjects }: ProjectsProps) {
    const { t } = useTranslation()
    const [showAll, setShowAll] = useState(false)
    const { data: projects, isLoading, isError } = useProjects(initialProjects)

    if (isLoading) {
        return (
            <section id="projects" className={sectionClassName}>
                <ProjectsHeading />
                <div className="grid gap-4 lg:gap-6">
                    <CaseSkeleton featured />
                    <div className="grid gap-4 md:grid-cols-2 lg:gap-6">
                        <CaseSkeleton />
                        <CaseSkeleton />
                    </div>
                </div>
            </section>
        )
    }

    // Kein Abschnitt statt einer leeren "0 Projekte"-Flaeche — gilt auch fuer
    // den Fehlerfall, das ist eine Marketing-Seite und kein Dashboard.
    if (isError || !projects || projects.length === 0) {
        return null
    }

    const [featured, ...rest] = projects
    const visibleRest = showAll ? rest : rest.slice(0, INITIAL_VISIBLE)
    const hiddenCount = rest.length - INITIAL_VISIBLE

    return (
        <section id="projects" className={sectionClassName}>
            <ProjectsHeading count={projects.length} />

            <div className="grid gap-4 lg:gap-6">
                <ProjectCase project={featured} featured />
                <div className="grid gap-4 md:grid-cols-2 md:items-start lg:gap-6">
                    {visibleRest.map((project) => (
                        <ProjectCase key={project.slug} project={project} />
                    ))}
                </div>
            </div>

            {hiddenCount > 0 && (
                <div className="mt-8 flex justify-center">
                    <button
                        onClick={() => {
                            setShowAll((v) => !v)
                            track('projects_toggle', { action: showAll ? 'collapse' : 'expand' })
                        }}
                        aria-expanded={showAll}
                        className="vitrine-plate inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                    >
                        {showAll ? t('projects.show_less') : t('projects.show_more', { count: hiddenCount })}
                        <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${showAll ? 'rotate-180' : ''}`} aria-hidden />
                    </button>
                </div>
            )}
        </section>
    )
}

export default Projects
