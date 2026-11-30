import React, { useMemo, useState } from 'react';
import { CalculatorPageLayout } from '../components/CalculatorPageLayout';
import { CalculatorToolbar } from '../components/CalculatorToolbar';
import { StepBreakdownTable, type BreakdownRow } from '../components/StepBreakdownTable';
import { LOAN_AMOUNT_PRESETS, VnCurrencyInput } from '../components/VnCurrencyInput';
import { useLanguage } from '../context/LanguageContext';
import { CALCULATOR_BY_SLUG } from '../data/calculatorsRegistry';
import { calculateLoan, type LoanMethod } from '../utils/calculators/loanAndCompound';
import { formatVnDecimal, formatVnPercent, formatVnd, parseVnDecimalInput } from '../utils/vnFormat';

export function BankLoanPage() {
  const meta = CALCULATOR_BY_SLUG['/tinh-lai-suat-vay-ngan-hang/'];
  const { tr } = useLanguage();

  const [principal, setPrincipal] = useState<number>(500_000_000);
  const [termValue, setTermValue] = useState<number>(60);
  const [termUnit, setTermUnit] = useState<'months' | 'years'>('months');
  const [annualRateText, setAnnualRateText] = useState<string>('8,5');
  const [promoZeroMonths, setPromoZeroMonths] = useState<number>(0);
  const [method, setMethod] = useState<LoanMethod>('reducing_balance');
  const [showAllSchedule, setShowAllSchedule] = useState<boolean>(false);

  const termMonths = termUnit === 'years' ? termValue * 12 : termValue;
  const annualRate = Math.max(0, Math.min(60, parseVnDecimalInput(annualRateText)));

  const result = useMemo(
    () =>
      calculateLoan({
        principal,
        termMonths,
        annualInterestRate: annualRate,
        promoZeroMonths,
        method,
      }),
    [principal, termMonths, annualRate, promoZeroMonths, method]
  );

  const handleLoadSample = () => {
    setPrincipal(1_200_000_000);
    setTermUnit('years');
    setTermValue(15);
    setAnnualRateText('8,2');
    setPromoZeroMonths(6);
    setMethod('reducing_balance');
  };

  const handleReset = () => {
    setPrincipal(0);
    setTermUnit('months');
    setTermValue(12);
    setAnnualRateText('9,0');
    setPromoZeroMonths(0);
    setMethod('reducing_balance');
  };

  const visibleSchedule = showAllSchedule ? result.schedule : result.schedule.slice(0, 24);

  const methodLabel =
    method === 'reducing_balance'
      ? tr('Dư nợ giảm dần', 'Reducing Balance')
      : tr('Lãi phẳng', 'Flat Rate');

  const breakdownRows: BreakdownRow[] = [
    {
      step: '01',
      label: tr('Số tiền vay gốc ban đầu', 'Initial Loan Principal'),
      formula: tr(
        `Kỳ hạn ${result.termMonths} tháng (${formatVnDecimal(result.termMonths / 12, 1, true)} năm)`,
        `Term: ${result.termMonths} months (${formatVnDecimal(result.termMonths / 12, 1, true)} years)`
      ),
      value: formatVnd(result.principal),
    },
    {
      step: '02',
      label: tr('Phương pháp tính lãi áp dụng', 'Interest Calculation Method'),
      formula:
        method === 'reducing_balance'
          ? tr(
              `Dư nợ giảm dần · Lãi suất ${formatVnPercent(annualRate)}/năm (${formatVnPercent(annualRate / 12)}/tháng)`,
              `Reducing balance · Rate ${formatVnPercent(annualRate)}/yr (${formatVnPercent(annualRate / 12)}/mo)`
            )
          : tr(
              `Lãi phẳng trên dư nợ gốc · ${formatVnPercent(annualRate)}/năm`,
              `Flat rate on original principal · ${formatVnPercent(annualRate)}/yr`
            ),
      value: methodLabel,
    },
    ...(promoZeroMonths > 0
      ? [
          {
            step: '03',
            label: tr(
              `Ưu đãi lãi suất 0% trong ${result.promoZeroMonths} tháng đầu`,
              `0% Interest Promo Period (${result.promoZeroMonths} months)`
            ),
            formula: tr(
              'Chỉ trả gốc hàng tháng trong thời gian ưu đãi',
              'Principal-only payments during the promo period'
            ),
            value: tr('0 ₫ tiền lãi', '0 ₫ interest'),
          } as BreakdownRow,
        ]
      : []),
    {
      step: '04',
      label: tr('Tiền trả tháng đầu tiên', 'First Month Payment'),
      formula: tr('Gốc tháng 1 + Lãi tháng 1', 'Month 1 Principal + Month 1 Interest'),
      value: formatVnd(result.firstMonthPayment),
    },
    {
      step: '05',
      label: tr('Tiền trả tháng cao nhất / Bình quân tháng', 'Highest / Average Monthly Payment'),
      formula: tr(
        `Cao nhất: ${formatVnd(result.highestMonthPayment)} · Thấp nhất: ${formatVnd(result.lowestMonthPayment)}`,
        `Highest: ${formatVnd(result.highestMonthPayment)} · Lowest: ${formatVnd(result.lowestMonthPayment)}`
      ),
      value: `${formatVnd(result.averageMonthPayment)}${tr('/tháng', '/mo')}`,
    },
    {
      step: '06',
      label: tr('Tổng tiền lãi phải trả suốt kỳ vay', 'Total Interest Over Loan Term'),
      formula: tr(
        `Tỷ lệ tổng lãi trên gốc vay: ${formatVnPercent(result.effectiveInterestRatio, 1)}`,
        `Total interest-to-principal ratio: ${formatVnPercent(result.effectiveInterestRatio, 1)}`
      ),
      value: formatVnd(result.totalInterest),
      emphasis: 'negative',
    },
    {
      step: tr('KQ', 'RES'),
      label: tr('Tổng số tiền phải thanh toán (Gốc + Lãi)', 'Total Repayment (Principal + Interest)'),
      formula: `${formatVnd(result.principal)} + ${formatVnd(result.totalInterest)}`,
      value: formatVnd(result.totalPayment),
      emphasis: 'total',
    },
  ];

  const getCopyText = () =>
    [
      tr(
        'KẾT QUẢ TÍNH LÃI SUẤT VAY NGÂN HÀNG & TRẢ GÓP (Tính Nhanh VN)',
        'BANK LOAN & INSTALLMENT RESULT (Tính Nhanh VN)'
      ),
      `- ${tr('Số tiền vay', 'Loan Principal')}: ${formatVnd(result.principal, 'VNĐ')}`,
      `- ${tr('Thời hạn', 'Term')}: ${result.termMonths} ${tr('tháng', 'months')} | ${tr('Lãi suất', 'Rate')}: ${formatVnPercent(annualRate)}${tr('/năm', '/yr')} | ${tr('Phương pháp', 'Method')}: ${methodLabel}`,
      `- ${tr('Ưu đãi 0%', '0% Promo')}: ${result.promoZeroMonths} ${tr('tháng', 'months')}`,
      `- ${tr('Trả tháng đầu', 'Month 1 Payment')}: ${formatVnd(result.firstMonthPayment, 'VNĐ')} | ${tr('Cao nhất', 'Highest')}: ${formatVnd(result.highestMonthPayment, 'VNĐ')}`,
      `- ${tr('Tổng tiền lãi', 'Total Interest')}: ${formatVnd(result.totalInterest, 'VNĐ')}`,
      `- ${tr('Tổng phải trả (Gốc + Lãi)', 'Total Repayment (Principal + Interest)')}: ${formatVnd(result.totalPayment, 'VNĐ')}`,
    ].join('\n');

  const principalRatio =
    result.totalPayment > 0 ? (result.principal / result.totalPayment) * 100 : 100;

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
            <div>
              <span className="block text-xs font-semibold text-slate-600 mb-2">
                {tr('Hình thức tính lãi vay', 'Interest Calculation Method')}
              </span>
              <div className="grid grid-cols-2 gap-1.5 sm:gap-1 rounded-lg bg-slate-100 p-1.5 sm:p-1">
                <button
                  type="button"
                  onClick={() => setMethod('reducing_balance')}
                  className={`min-h-[44px] min-w-[44px] rounded-md px-3 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap ${
                    method === 'reducing_balance'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tr('Dư nợ giảm dần', 'Reducing Balance')}
                </button>
                <button
                  type="button"
                  onClick={() => setMethod('flat_rate')}
                  className={`min-h-[44px] min-w-[44px] rounded-md px-3 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap ${
                    method === 'flat_rate'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tr('Lãi phẳng (trên gốc)', 'Flat Rate (Original)')}
                </button>
              </div>
            </div>

            <VnCurrencyInput
              id="loan-principal"
              label={tr('Số tiền vay ngân hàng', 'Loan Principal Amount')}
              value={principal}
              onChange={setPrincipal}
              presets={LOAN_AMOUNT_PRESETS}
              showPresets
            />

            <div className="grid grid-cols-1 gap-5 sm:gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="loan-term" className="block text-sm font-medium text-slate-800">
                  {tr('Thời hạn vay', 'Loan Term')}
                </label>
                <div className="mt-2 sm:mt-1.5 flex rounded-lg border border-slate-300 bg-white overflow-hidden focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-600/20">
                  <input
                    id="loan-term"
                    type="number"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    min={1}
                    max={termUnit === 'years' ? 35 : 420}
                    value={termValue}
                    onChange={(e) =>
                      setTermValue(Math.max(1, Number.parseInt(e.target.value, 10) || 1))
                    }
                    className="min-h-[48px] sm:min-h-[42px] w-full px-3.5 py-2.5 sm:py-2 font-mono text-sm font-semibold tabular-nums text-slate-900 focus:outline-none"
                  />
                  <select
                    aria-label={tr('Đơn vị thời hạn vay', 'Loan term unit')}
                    value={termUnit}
                    onChange={(e) => {
                      const nextUnit = e.target.value as 'months' | 'years';
                      if (nextUnit === 'years' && termUnit === 'months') {
                        setTermValue(Math.max(1, Math.round(termValue / 12)));
                      } else if (nextUnit === 'months' && termUnit === 'years') {
                        setTermValue(termValue * 12);
                      }
                      setTermUnit(nextUnit);
                    }}
                    className="min-h-[48px] min-w-[44px] sm:min-h-[42px] border-l border-slate-200 bg-slate-50 px-3 sm:px-2.5 py-2.5 sm:py-2 text-xs font-semibold text-slate-700 focus:outline-none"
                  >
                    <option value="months">{tr('Tháng', 'Months')}</option>
                    <option value="years">{tr('Năm', 'Years')}</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="loan-rate" className="block text-sm font-medium text-slate-800">
                  {tr('Lãi suất (%/năm)', 'Annual Rate (%/yr)')}
                </label>
                <div className="relative mt-2 sm:mt-1.5">
                  <input
                    id="loan-rate"
                    type="text"
                    inputMode="decimal"
                    value={annualRateText}
                    onChange={(e) => setAnnualRateText(e.target.value)}
                    placeholder="8,5"
                    className="min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 pr-12 font-mono text-sm font-semibold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                  <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-slate-500">
                    {tr('%/năm', '%/yr')}
                  </span>
                </div>
              </div>

              <div>
                <label htmlFor="loan-promo" className="block text-sm font-medium text-slate-800">
                  {tr('Ưu đãi 0% (số tháng)', '0% Promo (months)')}
                </label>
                <input
                  id="loan-promo"
                  type="number"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  min={0}
                  max={Math.min(60, termMonths)}
                  value={promoZeroMonths}
                  onChange={(e) =>
                    setPromoZeroMonths(
                      Math.max(0, Math.min(termMonths, Number.parseInt(e.target.value, 10) || 0))
                    )
                  }
                  className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 font-mono text-sm font-semibold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />
              </div>
            </div>
          </div>

          {/* Primary Result Card */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-5">
              <p className="text-xs font-semibold text-emerald-800">
                {promoZeroMonths > 0
                  ? tr(
                      'Số tiền trả tháng cao nhất (sau ưu đãi 0%)',
                      'Highest Monthly Payment (After 0% Promo)'
                    )
                  : tr('Số tiền phải trả tháng đầu tiên', 'First Month Payment')}
              </p>
              <p className="mt-1 font-mono text-3xl font-extrabold tabular-nums text-slate-900 sm:text-4xl">
                {formatVnd(
                  promoZeroMonths > 0 ? result.highestMonthPayment : result.firstMonthPayment
                )}
              </p>
              <p className="mt-2 text-xs text-slate-600 tabular-nums">
                {tr('Bình quân suốt kỳ:', 'Average over term:')}{' '}
                <strong>
                  {formatVnd(result.averageMonthPayment)}
                  {tr('/tháng', '/mo')}
                </strong>
              </p>

              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-emerald-200/70 pt-4 text-xs">
                <div>
                  <span className="text-slate-600 block">
                    {tr('Tổng tiền lãi phải trả', 'Total Interest')}
                  </span>
                  <span className="mt-0.5 block font-mono text-sm font-bold tabular-nums text-rose-700">
                    {formatVnd(result.totalInterest)}
                  </span>
                </div>
                <div>
                  <span className="text-slate-600 block">
                    {tr('Tổng gốc + lãi', 'Total Repayment')}
                  </span>
                  <span className="mt-0.5 block font-mono text-sm font-bold tabular-nums text-slate-900">
                    {formatVnd(result.totalPayment)}
                  </span>
                </div>
              </div>
            </div>

            {/* Principal vs Interest Ratio Bar */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-5 space-y-3">
              <div className="flex justify-between text-xs font-semibold text-slate-800">
                <span>
                  {tr('Tỷ trọng Gốc', 'Principal')} ({formatVnPercent(principalRatio, 1)})
                </span>
                <span>
                  {tr('Tiền lãi', 'Interest')} ({formatVnPercent(100 - principalRatio, 1)})
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-rose-200 flex">
                <div
                  className="h-full bg-emerald-600 transition-all duration-200"
                  style={{ width: `${Math.max(0, Math.min(100, principalRatio))}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-slate-500 font-mono tabular-nums">
                <span>
                  {tr('Gốc', 'Principal')}: {formatVnd(result.principal)}
                </span>
                <span>
                  {tr('Lãi', 'Interest')}: {formatVnd(result.totalInterest)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <StepBreakdownTable rows={breakdownRows} />

      {/* Full Monthly Amortization Table */}
      <section className="mt-6 rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              {tr(
                `Lịch trả nợ chi tiết từng tháng (${result.schedule.length} kỳ)`,
                `Monthly Amortization Schedule (${result.schedule.length} installments)`
              )}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              {tr(
                `Hiển thị ${visibleSchedule.length} / ${result.schedule.length} kỳ thanh toán`,
                `Showing ${visibleSchedule.length} of ${result.schedule.length} monthly installments`
              )}
            </p>
          </div>
          {result.schedule.length > 24 && (
            <button
              type="button"
              onClick={() => setShowAllSchedule((s) => !s)}
              className="inline-flex min-h-[44px] min-w-[44px] sm:min-h-[38px] items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 sm:py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
            >
              {showAllSchedule
                ? tr('Thu gọn (24 tháng đầu)', 'Show First 24 Months')
                : tr(
                    `Xem đầy đủ ${result.schedule.length} tháng`,
                    `View All ${result.schedule.length} Months`
                  )}
            </button>
          )}
        </div>

        <div className="overflow-x-auto max-h-[540px] overflow-y-auto">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead className="sticky top-0 bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
              <tr>
                <th className="py-2.5 pl-5 pr-3">{tr('Kỳ', 'Month')}</th>
                <th className="py-2.5 px-3 text-right">{tr('Dư nợ đầu kỳ', 'Opening Balance')}</th>
                <th className="py-2.5 px-3 text-right">{tr('Trả gốc', 'Principal')}</th>
                <th className="py-2.5 px-3 text-right">{tr('Trả lãi', 'Interest')}</th>
                <th className="py-2.5 px-3 text-right">{tr('Tổng phải trả', 'Total Payment')}</th>
                <th className="py-2.5 pl-3 pr-5 text-right">{tr('Dư nợ cuối kỳ', 'Closing Balance')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
              {visibleSchedule.map((row) => (
                <tr key={row.month} className="hover:bg-slate-50/70">
                  <td className="py-2.5 pl-5 pr-3 font-sans font-medium text-slate-800 whitespace-nowrap">
                    {tr(`Tháng ${row.month}`, `Month ${row.month}`)}
                    {row.isPromo && (
                      <span className="ml-1.5 text-[11px] font-semibold text-emerald-700">
                        (0%)
                      </span>
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-right text-slate-600">
                    {formatVnd(row.openingBalance, '')}
                  </td>
                  <td className="py-2.5 px-3 text-right text-slate-900">
                    {formatVnd(row.principalPayment, '')}
                  </td>
                  <td className="py-2.5 px-3 text-right text-rose-700">
                    {formatVnd(row.interestPayment, '')}
                  </td>
                  <td className="py-2.5 px-3 text-right font-bold text-slate-900">
                    {formatVnd(row.totalPayment, '')}
                  </td>
                  <td className="py-2.5 pl-3 pr-5 text-right text-slate-600">
                    {formatVnd(row.closingBalance, '')}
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
