'use client';

import { useState, useEffect } from 'react';

const languages = [
  { code: 'fr', name: 'Français', flag: '🇫🇷', dir: 'ltr' },
  { code: 'en', name: 'English', flag: '🇬🇧', dir: 'ltr' },
  { code: 'ar', name: 'العربية', flag: '🇲🇦', dir: 'rtl' },
  { code: 'tzm', name: 'ⵜⴰⵎⴰⵣⵉⵖⵜ', flag: 'ⵣ', dir: 'ltr' },
];

export default function LanguageSwitcher() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState(languages[0]);

  useEffect(() => {
    // Get language from localStorage or browser language
    const savedLang = localStorage.getItem('language');
    const browserLang = navigator.language.substring(0, 2);
    
    let selectedLang = languages[0]; // Default to French
    
    if (savedLang) {
      selectedLang = languages.find(lang => lang.code === savedLang) || languages[0];
    } else if (browserLang) {
      selectedLang = languages.find(lang => lang.code === browserLang) || languages[0];
    }
    
    setCurrentLang(selectedLang);
    updateHTMLAttributes(selectedLang);
  }, []);

  const updateHTMLAttributes = (language: typeof languages[0]) => {
    document.documentElement.lang = language.code;
    document.documentElement.dir = language.dir;
    
    // Dispatch custom event to notify components of language change
    window.dispatchEvent(new CustomEvent('languageChange', { 
      detail: { language: language.code, dir: language.dir }
    }));
  };

  const handleLanguageChange = (language: typeof languages[0]) => {
    setCurrentLang(language);
    localStorage.setItem('language', language.code);
    updateHTMLAttributes(language);
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest('.language-switcher')) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative language-switcher">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-1 sm:space-x-2 px-2 sm:px-3 py-2 rounded-lg hover:bg-amber-50 transition-colors duration-200"
        aria-label="Language selector"
      >
        <span className="text-base sm:text-lg">{currentLang.flag}</span>
        <span className="hidden sm:inline text-xs sm:text-sm font-medium text-gray-700">
          {currentLang.name}
        </span>
        <svg
          className={`w-3 h-3 sm:w-4 sm:h-4 text-gray-500 transition-transform duration-200 ${
            isOpen ? 'transform rotate-180' : ''
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-44 sm:w-48 bg-white rounded-lg shadow-lg border border-gray-100 z-50">
          <div className="py-1">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => handleLanguageChange(lang)}
                className={`flex items-center w-full px-3 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm hover:bg-amber-50 transition-colors duration-200 ${
                  currentLang.code === lang.code
                    ? 'bg-amber-50 text-amber-700 font-medium'
                    : 'text-gray-700'
                }`}
              >
                <span className="text-base sm:text-lg mr-2 sm:mr-3">{lang.flag}</span>
                <span className="flex-1 text-left">{lang.name}</span>
                {currentLang.code === lang.code && (
                  <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
