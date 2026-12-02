"use client"

import { CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { GlassCard } from '@/components/vitrine/GlassCard';
import { Clock } from "lucide-react";
import { useEffect, useState } from "react";
import { useTrackClick } from "@/app/[lang]/redirect/[clickTag]/_lib/useTrackClick";
import { useTranslation } from "react-i18next";

interface RedirectLinkProps {
    clickTag: string;
}

/** Sekunden bis zur Weiterleitung */
const REDIRECT_DELAY_SECONDS = 5;

function RedirectLink({ clickTag }: RedirectLinkProps) {
    const { t } = useTranslation();
    const initialDelay = REDIRECT_DELAY_SECONDS;
    const [{ data: targetUrl, isLoading, isError }] = useTrackClick(clickTag);

    const [timeLeft, setTimeLeft] = useState(initialDelay);

    useEffect(() => {
        if (!targetUrl?.redirectUrl) return;
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    window.location.replace(targetUrl.redirectUrl);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [targetUrl]);

    const progress = (timeLeft / initialDelay) * 100;

    if (isLoading) {
        return <div className="flex items-center justify-center min-h-screen">{t('redirect.loading')}</div>;
    }

    if (isError) {
        return <div className="flex items-center justify-center min-h-screen text-destructive">{t('redirect.error')}</div>;
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4">
            <GlassCard className="w-full max-w-md">
                <CardHeader className="pb-4">
                    <CardTitle className="text-2xl leading-8 font-semibold text-center">{t('redirect.title')}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-8 pb-6">
                    <div className="flex flex-col items-center justify-center">
                        <div className="relative flex items-center justify-center">
                            <div className="vitrine-plate w-32 h-32 rounded-full flex items-center justify-center">
                                <svg className="absolute w-32 h-32 transform -rotate-90">
                                    <circle
                                        cx="64"
                                        cy="64"
                                        r="58"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="12"
                                        strokeDasharray="364.4"
                                        strokeDashoffset={364.4 - (364.4 * progress) / 100}
                                        className="text-primary transition-[stroke-dashoffset] duration-1000 ease-out"
                                    />
                                </svg>
                                <div className="z-10 flex flex-col items-center">
                                    <span className="text-4xl font-semibold">{timeLeft}</span>
                                    <span className="text-xs text-muted-foreground">{t('redirect.seconds')}</span>
                                </div>
                            </div>
                        </div>
                        <p className="mt-6 text-sm text-muted-foreground flex items-center gap-1.5">
                            <Clock className="h-4 w-4"/>
                            {t('redirect.description')}
                        </p>
                    </div>
                </CardContent>
                <CardFooter>
                </CardFooter>
            </GlassCard>
        </div>
    );
}

export default RedirectLink;
