import React, { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  UI_TRANSLATIONS,
  getLocalizedAllCalculators,
  getLocalizedSilos,
} from '../i18n/translations';
import { AppLink, useRouter } from '../router/RouterContext';
import { HeaderGlobalSearch } from './HeaderGlobalSearch';

interface LanguageToggleProps {
  ariaLabel?: string;
}

function LanguageToggle({ ariaLabel = 'Switch language VI / EN' }: LanguageToggleProps) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-100 p-0.5 shrink-0 dark:border-slate-700 dark:bg-slate-800"
    >
      <button
        type="button"
        onClick={() => setLang('vi')}
        aria-pressed={lang === 'vi'}
        className={`inline-flex min-h-[44px] min-w-[44px] sm:min-h-[32px] sm:min-w-[34px] items-center justify-center rounded-md px-3 sm:px-2 py-1.5 sm:py-1 text-xs font-bold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
          lang === 'vi'
            ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
            : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
        }`}
      >
        VI
      </button>
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`inline-flex min-h-[44px] min-w-[44px] sm:min-h-[32px] sm:min-w-[34px] items-center justify-center rounded-md px-3 sm:px-2 py-1.5 sm:py-1 text-xs font-bold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
          lang === 'en'
            ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
            : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
        }`}
      >
        EN
      </button>
    </div>
  );
}

interface ThemeToggleProps {
  variant?: 'icon' | 'segmented';
}

function ThemeToggle({ variant = 'icon' }: ThemeToggleProps) {
  const { lang, theme, setTheme, toggleTheme } = useLanguage();
  const t = UI_TRANSLATIONS[lang];
  const isDark = theme === 'dark';

  if (variant === 'segmented') {
    return (
      <div
        role="group"
        aria-label={t.themeLabel}
        className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-100 p-0.5 shrink-0 dark:border-slate-700 dark:bg-slate-800"
      >
        <button
          type="button"
          onClick={() => setTheme('light')}
          aria-pressed={!isDark}
          className={`inline-flex min-h-[44px] min-w-[44px] sm:min-h-[34px] items-center justify-center gap-1.5 rounded-md px-3.5 sm:px-2.5 py-2 sm:py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
            !isDark
              ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
              : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
          }`}
        >
          <Sun className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.themeLight}</span>
        </button>
        <button
          type="button"
          onClick={() => setTheme('dark')}
          aria-pressed={isDark}
          className={`inline-flex min-h-[44px] min-w-[44px] sm:min-h-[34px] items-center justify-center gap-1.5 rounded-md px-3.5 sm:px-2.5 py-2 sm:py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
            isDark
              ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
              : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
          }`}
        >
          <Moon className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.themeDark}</span>
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? t.themeSwitchToLight : t.themeSwitchToDark}
      aria-pressed={isDark}
      title={isDark ? t.themeSwitchToLight : t.themeSwitchToDark}
      className="inline-flex h-11 w-11 sm:h-9 sm:w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-100 text-slate-700 transition-colors hover:bg-slate-200/70 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 shrink-0 dark:border-slate-700 dark:bg-slate-800 dark:text-amber-300 dark:hover:bg-slate-700"
    >
      {isDark ? (
        <Sun className="h-4.5 w-4.5 sm:h-4 sm:w-4" aria-hidden="true" />
      ) : (
        <Moon className="h-4.5 w-4.5 sm:h-4 sm:w-4" aria-hidden="true" />
      )}
    </button>
  );
}

interface SiteLayoutProps {
  children: React.ReactNode;
}

