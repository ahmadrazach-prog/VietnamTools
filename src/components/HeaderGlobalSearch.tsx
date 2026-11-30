import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  UI_TRANSLATIONS,
  getLocalizedAllCalculators,
  getLocalizedSilos,
} from '../i18n/translations';
import { useRouter } from '../router/RouterContext';
import { searchCalculators } from '../utils/calculatorSearch';

const POPULAR_SLUGS = [
  '/tinh-luong-gross-sang-net/',
  '/tinh-thue-thu-nhap-ca-nhan/',
  '/tinh-phi-ban-hang-shopee/',
  '/tinh-gia-lan-banh-o-to/',
  '/tinh-tien-dien-sinh-hoat/',
  '/tinh-lai-suat-vay-ngan-hang/',
];

interface HeaderGlobalSearchProps {
  idPrefix: string;
  enableGlobalShortcut?: boolean;
  onSelectCalculator?: () => void;
  className?: string;
}

export function HeaderGlobalSearch({
  idPrefix,
  enableGlobalShortcut = false,
  onSelectCalculator,
  className = '',
}: HeaderGlobalSearchProps) {
  const { lang } = useLanguage();
  const { pathname, navigate } = useRouter();
  const t = UI_TRANSLATIONS[lang];

  const silos = useMemo(() => getLocalizedSilos(lang), [lang]);
  const allCalculators = useMemo(() => getLocalizedAllCalculators(lang), [lang]);

  const siloNameById = useMemo(
    () => Object.fromEntries(silos.map((s) => [s.id, s.shortNavLabel])),
    [silos]
  );

  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const trimmedQuery = query.trim();

  const results = useMemo(() => {
    if (!trimmedQuery) {
      return POPULAR_SLUGS.map((slug) => allCalculators.find((c) => c.slug === slug)).filter(
        (c): c is NonNullable<typeof c> => Boolean(c)
      );
    }
    return searchCalculators(trimmedQuery, allCalculators).slice(0, 8);
  }, [trimmedQuery, allCalculators]);

  // Reset active highlight when query or results change
  useEffect(() => {
    setActiveIndex(0);
  }, [trimmedQuery, lang]);

  // Close dropdown on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Close on click outside
  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, [isOpen]);

  // Optional global keyboard shortcut: '/' or Cmd/Ctrl + K focuses header search
  useEffect(() => {
    if (!enableGlobalShortcut) return;
    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isEditable =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
        return;
      }

      if (event.key === '/' && !isEditable && !event.metaKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [enableGlobalShortcut]);

  const handleSelect = (slug: string) => {
    setQuery('');
    setIsOpen(false);
    inputRef.current?.blur();
    navigate(slug);
    onSelectCalculator?.();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') {
      setIsOpen(false);
      inputRef.current?.blur();
      return;
    }

    if (!isOpen && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
      setIsOpen(true);
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (results.length > 0) {
        setActiveIndex((prev) => (prev + 1) % results.length);
      }
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (results.length > 0) {
        setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
      }
    } else if (event.key === 'Enter') {
      if (results.length > 0) {
        event.preventDefault();
        const chosen = results[activeIndex] ?? results[0];
        if (chosen) {
          handleSelect(chosen.slug);
        }
      }
    }
  };

  const inputId = `${idPrefix}-input`;
  const listboxId = `${idPrefix}-listbox`;
  const activeOptionId =
    isOpen && results.length > 0 ? `${idPrefix}-option-${activeIndex}` : undefined;

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <label htmlFor={inputId} className="sr-only">
        {t.headerSearchLabel}
      </label>

      <div className="relative flex items-center">
        <Search
          className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400 dark:text-slate-500"
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          id={inputId}
          type="search"
          inputMode="search"
          enterKeyHint="search"
          autoComplete="off"
          role="combobox"
          aria-expanded={isOpen}
          aria-controls={listboxId}
          aria-autocomplete="list"
          aria-activedescendant={activeOptionId}
          value={query}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onKeyDown={handleKeyDown}
          placeholder={t.headerSearchPlaceholder}
          className="min-h-[44px] sm:min-h-[38px] w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-11 sm:pr-9 text-base sm:text-xs font-medium text-slate-900 placeholder:text-slate-400 transition-colors hover:border-slate-300 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:placeholder:text-slate-400 dark:hover:border-slate-600 dark:focus:border-emerald-500 dark:focus:bg-slate-900 dark:focus:ring-emerald-500/20 [&::-webkit-search-cancel-button]:hidden"
        />

        {query ? (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              inputRef.current?.focus();
              setIsOpen(true);
            }}
            aria-label={t.homeSearchClear}
            className="absolute right-0.5 sm:right-1 inline-flex h-11 w-11 sm:h-7 sm:w-7 items-center justify-center rounded-md text-slate-400 hover:bg-slate-200/70 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-slate-100"
          >
            <X className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
          </button>
        ) : (
          <kbd
            aria-hidden="true"
            className="pointer-events-none hidden lg:inline-flex absolute right-2.5 items-center rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-400 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-400"
          >
            /
          </kbd>
        )}
      </div>

      {/* Live Search Results Popover */}
      {isOpen && (
        <div
          id={listboxId}
          role="listbox"
          aria-label={t.headerSearchLabel}
          className="absolute left-0 right-0 sm:left-auto sm:right-0 sm:w-[380px] lg:w-[420px] top-full mt-2 z-50 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl shadow-slate-900/10 dark:border-slate-700 dark:bg-slate-900 dark:shadow-black/40"
        >
          <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-3.5 py-2 text-[11px] font-semibold text-slate-500 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400">
            <span>
              {trimmedQuery
                ? t.headerSearchResultsCount(results.length)
                : t.headerSearchPopular}
            </span>
            {trimmedQuery && (
              <span className="truncate max-w-[160px] font-normal">"{trimmedQuery}"</span>
            )}
          </div>

          {results.length === 0 ? (
            <div className="px-4 py-6 text-center">
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                {t.headerSearchNoResults(trimmedQuery)}
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {t.homeEmptySubtitle}
              </p>
            </div>
          ) : (
            <ul className="max-h-[340px] overflow-y-auto divide-y divide-slate-100 py-1 dark:divide-slate-800">
              {results.map((calc, idx) => {
                const isActive = idx === activeIndex;
                const isCurrentRoute = pathname === calc.slug;
                return (
                  <li key={calc.slug} role="presentation">
                    <button
                      id={`${idPrefix}-option-${idx}`}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => handleSelect(calc.slug)}
                      className={`flex min-h-[44px] w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left transition-colors ${
                        isActive
                          ? 'bg-emerald-50/90 dark:bg-emerald-950/50'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800/70'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span
                            className={`truncate text-sm font-semibold ${
                              isActive || isCurrentRoute
                                ? 'text-emerald-800 dark:text-emerald-300'
                                : 'text-slate-900 dark:text-slate-100'
                            }`}
                          >
                            {calc.shortTitle}
                          </span>
                          <span className="shrink-0 text-[11px] font-medium text-slate-400 dark:text-slate-500">
                            · {siloNameById[calc.siloId]}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                          {calc.cardSummary}
                        </p>
                      </div>
                      <ArrowRight
                        className={`h-4 w-4 shrink-0 transition-transform ${
                          isActive
                            ? 'translate-x-0.5 text-emerald-700 dark:text-emerald-400'
                            : 'text-slate-300 dark:text-slate-600'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
