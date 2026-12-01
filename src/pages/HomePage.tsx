import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ChevronDown, Clock, Search, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { SiloId } from '../data/calculatorsRegistry';
import {
  HOME_HIGHLIGHTS_2026,
  UI_TRANSLATIONS,
  getLocalizedAllCalculators,
  getLocalizedHomeFaqs,
  getLocalizedSilos,
} from '../i18n/translations';
import { AdSlot } from '../components/AdSlot';
import { AppLink } from '../router/RouterContext';
import { searchCalculators } from '../utils/calculatorSearch';
import {
  RECENT_CALCULATORS_EVENT,
  RECENT_CALCULATORS_STORAGE_KEY,
  clearRecentCalculators,
  getRecentCalculatorSlugs,
} from '../utils/recentCalculators';

export function HomePage() {
  const { lang } = useLanguage();
  const t = UI_TRANSLATIONS[lang];
  const silos = getLocalizedSilos(lang);
  const localizedCalcs = getLocalizedAllCalculators(lang);
  const highlights = HOME_HIGHLIGHTS_2026[lang];
  const homeFaqs = getLocalizedHomeFaqs(lang);

  const [searchQuery, setSearchQuery] = useState('');
  const [activeSilo, setActiveSilo] = useState<'all' | SiloId>('all');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [recentSlugs, setRecentSlugs] = useState<string[]>([]);

  useEffect(() => {
    setRecentSlugs(getRecentCalculatorSlugs());

    const handleRecentUpdate = () => {
      setRecentSlugs(getRecentCalculatorSlugs());
    };
    const handleStorage = (event: StorageEvent) => {
      if (event.key === RECENT_CALCULATORS_STORAGE_KEY || event.key === null) {
        setRecentSlugs(getRecentCalculatorSlugs());
      }
    };

    window.addEventListener(RECENT_CALCULATORS_EVENT, handleRecentUpdate);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(RECENT_CALCULATORS_EVENT, handleRecentUpdate);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const siloLabelById = useMemo(
    () => Object.fromEntries(silos.map((s) => [s.id, s.shortNavLabel])),
    [silos]
  );

  const recentCalculators = useMemo(() => {
    return recentSlugs
      .map((slug) => localizedCalcs.find((calc) => calc.slug === slug))
      .filter((calc): calc is NonNullable<typeof calc> => Boolean(calc));
  }, [recentSlugs, localizedCalcs]);

  const filteredCalculators = useMemo(() => {
    const matched = searchCalculators(searchQuery, localizedCalcs);
    if (activeSilo === 'all') return matched;
    return matched.filter((calc) => calc.siloId === activeSilo);
  }, [searchQuery, activeSilo, localizedCalcs]);

  const visibleSilos = useMemo(() => {
    return silos
      .map((silo) => ({
        silo,
        items: filteredCalculators.filter((c) => c.siloId === silo.id),
      }))
      .filter((group) => group.items.length > 0);
  }, [filteredCalculators, silos]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Hero & Live Search */}
      <section className="max-w-3xl">
        <p className="text-xs font-semibold text-emerald-700">{t.homeHeroEyebrow}</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.65rem] leading-[1.15]">
          {t.homeHeroTitle}
        </h1>
        <p className="mt-3 text-base text-slate-600 leading-relaxed">{t.homeHeroSubtitle}</p>

        {/* Live Search Input */}
        <div className="mt-6">
          <label htmlFor="home-calculator-search" className="sr-only">
            {t.homeSearchLabel}
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="home-calculator-search"
              type="search"
              inputMode="search"
              enterKeyHint="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.homeSearchPlaceholder}
              className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white py-3.5 pl-11 pr-13 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={t.homeSearchClear}
                className="absolute right-1 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Recent Calculators (last 3 visited via localStorage) */}
      {recentCalculators.length > 0 && (
        <section
          aria-labelledby="recent-calculators-heading"
          className="mt-8 rounded-xl border border-emerald-200/80 bg-emerald-50/40 p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-emerald-700 shrink-0" aria-hidden="true" />
              <div>
                <h2 id="recent-calculators-heading" className="text-sm font-bold text-slate-900">
                  {t.homeRecentTitle}
                </h2>
                <p className="text-xs text-slate-600">{t.homeRecentSubtitle}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                clearRecentCalculators();
                setRecentSlugs([]);
              }}
              className="inline-flex min-h-[44px] min-w-[44px] sm:min-h-[34px] items-center justify-center rounded-lg px-3 py-2 sm:py-1 text-xs font-semibold text-slate-600 transition-colors hover:bg-white/80 hover:text-slate-900 dark:hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              {t.homeRecentClear}
            </button>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {recentCalculators.map((calc) => (
              <AppLink
                key={calc.slug}
                to={calc.slug}
                className="group flex min-h-[44px] flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-emerald-400 hover:bg-emerald-50/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <div>
                  <span className="text-[11px] font-semibold text-emerald-700">
                    {siloLabelById[calc.siloId]}
                  </span>
                  <h3 className="mt-1 text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition-colors leading-snug">
                    {calc.shortTitle}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
                    {calc.cardSummary}
                  </p>
                </div>
                <div className="mt-3 flex items-center justify-end text-xs font-semibold text-blue-700 group-hover:text-emerald-700">
                  <span className="inline-flex items-center gap-1">
                    {t.homeCardCta}
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </AppLink>
            ))}
          </div>
        </section>
      )}

      {/* 2026 Rules Highlights Banner */}
      <section
        aria-labelledby="banner-2026-heading"
        className="mt-8 rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
      >
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 id="banner-2026-heading" className="text-sm font-bold text-slate-900">
            {t.homeBannerTitle}
          </h2>
          <span className="text-xs text-slate-500">{t.homeBannerUpdated}</span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 border-t border-slate-100 pt-4 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => (
            <AppLink
              key={item.slug}
              to={item.slug}
              className="group block min-h-[44px] rounded-lg p-3 -m-1 sm:p-2 sm:-m-2 transition-colors hover:bg-slate-50"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-emerald-700 group-hover:text-emerald-800">
                  {item.label}
                </span>
                <ArrowRight
                  className="h-3.5 w-3.5 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-emerald-700"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.detail}</p>
            </AppLink>
          ))}
        </div>
      </section>

      {/* Interactive Category Filter Tabs */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label={lang === 'en' ? 'Filter calculators by category' : 'Lọc theo nhóm công cụ'}
          className="flex flex-wrap items-center gap-2 sm:gap-1 rounded-xl border border-slate-200 bg-white p-1.5 sm:p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeSilo === 'all'}
            onClick={() => setActiveSilo('all')}
            className={`min-h-[44px] min-w-[44px] sm:min-h-[38px] rounded-lg px-4 sm:px-3.5 py-2.5 sm:py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              activeSilo === 'all'
                ? 'bg-slate-900 text-white dark:bg-emerald-600 dark:text-white'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            {t.homeFilterAll}
          </button>
          {silos.map((silo) => {
            const count = localizedCalcs.filter((c) => c.siloId === silo.id).length;
            const isActive = activeSilo === silo.id;
            return (
              <button
                key={silo.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveSilo(silo.id)}
                className={`min-h-[44px] min-w-[44px] sm:min-h-[38px] rounded-lg px-4 sm:px-3.5 py-2.5 sm:py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-slate-900 text-white dark:bg-emerald-600 dark:text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {silo.name} ({count})
              </button>
            );
          })}
        </div>

        <p className="text-xs font-medium text-slate-500 tabular-nums">
          {t.homeShowingCount(filteredCalculators.length, localizedCalcs.length)}
        </p>
      </div>

      {/* Topical Silo Directory */}
      {visibleSilos.length === 0 ? (
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-sm font-semibold text-slate-800">{t.homeEmptyTitle(searchQuery)}</p>
          <p className="mt-1 text-xs text-slate-500">{t.homeEmptySubtitle}</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setActiveSilo('all');
            }}
            className="mt-4 min-h-[44px] min-w-[44px] rounded-lg bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
          >
            {t.homeEmptyResetBtn}
          </button>
        </div>
      ) : (
        <div className="mt-10 space-y-12">
          {visibleSilos.map(({ silo, items }, siloIdx) => {
            const showHomeAd1 = visibleSilos.length >= 3 && siloIdx === 1;
            const showHomeAd2 =
              (visibleSilos.length >= 5 && siloIdx === 3) ||
              (visibleSilos.length === 4 && siloIdx === 2);

            return (
              <React.Fragment key={silo.id}>
                <section
                  id={`silo-${silo.id}`}
                  className="scroll-mt-24"
                  aria-labelledby={`heading-${silo.id}`}
                >
                  <div className="flex flex-col gap-1 border-b border-slate-200 pb-3 sm:flex-row sm:items-baseline sm:justify-between">
                    <div>
                      <h2 id={`heading-${silo.id}`} className="text-xl font-bold text-slate-900">
                        {String(siloIdx + 1).padStart(2, '0')}. {silo.homeHeading ?? silo.name}
                      </h2>
                      <p className="mt-1 text-sm text-slate-600">{silo.description}</p>
                    </div>
                    <span className="text-xs font-medium text-slate-500 shrink-0">
                      {silo.regulationTag}
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {items.map((calc) => (
                      <AppLink
                        key={calc.slug}
                        to={calc.slug}
                        className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-emerald-400 hover:bg-emerald-50/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                      >
                        <div>
                          <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors leading-snug">
                            {calc.shortTitle}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-slate-600">
                            {calc.cardSummary}
                          </p>
                        </div>

                        <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-3.5">
                          <span className="truncate text-xs text-slate-500">
                            {calc.regulationNote.split('·')[0].trim()}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 whitespace-nowrap shrink-0 group-hover:text-emerald-700">
                            {t.homeCardCta}
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </AppLink>
                    ))}
                  </div>
                </section>

                {showHomeAd1 && (
                  <AdSlot
                    slotId="home-silo-1"
                    format="auto"
                    minHeightClassName="min-h-[100px] sm:min-h-[250px]"
                    className="my-8"
                  />
                )}
                {showHomeAd2 && (
                  <AdSlot
                    slotId="home-silo-2"
                    format="auto"
                    minHeightClassName="min-h-[100px] sm:min-h-[250px]"
                    className="my-8"
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>
      )}

      {/* Homepage Quick FAQ */}
      <section className="mt-16 border-t border-slate-200 pt-10" aria-labelledby="home-faq-title">
        <h2 id="home-faq-title" className="text-xl font-bold text-slate-900">
          {t.homeFaqHeading}
        </h2>
        <div className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
          {homeFaqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex min-h-[52px] w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-slate-50/70 transition-colors"
                >
                  <span className="text-sm font-semibold text-slate-900">{faq.question}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm leading-relaxed text-slate-600">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
