import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export type AppLanguage = 'vi' | 'en';
export type AppTheme = 'light' | 'dark';

export const LANGUAGE_STORAGE_KEY = 'tinhnhanh_lang';
export const THEME_STORAGE_KEY = 'tinhnhanh_theme';

interface LanguageContextValue {
  lang: AppLanguage;
  setLang: (next: AppLanguage) => void;
  toggleLang: () => void;
  tr: (vi: string, en: string) => string;
  theme: AppTheme;
  setTheme: (next: AppTheme) => void;
  toggleTheme: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'vi',
  setLang: () => {},
  toggleLang: () => {},
  tr: (vi) => vi,
  theme: 'light',
  setTheme: () => {},
  toggleTheme: () => {},
});

interface LanguageProviderProps {
  initialLang?: AppLanguage;
  initialTheme?: AppTheme;
  children: React.ReactNode;
}

function applyThemeToDocument(next: AppTheme) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.classList.toggle('dark', next === 'dark');
  root.style.colorScheme = next;
}

export function LanguageProvider({
  initialLang = 'vi',
  initialTheme = 'light',
  children,
}: LanguageProviderProps) {
  // Always start with initialLang ('vi') and initialTheme ('light') so SSR hydration matches static dist/*.html without mismatch
  const [lang, setLangState] = useState<AppLanguage>(initialLang);
  const [theme, setThemeState] = useState<AppTheme>(initialTheme);

  // Hydrate persisted language & theme preferences from localStorage on client mount
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const savedLang = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (savedLang === 'en' || savedLang === 'vi') {
        setLangState(savedLang);
        document.documentElement.lang = savedLang;
      }

      const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme === 'dark' || savedTheme === 'light') {
        setThemeState(savedTheme);
        applyThemeToDocument(savedTheme);
      } else if (
        window.matchMedia &&
        window.matchMedia('(prefers-color-scheme: dark)').matches
      ) {
        setThemeState('dark');
        applyThemeToDocument('dark');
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

  // Keep <html class="dark"> and colorScheme synced with theme
  useEffect(() => {
    applyThemeToDocument(theme);
  }, [theme]);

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

  const setTheme = useCallback((next: AppTheme) => {
    setThemeState(next);
    applyThemeToDocument(next);
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignore storage write errors
      }
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  }, [theme, setTheme]);

  const tr = useCallback((vi: string, en: string) => (lang === 'en' ? en : vi), [lang]);

  return (
    <LanguageContext.Provider
      value={{ lang, setLang, toggleLang, tr, theme, setTheme, toggleTheme }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
