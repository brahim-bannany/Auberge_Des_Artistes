'use client';

import { useState, useEffect } from 'react';

type TranslationKeys = {
  [key: string]: string | TranslationKeys;
};

const translationCache: Record<string, TranslationKeys> = {};

export function useTranslations(namespace = 'common') {
  const [currentLang, setCurrentLang] = useState('fr');
  const [translations, setTranslations] = useState<TranslationKeys>({});

  useEffect(() => {
    const savedLang = localStorage.getItem('language') || 'fr';
    setCurrentLang(savedLang);
    loadTranslations(savedLang, namespace);

    const handleLanguageChange = (event: CustomEvent) => {
      const newLang = event.detail.language;
      setCurrentLang(newLang);
      loadTranslations(newLang, namespace);
    };

    window.addEventListener('languageChange', handleLanguageChange as EventListener);
    return () => window.removeEventListener('languageChange', handleLanguageChange as EventListener);
  }, [namespace]);

  const loadTranslations = async (lang: string, ns: string) => {
    const cacheKey = `${lang}-${ns}`;
    
    if (translationCache[cacheKey]) {
      setTranslations(translationCache[cacheKey]);
      return;
    }

    try {
      const response = await fetch(`/locales/${lang}/${ns}.json`);
      if (response.ok) {
        const data = await response.json();
        translationCache[cacheKey] = data;
        setTranslations(data);
      } else {
        console.warn(`Failed to load translations for ${lang}/${ns}`);
        if (lang !== 'fr') {
          loadTranslations('fr', ns); // Fallback to French
        }
      }
    } catch (error) {
      console.error(`Error loading translations for ${lang}/${ns}:`, error);
      if (lang !== 'fr') {
        loadTranslations('fr', ns); // Fallback to French
      }
    }
  };

  const getNestedValue = (obj: TranslationKeys, path: string): string => {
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
  };

  const t = (key: string, fallback?: string | string[]): any => {
    const result = getNestedValue(translations, key);
    if (result !== key) {
      return result;
    }
    if (Array.isArray(fallback)) {
      return fallback;
    }
    return fallback || key;
  };

  return { t, currentLang, isRTL: currentLang === 'ar' };
}