export function SiteLayout({ children }: SiteLayoutProps) {
  const { pathname } = useRouter();
  const { lang } = useLanguage();
  const t = UI_TRANSLATIONS[lang];
  const silos = getLocalizedSilos(lang);
  const allCalculators = getLocalizedAllCalculators(lang);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 transition-colors duration-150 dark:bg-slate-950 dark:text-slate-100">
      {/* Top Bar: Wordmark — 4 single-line silo nav links — Global Search, Theme Toggle & Language Toggle */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/95">
        <div className="mx-auto flex h-14 sm:h-16 max-w-6xl items-center justify-between gap-3 sm:gap-4 px-4 sm:px-6">
          {/* Zone 1: Single-line Brand Wordmark */}
          <AppLink
            to="/"
            className="inline-flex min-h-[44px] items-center text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-emerald-700 transition-colors dark:text-slate-100 dark:hover:text-emerald-400"
          >
            {t.brandName}
          </AppLink>

          {/* Zone 2: 5 concise single-line silo nav links (desktop lg+) */}
          <nav
            aria-label={lang === 'en' ? 'Calculator categories' : 'Danh mục công cụ'}
            className="hidden lg:flex items-center gap-3 xl:gap-4 text-xs xl:text-sm font-medium text-slate-600 dark:text-slate-300"
          >
            {silos.map((silo) => (
              <AppLink
                key={silo.id}
                to="/"
                hash={`silo-${silo.id}`}
                className="inline-flex min-h-[44px] items-center whitespace-nowrap shrink-0 px-1 py-2 hover:text-slate-900 hover:underline underline-offset-4 decoration-emerald-600 decoration-2 transition-colors dark:hover:text-white dark:decoration-emerald-400"
              >
                {silo.shortNavLabel}
              </AppLink>
            ))}
          </nav>

          {/* Zone 3: Global Header Search (sm+) + Dark Mode toggle + VI | EN toggle + Mobile/Tablet menu */}
          <div className="flex flex-1 sm:flex-initial items-center justify-end gap-2 min-w-0">
            <HeaderGlobalSearch
              idPrefix="desktop-header-search"
              enableGlobalShortcut
              onSelectCalculator={() => setMobileMenuOpen(false)}
              className="hidden sm:block flex-1 sm:w-64 lg:w-56 xl:w-64 max-w-xs"
            />

            <ThemeToggle variant="icon" />
            <LanguageToggle ariaLabel={t.footerLanguageLabel} />

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? t.navCloseMenu : t.navOpenMenu}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-11 w-11 sm:h-9 sm:w-9 lg:hidden items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 shrink-0 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Dedicated full-width Global Search bar inside header on mobile (< sm) */}
        <div className="sm:hidden border-t border-slate-100 px-4 py-2 dark:border-slate-800">
          <HeaderGlobalSearch
            idPrefix="mobile-header-search"
            onSelectCalculator={() => setMobileMenuOpen(false)}
          />
        </div>

        {/* Mobile / Tablet navigation drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="grid grid-cols-2 gap-2.5">
              {silos.map((silo) => (
                <AppLink
                  key={silo.id}
                  to="/"
                  hash={`silo-${silo.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-lg border border-slate-200 px-3.5 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  {silo.name}
                </AppLink>
              ))}
            </div>
            <div className="border-t border-slate-100 pt-3.5 dark:border-slate-800">
              <p className="mb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                {t.navQuick11Tools}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-64 overflow-y-auto">
                {allCalculators.map((calc) => (
                  <AppLink
                    key={calc.slug}
                    to={calc.slug}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex min-h-[44px] items-center rounded-md px-3.5 py-2.5 text-sm ${
                      pathname === calc.slug
                        ? 'bg-emerald-50 font-semibold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                        : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    {calc.shortTitle}
                  </AppLink>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Clean, quiet footer with complete silo directory links + Theme & VI | EN switchers */}
      <footer className="mt-16 border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {silos.map((silo) => {
              const items = allCalculators.filter((c) => c.siloId === silo.id);
              return (
                <div key={silo.id}>
                  <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {silo.name}
                  </h2>
                  <ul className="mt-3 space-y-0.5 sm:space-y-2">
                    {items.map((item) => (
                      <li key={item.slug}>
                        <AppLink
                          to={item.slug}
                          className="inline-flex min-h-[44px] sm:min-h-0 items-center py-2 sm:py-0 text-sm text-slate-600 hover:text-emerald-700 transition-colors dark:text-slate-400 dark:hover:text-emerald-400"
                        >
                          {item.shortTitle}
                        </AppLink>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* AdSense Policy & Trust Directory Links */}
          <nav
            aria-label={lang === 'en' ? 'Information and policies' : 'Thông tin và chính sách'}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-1 border-t border-slate-200 pt-6 text-sm font-medium text-slate-600 dark:border-slate-800 dark:text-slate-300"
          >
            <AppLink
              to="/gioi-thieu/"
              className="inline-flex min-h-[44px] sm:min-h-0 items-center py-2 sm:py-0 hover:text-emerald-700 transition-colors dark:hover:text-emerald-400"
            >
              {lang === 'en' ? 'About Us' : 'Giới thiệu'}
            </AppLink>
            <AppLink
              to="/chinh-sach-bao-mat/"
              className="inline-flex min-h-[44px] sm:min-h-0 items-center py-2 sm:py-0 hover:text-emerald-700 transition-colors dark:hover:text-emerald-400"
            >
              {lang === 'en' ? 'Privacy Policy' : 'Chính sách bảo mật'}
            </AppLink>
            <AppLink
              to="/dieu-khoan-su-dung/"
              className="inline-flex min-h-[44px] sm:min-h-0 items-center py-2 sm:py-0 hover:text-emerald-700 transition-colors dark:hover:text-emerald-400"
            >
              {lang === 'en' ? 'Terms of Use' : 'Điều khoản sử dụng'}
            </AppLink>
            <AppLink
              to="/lien-he/"
              className="inline-flex min-h-[44px] sm:min-h-0 items-center py-2 sm:py-0 hover:text-emerald-700 transition-colors dark:hover:text-emerald-400"
            >
              {lang === 'en' ? 'Contact Us' : 'Liên hệ & Góp ý'}
            </AppLink>
          </nav>

          <div className="mt-6 flex flex-col gap-4 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:text-slate-400">
            <div className="space-y-1">
              <p className="font-medium text-slate-700 dark:text-slate-200">{t.footerCopyright}</p>
              <p>{t.footerDisclaimer}</p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-medium text-slate-600 whitespace-nowrap dark:text-slate-300">
                  {t.themeLabel}:
                </span>
                <ThemeToggle variant="segmented" />
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-medium text-slate-600 whitespace-nowrap dark:text-slate-300">
                  {t.footerLanguageLabel}:
                </span>
                <LanguageToggle ariaLabel={t.footerLanguageLabel} />
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
