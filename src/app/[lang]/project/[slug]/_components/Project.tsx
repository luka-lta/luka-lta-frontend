"use client"

import type { ReactNode } from "react"
import { motion } from "framer-motion"
import { ArrowLeft, CircleDot, ExternalLink, GitFork, Globe, Star } from "lucide-react"
import { LuGithub } from "react-icons/lu"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import Image from "next/image"
import Link from "next/link"
import type { Project as ProjectData } from "@/lib/projects/schema"
import { useLocalizedPath } from "@/i18n/useLocale"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { useGithubStats } from "@/app/[lang]/project/[slug]/_lib/useGithubStats"
import { useTranslation } from "react-i18next"
import ProjectNavigation from "@/app/[lang]/project/[slug]/_components/ProjectNavigation"
import type { ProjectNeighbours } from "@/app/[lang]/project/[slug]/_lib/findNeighbours"

interface ProjectProps {
    project: ProjectData
    /** Serverseitig gerenderte Beschreibung (Markdown), siehe ProjectDescription */
    description: ReactNode
    neighbours: ProjectNeighbours
}

function Project({ project, description, neighbours }: ProjectProps) {
    const localizedPath = useLocalizedPath()
    const { t } = useTranslation()

    const { data: stats, isLoading: statsLoading } = useGithubStats(
        project.repositoryOwner ?? "",
        project.repositoryName ?? ""
    )

    return (
        <>
            <Header />

            <div className="relative min-h-screen">
                {/* Background */}

                <motion.div
                    key={project.slug}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="relative z-10 mx-auto max-w-6xl px-6 py-10 lg:px-8"
                >
                    {/* Back */}
                    <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                        className="mb-8"
                    >
                        <Button
                            variant="ghost"
                            asChild
                            className="gap-1.5 rounded-full text-muted-foreground hover:bg-[hsl(var(--case-strong))] hover:text-foreground"
                        >
                            <Link href={localizedPath('/')}>
                                <ArrowLeft className="h-4 w-4" />
                                {t('project_page.back')}
                            </Link>
                        </Button>
                    </motion.div>

                    {/* Screenshot carousel */}
                    {project.screenshots.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.97 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.15, duration: 0.5 }}
                        className="vitrine mb-10 overflow-hidden p-3 sm:p-4"
                    >
                        <Carousel>
                            <CarouselContent>
                                {project.screenshots.map((screenshot, index) => (
                                    <CarouselItem key={screenshot.id}>
                                        <div className="vitrine-plate relative aspect-video w-full overflow-hidden rounded-xl">
                                            <Image
                                                src={screenshot.url}
                                                alt={screenshot.alt ?? `${project.name} screenshot ${index + 1}`}
                                                fill
                                                sizes="(min-width: 1152px) 1152px, 100vw"
                                                // Erster Screenshot ist das größte Element im sichtbaren Bereich (LCP)
                                                loading={index === 0 ? "eager" : "lazy"}
                                                fetchPriority={index === 0 ? "high" : "auto"}
                                                className="object-cover"
                                            />
                                        </div>
                                    </CarouselItem>
                                ))}
                            </CarouselContent>
                            {project.screenshots.length > 1 && (
                                <>
                                    <CarouselPrevious className="left-4" />
                                    <CarouselNext className="right-4" />
                                </>
                            )}
                        </Carousel>
                    </motion.div>
                    )}

                    {/* Title row */}
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="mb-10 flex flex-col gap-6 md:flex-row md:items-start md:justify-between"
                    >
                        <div>
                            <div className="mb-3 flex flex-wrap items-center gap-2">
                                {project.role && <span className="vitrine-plate case-label rounded-full px-3 py-1 text-muted-foreground">{project.role}</span>}
                                {project.year && <span className="vitrine-plate case-label rounded-full px-3 py-1 text-muted-foreground">{project.year}</span>}
                                {project.isClientProject && (
                                    <span className="vitrine-plate case-label rounded-full px-3 py-1 text-muted-foreground">{t('project_page.client_project')}</span>
                                )}
                            </div>
                            <h1 className="text-4xl font-semibold tracking-[-0.03em] text-foreground md:text-6xl">
                                {project.name}
                            </h1>
                        </div>

                        <div className="flex shrink-0 items-center gap-3">
                            {project.repositoryUrl && (
                                <Button variant="ghost" className="vitrine-plate gap-2 rounded-full hover:bg-transparent hover:border-teal/60" asChild>
                                    <a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer">
                                        <LuGithub className="h-4 w-4" />
                                        {t('project_page.repository')}
                                    </a>
                                </Button>
                            )}
                            {project.websiteUrl && (
                                <Button className="gap-2 rounded-full" asChild>
                                    <a href={project.websiteUrl} target="_blank" rel="noopener noreferrer">
                                        <Globe className="h-4 w-4" />
                                        {project.liveLabel ?? t('project_page.live_demo')}
                                    </a>
                                </Button>
                            )}
                        </div>
                    </motion.div>

                    {/* GitHub stat chips */}
                    {!project.isClientProject && (stats || statsLoading) && (
                        <motion.div
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.25 }}
                            className="mb-10 flex flex-wrap gap-3"
                        >
                            {statsLoading ? (
                                Array(3).fill(null).map((_, i) => (
                                    <div key={i} className="vitrine-plate h-9 w-24 animate-pulse rounded-full" />
                                ))
                            ) : stats ? (
                                <>
                                    <StatChip icon={Star} label={stats.stargazers_count.toLocaleString()} suffix={t('project_page.stats_stars')} />
                                    <StatChip icon={GitFork} label={stats.forks_count.toLocaleString()} suffix={t('project_page.stats_forks')} />
                                    <StatChip icon={CircleDot} label={stats.open_issues_count.toLocaleString()} suffix={t('project_page.stats_issues')} />
                                    {stats.language && (
                                        <span className="vitrine-plate case-label rounded-full px-3 py-1 text-muted-foreground">{stats.language}</span>
                                    )}
                                </>
                            ) : null}
                        </motion.div>
                    )}

                    {/* Main grid */}
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                        {/* Description */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="lg:col-span-2"
                        >
                            <h2 className="case-label mb-4 text-muted-foreground">
                                {t('project_page.about')}
                            </h2>
                            {description}
                        </motion.div>

                        {/* Sidebar */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.35 }}
                            className="flex flex-col gap-4"
                        >
                            {/* Tech Stack */}
                            <div className="vitrine p-6">
                                <h3 className="case-label mb-4 text-muted-foreground">
                                    {t('project_page.tech_stack')}
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {project.techStack.map((tech) => (
                                        <Badge
                                            key={tech}
                                            variant="secondary"
                                            className="vitrine-plate rounded-full bg-transparent px-3 py-1 text-xs font-normal text-foreground"
                                        >
                                            {tech}
                                        </Badge>
                                    ))}
                                </div>
                            </div>

                            {/* Links */}
                            <div className="vitrine p-6">
                                <h3 className="case-label mb-4 text-muted-foreground">
                                    {t('project_page.links')}
                                </h3>
                                <div className="flex flex-col gap-3">
                                    {project.repositoryUrl && (
                                        <a
                                            href={project.repositoryUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="vitrine-plate group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:border-teal/60 hover:text-foreground"
                                        >
                                            <LuGithub className="h-4 w-4 shrink-0" />
                                            <span className="truncate">{project.repositoryOwner}/{project.repositoryName}</span>
                                            <ExternalLink className="ml-auto h-3 w-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
                                        </a>
                                    )}
                                    {project.websiteUrl && (
                                        <a
                                            href={project.websiteUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="vitrine-plate group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:border-teal/60 hover:text-foreground"
                                        >
                                            <Globe className="h-4 w-4 shrink-0" />
                                            <span>{t('project_page.live_demo')}</span>
                                            <ExternalLink className="ml-auto h-3 w-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
                                        </a>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    <ProjectNavigation previous={neighbours.previous} next={neighbours.next} />
                </motion.div>
            </div>

            <Footer />
        </>
    )
}

function StatChip({ icon: Icon, label, suffix }: { icon: React.ElementType; label: string; suffix: string }) {
    return (
        <div className="vitrine-plate flex items-center gap-2 rounded-full px-4 py-2 text-sm text-muted-foreground">
            <Icon className="h-3.5 w-3.5 text-[hsl(var(--primary-ink))]" aria-hidden />
            <span className="font-semibold text-foreground">{label}</span>
            <span>{suffix}</span>
        </div>
    )
}

export default Project
