import React, { useEffect, useMemo, useState } from 'react';
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useLanguage } from '../context/LanguageContext';
import type { CompoundResult } from '../utils/calculators/loanAndCompound';
import { formatVnDecimal, formatVnd } from '../utils/vnFormat';

interface CompoundGrowthLineChartProps {
  result: CompoundResult;
}

interface ChartDatum {
  year: number;
  axisLabel: string;
  endingBalance: number;
  totalContributed: number;
  totalInterest: number;
  yearlyInterest: number;
}

function formatCompactVndAxis(value: number, isEn: boolean): string {
  if (value <= 0) return '0';
  if (value >= 1_000_000_000) {
    return `${formatVnDecimal(value / 1_000_000_000, 1)}${isEn ? 'B' : ' tỷ'}`;
  }
  if (value >= 1_000_000) {
    return `${Math.round(value / 1_000_000)}${isEn ? 'M' : ' tr'}`;
  }
  if (value >= 1_000) {
    return `${Math.round(value / 1_000)}k`;
  }
  return String(Math.round(value));
}

export function CompoundGrowthLineChart({ result }: CompoundGrowthLineChartProps) {
  const { lang, tr, theme } = useLanguage();
  const isEn = lang === 'en';
  const isDark = theme === 'dark';

  // Guard Recharts ResponsiveContainer for SSR prerendering safety
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const chartData = useMemo<ChartDatum[]>(() => {
    const startPoint: ChartDatum = {
      year: 0,
      axisLabel: isEn ? 'Y0' : 'N0',
      endingBalance: result.initialPrincipal,
      totalContributed: result.initialPrincipal,
      totalInterest: 0,
      yearlyInterest: 0,
    };

    const yearlyPoints: ChartDatum[] = result.yearlyRows.map((row) => ({
      year: row.year,
      axisLabel: isEn ? `Y${row.year}` : `N${row.year}`,
      endingBalance: row.endingBalance,
      totalContributed: row.totalContributed,
      totalInterest: row.totalInterest,
      yearlyInterest: row.yearlyInterest,
    }));

    return [startPoint, ...yearlyPoints];
  }, [result, isEn]);

  const gridStroke = isDark ? '#334155' : '#e2e8f0';
  const axisColor = isDark ? '#94a3b8' : '#64748b';
  const balanceColor = isDark ? '#34d399' : '#059669';
  const principalColor = isDark ? '#94a3b8' : '#334155';
  const interestColor = isDark ? '#60a5fa' : '#2563eb';

  return (
    <section
      aria-labelledby="compound-line-chart-heading"
      className="mt-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <h2 id="compound-line-chart-heading" className="text-base font-bold text-slate-900">
            {tr(
              'Biểu đồ đường tăng trưởng lãi suất kép theo thời gian',
              'Investment Compound Growth Line Chart Over Time'
            )}
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            {tr(
              'So sánh tốc độ tăng trưởng Tổng tài sản, Vốn tự góp và Tiền lãi kép tích lũy từ Năm 0 đến cuối kỳ',
              'Compare Total Balance, Contributed Principal, and Accumulated Compound Interest from Year 0 to maturity'
            )}
          </p>
        </div>

        <div className="text-xs font-mono tabular-nums text-slate-700">
          <span className="font-sans font-bold text-slate-900">
            {tr(`Năm ${result.years}`, `Year ${result.years}`)}:{' '}
          </span>
          <span className="font-bold text-emerald-700">{formatVnd(result.finalBalance)}</span>
        </div>
      </div>

      <div className="mt-5 h-[300px] sm:h-[360px] w-full">
        {isMounted ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={chartData}
              margin={{ top: 12, right: 16, left: 4, bottom: 8 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
              <XAxis
                dataKey="axisLabel"
                tick={{ fill: axisColor, fontSize: 11 }}
                tickLine={false}
                axisLine={{ stroke: gridStroke }}
                interval="preserveStartEnd"
                minTickGap={22}
              />
              <YAxis
                tickFormatter={(val: number) => formatCompactVndAxis(val, isEn)}
                tick={{ fill: axisColor, fontSize: 11 }}
                tickLine={false}
                axisLine={false}
                width={66}
              />
              <Tooltip
                content={({ active, payload }) => {
                  if (!active || !payload || payload.length === 0) return null;
                  const point = payload[0].payload as ChartDatum;
                  return (
                    <div className="rounded-xl border border-slate-200 bg-white/95 p-3.5 text-xs shadow-lg backdrop-blur-xs dark:border-slate-700 dark:bg-slate-900/95">
                      <p className="font-bold text-slate-900 dark:text-slate-100">
                        {point.year === 0
                          ? tr('Năm 0 (Khởi điểm)', 'Year 0 (Start)')
                          : tr(`Năm thứ ${point.year}`, `Year ${point.year}`)}
                      </p>
                      <div className="mt-2 space-y-1.5 font-mono tabular-nums">
                        <div className="flex items-center justify-between gap-4">
                          <span className="inline-flex items-center gap-1.5 font-sans text-slate-600 dark:text-slate-300">
                            <span
                              className="inline-block h-2.5 w-2.5 rounded-full"
                              style={{ backgroundColor: balanceColor }}
                            />
                            {tr('Tổng tài sản', 'Total Balance')}
                          </span>
                          <span className="font-bold text-emerald-700 dark:text-emerald-400">
                            {formatVnd(point.endingBalance)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-4">
                          <span className="inline-flex items-center gap-1.5 font-sans text-slate-600 dark:text-slate-300">
                            <span
                              className="inline-block h-2.5 w-2.5 rounded-full"
                              style={{ backgroundColor: principalColor }}
                            />
                            {tr('Tổng vốn tự góp', 'Total Principal')}
                          </span>
                          <span className="font-semibold text-slate-800 dark:text-slate-200">
                            {formatVnd(point.totalContributed)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-4">
                          <span className="inline-flex items-center gap-1.5 font-sans text-slate-600 dark:text-slate-300">
                            <span
                              className="inline-block h-2.5 w-2.5 rounded-full"
                              style={{ backgroundColor: interestColor }}
                            />
                            {tr('Lãi kép tích lũy', 'Compound Interest')}
                          </span>
                          <span className="font-semibold text-blue-700 dark:text-blue-400">
                            +{formatVnd(point.totalInterest)}
                          </span>
                        </div>
                        {point.year > 0 && (
                          <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-1.5 dark:border-slate-800">
                            <span className="font-sans text-slate-500 dark:text-slate-400">
                              {tr('Lãi sinh riêng năm này', 'Interest this year')}
                            </span>
                            <span className="font-medium text-slate-700 dark:text-slate-300">
                              +{formatVnd(point.yearlyInterest)}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                }}
              />
              <Legend
                wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }}
                iconType="plainline"
              />
              <Line
                type="monotone"
                dataKey="endingBalance"
                name={tr('Tổng tài sản', 'Total Balance')}
                stroke={balanceColor}
                strokeWidth={3}
                dot={result.years <= 15 ? { r: 3, fill: balanceColor, strokeWidth: 0 } : false}
                activeDot={{ r: 6, strokeWidth: 2, stroke: isDark ? '#0f172a' : '#ffffff' }}
                isAnimationActive={false}
              />
              <Line
                type="monotone"
                dataKey="totalContributed"
                name={tr('Tổng vốn tự góp', 'Total Principal')}
                stroke={principalColor}
                strokeWidth={2}
                strokeDasharray="6 4"
                dot={false}
                activeDot={{ r: 5 }}
                isAnimationActive={false}
              />
              <Line
                type="monotone"
                dataKey="totalInterest"
                name={tr('Lãi kép tích lũy', 'Compound Interest')}
                stroke={interestColor}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 5 }}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex h-full w-full items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50/70 text-xs text-slate-500">
            {tr(
              `Biểu đồ đường tăng trưởng từ ${formatVnd(result.initialPrincipal)} lên ${formatVnd(result.finalBalance)} sau ${result.years} năm`,
              `Line chart projecting growth from ${formatVnd(result.initialPrincipal)} to ${formatVnd(result.finalBalance)} over ${result.years} years`
            )}
          </div>
        )}
      </div>
    </section>
  );
}
