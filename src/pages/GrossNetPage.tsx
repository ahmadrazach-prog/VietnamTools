import React, { useMemo, useState } from 'react';
import { CalculatorPageLayout } from '../components/CalculatorPageLayout';
import { CalculatorToolbar } from '../components/CalculatorToolbar';
import { StepBreakdownTable, type BreakdownRow } from '../components/StepBreakdownTable';
import { DEFAULT_SALARY_PRESETS, VnCurrencyInput } from '../components/VnCurrencyInput';
import { useLanguage } from '../context/LanguageContext';
import { CALCULATOR_BY_SLUG } from '../data/calculatorsRegistry';
import {
  BHXH_BHYT_CAP_2026,
  DEPENDENT_DEDUCTION_2026,
  PERSONAL_DEDUCTION_2026,
  REGION_MIN_WAGE_2026,
  calculateGrossToNet2026,
  calculateNetToGross2026,
  type SalaryRegion,
} from '../utils/calculators/pit2026';
import { formatVnPercent, formatVnd } from '../utils/vnFormat';

type ConversionDirection = 'gross_to_net' | 'net_to_gross';

const REGION_EN: Record<SalaryRegion, { label: string; areas: string }> = {
  I: { label: 'Region I', areas: 'Hanoi, HCMC, Hai Phong, Binh Duong, Dong Nai...' },
  II: { label: 'Region II', areas: 'Da Nang, Can Tho, Bac Ninh, Quang Ninh, Khanh Hoa...' },
  III: { label: 'Region III', areas: 'Provincial cities and suburban districts...' },
  IV: { label: 'Region IV', areas: 'All remaining districts' },
};

const BRACKET_EN: Record<number, string> = {
  1: 'Up to 10M VND',
  2: 'Over 10M to 30M VND',
  3: 'Over 30M to 60M VND',
  4: 'Over 60M to 100M VND',
  5: 'Over 100M VND',
};

