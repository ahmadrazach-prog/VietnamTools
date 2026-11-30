import React, { useMemo, useState } from 'react';
import { CalculatorPageLayout } from '../components/CalculatorPageLayout';
import { CalculatorToolbar } from '../components/CalculatorToolbar';
import { StepBreakdownTable, type BreakdownRow } from '../components/StepBreakdownTable';
import { DEFAULT_SALARY_PRESETS, VnCurrencyInput } from '../components/VnCurrencyInput';
import { useLanguage } from '../context/LanguageContext';
import { CALCULATOR_BY_SLUG } from '../data/calculatorsRegistry';
import {
  DEPENDENT_DEDUCTION_2026,
  PERSONAL_DEDUCTION_2026,
  REGION_MIN_WAGE_2026,
  calculateGrossToNet2026,
  type SalaryRegion,
} from '../utils/calculators/pit2026';
import { formatVnPercent, formatVnd } from '../utils/vnFormat';

const REGION_EN_LABEL: Record<SalaryRegion, string> = {
  I: 'Region I',
  II: 'Region II',
  III: 'Region III',
  IV: 'Region IV',
};

const BRACKET_EN: Record<number, string> = {
  1: 'Up to 10M VND',
  2: 'Over 10M to 30M VND',
  3: 'Over 30M to 60M VND',
  4: 'Over 60M to 100M VND',
  5: 'Over 100M VND',
};

