import { createInstance, type i18n as I18n } from 'i18next';
import en from '@/i18n/locales/en/translation.json';
import de from '@/i18n/locales/de/translation.json';
import type { Locale } from '@/i18n/locale';

/**
 * Eigene Instanz pro Sprache statt globalem Singleton: Auf dem Server rendern
 * Anfragen in verschiedenen Sprachen parallel. Die Ressourcen liegen im Bundle,
 * daher initialisiert die Instanz synchron.
 */
export function createI18n(locale: Locale): I18n {
  const instance = createInstance();
  void instance.init({
    resources: { en: { translation: en }, de: { translation: de } },
    lng: locale,
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
    initAsync: false,
  });
  return instance;
}
