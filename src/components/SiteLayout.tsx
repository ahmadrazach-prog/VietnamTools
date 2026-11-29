import React, { useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  UI_TRANSLATIONS,
  getLocalizedAllCalculators,
  getLocalizedSilos,
} from '../i18n/translations';
import { AppLink, useRouter } from '../router/RouterContext';

interface LanguageToggleProps {
  ariaLabel?: string;
}

function LanguageToggle({ ariaLabel = 'Switch language VI / EN' }: LanguageToggleProps) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-100 p-0.5 shrink-0"
    >
      <button
        type="button"
        onClick={() => setLang('vi')}
        aria-pressed={lang === 'vi'}
        className={`rounded-md px-2 py-1 text-xs font-bold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
          lang === 'vi'
            ? 'bg-white text-slate-900 shadow-xs'
            : 'text-slate-600 hover:text-slate-900'
        }`}
      >
        VI
      </button>
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`rounded-md px-2 py-1 text-xs font-bold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
          lang === 'en'
            ? 'bg-white text-slate-900 shadow-xs'
            : 'text-slate-600 hover:text-slate-900'
        }`}
      >
        EN
      </button>
    </div>
  );
}

interface SiteLayoutProps {
  children: React.ReactNode;
}

export function SiteLayout({ children }: SiteLayoutProps) {
  const { pathname, navigate } = useRouter();
  const { lang } = useLanguage();
  const t = UI_TRANSLATIONS[lang];
  const silos = getLocalizedSilos(lang);
  const allCalculators = getLocalizedAllCalculators(lang);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleQuickSearch = () => {
    setMobileMenuOpen(false);
    if (pathname === '/') {
      const input = document.getElementById('home-calculator-search') as HTMLInputElement | null;
      if (input) {
        input.scrollIntoView({ behavior: 'smooth', block: 'center' });
        input.focus();
      }
    } else {
      navigate('/', 'home-calculator-search');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Bar: Wordmark — 4 single-line silo nav links — Language Toggle & Quick Search */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6">
          {/* Zone 1: Single-line Brand Wordmark */}
          <AppLink
            to="/"
            className="text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-emerald-700 transition-colors"
          >
            {t.brandName}
          </AppLink>

          {/* Zone 2: 4 concise single-line silo nav links */}
          <nav
            aria-label={lang === 'en' ? 'Calculator categories' : 'Danh mục công cụ'}
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            {silos.map((silo) => (
              <AppLink
                key={silo.id}
                to="/"
                hash={`silo-${silo.id}`}
                className="whitespace-nowrap shrink-0 py-1 hover:text-slate-900 hover:underline underline-offset-4 decoration-emerald-600 decoration-2 transition-colors"
              >
                {silo.shortNavLabel}
              </AppLink>
            ))}
          </nav>

          {/* Zone 3: VI | EN toggle + Primary Quick Search CTA + Mobile menu */}
          <div className="flex items-center gap-2.5 shrink-0">
            <LanguageToggle ariaLabel={t.footerLanguageLabel} />

            <button
              type="button"
              onClick={handleQuickSearch}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap shrink-0"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.navQuickSearch}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? t.navCloseMenu : t.navOpenMenu}
              aria-expanded={mobileMenuOpen}
              className="inline-flex md:hidden items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleQuickSearch}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
              >
                <Search className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.navQuickSearch}</span>
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {silos.map((silo) => (
                <AppLink
                  key={silo.id}
                  to="/"
                  hash={`silo-${silo.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                >
                  {silo.name}
                </AppLink>
              ))}
            </div>
            <div className="border-t border-slate-100 pt-3">
              <p className="mb-2 text-xs font-semibold text-slate-500">{t.navQuick11Tools}</p>
              <div className="grid grid-cols-1 gap-1">
                {allCalculators.map((calc) => (
                  <AppLink
                    key={calc.slug}
                    to={calc.slug}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`rounded-md px-2.5 py-1.5 text-sm ${
                      pathname === calc.slug
                        ? 'bg-emerald-50 font-semibold text-emerald-800'
                        : 'text-slate-700 hover:bg-slate-50'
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

      {/* Clean, quiet footer with complete silo directory links + VI | EN switcher */}
      <footer className="mt-16 border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {silos.map((silo) => {
              const items = allCalculators.filter((c) => c.siloId === silo.id);
              return (
                <div key={silo.id}>
                  <h2 className="text-sm font-bold text-slate-900">{silo.name}</h2>
                  <ul className="mt-3 space-y-2">
                    {items.map((item) => (
                      <li key={item.slug}>
                        <AppLink
                          to={item.slug}
                          className="text-sm text-slate-600 hover:text-emerald-700 transition-colors"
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

          <div className="mt-10 flex flex-col gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <p className="font-medium text-slate-700">{t.footerCopyright}</p>
              <p>{t.footerDisclaimer}</p>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              <span className="text-xs font-medium text-slate-600 whitespace-nowrap">
                {t.footerLanguageLabel}:
              </span>
              <LanguageToggle ariaLabel={t.footerLanguageLabel} />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