export function PitPage() {
  const { lang, tr } = useLanguage();
  const meta = CALCULATOR_BY_SLUG['/tinh-thue-thu-nhap-ca-nhan/'];

  const [monthlyIncome, setMonthlyIncome] = useState<number>(40_000_000);
  const [dependents, setDependents] = useState<number>(1);
  const [region, setRegion] = useState<SalaryRegion>('I');
  const [insuranceMode, setInsuranceMode] = useState<'official' | 'custom'>('official');
  const [customInsuranceSalary, setCustomInsuranceSalary] = useState<number>(5_500_000);
  const [otherDeductions, setOtherDeductions] = useState<number>(0);

  const result = useMemo(
    () =>
      calculateGrossToNet2026({
        amount: monthlyIncome,
        dependents,
        region,
        insuranceMode,
        customInsuranceSalary,
        otherDeductions,
      }),
    [monthlyIncome, dependents, region, insuranceMode, customInsuranceSalary, otherDeductions]
  );

  const highestActiveBracket = useMemo(() => {
    const active = result.pitBrackets.filter((b) => b.taxableAmount > 0);
    return active.length > 0 ? active[active.length - 1] : null;
  }, [result.pitBrackets]);

  const handleLoadSample = () => {
    setMonthlyIncome(55_000_000);
    setDependents(1);
    setRegion('I');
    setInsuranceMode('official');
    setOtherDeductions(0);
  };

  const handleReset = () => {
    setMonthlyIncome(0);
    setDependents(0);
    setRegion('I');
    setInsuranceMode('official');
    setCustomInsuranceSalary(0);
    setOtherDeductions(0);
  };

  const breakdownRows: BreakdownRow[] = [
    {
      step: '01',
      label: tr('Tổng thu nhập chịu thuế / tháng', 'Monthly Assessable Income'),
      formula: tr('Lương, thưởng và phụ cấp chịu thuế TNCN', 'Salary, bonuses & taxable allowances'),
      value: formatVnd(result.gross),
    },
    {
      step: '02',
      label: tr('Trừ bảo hiểm bắt buộc (BHXH + BHYT + BHTN)', 'Less Compulsory Insurance (BHXH + BHYT + BHTN)'),
      formula: `8% BHXH (${formatVnd(result.employeeBhxh)}) + 1,5% BHYT (${formatVnd(result.employeeBhyt)}) + 1% BHTN (${formatVnd(result.employeeBhtn)})`,
      value: `-${formatVnd(result.employeeInsuranceTotal)}`,
      emphasis: 'negative',
    },
    {
      step: '03',
      label: tr('Trừ giảm trừ bản thân (2026)', 'Less Personal Deduction (2026)'),
      formula: tr('Mức giảm trừ gia cảnh mới năm 2026', '2026 statutory taxpayer allowance'),
      value: `-${formatVnd(result.personalDeduction)}`,
    },
    {
      step: '04',
      label: tr(
        `Trừ giảm trừ người phụ thuộc (${dependents} người)`,
        `Less Dependent Deduction (${dependents})`
      ),
      formula: `${dependents} × ${formatVnd(DEPENDENT_DEDUCTION_2026)}`,
      value: result.dependentDeduction > 0 ? `-${formatVnd(result.dependentDeduction)}` : '0 ₫',
    },
    ...(otherDeductions > 0
      ? [
          {
            step: '05',
            label: tr('Các khoản giảm trừ hợp lệ khác', 'Other Qualifying Deductions'),
            formula: tr(
              'Đóng góp từ thiện, nhân đạo, khuyến học có chứng từ',
              'Verified charitable & humanitarian contributions'
            ),
            value: `-${formatVnd(otherDeductions)}`,
          } as BreakdownRow,
        ]
      : []),
    {
      step: otherDeductions > 0 ? '06' : '05',
      label: tr('Thu nhập tính thuế (TNTT)', 'Taxable Income'),
      formula: tr('Phần thu nhập áp vào biểu lũy tiến 5 bậc', 'Applied to the 5-bracket progressive table'),
      value: formatVnd(result.taxableIncome),
      emphasis: 'subtle',
    },
    {
      step: otherDeductions > 0 ? '07' : '06',
      label: tr('Thuế TNCN phải nộp / tháng', 'Monthly PIT Payable'),
      formula: highestActiveBracket
        ? tr(
            `Áp đến Bậc ${highestActiveBracket.level} (${formatVnPercent(highestActiveBracket.rate * 100, 0)}) · Thuế suất hiệu dụng ${formatVnPercent(result.effectivePitRate)}`,
            `Top Bracket ${highestActiveBracket.level} (${formatVnPercent(highestActiveBracket.rate * 100, 0)}) · Effective rate ${formatVnPercent(result.effectivePitRate)}`
          )
        : tr('Chưa đến ngưỡng chịu thuế TNCN', 'Below taxable threshold (0 VND tax)'),
      value: formatVnd(result.pitTotal),
      emphasis: 'total',
    },
    {
      step: otherDeductions > 0 ? '08' : '07',
      label: tr('Ước tính thuế TNCN cả năm (12 tháng)', 'Estimated Annual PIT (12 months)'),
      formula: tr('12 × Thuế TNCN hàng tháng', '12 × Monthly PIT'),
      value: formatVnd(result.pitTotal * 12),
    },
  ];

  const getCopyText = () =>
    lang === 'en'
      ? [
          'VIETNAM PERSONAL INCOME TAX (PIT) 2026 — 5-BRACKET RESULT (Tính Nhanh VN)',
          `- Assessable Income: ${formatVnd(result.gross, 'VNĐ')}/month`,
          `- Compulsory Insurance: ${formatVnd(result.employeeInsuranceTotal, 'VNĐ')}`,
          `- Total Family Deductions: ${formatVnd(result.totalDeductions, 'VNĐ')} (15.5M + ${dependents} dependents)`,
          `- Taxable Income: ${formatVnd(result.taxableIncome, 'VNĐ')}`,
          `- Monthly PIT Payable: ${formatVnd(result.pitTotal, 'VNĐ')}/month (${formatVnd(result.pitTotal * 12, 'VNĐ')}/year)`,
          `- Net Income After Tax: ${formatVnd(result.net, 'VNĐ')}/month`,
        ].join('\n')
      : [
          'KẾT QUẢ TÍNH THUẾ TNCN 2026 (Biểu 5 bậc – Tính Nhanh VN)',
          `- Tổng thu nhập chịu thuế: ${formatVnd(result.gross, 'VNĐ')}/tháng`,
          `- Bảo hiểm bắt buộc: ${formatVnd(result.employeeInsuranceTotal, 'VNĐ')}`,
          `- Tổng giảm trừ gia cảnh: ${formatVnd(result.totalDeductions, 'VNĐ')} (Bản thân 15,5tr + ${dependents} NPT)`,
          `- Thu nhập tính thuế (TNTT): ${formatVnd(result.taxableIncome, 'VNĐ')}`,
          `- Thuế TNCN phải nộp: ${formatVnd(result.pitTotal, 'VNĐ')}/tháng (${formatVnd(result.pitTotal * 12, 'VNĐ')}/năm)`,
          `- Thu nhập thực lĩnh sau thuế: ${formatVnd(result.net, 'VNĐ')}/tháng`,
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
              id="pit-income"
              label={tr('Tổng thu nhập chịu thuế hàng tháng', 'Monthly Assessable Income')}
              value={monthlyIncome}
              onChange={setMonthlyIncome}
              presets={DEFAULT_SALARY_PRESETS}
              showPresets
              helperText={tr(
                `Giảm trừ 2026: Bản thân ${formatVnd(PERSONAL_DEDUCTION_2026)} + Người phụ thuộc ${formatVnd(DEPENDENT_DEDUCTION_2026)}/người`,
                `2026 deductions: Personal ${formatVnd(PERSONAL_DEDUCTION_2026)} + ${formatVnd(DEPENDENT_DEDUCTION_2026)}/dependent`
              )}
            />

            <div className="grid grid-cols-1 gap-5 sm:gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="pit-dependents" className="block text-sm font-medium text-slate-800">
                  {tr('Số người phụ thuộc', 'Number of Dependents')}
                </label>
                <div className="mt-2 sm:mt-1.5 flex items-center gap-2.5 sm:gap-2">
                  <button
                    type="button"
                    onClick={() => setDependents((d) => Math.max(0, d - 1))}
                    aria-label={tr('Giảm người phụ thuộc', 'Decrease dependents')}
                    className="inline-flex h-12 w-12 min-h-[44px] min-w-[44px] sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg border border-slate-300 bg-white text-lg font-bold text-slate-700 hover:bg-slate-50"
                  >
                    −
                  </button>
                  <input
                    id="pit-dependents"
                    type="number"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    enterKeyHint="done"
                    min={0}
                    max={20}
                    value={dependents}
                    onChange={(e) =>
                      setDependents(Math.max(0, Math.min(20, Number.parseInt(e.target.value, 10) || 0)))
                    }
                    className="min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 text-center font-mono text-base font-semibold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                  <button
                    type="button"
                    onClick={() => setDependents((d) => Math.min(20, d + 1))}
                    aria-label={tr('Tăng người phụ thuộc', 'Increase dependents')}
                    className="inline-flex h-12 w-12 min-h-[44px] min-w-[44px] sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg border border-slate-300 bg-white text-lg font-bold text-slate-700 hover:bg-slate-50"
                  >
                    +
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="pit-region" className="block text-sm font-medium text-slate-800">
                  {tr('Vùng lương (trần BHTN)', 'Minimum Wage Region (BHTN Cap)')}
                </label>
                <select
                  id="pit-region"
                  value={region}
                  onChange={(e) => setRegion(e.target.value as SalaryRegion)}
                  className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 text-sm font-medium text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                >
                  {(Object.keys(REGION_MIN_WAGE_2026) as SalaryRegion[]).map((key) => (
                    <option key={key} value={key}>
                      {lang === 'en'
                        ? `${REGION_EN_LABEL[key]} – Min ${formatVnd(REGION_MIN_WAGE_2026[key].minWage)}`
                        : `${REGION_MIN_WAGE_2026[key].label} – LTTV ${formatVnd(REGION_MIN_WAGE_2026[key].minWage)}`}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:gap-4 sm:grid-cols-2 border-t border-slate-100 pt-5 sm:pt-4">
              <div className="space-y-2.5 sm:space-y-2">
                <span className="block text-sm font-medium text-slate-800">
                  {tr('Mức đóng bảo hiểm', 'Insurance Base')}
                </span>
                <div className="flex flex-col gap-3 sm:gap-2">
                  <label className="inline-flex min-h-[48px] min-w-[44px] sm:min-h-[44px] items-center gap-2.5 rounded-lg border border-slate-200 px-4 py-2.5 sm:px-3 sm:py-2 text-sm text-slate-700 cursor-pointer hover:bg-slate-50">
                    <input
                      type="radio"
                      name="pit-ins-mode"
                      checked={insuranceMode === 'official'}
                      onChange={() => setInsuranceMode('official')}
                      className="h-5 w-5 accent-emerald-600"
                    />
                    <span>{tr('Theo thu nhập chính thức', 'On official income')}</span>
                  </label>
                  <label className="inline-flex min-h-[48px] min-w-[44px] sm:min-h-[44px] items-center gap-2.5 rounded-lg border border-slate-200 px-4 py-2.5 sm:px-3 sm:py-2 text-sm text-slate-700 cursor-pointer hover:bg-slate-50">
                    <input
                      type="radio"
                      name="pit-ins-mode"
                      checked={insuranceMode === 'custom'}
                      onChange={() => setInsuranceMode('custom')}
                      className="h-5 w-5 accent-emerald-600"
                    />
                    <span>{tr('Đóng mức khác / Không đóng', 'Custom base / None')}</span>
                  </label>
                </div>
              </div>

              <VnCurrencyInput
                id="pit-other-deductions"
                label={tr('Giảm trừ từ thiện, nhân đạo (nếu có)', 'Charitable Donations (optional)')}
                value={otherDeductions}
                onChange={setOtherDeductions}
              />
            </div>

            {insuranceMode === 'custom' && (
              <VnCurrencyInput
                id="pit-custom-ins"
                label={tr('Mức lương đóng bảo hiểm (nhập 0 nếu không đóng)', 'Custom Insurance Salary (0 if exempt)')}
                value={customInsuranceSalary}
                onChange={setCustomInsuranceSalary}
              />
            )}
          </div>

          {/* Primary Result Card */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-5">
              <p className="text-xs font-semibold text-emerald-800">
                {tr('Thuế TNCN phải nộp hàng tháng (2026)', 'Monthly Personal Income Tax (2026)')}
              </p>
              <p className="mt-1 font-mono text-3xl font-extrabold tabular-nums text-slate-900 sm:text-4xl">
                {formatVnd(result.pitTotal)}
              </p>
              <p className="mt-2 text-xs text-slate-600 tabular-nums">
                {highestActiveBracket
                  ? tr(
                      `Bậc thuế biên cao nhất: Bậc ${highestActiveBracket.level} (${formatVnPercent(highestActiveBracket.rate * 100, 0)}) · Thuế suất hiệu dụng: ${formatVnPercent(result.effectivePitRate)}`,
                      `Top marginal bracket: Bracket ${highestActiveBracket.level} (${formatVnPercent(highestActiveBracket.rate * 100, 0)}) · Effective rate: ${formatVnPercent(result.effectivePitRate)}`
                    )
                  : tr('Không phát sinh thuế TNCN (TNTT = 0 ₫)', 'No PIT payable (Taxable income = 0 VND)')}
              </p>

              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-emerald-200/70 pt-4 text-xs">
                <div>
                  <span className="text-slate-600 block">{tr('Thu nhập tính thuế', 'Taxable Income')}</span>
                  <span className="mt-0.5 block font-mono text-sm font-bold tabular-nums text-slate-900">
                    {formatVnd(result.taxableIncome)}
                  </span>
                </div>
                <div>
                  <span className="text-slate-600 block">{tr('Thực lĩnh sau thuế', 'Net After Tax')}</span>
                  <span className="mt-0.5 block font-mono text-sm font-bold tabular-nums text-emerald-700">
                    {formatVnd(result.net)}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-5">
              <h2 className="text-sm font-bold text-slate-900">
                {tr('Tóm tắt nghĩa vụ theo năm', 'Annualized Tax Summary (12 Months)')}
              </h2>
              <dl className="mt-3 space-y-2 text-xs">
                <div className="flex justify-between">
                  <dt className="text-slate-600">{tr('Tổng thu nhập 12 tháng', 'Annual Gross Income')}</dt>
                  <dd className="font-mono font-semibold tabular-nums text-slate-900">
                    {formatVnd(result.gross * 12)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-600">{tr('Tổng thuế TNCN dự kiến 12 tháng', 'Estimated Annual PIT')}</dt>
                  <dd className="font-mono font-bold tabular-nums text-rose-700">
                    {formatVnd(result.pitTotal * 12)}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-2">
                  <dt className="text-slate-600">{tr('Tổng thực lĩnh 12 tháng', 'Annual Net Take-Home')}</dt>
                  <dd className="font-mono font-bold tabular-nums text-emerald-700">
                    {formatVnd(result.net * 12)}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Bracket-by-bracket breakdown table */}
      <section className="mt-6 rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="text-base font-bold text-slate-900">
            {tr('Bảng phân bổ thuế TNCN từng bậc (Biểu 5 bậc 2026)', 'Bracket-by-Bracket PIT Schedule (2026 5-Bracket)')}
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            {tr(
              'Mỗi phần thu nhập tính thuế chỉ chịu thuế suất của đúng bậc tương ứng',
              'Each slice of taxable income is taxed strictly at its corresponding marginal bracket rate'
            )}
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="py-2.5 pl-5 pr-3">{tr('Bậc', 'Bracket')}</th>
                <th className="py-2.5 px-3">{tr('Khung thu nhập tính thuế / tháng', 'Monthly Taxable Range')}</th>
                <th className="py-2.5 px-3 text-right">{tr('Thuế suất', 'Rate')}</th>
                <th className="py-2.5 px-3 text-right">{tr('Thu nhập chịu thuế ở bậc', 'Taxable Slice')}</th>
                <th className="py-2.5 pl-3 pr-5 text-right">{tr('Tiền thuế của bậc', 'Tax Amount')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {result.pitBrackets.map((b) => (
                <tr key={b.level} className={b.taxAmount > 0 ? 'bg-white' : 'text-slate-400'}>
                  <td className="py-3 pl-5 pr-3 font-semibold">
                    {tr(`Bậc ${b.level}`, `Bracket ${b.level}`)}
                  </td>
                  <td className="py-3 px-3">{lang === 'en' ? BRACKET_EN[b.level] : b.label}</td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums">
                    {formatVnPercent(b.rate * 100, 0)}
                  </td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums">
                    {formatVnd(b.taxableAmount)}
                  </td>
                  <td className="py-3 pl-3 pr-5 text-right font-mono font-bold tabular-nums text-slate-900">
                    {formatVnd(b.taxAmount)}
                  </td>
                </tr>
              ))}
              <tr className="bg-emerald-50/70 font-bold text-slate-900">
                <td colSpan={3} className="py-3 pl-5 pr-3">
                  {tr('Tổng cộng thuế TNCN phải nộp', 'Total Monthly PIT Payable')}
                </td>
                <td className="py-3 px-3 text-right font-mono tabular-nums">
                  {formatVnd(result.taxableIncome)}
                </td>
                <td className="py-3 pl-3 pr-5 text-right font-mono tabular-nums text-emerald-700">
                  {formatVnd(result.pitTotal)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <StepBreakdownTable rows={breakdownRows} />
    </CalculatorPageLayout>
  );
}
