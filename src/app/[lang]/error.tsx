'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { useLocalizedPath } from '@/i18n/useLocale';

interface ErrorPageProps {
  error: unknown;
  retry: () => void;
}

/** Fehlerseite für alle Seiten unter /de und /en, z.B. wenn die API beim Rendern nicht erreichbar ist */
export default function ErrorPage({ error, retry }: ErrorPageProps) {
  const { t } = useTranslation();
  const localizedPath = useLocalizedPath();

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-4 py-12">
      <div className="vitrine w-full max-w-lg p-10 text-center">
      <h1 className="text-3xl font-semibold tracking-tight text-foreground">{t('error_page.title')}</h1>
      <p className="mt-4 max-w-md text-muted-foreground">{t('error_page.text')}</p>
      <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row">
        <Button className="rounded-full px-6" onClick={() => retry()}>{t('error_page.retry')}</Button>
        <Button variant="ghost" className="vitrine-plate rounded-full px-6" asChild>
          <Link href={localizedPath('/')}>{t('error_page.back')}</Link>
        </Button>
      </div>
      </div>
    </main>
  );
}
