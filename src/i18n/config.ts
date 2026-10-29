import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import enTranslations from '../locales/en.json';
import hrTranslations from '../locales/hr.json';
import nlTranslations from '../locales/nl.json';
import skTranslations from '../locales/sk.json';
import srTranslations from '../locales/sr.json';
import huTranslations from '../locales/hu.json';
import bsTranslations from '../locales/bs.json';
import deTranslations from '../locales/de.json';
import roTranslations from '../locales/ro.json';
import bgTranslations from '../locales/bg.json';
import svTranslations from '../locales/sv.json';
import slTranslations from '../locales/sl.json';
import ptTranslations from '../locales/pt.json';

i18n
  .use(LanguageDetector) // Detect user language from browser
  .use(initReactI18next) // Pass i18n down to react-i18next
  .init({
    resources: {
      en: {
        translation: enTranslations,
      },
      nl: {
        translation: nlTranslations,
      },
      hr: {
        translation: hrTranslations,
      },
      sk: {
        translation: skTranslations,
      },
      sr: {
        translation: srTranslations,
      },
      hu: {
        translation: huTranslations,
      },
      bs: {
        translation: bsTranslations,
      },
      de: {
        translation: deTranslations,
      },
      ro: {
        translation: roTranslations,
      },
      bg: {
        translation: bgTranslations,
      },
      sv: {
        translation: svTranslations,
      },
      sl: {
        translation: slTranslations,
      },
      pt: {
        translation: ptTranslations,
      },
    },
    fallbackLng: 'en', // Use English if translation is missing
    debug: false,
    interpolation: {
      escapeValue: false, // React already escapes values
    },
    detection: {
      // Order of language detection
      order: ['localStorage', 'navigator'],
      // Cache user language preference
      caches: ['localStorage'],
      lookupLocalStorage: 'i18nextLng',
    },
  });

export default i18n;