export function GrossNetPage() {
  const { lang, tr } = useLanguage();
  const meta = CALCULATOR_BY_SLUG['/tinh-luong-gross-sang-net/'];

  const [direction, setDirection] = useState<ConversionDirection>('gross_to_net');
  const [salaryAmount, setSalaryAmount] = useState<number>(25_000_000);
  const [dependents, setDependents] = useState<number>(0);
  const [region, setRegion] = useState<SalaryRegion>('I');
  const [insuranceMode, setInsuranceMode] = useState<'official' | 'custom'>('official');
  const [customInsuranceSalary, setCustomInsuranceSalary] = useState<number>(5_500_000);

  const result = useMemo(() => {
    const input = {
      amount: salaryAmount,
      dependents,
      region,
      insuranceMode,
      customInsuranceSalary,
    };
    return direction === 'gross_to_net'
      ? calculateGrossToNet2026(input)
      : calculateNetToGross2026(input);
  }, [direction, salaryAmount, dependents, region, insuranceMode, customInsuranceSalary]);

  const handleLoadSample = () => {
    setDirection('gross_to_net');
    setSalaryAmount(35_000_000);
    setDependents(1);
    setRegion('I');
    setInsuranceMode('official');
    setCustomInsuranceSalary(6_000_000);
  };

  const handleReset = () => {
    setDirection('gross_to_net');
    setSalaryAmount(0);
    setDependents(0);
    setRegion('I');
    setInsuranceMode('official');
    setCustomInsuranceSalary(0);
  };

  const regionLabel = lang === 'en' ? REGION_EN[region].label : REGION_MIN_WAGE_2026[region].label;

  const breakdownRows: BreakdownRow[] = [
    {
      step: '01',
      label: tr('Lương Gross (Tổng thu nhập)', 'Gross Salary (Total Contractual Pay)'),
      formula:
        direction === 'net_to_gross'
          ? tr('Quy đổi ngược chính xác đến 1 VNĐ', 'Exact Net → Gross inversion to 1 VND')
          : tr('Thu nhập trước khấu trừ', 'Income before statutory deductions'),
      value: formatVnd(result.gross),
    },
    {
      step: '02',
      label: tr('Bảo hiểm xã hội (BHXH 8%)', 'Social Insurance (BHXH 8%)'),
      formula: tr(
        `8% × ${formatVnd(result.insuranceBaseBhxhBhyt)} (trần ${formatVnd(BHXH_BHYT_CAP_2026)})`,
        `8% × ${formatVnd(result.insuranceBaseBhxhBhyt)} (cap ${formatVnd(BHXH_BHYT_CAP_2026)})`
      ),
      value: `-${formatVnd(result.employeeBhxh)}`,
      emphasis: 'negative',
    },
    {
      step: '03',
      label: tr('Bảo hiểm y tế (BHYT 1,5%)', 'Health Insurance (BHYT 1.5%)'),
      formula: `1,5% × ${formatVnd(result.insuranceBaseBhxhBhyt)}`,
      value: `-${formatVnd(result.employeeBhyt)}`,
      emphasis: 'negative',
    },
    {
      step: '04',
      label: tr(
        `Bảo hiểm thất nghiệp (BHTN 1% – ${regionLabel})`,
        `Unemployment Insurance (BHTN 1% – ${regionLabel})`
      ),
      formula: tr(
        `1% × ${formatVnd(result.insuranceBaseBhtn)} (trần ${formatVnd(REGION_MIN_WAGE_2026[region].bhtnCap)})`,
        `1% × ${formatVnd(result.insuranceBaseBhtn)} (cap ${formatVnd(REGION_MIN_WAGE_2026[region].bhtnCap)})`
      ),
      value: `-${formatVnd(result.employeeBhtn)}`,
      emphasis: 'negative',
    },
    {
      step: '05',
      label: tr('Thu nhập trước thuế', 'Pre-Tax Income'),
      formula: tr(
        'Lương Gross − Tổng bảo hiểm bắt buộc (10,5%)',
        'Gross Salary − Compulsory Insurance (10.5%)'
      ),
      value: formatVnd(result.incomeBeforeTax),
      emphasis: 'subtle',
    },
    {
      step: '06',
      label: tr('Giảm trừ gia cảnh bản thân (2026)', 'Personal Taxpayer Deduction (2026)'),
      formula: tr('Mức giảm trừ cố định năm 2026', 'Fixed 2026 statutory personal deduction'),
      value: `-${formatVnd(result.personalDeduction)}`,
    },
    {
      step: '07',
      label: tr(
        `Giảm trừ người phụ thuộc (${dependents} người)`,
        `Dependent Deduction (${dependents} dependent${dependents === 1 ? '' : 's'})`
      ),
      formula: `${dependents} × ${formatVnd(DEPENDENT_DEDUCTION_2026)}`,
      value: result.dependentDeduction > 0 ? `-${formatVnd(result.dependentDeduction)}` : '0 ₫',
    },
    {
      step: '08',
      label: tr('Thu nhập tính thuế (TNTT)', 'Taxable Income'),
      formula: tr(
        'Max(0; Thu nhập trước thuế − Tổng giảm trừ gia cảnh)',
        'Max(0; Pre-Tax Income − Total Family Deductions)'
      ),
      value: formatVnd(result.taxableIncome),
      emphasis: 'subtle',
    },
    {
      step: '09',
      label: tr('Thuế thu nhập cá nhân (Biểu 5 bậc 2026)', 'Personal Income Tax (2026 5-Bracket PIT)'),
      formula: tr(
        `Thuế suất hiệu dụng: ${formatVnPercent(result.effectivePitRate)} trên Gross`,
        `Effective rate: ${formatVnPercent(result.effectivePitRate)} of Gross`
      ),
      value: result.pitTotal > 0 ? `-${formatVnd(result.pitTotal)}` : '0 ₫',
      emphasis: result.pitTotal > 0 ? 'negative' : 'normal',
    },
    {
      step: '10',
      label: tr('Lương Net (Thực lĩnh về tay)', 'Net Take-Home Salary'),
      formula: tr('Thu nhập trước thuế − Thuế TNCN', 'Pre-Tax Income − Personal Income Tax'),
      value: formatVnd(result.net),
      emphasis: 'total',
    },
  ];

  const getCopyText = () =>
    lang === 'en'
      ? [
          `VIETNAM SALARY ${direction === 'gross_to_net' ? 'GROSS → NET' : 'NET → GROSS'} 2026 (Tính Nhanh VN)`,
          `- Gross Salary: ${formatVnd(result.gross, 'VNĐ')}`,
          `- Net Take-Home Pay: ${formatVnd(result.net, 'VNĐ')}`,
          `- Employee Insurance (10.5%): ${formatVnd(result.employeeInsuranceTotal, 'VNĐ')} (BHXH: ${formatVnd(result.employeeBhxh)} | BHYT: ${formatVnd(result.employeeBhyt)} | BHTN: ${formatVnd(result.employeeBhtn)})`,
          `- 2026 Family Deductions: ${formatVnd(result.totalDeductions, 'VNĐ')} (Personal 15.5M + ${dependents} dependents)`,
          `- Taxable Income: ${formatVnd(result.taxableIncome, 'VNĐ')}`,
          `- Personal Income Tax (5-bracket): ${formatVnd(result.pitTotal, 'VNĐ')}`,
          `- Total Employer Cost (incl. 21.5% insurance): ${formatVnd(result.totalEmployerCost, 'VNĐ')}`,
        ].join('\n')
      : [
          `KẾT QUẢ TÍNH LƯƠNG ${direction === 'gross_to_net' ? 'GROSS → NET' : 'NET → GROSS'} 2026 (Tính Nhanh VN)`,
          `- Lương Gross: ${formatVnd(result.gross, 'VNĐ')}`,
          `- Lương Net thực lĩnh: ${formatVnd(result.net, 'VNĐ')}`,
          `- Bảo hiểm NLĐ (10,5%): ${formatVnd(result.employeeInsuranceTotal, 'VNĐ')} (BHXH: ${formatVnd(result.employeeBhxh)} | BHYT: ${formatVnd(result.employeeBhyt)} | BHTN: ${formatVnd(result.employeeBhtn)})`,
          `- Giảm trừ gia cảnh 2026: ${formatVnd(result.totalDeductions, 'VNĐ')} (Bản thân 15,5tr + ${dependents} NPT)`,
          `- Thu nhập tính thuế: ${formatVnd(result.taxableIncome, 'VNĐ')}`,
          `- Thuế TNCN (5 bậc): ${formatVnd(result.pitTotal, 'VNĐ')}`,
          `- Tổng chi phí doanh nghiệp (gồm 21,5% BH): ${formatVnd(result.totalEmployerCost, 'VNĐ')}`,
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
          {/* Left Inputs */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-5">
            {/* Two-way toggle */}
            <div>
              <span className="block text-xs font-semibold text-slate-600 mb-2">
                {tr('Chiều quy đổi lương', 'Conversion Direction')}
              </span>
              <div className="grid grid-cols-2 gap-1.5 sm:gap-1 rounded-lg bg-slate-100 p-1.5 sm:p-1">
                <button
                  type="button"
                  onClick={() => setDirection('gross_to_net')}
                  className={`min-h-[44px] min-w-[44px] rounded-md px-3 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap ${
                    direction === 'gross_to_net'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Gross → Net
                </button>
                <button
                  type="button"
                  onClick={() => setDirection('net_to_gross')}
                  className={`min-h-[44px] min-w-[44px] rounded-md px-3 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap ${
                    direction === 'net_to_gross'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Net → Gross
                </button>
              </div>
            </div>

            <VnCurrencyInput
              id="salary-input"
              label={
                direction === 'gross_to_net'
                  ? tr('Thu nhập Gross hàng tháng', 'Monthly Gross Salary')
                  : tr('Thu nhập Net mong muốn hàng tháng', 'Target Monthly Net Salary')
              }
              value={salaryAmount}
              onChange={setSalaryAmount}
              presets={DEFAULT_SALARY_PRESETS}
              showPresets
              helperText={tr(
                `Giảm trừ bản thân 2026: ${formatVnd(PERSONAL_DEDUCTION_2026)} · Mỗi người phụ thuộc: ${formatVnd(DEPENDENT_DEDUCTION_2026)}`,
                `2026 personal deduction: ${formatVnd(PERSONAL_DEDUCTION_2026)} · Per dependent: ${formatVnd(DEPENDENT_DEDUCTION_2026)}`
              )}
            />

            <div className="grid grid-cols-1 gap-5 sm:gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="dependents-input" className="block text-sm font-medium text-slate-800">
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
                    id="dependents-input"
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
                <label htmlFor="region-select" className="block text-sm font-medium text-slate-800">
                  {tr('Vùng lương tối thiểu (trần BHTN)', 'Minimum Wage Region (BHTN Cap)')}
                </label>
                <select
                  id="region-select"
                  value={region}
                  onChange={(e) => setRegion(e.target.value as SalaryRegion)}
                  className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 text-sm font-medium text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                >
                  {(Object.keys(REGION_MIN_WAGE_2026) as SalaryRegion[]).map((key) => (
                    <option key={key} value={key}>
                      {lang === 'en'
                        ? `${REGION_EN[key].label} (Min ${formatVnd(REGION_MIN_WAGE_2026[key].minWage)})`
                        : `${REGION_MIN_WAGE_2026[key].label} (LTTV ${formatVnd(REGION_MIN_WAGE_2026[key].minWage)})`}
                    </option>
                  ))}
                </select>
                <p className="mt-1 text-xs text-slate-500">
                  {lang === 'en' ? REGION_EN[region].areas : REGION_MIN_WAGE_2026[region].areas}
                </p>
              </div>
            </div>

            {/* Insurance base toggle */}
            <div className="space-y-3.5 sm:space-y-3 border-t border-slate-100 pt-5 sm:pt-4">
              <span className="block text-sm font-medium text-slate-800">
                {tr('Mức lương đóng bảo hiểm bắt buộc', 'Compulsory Insurance Salary Base')}
              </span>
              <div className="flex flex-wrap gap-3">
                <label className="inline-flex min-h-[48px] min-w-[44px] sm:min-h-[44px] items-center gap-2.5 rounded-lg border border-slate-200 px-4 py-2.5 sm:px-3 sm:py-2 text-sm text-slate-700 cursor-pointer hover:bg-slate-50">
                  <input
                    type="radio"
                    name="ins-mode"
                    checked={insuranceMode === 'official'}
                    onChange={() => setInsuranceMode('official')}
                    className="h-5 w-5 accent-emerald-600"
                  />
                  <span>{tr('Trên lương chính thức', 'Official Gross salary')}</span>
                </label>
                <label className="inline-flex min-h-[48px] min-w-[44px] sm:min-h-[44px] items-center gap-2.5 rounded-lg border border-slate-200 px-4 py-2.5 sm:px-3 sm:py-2 text-sm text-slate-700 cursor-pointer hover:bg-slate-50">
                  <input
                    type="radio"
                    name="ins-mode"
                    checked={insuranceMode === 'custom'}
                    onChange={() => setInsuranceMode('custom')}
                    className="h-5 w-5 accent-emerald-600"
                  />
                  <span>{tr('Đóng trên mức lương khác', 'Custom insurance base')}</span>
                </label>
              </div>

              {insuranceMode === 'custom' && (
                <VnCurrencyInput
                  id="custom-ins-salary"
                  label={tr('Mức lương căn cứ đóng bảo hiểm', 'Custom Insurance Base Salary')}
                  value={customInsuranceSalary}
                  onChange={setCustomInsuranceSalary}
                  helperText={tr(
                    `Tối thiểu theo ${regionLabel}: ${formatVnd(REGION_MIN_WAGE_2026[region].minWage)}`,
                    `Statutory floor for ${regionLabel}: ${formatVnd(REGION_MIN_WAGE_2026[region].minWage)}`
                  )}
                />
              )}
            </div>
          </div>

          {/* Right Primary Result Summary */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-5">
              <p className="text-xs font-semibold text-emerald-800">
                {direction === 'gross_to_net'
                  ? tr('Lương Net thực lĩnh hàng tháng', 'Monthly Net Take-Home Pay')
                  : tr('Lương Gross cần thỏa thuận', 'Required Contractual Gross Salary')}
              </p>
              <p className="mt-1 font-mono text-3xl font-extrabold tabular-nums text-slate-900 sm:text-4xl">
                {formatVnd(direction === 'gross_to_net' ? result.net : result.gross)}
              </p>
              <p className="mt-2 text-xs text-slate-600 tabular-nums">
                {direction === 'gross_to_net'
                  ? tr(
                      `Tương đương ${formatVnPercent(result.gross > 0 ? (result.net / result.gross) * 100 : 0, 1)} lương Gross`,
                      `Equals ${formatVnPercent(result.gross > 0 ? (result.net / result.gross) * 100 : 0, 1)} of Gross salary`
                    )
                  : tr(
                      `Đảm bảo thực lĩnh chính xác: ${formatVnd(result.net)}`,
                      `Exact take-home pay: ${formatVnd(result.net)}`
                    )}
              </p>

              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-emerald-200/70 pt-4 text-xs">
                <div>
                  <span className="text-slate-600 block">
                    {tr('Bảo hiểm NLĐ (10,5%)', 'Employee Insurance (10.5%)')}
                  </span>
                  <span className="mt-0.5 block font-mono text-sm font-bold tabular-nums text-slate-900">
                    {formatVnd(result.employeeInsuranceTotal)}
                  </span>
                </div>
                <div>
                  <span className="text-slate-600 block">
                    {tr('Thuế TNCN (5 bậc)', 'Personal Income Tax (PIT)')}
                  </span>
                  <span className="mt-0.5 block font-mono text-sm font-bold tabular-nums text-rose-700">
                    {formatVnd(result.pitTotal)}
                  </span>
                </div>
              </div>
            </div>

            {/* Employer Total Cost Summary */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-5">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="text-sm font-bold text-slate-900">
                  {tr('Chi phí người sử dụng lao động (21,5% BH)', 'Employer Total Cost (21.5% Insurance)')}
                </h2>
              </div>
              <dl className="mt-3 space-y-2 text-xs">
                <div className="flex justify-between">
                  <dt className="text-slate-600">{tr('Lương Gross trả người lao động', 'Gross Salary')}</dt>
                  <dd className="font-mono font-semibold tabular-nums text-slate-900">
                    {formatVnd(result.gross)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-600">
                    {tr('BHXH doanh nghiệp (17,5%)', 'Employer BHXH (17.5%)')}
                  </dt>
                  <dd className="font-mono font-medium tabular-nums text-slate-800">
                    {formatVnd(result.employerBhxh)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-600">
                    {tr('BHYT doanh nghiệp (3%)', 'Employer BHYT (3%)')}
                  </dt>
                  <dd className="font-mono font-medium tabular-nums text-slate-800">
                    {formatVnd(result.employerBhyt)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-600">
                    {tr('BHTN doanh nghiệp (1%)', 'Employer BHTN (1%)')}
                  </dt>
                  <dd className="font-mono font-medium tabular-nums text-slate-800">
                    {formatVnd(result.employerBhtn)}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-2 text-sm font-bold text-slate-900">
                  <dt>{tr('Tổng chi phí doanh nghiệp', 'Total Employer Cost')}</dt>
                  <dd className="font-mono tabular-nums text-blue-700">
                    {formatVnd(result.totalEmployerCost)}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Step-by-Step Breakdown Table */}
      <StepBreakdownTable
        subtitle={tr(
          'Chi tiết khấu trừ bảo hiểm bắt buộc, giảm trừ gia cảnh 2026 và thuế TNCN lũy tiến 5 bậc',
          'Full breakdown of 10.5% compulsory insurance, 2026 family deductions, and 5-bracket PIT'
        )}
        rows={breakdownRows}
      />

      {/* Progressive PIT Bracket Breakdown Table */}
      <section className="mt-6 rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="text-base font-bold text-slate-900">
            {tr('Chi tiết thuế TNCN theo biểu 5 bậc năm 2026', '2026 5-Bracket Progressive PIT Breakdown')}
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            {tr('Thu nhập tính thuế hiện tại', 'Current taxable income')}: {formatVnd(result.taxableIncome)}
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="py-2.5 pl-5 pr-3">{tr('Bậc thuế', 'Bracket')}</th>
                <th className="py-2.5 px-3">{tr('Phần thu nhập tính thuế/tháng', 'Monthly Taxable Slice')}</th>
                <th className="py-2.5 px-3 text-right">{tr('Thuế suất', 'Rate')}</th>
                <th className="py-2.5 px-3 text-right">{tr('TNTT trong bậc', 'Taxable Amount')}</th>
                <th className="py-2.5 pl-3 pr-5 text-right">{tr('Tiền thuế phải nộp', 'Tax Payable')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {result.pitBrackets.map((b) => (
                <tr key={b.level} className={b.taxAmount > 0 ? 'bg-white' : 'text-slate-400'}>
                  <td className="py-2.5 pl-5 pr-3 font-medium">
                    {tr(`Bậc ${b.level}`, `Bracket ${b.level}`)}
                  </td>
                  <td className="py-2.5 px-3">{lang === 'en' ? BRACKET_EN[b.level] : b.label}</td>
                  <td className="py-2.5 px-3 text-right font-mono tabular-nums">
                    {formatVnPercent(b.rate * 100, 0)}
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono tabular-nums">
                    {formatVnd(b.taxableAmount)}
                  </td>
                  <td className="py-2.5 pl-3 pr-5 text-right font-mono font-semibold tabular-nums text-slate-900">
                    {formatVnd(b.taxAmount)}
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
