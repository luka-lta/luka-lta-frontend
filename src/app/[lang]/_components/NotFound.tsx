"use client"

import Link from "next/link";
import {useTranslation} from "react-i18next";
import {useLocalizedPath} from "@/i18n/useLocale";

function NotFound() {
    const {t} = useTranslation();
    const localizedPath = useLocalizedPath();

    return (
        <div
            className="flex min-h-dvh flex-col items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
            <div className="vitrine animate-case-rise mx-auto w-full max-w-md p-10 text-center">
                <h1 className="text-8xl font-semibold tracking-[-0.04em] text-[hsl(var(--primary-ink))]">404</h1>
                <p className="mt-4 text-2xl font-semibold tracking-tight text-foreground">
                    {t('seo.not_found_text')}
                </p>
                <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row">
                    <Link
                        href={localizedPath('/')}
                        className="inline-flex items-center rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                    >
                        {t('seo.not_found_back')}
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default NotFound;
