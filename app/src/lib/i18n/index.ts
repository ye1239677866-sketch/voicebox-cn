/**
 * Voicebox i18n configuration
 * Internationalization support for Voicebox
 */

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import zhCN from './zh-CN';
import en from './en';

export type Language = 'en' | 'zh-CN';
export type Translations = typeof en;

const translations: Record<Language, Translations> = {
  en,
  'zh-CN': zhCN,
};

interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
  availableLanguages: { code: Language; name: string }[];
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

const LANGUAGE_KEY = 'voicebox-language';

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    // Try to get from localStorage
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(LANGUAGE_KEY);
      if (stored && (stored === 'en' || stored === 'zh-CN')) {
        return stored;
      }
      // Detect browser language
      const browserLang = navigator.language;
      if (browserLang.startsWith('zh')) {
        return 'zh-CN';
      }
    }
    return 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    if (typeof window !== 'undefined') {
      localStorage.setItem(LANGUAGE_KEY, lang);
    }
  };

  const t = translations[language];

  const availableLanguages = [
    { code: 'en' as Language, name: 'English' },
    { code: 'zh-CN' as Language, name: '简体中文' },
  ];

  return (
    <I18nContext.Provider value={{ language, setLanguage, t, availableLanguages }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
}

// Helper function to get nested translation by path
export function getNestedValue(obj: unknown, path: string): string | undefined {
  const keys = path.split('.');
  let current: unknown = obj;
  for (const key of keys) {
    if (current && typeof current === 'object' && key in current) {
      current = (current as Record<string, unknown>)[key];
    } else {
      return undefined;
    }
  }
  return typeof current === 'string' ? current : undefined;
}

// Export translations for direct access
export { translations };
