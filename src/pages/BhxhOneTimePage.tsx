import React, { useMemo, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { CalculatorPageLayout } from '../components/CalculatorPageLayout';
import { CalculatorToolbar } from '../components/CalculatorToolbar';
import { StepBreakdownTable, type BreakdownRow } from '../components/StepBreakdownTable';
import { useLanguage } from '../context/LanguageContext';
import { CALCULATOR_BY_SLUG } from '../data/calculatorsRegistry';
import { calculateBhxhOneTime2026, type BhxhPeriod } from '../utils/calculators/bhxhOneTime';
import {
  formatCurrencyInputDisplay,
  formatVnDecimal,
  formatVnd,
  parseVnDecimalInput,
  parseVndInput,
} from '../utils/vnFormat';

const DEFAULT_PERIODS: BhxhPeriod[] = [
  {
    id: 'p-1',
    startMonth: 1,
    startYear: 2022,
    endMonth: 12,
    endYear: 2023,
    monthlySalary: 7_500_000,
    adjustmentFactor: 1.0,
  },
  {
    id: 'p-2',
    startMonth: 1,
    startYear: 2024,
    endMonth: 8,
    endYear: 2025,
    monthlySalary: 9_500_000,
    adjustmentFactor: 1.0,
  },
];

const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1);
const YEARS = Array.from({ length: 37 }, (_, i) => 1995 + i);

