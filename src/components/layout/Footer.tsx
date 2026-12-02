"use client"

import { LuGithub, LuLinkedin } from "react-icons/lu";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import { useLocalizedPath } from "@/i18n/useLocale";
import { LogoMark } from "@/components/vitrine/LogoMark";

const socialLinks = [
    { icon: LuLinkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/luka-liebenthal-aa047931b/" },
    { icon: LuGithub, label: "GitHub", href: "https://github.com/luka-lta" },
];

export default function Footer() {
    const { t } = useTranslation()
    const localizedPath = useLocalizedPath()

    const linkGroups = [
        {
            title: t('footer.menu'),
            links: [
                { name: t('nav.links'), href: localizedPath('/links') },
                { name: t('nav.status'), href: "https://status.luka-lta.dev", external: true },
            ],
        },
        {
            title: t('footer.legal'),
            links: [
                { name: t('footer.privacy'), href: localizedPath('/privacy') },
                { name: t('footer.impressum'), href: localizedPath('/impressum') },
            ],
        },
    ]

    return (
        <footer className="mx-auto w-full max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
            <div className="vitrine grid gap-10 p-7 sm:p-10 md:grid-cols-11">
                <div className="md:col-span-5">
                    <div className="flex items-center gap-3">
                        <LogoMark activeIndex={null} className="h-8 w-8" />
                        <span className="font-semibold">Luka Dev Studio</span>
                    </div>
                    <p className="mt-4 max-w-[42ch] text-sm text-muted-foreground">{t('footer.tagline')}</p>
                    <a
                        href="mailto:info@luka-lta.dev"
                        className="mt-6 inline-block text-sm font-medium underline decoration-[hsl(var(--case-edge))] underline-offset-4 transition-colors hover:decoration-teal"
                    >
                        info@luka-lta.dev
                    </a>
                </div>

                {linkGroups.map((group) => (
                    <nav key={group.title} aria-label={group.title} className="md:col-span-3">
                        <h2 className="case-label text-muted-foreground">{group.title}</h2>
                        <ul className="mt-4 space-y-2.5">
                            {group.links.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        target={link.external ? "_blank" : undefined}
                                        rel={link.external ? "noopener noreferrer" : undefined}
                                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                ))}

                <div className="flex flex-col-reverse gap-4 border-t border-[hsl(var(--case-edge))] pt-6 sm:flex-row sm:items-center sm:justify-between md:col-span-11">
                    <p className="case-label text-muted-foreground">
                        {t('footer.copyright')} · v{process.env.APP_VERSION}
                    </p>
                    <div className="flex gap-2">
                        {socialLinks.map((social) => (
                            <a
                                key={social.label}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={social.label}
                                className="vitrine-plate flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground"
                            >
                                <social.icon className="h-4 w-4" aria-hidden />
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
