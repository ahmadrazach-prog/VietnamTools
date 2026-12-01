import React from 'react';
import { Moon, Sun } from 'lucide-react';
import {
  BRAND_NAME,
  CONTACT_EMAIL,
  DOMAIN_NAME,
  SITE_URL_WITH_SLASH,
} from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import {
  UI_TRANSLATIONS,
  getLocalizedAllCalculators,
  getLocalizedSilos,
} from '../i18n/translations';
import { AppLink } from '../router/RouterContext';

export function Footer() {
  const { lang, setLang, theme, setTheme } = useLanguage();
  const t = UI_TRANSLATIONS[lang];
  const silos = getLocalizedSilos(lang);
  const allCalculators = getLocalizedAllCalculators(lang);
  const isDark = theme === 'dark';

  return (
    <footer className="mt-16 border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        {/* Brand Heading & Official Domain Summary */}
        <div className="mb-8 flex flex-col gap-2 border-b border-slate-100 pb-6 sm:flex-row sm:items-baseline sm:justify-between dark:border-slate-800">
          <div>
            <AppLink
              to="/"
              className="text-lg font-extrabold tracking-tight text-slate-900 hover:text-emerald-700 transition-colors dark:text-slate-100 dark:hover:text-emerald-400"
            >
              {BRAND_NAME}
            </AppLink>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {lang === 'en'
                ? `Official domain: ${DOMAIN_NAME} · Free Vietnam 2026 Calculators & Digital Utilities`
                : `Tên miền chính thức: ${DOMAIN_NAME} · Cổng công cụ tính toán & tiện ích trực tuyến chuẩn Việt Nam 2026`}
            </p>
          </div>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-xs font-medium text-slate-600 hover:text-emerald-700 underline underline-offset-2 transition-colors dark:text-slate-400 dark:hover:text-emerald-400"
          >
            {CONTACT_EMAIL}
          </a>
        </div>

        {/* Complete 5-Silo Directory Links */}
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

        {/* Trust, Legal & Policy Navigation */}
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

        {/* Copyright, Domain & Theme/Language Controls */}
        <div className="mt-6 flex flex-col gap-4 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:text-slate-400">
          <div className="space-y-1">
            <p className="font-medium text-slate-700 dark:text-slate-200">
              {`© 2026 ${BRAND_NAME} (${DOMAIN_NAME})`}
              {' · '}
              <a
                href={SITE_URL_WITH_SLASH}
                className="hover:text-emerald-700 underline underline-offset-2 transition-colors dark:hover:text-emerald-400"
              >
                {SITE_URL_WITH_SLASH}
              </a>
            </p>
            <p>{t.footerDisclaimer}</p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-xs font-medium text-slate-600 whitespace-nowrap dark:text-slate-300">
                {t.themeLabel}:
              </span>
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
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="text-xs font-medium text-slate-600 whitespace-nowrap dark:text-slate-300">
                {t.footerLanguageLabel}:
              </span>
              <div
                role="group"
                aria-label={t.footerLanguageLabel}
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
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
