import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';
import de from './locales/de.json';
import en from './locales/en.json';
import es from './locales/es.json';

// ---------------------------
// TYPES
// ---------------------------

export type Language = keyof typeof resources;

// ---------------------------
// VALUES
// ---------------------------

export const defaultNS = 'translation';

export const resources = {
  en: { [defaultNS]: en },
  de: { [defaultNS]: de },
  es: { [defaultNS]: es },
} as const;

export const languages = Object.keys(resources) as Language[];

// ---------------------------
// SETTINGS
// ---------------------------

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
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
