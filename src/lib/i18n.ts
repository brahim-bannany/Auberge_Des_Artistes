export const defaultLocale = 'fr' as const;
export const locales = ['fr', 'en', 'ar', 'tzm'] as const;
export type Locale = (typeof locales)[number];

export const languages = [
  { code: 'fr', name: 'Français', flag: '🇫🇷', dir: 'ltr' },
  { code: 'en', name: 'English', flag: '🇬🇧', dir: 'ltr' },
  { code: 'ar', name: 'العربية', flag: '🇲🇦', dir: 'rtl' },
  { code: 'tzm', name: 'ⵜⴰⵎⴰⵣⵉⵖⵜ', flag: 'ⵣ', dir: 'ltr' },
] as const;

export function getLanguageFromLocale(locale: string) {
  return languages.find(lang => lang.code === locale) || languages[0];
}
