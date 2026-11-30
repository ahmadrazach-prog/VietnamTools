import React, { useMemo, useState } from 'react';
import { CalculatorPageLayout } from '../components/CalculatorPageLayout';
import { CalculatorToolbar } from '../components/CalculatorToolbar';
import { StepBreakdownTable, type BreakdownRow } from '../components/StepBreakdownTable';
import { DEFAULT_SALARY_PRESETS, VnCurrencyInput } from '../components/VnCurrencyInput';
import { useLanguage } from '../context/LanguageContext';
import { CALCULATOR_BY_SLUG } from '../data/calculatorsRegistry';
import {
  COMPOUND_FREQUENCY_MAP,
  calculateCompoundInterest,
  type CompoundFrequency,
} from '../utils/calculators/loanAndCompound';
import { formatVnDecimal, formatVnPercent, formatVnd, parseVnDecimalInput } from '../utils/vnFormat';

const FREQUENCY_LABEL_EN: Record<CompoundFrequency, string> = {
  monthly: 'Monthly (12×/yr)',
  quarterly: 'Quarterly (4×/yr)',
  annually: 'Annually (1×/yr)',
  daily: 'Daily (365×/yr)',
};

export function CompoundInterestPage() {
  const meta = CALCULATOR_BY_SLUG['/tinh-lai-suat-kep-online/'];
  const { lang, tr } = useLanguage();

  const [initialPrincipal, setInitialPrincipal] = useState<number>(50_000_000);
  const [monthlyContribution, setMonthlyContribution] = useState<number>(5_000_000);
  const [annualRateText, setAnnualRateText] = useState<string>('9,5');
  const [years, setYears] = useState<number>(15);
  const [frequency, setFrequency] = useState<CompoundFrequency>('monthly');
  const [hoveredYear, setHoveredYear] = useState<number | null>(null);

  const annualRate = Math.max(0, Math.min(50, parseVnDecimalInput(annualRateText)));

  const result = useMemo(
    () =>
      calculateCompoundInterest({
        initialPrincipal,
        monthlyContribution,
        annualRate,
        years,
        frequency,
      }),
    [initialPrincipal, monthlyContribution, annualRate, years, frequency]
  );

  const handleLoadSample = () => {
    setInitialPrincipal(100_000_000);
    setMonthlyContribution(8_000_000);
    setAnnualRateText('10,0');
    setYears(20);
    setFrequency('monthly');
  };

  const handleReset = () => {
    setInitialPrincipal(0);
    setMonthlyContribution(0);
    setAnnualRateText('8,0');
    setYears(10);
    setFrequency('monthly');
  };

  const getFrequencyLabel = (k: CompoundFrequency) =>
    lang === 'en' ? FREQUENCY_LABEL_EN[k] : COMPOUND_FREQUENCY_MAP[k].label;

  const activeRow =
    hoveredYear !== null
      ? result.yearlyRows.find((r) => r.year === hoveredYear) ?? null
      : result.yearlyRows[result.yearlyRows.length - 1] ?? null;

  const maxBalance = Math.max(1, result.finalBalance);

  const breakdownRows: BreakdownRow[] = [
    {
      step: '01',
      label: tr('Vốn đầu tư ban đầu', 'Initial Investment Principal'),
      formula: tr('Số dư khởi điểm tại năm 0', 'Starting balance at year 0'),
      value: formatVnd(result.initialPrincipal),
    },
    {
      step: '02',
      label: tr(
        `Tổng tiền đóng góp định kỳ (${result.years * 12} tháng)`,
        `Total Periodic Contributions (${result.years * 12} months)`
      ),
      formula: tr(
        `${result.years * 12} tháng × ${formatVnd(result.monthlyContribution)}/tháng`,
        `${result.years * 12} months × ${formatVnd(result.monthlyContribution)}/mo`
      ),
      value: formatVnd(result.monthlyContribution * result.years * 12),
    },
    {
      step: '03',
      label: tr('Tổng vốn gốc tự tích lũy', 'Total Self-Contributed Capital'),
      formula: tr(
        'Vốn ban đầu + Tổng tiền đóng góp định kỳ',
        'Initial principal + Total monthly contributions'
      ),
      value: formatVnd(result.totalContributed),
      emphasis: 'subtle',
    },
    {
      step: '04',
      label: tr(
        `Tổng tiền lãi kép sinh ra (${formatVnPercent(annualRate)}/năm)`,
        `Total Compound Interest Earned (${formatVnPercent(annualRate)}/yr)`
      ),
      formula: tr(
        `Kỳ ghép lãi: ${getFrequencyLabel(frequency)} · Chiếm ${formatVnPercent(result.interestSharePercent, 1)} tài sản cuối kỳ`,
        `Compounding: ${getFrequencyLabel(frequency)} · Accounts for ${formatVnPercent(result.interestSharePercent, 1)} of final balance`
      ),
      value: `+${formatVnd(result.totalInterest)}`,
      emphasis: 'positive',
    },
    {
      step: tr('KQ', 'RES'),
      label: tr(
        `Tổng giá trị tài sản sau ${result.years} năm`,
        `Projected Total Balance After ${result.years} Years`
      ),
      formula: tr(
        `Tăng gấp ${formatVnDecimal(result.multipleOnPrincipal, 2)} lần so với tổng vốn tự góp`,
        `${formatVnDecimal(result.multipleOnPrincipal, 2)}× multiple of your total contributions`
      ),
      value: formatVnd(result.finalBalance),
      emphasis: 'total',
    },
  ];

  const getCopyText = () =>
    [
      tr(
        'KẾT QUẢ TÍNH LÃI SUẤT KÉP & KẾ HOẠCH TÍCH LŨY (Tính Nhanh VN)',
        'COMPOUND INTEREST & SAVINGS PLAN RESULT (Tính Nhanh VN)'
      ),
      `- ${tr('Vốn ban đầu', 'Initial Principal')}: ${formatVnd(result.initialPrincipal, 'VNĐ')}`,
      `- ${tr('Đóng góp hàng tháng', 'Monthly Contribution')}: ${formatVnd(result.monthlyContribution, 'VNĐ')}`,
      `- ${tr('Lãi suất', 'Annual Return')}: ${formatVnPercent(annualRate)}${tr('/năm', '/yr')} | ${tr('Ghép lãi', 'Compounding')}: ${getFrequencyLabel(frequency)} | ${tr('Thời gian', 'Horizon')}: ${result.years} ${tr('năm', 'years')}`,
      `- ${tr('Tổng vốn tự góp', 'Total Contributed')}: ${formatVnd(result.totalContributed, 'VNĐ')}`,
      `- ${tr('Tổng tiền lãi kép', 'Total Compound Interest')}: ${formatVnd(result.totalInterest, 'VNĐ')} (${formatVnPercent(result.interestSharePercent, 1)})`,
      `- ${tr('Tài sản cuối kỳ', 'Projected Final Balance')}: ${formatVnd(result.finalBalance, 'VNĐ')} (x${formatVnDecimal(result.multipleOnPrincipal, 2)} ${tr('vốn góp', 'contributions')})`,
    ].join('\n');

  return (
    <CalculatorPageLayout meta={meta}>
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <CalculatorToolbar
          onLoadSample={handleLoadSample}
          onReset={handleReset}
          getCopyText={getCopyText}
        />

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Inputs */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-5">
            <VnCurrencyInput
              id="compound-initial"
              label={tr('Số tiền vốn ban đầu', 'Initial Principal')}
              value={initialPrincipal}
              onChange={setInitialPrincipal}
              presets={DEFAULT_SALARY_PRESETS}
              showPresets
            />

            <VnCurrencyInput
              id="compound-monthly"
              label={tr('Số tiền góp thêm mỗi tháng (PMT)', 'Monthly Contribution (PMT)')}
              value={monthlyContribution}
              onChange={setMonthlyContribution}
              presets={[
                { label: '+1.000.000', value: 1_000_000, mode: 'add' },
                { label: '3.000.000', value: 3_000_000, mode: 'set' },
                { label: '5.000.000', value: 5_000_000, mode: 'set' },
                { label: '10.000.000', value: 10_000_000, mode: 'set' },
              ]}
              showPresets
            />

            <div className="grid grid-cols-1 gap-5 sm:gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="compound-rate" className="block text-sm font-medium text-slate-800">
                  {tr('Lãi suất kỳ vọng (%/năm)', 'Expected Return (%/yr)')}
                </label>
                <div className="relative mt-2 sm:mt-1.5">
                  <input
                    id="compound-rate"
                    type="text"
                    inputMode="decimal"
                    value={annualRateText}
                    onChange={(e) => setAnnualRateText(e.target.value)}
                    placeholder="9,5"
                    className="min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 pr-12 font-mono text-sm font-semibold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                  <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-slate-500">
                    {tr('%/năm', '%/yr')}
                  </span>
                </div>
              </div>

              <div>
                <label htmlFor="compound-years" className="block text-sm font-medium text-slate-800">
                  {tr('Thời gian đầu tư (năm)', 'Investment Horizon (yrs)')}
                </label>
                <input
                  id="compound-years"
                  type="number"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  min={1}
                  max={50}
                  value={years}
                  onChange={(e) =>
                    setYears(Math.max(1, Math.min(50, Number.parseInt(e.target.value, 10) || 1)))
                  }
                  className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 font-mono text-sm font-semibold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />
              </div>

              <div>
                <label htmlFor="compound-freq" className="block text-sm font-medium text-slate-800">
                  {tr('Kỳ ghép lãi', 'Compounding Frequency')}
                </label>
                <select
                  id="compound-freq"
                  value={frequency}
                  onChange={(e) => setFrequency(e.target.value as CompoundFrequency)}
                  className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 sm:py-2 text-xs font-medium text-slate-900 focus:border-blue-600 focus:outline-none"
                >
                  {(Object.keys(COMPOUND_FREQUENCY_MAP) as CompoundFrequency[]).map((k) => (
                    <option key={k} value={k}>
                      {getFrequencyLabel(k)}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Right Result Card */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-5">
              <p className="text-xs font-semibold text-emerald-800">
                {tr(
                  `Tổng tài sản dự kiến sau ${result.years} năm`,
                  `Projected Balance After ${result.years} Years`
                )}
              </p>
              <p className="mt-1 font-mono text-3xl font-extrabold tabular-nums text-slate-900 sm:text-4xl">
                {formatVnd(result.finalBalance)}
              </p>
              <p className="mt-2 text-xs text-slate-600 tabular-nums">
                {tr('Tăng gấp', 'Grows to')}{' '}
                <strong>
                  {formatVnDecimal(result.multipleOnPrincipal, 2)} {tr('lần', '×')}
                </strong>{' '}
                {tr('tổng số vốn bạn tự đóng góp', 'your total contributed capital')}
              </p>

              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-emerald-200/70 pt-4 text-xs">
                <div>
                  <span className="text-slate-600 block">
                    {tr('Tổng vốn tự góp', 'Total Contributed')}
                  </span>
                  <span className="mt-0.5 block font-mono text-sm font-bold tabular-nums text-slate-900">
                    {formatVnd(result.totalContributed)}
                  </span>
                </div>
                <div>
                  <span className="text-slate-600 block">
                    {tr('Tổng lãi kép sinh ra', 'Total Compound Interest')}
                  </span>
                  <span className="mt-0.5 block font-mono text-sm font-bold tabular-nums text-emerald-700">
                    +{formatVnd(result.totalInterest)}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-5 text-xs space-y-2">
              <div className="flex justify-between font-semibold text-slate-800">
                <span>
                  {tr('Vốn gốc', 'Contributions')} (
                  {formatVnPercent(100 - result.interestSharePercent, 1)})
                </span>
                <span className="text-emerald-700">
                  {tr('Lãi kép', 'Compound Interest')} (
                  {formatVnPercent(result.interestSharePercent, 1)})
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-emerald-500 flex">
                <div
                  className="h-full bg-slate-700 transition-all duration-200"
                  style={{
                    width: `${Math.max(0, Math.min(100, 100 - result.interestSharePercent))}%`,
                  }}
                />
              </div>
              <p className="text-slate-500 pt-1">
                {annualRate > 0
                  ? tr(
                      `Quy tắc 72: Với lãi suất ${formatVnPercent(annualRate)}/năm, vốn đầu tư tự nhân đôi sau khoảng ${formatVnDecimal(72 / annualRate, 1)} năm.`,
                      `Rule of 72: At ${formatVnPercent(annualRate)}/yr, invested capital doubles roughly every ${formatVnDecimal(72 / annualRate, 1)} years.`
                    )
                  : tr(
                      'Nhập lãi suất kỳ vọng > 0% để xem sức mạnh tăng trưởng lãi suất kép.',
                      'Enter an expected annual return > 0% to see compound growth.'
                    )}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Yearly Growth Bar Chart (SSR-safe responsive SVG) */}
      <section className="mt-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              {tr('Biểu đồ tăng trưởng tài sản theo từng năm', 'Yearly Asset Growth Chart')}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              {tr(
                'Di chuột hoặc chạm vào từng cột để xem tỷ trọng vốn góp và tiền lãi kép năm đó',
                'Hover or tap any bar to inspect principal vs. compound interest for that year'
              )}
            </p>
          </div>

          {activeRow && (
            <div className="text-xs font-mono tabular-nums text-slate-700">
              <span className="font-sans font-bold text-slate-900">
                {tr(`Năm ${activeRow.year}`, `Year ${activeRow.year}`)}:{' '}
              </span>
              <span>
                {tr('Vốn', 'Principal')} {formatVnd(activeRow.totalContributed)}
              </span>
              <span className="mx-1.5 text-slate-300">·</span>
              <span className="text-emerald-700 font-semibold">
                {tr('Lãi', 'Interest')} +{formatVnd(activeRow.totalInterest)}
              </span>
              <span className="mx-1.5 text-slate-300">·</span>
              <span className="font-bold text-slate-900">
                {tr('Tổng', 'Total')} {formatVnd(activeRow.endingBalance)}
              </span>
            </div>
          )}
        </div>

        <div className="mt-5 w-full overflow-x-auto">
          <div className="min-w-[520px]">
            <svg
              viewBox="0 0 800 260"
              className="w-full h-60"
              role="img"
              aria-label={tr(
                'Biểu đồ cột chồng tăng trưởng vốn gốc và tiền lãi kép theo từng năm',
                'Stacked bar chart of yearly principal and compound interest growth'
              )}
            >
              {/* Horizontal grid lines */}
              {[0.25, 0.5, 0.75, 1].map((ratio) => {
                const y = 220 - ratio * 195;
                return (
                  <g key={ratio}>
                    <line x1={56} y1={y} x2={790} y2={y} stroke="#e2e8f0" strokeDasharray="3 3" />
                    <text
                      x={50}
                      y={y + 4}
                      textAnchor="end"
                      fontSize="10"
                      fill="#64748b"
                      className="font-mono"
                    >
                      {maxBalance * ratio >= 1_000_000_000
                        ? `${formatVnDecimal((maxBalance * ratio) / 1_000_000_000, 1)}${tr('tỷ', 'B')}`
                        : `${Math.round((maxBalance * ratio) / 1_000_000)}${tr('tr', 'M')}`}
                    </text>
                  </g>
                );
              })}

              {/* Stacked Bars */}
              {result.yearlyRows.map((row, idx) => {
                const chartW = 730;
                const slotW = chartW / result.yearlyRows.length;
                const barW = Math.max(6, Math.min(34, slotW * 0.68));
                const x = 60 + idx * slotW + (slotW - barW) / 2;

                const totalH = (row.endingBalance / maxBalance) * 195;
                const contribH = (row.totalContributed / maxBalance) * 195;
                const interestH = Math.max(0, totalH - contribH);

                const isHovered = hoveredYear === row.year;
                const showLabel =
                  result.yearlyRows.length <= 15 ||
                  row.year === 1 ||
                  row.year === result.years ||
                  row.year % 5 === 0;

                return (
                  <g
                    key={row.year}
                    onMouseEnter={() => setHoveredYear(row.year)}
                    onMouseLeave={() => setHoveredYear(null)}
                    className="cursor-pointer"
                  >
                    {/* Invisible hit area */}
                    <rect x={60 + idx * slotW} y={20} width={slotW} height={210} fill="transparent" />
                    {/* Principal segment */}
                    <rect
                      x={x}
                      y={220 - contribH}
                      width={barW}
                      height={Math.max(0, contribH)}
                      rx={2}
                      fill={isHovered ? '#0f172a' : '#334155'}
                    />
                    {/* Compound interest segment */}
                    <rect
                      x={x}
                      y={220 - contribH - interestH}
                      width={barW}
                      height={interestH}
                      rx={2}
                      fill={isHovered ? '#059669' : '#10b981'}
                    />
                    {showLabel && (
                      <text
                        x={x + barW / 2}
                        y={242}
                        textAnchor="middle"
                        fontSize="10"
                        fill="#475569"
                        className="font-mono"
                      >
                        {tr(`N${row.year}`, `Y${row.year}`)}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>

            <div className="mt-2 flex items-center gap-6 text-xs text-slate-600 pl-14">
              <span className="inline-flex items-center gap-2">
                <span className="inline-block h-2.5 w-2.5 rounded-xs bg-slate-700" />
                {tr('Tổng vốn tự góp', 'Total Contributed Capital')}
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="inline-block h-2.5 w-2.5 rounded-xs bg-emerald-500" />
                {tr('Tiền lãi kép tích lũy', 'Accumulated Compound Interest')}
              </span>
            </div>
          </div>
        </div>
      </section>

      <StepBreakdownTable rows={breakdownRows} />

      {/* Yearly Compounding Table */}
      <section className="mt-6 rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="text-base font-bold text-slate-900">
            {tr('Bảng tăng trưởng tích lũy chi tiết từng năm', 'Yearly Compound Growth Schedule')}
          </h2>
        </div>
        <div className="overflow-x-auto max-h-[480px] overflow-y-auto">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead className="sticky top-0 bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
              <tr>
                <th className="py-2.5 pl-5 pr-3">{tr('Năm', 'Year')}</th>
                <th className="py-2.5 px-3 text-right">{tr('Góp thêm trong năm', 'Annual Contribution')}</th>
                <th className="py-2.5 px-3 text-right">{tr('Lãi sinh trong năm', 'Annual Interest')}</th>
                <th className="py-2.5 px-3 text-right">{tr('Tổng vốn đã góp', 'Cumulative Principal')}</th>
                <th className="py-2.5 px-3 text-right">{tr('Tổng lãi tích lũy', 'Cumulative Interest')}</th>
                <th className="py-2.5 pl-3 pr-5 text-right">{tr('Số dư cuối năm', 'Ending Balance')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
              {result.yearlyRows.map((row) => (
                <tr key={row.year} className="hover:bg-slate-50/70">
                  <td className="py-2.5 pl-5 pr-3 font-sans font-semibold text-slate-800">
                    {tr(`Năm ${row.year}`, `Year ${row.year}`)}
                  </td>
                  <td className="py-2.5 px-3 text-right text-slate-600">
                    {formatVnd(row.yearlyContribution, '')}
                  </td>
                  <td className="py-2.5 px-3 text-right text-emerald-700">
                    +{formatVnd(row.yearlyInterest, '')}
                  </td>
                  <td className="py-2.5 px-3 text-right text-slate-800">
                    {formatVnd(row.totalContributed, '')}
                  </td>
                  <td className="py-2.5 px-3 text-right font-semibold text-emerald-700">
                    +{formatVnd(row.totalInterest, '')}
                  </td>
                  <td className="py-2.5 pl-3 pr-5 text-right font-bold text-slate-900">
                    {formatVnd(row.endingBalance, '')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </CalculatorPageLayout>
  );
}
