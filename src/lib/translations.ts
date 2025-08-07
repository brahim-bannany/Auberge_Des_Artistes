import { Locale, defaultLocale } from './i18n';

type TranslationKeys = {
  [key: string]: string | TranslationKeys;
};

const translations: Record<Locale, TranslationKeys> = {
  fr: {},
  en: {},
  ar: {},
};

// Load translations dynamically
export async function loadTranslations(locale: Locale, namespace = 'common'): Promise<TranslationKeys> {
  try {
    const translation = await import(`../../public/locales/${locale}/${namespace}.json`);
    return translation.default || {};
  } catch (error) {
    console.warn(`Failed to load translations for ${locale}/${namespace}`, error);
    if (locale !== defaultLocale) {
      return loadTranslations(defaultLocale, namespace);
    }
    return {};
  }
}

export function getNestedTranslation(obj: TranslationKeys, path: string): string {
  const keys = path.split('.');
  let current = obj;
  
  for (const key of keys) {
    if (current && typeof current === 'object' && key in current) {
      current = current[key] as TranslationKeys;
    } else {
      return path; // Return the key if translation not found
    }
  }
  
  return typeof current === 'string' ? current : path;
}

export function createTranslation(translations: TranslationKeys) {
  return function t(key: string, fallback?: string): string {
    const result = getNestedTranslation(translations, key);
    return result !== key ? result : (fallback || key);
  };
}
