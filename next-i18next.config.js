module.exports = {
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en', 'ar'],
    localeDetection: true,
  },
  fallbackLng: {
    default: ['fr'],
    ar: ['fr'],
    en: ['fr'],
  },
  debug: false,
  reloadOnPrerender: process.env.NODE_ENV === 'development',
  saveMissing: false,
  strictMode: true,
  serializeConfig: false,
  react: {
    useSuspense: false,
  }
};
