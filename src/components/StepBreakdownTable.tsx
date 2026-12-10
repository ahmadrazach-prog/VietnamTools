import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { UI_TRANSLATIONS } from '../i18n/translations';
import { useRouter } from '../router/RouterContext';
import { getPageHeadings } from '../seo/pageHeadings';

export interface BreakdownRow {
  step?: string;
  label: string;
  formula?: string;
  value: string;
  emphasis?: 'normal' | 'subtle' | 'total' | 'negative' | 'positive';
}

interface StepBreakdownTableProps {
  title?: string;
  subtitle?: string;
  rows: BreakdownRow[];
}

export function StepBreakdownTable({ title, subtitle, rows }: StepBreakdownTableProps) {
  const { lang } = useLanguage();
  const t = UI_TRANSLATIONS[lang];
  const { pathname } = useRouter();
  const pageDefault = lang === 'vi' ? getPageHeadings(pathname)?.breakdown : undefined;

  return (
    <section className="mt-6 rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="border-b border-slate-200 px-5 py-4">
        <h2 className="text-base font-bold text-slate-900">
          {title ?? pageDefault ?? t.breakdownDefaultTitle}
        </h2>
        {subtitle && <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm border-collapse">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
              <th className="py-2.5 pl-5 pr-3 w-12">{t.breakdownColStep}</th>
              <th className="py-2.5 px-3">{t.breakdownColItem}</th>
              <th className="py-2.5 px-3 hidden sm:table-cell">{t.breakdownColFormula}</th>
              <th className="py-2.5 pl-3 pr-5 text-right">{t.breakdownColValue}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row, idx) => {
              const isTotal = row.emphasis === 'total';
              const isPositive = row.emphasis === 'positive';
              const isNegative = row.emphasis === 'negative';
              const isSubtle = row.emphasis === 'subtle';

              return (
                <tr
                  key={`${row.label}-${idx}`}
                  className={
                    isTotal
                      ? 'bg-emerald-50/70 font-semibold text-slate-900'
                      : isSubtle
                        ? 'bg-slate-50/60 text-slate-600'
                        : 'hover:bg-slate-50/80 transition-colors'
                  }
                >
                  <td className="py-3 pl-5 pr-3 font-mono text-xs tabular-nums text-slate-500 align-top">
                    {row.step ?? String(idx + 1).padStart(2, '0')}
                  </td>
                  <td className="py-3 px-3 align-top">
                    <div className={isTotal ? 'font-bold text-slate-900' : 'font-medium text-slate-800'}>
                      {row.label}
                    </div>
                    {row.formula && (
                      <div className="mt-0.5 text-xs text-slate-500 sm:hidden">{row.formula}</div>
                    )}
                  </td>
                  <td className="py-3 px-3 text-xs text-slate-600 hidden sm:table-cell align-top">
                    {row.formula ?? '—'}
                  </td>
                  <td
                    className={`py-3 pl-3 pr-5 text-right font-mono tabular-nums whitespace-nowrap align-top ${
                      isTotal || isPositive
                        ? 'font-bold text-emerald-700'
                        : isNegative
                          ? 'font-semibold text-rose-700'
                          : 'font-semibold text-slate-900'
                    }`}
                  >
                    {row.value}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