export function BhxhOneTimePage() {
  const { lang, tr } = useLanguage();
  const meta = CALCULATOR_BY_SLUG['/tinh-bao-hiem-xa-hoi-1-lan/'];
  const [periods, setPeriods] = useState<BhxhPeriod[]>(DEFAULT_PERIODS);

  const result = useMemo(() => calculateBhxhOneTime2026(periods), [periods]);

  const updatePeriod = (id: string, patch: Partial<BhxhPeriod>) => {
    setPeriods((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  };

  const addPeriod = () => {
    const last = periods[periods.length - 1];
    const nextStartMonth = last ? (last.endMonth === 12 ? 1 : last.endMonth + 1) : 1;
    const nextStartYear = last ? (last.endMonth === 12 ? last.endYear + 1 : last.endYear) : 2025;
    setPeriods((prev) => [
      ...prev,
      {
        id: `p-${Date.now()}-${prev.length + 1}`,
        startMonth: nextStartMonth,
        startYear: Math.min(2030, nextStartYear),
        endMonth: 12,
        endYear: Math.min(2030, nextStartYear),
        monthlySalary: last ? last.monthlySalary : 8_000_000,
        adjustmentFactor: 1.0,
      },
    ]);
  };

  const removePeriod = (id: string) => {
    setPeriods((prev) => (prev.length > 1 ? prev.filter((p) => p.id !== id) : prev));
  };

  const handleLoadSample = () => {
    setPeriods([
      {
        id: 's-1',
        startMonth: 1,
        startYear: 2020,
        endMonth: 12,
        endYear: 2021,
        monthlySalary: 6_500_000,
        adjustmentFactor: 1.05,
      },
      {
        id: 's-2',
        startMonth: 1,
        startYear: 2022,
        endMonth: 12,
        endYear: 2023,
        monthlySalary: 8_500_000,
        adjustmentFactor: 1.02,
      },
      {
        id: 's-3',
        startMonth: 1,
        startYear: 2024,
        endMonth: 8,
        endYear: 2025,
        monthlySalary: 11_000_000,
        adjustmentFactor: 1.0,
      },
    ]);
  };

  const handleReset = () => {
    setPeriods([
      {
        id: 'r-1',
        startMonth: 1,
        startYear: 2024,
        endMonth: 12,
        endYear: 2025,
        monthlySalary: 0,
        adjustmentFactor: 1.0,
      },
    ]);
  };

  const fullYearsDisplay = Math.floor(result.totalMonths / 12);
  const oddMonthsDisplay = result.totalMonths % 12;

  const localizedRoundingNote = useMemo(() => {
    if (lang === 'vi') return result.roundingNote;
    if (result.totalMonths === 0) return 'No valid BHXH contribution period entered.';
    if (result.isUnderOneYear) {
      return `Under 1 full year (${result.totalMonths} months): 22% of total contributed salary, capped at 2 × Mbqtl.`;
    }
    const odd = result.totalMonths % 12;
    if (odd === 0) return 'Exact full years contributed — no odd months to round.';
    if (odd <= 6) return `${odd} odd month(s) (1–6m) rounded to 0.5 year per statutory rule.`;
    return `${odd} odd months (7–11m) rounded up to 1 full year per statutory rule.`;
  }, [lang, result]);

  const breakdownRows: BreakdownRow[] = [
    ...result.details.map((d, idx) => ({
      step: String(idx + 1).padStart(2, '0'),
      label: tr(
        `Giai đoạn ${idx + 1}: ${d.label} (${d.months} tháng)`,
        `Period ${idx + 1}: ${d.label} (${d.months} months)`
      ),
      formula: d.isValid
        ? tr(
            `${d.months} tháng × ${formatVnd(d.monthlySalary)} × hệ số ${formatVnDecimal(d.adjustmentFactor, 2)}`,
            `${d.months} mos × ${formatVnd(d.monthlySalary)} × factor ${formatVnDecimal(d.adjustmentFactor, 2)}`
          )
        : tr(
            'Khoảng thời gian chưa hợp lệ (Tháng kết thúc < Tháng bắt đầu)',
            'Invalid date range (End date precedes Start date)'
          ),
      value: formatVnd(d.periodTotalSalary),
    })),
    {
      step: 'BQ',
      label: tr(
        'Mức bình quân tiền lương đóng BHXH (Mbqtl)',
        'Average Monthly BHXH Salary (Mbqtl)'
      ),
      formula: tr(
        `Tổng quỹ lương (${formatVnd(result.totalAdjustedSalary)}) / ${result.totalMonths} tháng`,
        `Total adjusted wages (${formatVnd(result.totalAdjustedSalary)}) / ${result.totalMonths} months`
      ),
      value: formatVnd(result.averageMonthlySalary),
      emphasis: 'subtle',
    },
    {
      step: 'LT',
      label: tr('Quy đổi số năm hưởng BHXH 1 lần', 'Converted Qualifying Years'),
      formula: localizedRoundingNote,
      value: result.isUnderOneYear
        ? tr(`${result.totalMonths} tháng (< 1 năm)`, `${result.totalMonths} mos (< 1 yr)`)
        : tr(
            `${formatVnDecimal(result.totalConvertedYears, 1, true)} năm`,
            `${formatVnDecimal(result.totalConvertedYears, 1, true)} yrs`
          ),
    },
    ...(result.convertedPre2014Years > 0
      ? [
          {
            step: 'T1',
            label: tr(
              `Mức hưởng giai đoạn trước 2014 (${formatVnDecimal(result.convertedPre2014Years, 1, true)} năm)`,
              `Pre-2014 Benefit (${formatVnDecimal(result.convertedPre2014Years, 1, true)} yrs × 1.5)`
            ),
            formula: `1,5 × ${formatVnd(result.averageMonthlySalary)} × ${formatVnDecimal(result.convertedPre2014Years, 1, true)}`,
            value: formatVnd(result.pre2014Benefit),
          } as BreakdownRow,
        ]
      : []),
    {
      step: 'T2',
      label: result.isUnderOneYear
        ? tr('Mức hưởng đóng dưới 1 năm (22% tổng mức đóng)', 'Under-1-Year Payout (22% of total wages)')
        : tr(
            `Mức hưởng giai đoạn từ 2014 trở đi (${formatVnDecimal(result.convertedFrom2014Years, 1, true)} năm)`,
            `From-2014 Benefit (${formatVnDecimal(result.convertedFrom2014Years, 1, true)} yrs × 2.0)`
          ),
      formula: result.isUnderOneYear
        ? `Min(22% × ${formatVnd(result.totalAdjustedSalary)}; 2 × Mbqtl)`
        : `2 × ${formatVnd(result.averageMonthlySalary)} × ${formatVnDecimal(result.convertedFrom2014Years, 1, true)}`,
      value: formatVnd(result.from2014Benefit),
    },
    {
      step: 'KQ',
      label: tr('Tổng tiền BHXH 1 lần ước tính nhận được', 'Estimated Lump-Sum BHXH Payout'),
      formula: tr('Miễn thuế thu nhập cá nhân theo quy định', 'Exempt from Vietnam Personal Income Tax'),
      value: formatVnd(result.totalBenefit),
      emphasis: 'total',
    },
  ];

  const getCopyText = () =>
    lang === 'en'
      ? [
          'VIETNAM ONE-TIME SOCIAL INSURANCE (BHXH 1 LẦN) 2026 ESTIMATE (Tính Nhanh VN)',
          `- Total Contributed Time: ${result.totalMonths} months (${fullYearsDisplay} yrs ${oddMonthsDisplay} mos)`,
          `- Qualifying Years After Rounding: ${formatVnDecimal(result.totalConvertedYears, 1, true)} years`,
          `- Average Contribution Salary (Mbqtl): ${formatVnd(result.averageMonthlySalary, 'VNĐ')}`,
          `- Estimated Lump-Sum Payout: ${formatVnd(result.totalBenefit, 'VNĐ')}`,
          `- Rounding Note: ${localizedRoundingNote}`,
        ].join('\n')
      : [
          'KẾT QUẢ TÍNH BẢO HIỂM XÃ HỘI (BHXH) 1 LẦN 2026 (Tính Nhanh VN)',
          `- Tổng thời gian đóng: ${result.totalMonths} tháng (${fullYearsDisplay} năm ${oddMonthsDisplay} tháng)`,
          `- Số năm tính hưởng sau làm tròn: ${formatVnDecimal(result.totalConvertedYears, 1, true)} năm`,
          `- Mức bình quân tiền lương tháng (Mbqtl): ${formatVnd(result.averageMonthlySalary, 'VNĐ')}`,
          `- Tiền BHXH 1 lần ước tính: ${formatVnd(result.totalBenefit, 'VNĐ')}`,
          `- Ghi chú làm tròn: ${result.roundingNote}`,
        ].join('\n');

  return (
    <CalculatorPageLayout meta={meta}>
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <CalculatorToolbar
          onLoadSample={handleLoadSample}
          onReset={handleReset}
          getCopyText={getCopyText}
        />

        {/* Period Rows Editor */}
        <div className="mt-6 space-y-5 sm:space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                {tr('Các giai đoạn đóng BHXH bắt buộc', 'Compulsory BHXH Contribution Periods')}
              </h2>
              <p className="text-xs text-slate-500">
                {tr(
                  'Nhập theo quá trình đóng trên sổ BHXH hoặc ứng dụng VssID',
                  'Enter periods from your Social Insurance book or VssID app'
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={addPeriod}
              className="inline-flex min-h-[44px] min-w-[44px] sm:min-h-[38px] items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 sm:px-3 sm:py-2 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-100 whitespace-nowrap shrink-0"
            >
              <Plus className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
              <span>{tr('Thêm giai đoạn', 'Add Period')}</span>
            </button>
          </div>

          <div className="space-y-4 sm:space-y-3">
            {periods.map((p, index) => {
              const detail = result.details[index];
              return (
                <div
                  key={p.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-4 sm:space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-700">
                      {tr(`Giai đoạn ${index + 1}`, `Period ${index + 1}`)}
                      {detail && detail.isValid && (
                        <span className="ml-2 font-normal text-slate-500">
                          · {detail.months} {tr('tháng', 'months')}
                        </span>
                      )}
                    </span>
                    {periods.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removePeriod(p.id)}
                        className="inline-flex min-h-[44px] min-w-[44px] sm:min-h-[34px] sm:min-w-0 items-center justify-center gap-1.5 rounded-lg px-3.5 py-2.5 sm:px-2 sm:py-1 text-xs font-semibold text-rose-600 hover:bg-rose-50 hover:text-rose-700"
                      >
                        <Trash2 className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                        <span>{tr('Xóa', 'Remove')}</span>
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:gap-3 sm:grid-cols-2 lg:grid-cols-12">
                    <div className="lg:col-span-3">
                      <label className="block text-xs font-medium text-slate-600 mb-1.5 sm:mb-1">
                        {tr('Từ tháng / năm', 'Start Month / Year')}
                      </label>
                      <div className="grid grid-cols-2 gap-2.5 sm:gap-1.5">
                        <select
                          aria-label={tr(`Tháng bắt đầu giai đoạn ${index + 1}`, `Start month period ${index + 1}`)}
                          value={p.startMonth}
                          onChange={(e) =>
                            updatePeriod(p.id, { startMonth: Number(e.target.value) })
                          }
                          className="min-h-[48px] min-w-[44px] sm:min-h-[42px] rounded-lg border border-slate-300 bg-white px-3 sm:px-2.5 py-2.5 sm:py-2 text-sm font-mono tabular-nums text-slate-900"
                        >
                          {MONTHS.map((m) => (
                            <option key={m} value={m}>
                              {lang === 'en' ? `M${String(m).padStart(2, '0')}` : `T${String(m).padStart(2, '0')}`}
                            </option>
                          ))}
                        </select>
                        <select
                          aria-label={tr(`Năm bắt đầu giai đoạn ${index + 1}`, `Start year period ${index + 1}`)}
                          value={p.startYear}
                          onChange={(e) =>
                            updatePeriod(p.id, { startYear: Number(e.target.value) })
                          }
                          className="min-h-[48px] min-w-[44px] sm:min-h-[42px] rounded-lg border border-slate-300 bg-white px-3 sm:px-2.5 py-2.5 sm:py-2 text-sm font-mono tabular-nums text-slate-900"
                        >
                          {YEARS.map((y) => (
                            <option key={y} value={y}>
                              {y}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="lg:col-span-3">
                      <label className="block text-xs font-medium text-slate-600 mb-1.5 sm:mb-1">
                        {tr('Đến tháng / năm', 'End Month / Year')}
                      </label>
                      <div className="grid grid-cols-2 gap-2.5 sm:gap-1.5">
                        <select
                          aria-label={tr(`Tháng kết thúc giai đoạn ${index + 1}`, `End month period ${index + 1}`)}
                          value={p.endMonth}
                          onChange={(e) =>
                            updatePeriod(p.id, { endMonth: Number(e.target.value) })
                          }
                          className="min-h-[48px] min-w-[44px] sm:min-h-[42px] rounded-lg border border-slate-300 bg-white px-3 sm:px-2.5 py-2.5 sm:py-2 text-sm font-mono tabular-nums text-slate-900"
                        >
                          {MONTHS.map((m) => (
                            <option key={m} value={m}>
                              {lang === 'en' ? `M${String(m).padStart(2, '0')}` : `T${String(m).padStart(2, '0')}`}
                            </option>
                          ))}
                        </select>
                        <select
                          aria-label={tr(`Năm kết thúc giai đoạn ${index + 1}`, `End year period ${index + 1}`)}
                          value={p.endYear}
                          onChange={(e) =>
                            updatePeriod(p.id, { endYear: Number(e.target.value) })
                          }
                          className="min-h-[48px] min-w-[44px] sm:min-h-[42px] rounded-lg border border-slate-300 bg-white px-3 sm:px-2.5 py-2.5 sm:py-2 text-sm font-mono tabular-nums text-slate-900"
                        >
                          {YEARS.map((y) => (
                            <option key={y} value={y}>
                              {y}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="lg:col-span-4">
                      <label className="block text-xs font-medium text-slate-600 mb-1.5 sm:mb-1">
                        {tr('Mức lương đóng BHXH (VNĐ/tháng)', 'Monthly BHXH Salary Base (VND)')}
                      </label>
                      <input
                        type="text"
                        inputMode="numeric"
                        enterKeyHint="done"
                        aria-label={tr(`Mức lương đóng BHXH giai đoạn ${index + 1}`, `BHXH salary period ${index + 1}`)}
                        value={formatCurrencyInputDisplay(p.monthlySalary)}
                        onChange={(e) =>
                          updatePeriod(p.id, { monthlySalary: parseVndInput(e.target.value) })
                        }
                        placeholder={tr('Ví dụ: 8.000.000', 'e.g. 8.000.000')}
                        className="min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 font-mono text-sm font-semibold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                      />
                    </div>

                    <div className="lg:col-span-2">
                      <label className="block text-xs font-medium text-slate-600 mb-1.5 sm:mb-1">
                        {tr('Hệ số trượt giá', 'Inflation Factor')}
                      </label>
                      <input
                        type="text"
                        inputMode="decimal"
                        enterKeyHint="done"
                        aria-label={tr(`Hệ số trượt giá giai đoạn ${index + 1}`, `Adjustment factor period ${index + 1}`)}
                        defaultValue={formatVnDecimal(p.adjustmentFactor, 2)}
                        key={`${p.id}-${p.adjustmentFactor}`}
                        onBlur={(e) => {
                          const parsed = parseVnDecimalInput(e.target.value);
                          updatePeriod(p.id, { adjustmentFactor: parsed > 0 ? parsed : 1 });
                        }}
                        className="min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 font-mono text-sm tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                      />
                    </div>
                  </div>

                  {detail && !detail.isValid && (
                    <p className="text-xs font-medium text-rose-600">
                      {tr(
                        'Thời điểm kết thúc phải lớn hơn hoặc bằng thời điểm bắt đầu.',
                        'End month/year must be on or after the start month/year.'
                      )}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Result Summary Strip */}
        <div className="mt-6 grid grid-cols-1 gap-4 rounded-xl border border-emerald-200 bg-emerald-50/50 p-5 md:grid-cols-3">
          <div>
            <p className="text-xs font-semibold text-emerald-800">
              {tr('Tiền BHXH 1 lần ước tính nhận được', 'Estimated Lump-Sum BHXH Payout')}
            </p>
            <p className="mt-1 font-mono text-3xl font-extrabold tabular-nums text-slate-900">
              {formatVnd(result.totalBenefit)}
            </p>
            <p className="mt-1 text-xs text-slate-600">{localizedRoundingNote}</p>
          </div>

          <div className="border-t border-emerald-200/70 pt-3 md:border-t-0 md:border-l md:pt-0 md:pl-5">
            <p className="text-xs font-medium text-slate-600">
              {tr('Mức bình quân tiền lương (Mbqtl)', 'Average Monthly Salary (Mbqtl)')}
            </p>
            <p className="mt-1 font-mono text-xl font-bold tabular-nums text-slate-900">
              {formatVnd(result.averageMonthlySalary)}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {tr(
                `Tổng cộng: ${result.totalMonths} tháng (${fullYearsDisplay} năm ${oddMonthsDisplay} tháng)`,
                `Total: ${result.totalMonths} months (${fullYearsDisplay} yrs ${oddMonthsDisplay} mos)`
              )}
            </p>
          </div>

          <div className="border-t border-emerald-200/70 pt-3 md:border-t-0 md:border-l md:pt-0 md:pl-5">
            <p className="text-xs font-medium text-slate-600">
              {tr('Số năm quy đổi hưởng chế độ', 'Qualifying Years Converted')}
            </p>
            <p className="mt-1 font-mono text-xl font-bold tabular-nums text-slate-900">
              {result.isUnderOneYear
                ? tr('Dưới 1 năm (22%)', 'Under 1 year (22%)')
                : tr(
                    `${formatVnDecimal(result.totalConvertedYears, 1, true)} năm`,
                    `${formatVnDecimal(result.totalConvertedYears, 1, true)} years`
                  )}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {result.convertedPre2014Years > 0
                ? tr(
                    `Trước 2014: ${formatVnDecimal(result.convertedPre2014Years, 1, true)} năm · Từ 2014: ${formatVnDecimal(result.convertedFrom2014Years, 1, true)} năm`,
                    `Pre-2014: ${formatVnDecimal(result.convertedPre2014Years, 1, true)} yrs · From 2014: ${formatVnDecimal(result.convertedFrom2014Years, 1, true)} yrs`
                  )
                : tr('Áp dụng hệ số 2 tháng Mbqtl / năm đóng', '2.0 × Mbqtl per qualifying year')}
            </p>
          </div>
        </div>

        {/* Statutory Eligibility & Official Disclaimer */}
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/60 p-4 text-xs leading-relaxed text-amber-950 space-y-1">
          <p className="font-bold">
            {tr(
              'Lưu ý điều kiện rút theo Luật BHXH 2024 & Xác nhận cơ quan BHXH',
              '2024 Social Insurance Law Eligibility & Official BHXH Agency Disclaimer'
            )}
          </p>
          <p>
            {tr(
              'Người tham gia BHXH trước ngày 01/07/2025 vẫn được hưởng BHXH 1 lần sau 12 tháng nghỉ việc (nếu chưa đủ 20 năm đóng). Người tham gia lần đầu từ 01/07/2025 trở đi chỉ được rút trong các trường hợp đặc biệt theo Luật BHXH 2024. Số tiền chính thức do Cơ quan BHXH quyết toán theo bảng hệ số trượt giá hiện hành tại thời điểm nộp hồ sơ.',
              'Workers enrolled in BHXH before 01/07/2025 remain eligible for lump-sum withdrawal after 12 months without contributions (if under 20 years total). New enrollees from 01/07/2025 onward qualify only under statutory special cases. Final payout is officially settled by the Vietnam Social Security agency (BHXH Việt Nam) using published annual adjustment factors.'
            )}
          </p>
        </div>
      </div>

      <StepBreakdownTable rows={breakdownRows} />
    </CalculatorPageLayout>
  );
}
