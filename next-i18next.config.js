module.exports = {
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en', 'ar', 'tzm'],
    localeDetection: true,
  },
  fallbackLng: {
    default: ['fr'],
    ar: ['fr'],
    en: ['fr'],
    tzm: ['fr'],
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
