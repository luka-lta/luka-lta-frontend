'use client';

import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { I18nextProvider } from 'react-i18next';
import trackspire from '@trackspire/sdk';
import { ThemeProvider } from '@/components/theme/ThemeProvider';
import FloatingScrollToTop from '@/components/FloatingScrollToTop';
import AnalyticsScript from '@/components/analytics-script';
import { createI18n } from '@/i18n/i18n';
import type { Locale } from '@/i18n/locale';

/** Wie lange Antworten der API im Client als frisch gelten (5 Minuten) */
const QUERY_STALE_TIME_MS = 5 * 60 * 1000;

interface ProvidersProps {
  locale: Locale;
  children: ReactNode;
}

export default function Providers({ locale, children }: ProvidersProps) {
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        staleTime: QUERY_STALE_TIME_MS,
      },
    },
  }));
  const i18n = useMemo(() => createI18n(locale), [locale]);

  useEffect(() => {
    void trackspire.init({
      analyticsHost: process.env.VITE_TRACKSPIRE_HOST ?? '',
      siteId: process.env.VITE_SITE_ID ?? '',
      debug: true,
    });
    return () => trackspire.cleanup();
  }, []);

  return (
    <I18nextProvider i18n={i18n}>
      <ThemeProvider defaultTheme="dark" storageKey="ui-theme">
        <QueryClientProvider client={queryClient}>
          <FloatingScrollToTop />
          {children}
        </QueryClientProvider>
      </ThemeProvider>
      <AnalyticsScript />
    </I18nextProvider>
  );
}
