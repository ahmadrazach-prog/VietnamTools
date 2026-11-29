import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export type AppLanguage = 'vi' | 'en';

export const LANGUAGE_STORAGE_KEY = 'tinhnhanh_lang';

interface LanguageContextValue {
  lang: AppLanguage;
  setLang: (next: AppLanguage) => void;
  toggleLang: () => void;
  tr: (vi: string, en: string) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'vi',
  setLang: () => {},
  toggleLang: () => {},
  tr: (vi) => vi,
});

interface LanguageProviderProps {
  initialLang?: AppLanguage;
  children: React.ReactNode;
}

export function LanguageProvider({ initialLang = 'vi', children }: LanguageProviderProps) {
  // Always start with initialLang ('vi') so SSR hydration matches static dist/*.html without mismatch
  const [lang, setLangState] = useState<AppLanguage>(initialLang);

  // Hydrate persisted preference from localStorage on client mount
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (saved === 'en' || saved === 'vi') {
        setLangState(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // Ignore storage access errors in restricted iframes
    }
  }, []);

  // Keep <html lang="..."> synced with interactive UI language
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
    }
  }, [lang]);

  const setLang = useCallback((next: AppLanguage) => {
    setLangState(next);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = next;
    }
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
      } catch {
        // Ignore storage write errors
      }
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === 'vi' ? 'en' : 'vi');
  }, [lang, setLang]);

  const tr = useCallback((vi: string, en: string) => (lang === 'en' ? en : vi), [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, tr }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
