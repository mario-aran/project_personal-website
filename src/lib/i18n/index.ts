import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';
import de from './locales/de.json';
import en from './locales/en.json';
import es from './locales/es.json';

// ---------------------------
// TYPES
// ---------------------------

export type Language = (typeof languages)[number];

// ---------------------------
// VALUES
// ---------------------------

export const defaultNS = 'translation';
export const languages = ['en', 'de', 'es'] as const;
export const defaultLanguage: Language = 'en';

export const resources = {
  en: { [defaultNS]: en },
  de: { [defaultNS]: de },
  es: { [defaultNS]: es },
} satisfies Record<Language, { translation: typeof en }>;

// ---------------------------
// SETTINGS
// ---------------------------

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: defaultLanguage,
    supportedLngs: languages,
    nonExplicitSupportedLngs: true,
    interpolation: {
      escapeValue: false, // React escapes text by default
    },

    // "i18next-browser-languagedetector"
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
  });

export { i18n };
