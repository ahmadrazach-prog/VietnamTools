import React, { useMemo, useState } from 'react';
import { CalculatorPageLayout } from '../components/CalculatorPageLayout';
import { CalculatorToolbar } from '../components/CalculatorToolbar';
import { StepBreakdownTable, type BreakdownRow } from '../components/StepBreakdownTable';
import { LOAN_AMOUNT_PRESETS, VnCurrencyInput } from '../components/VnCurrencyInput';
import { useLanguage } from '../context/LanguageContext';
import { CALCULATOR_BY_SLUG } from '../data/calculatorsRegistry';
import {
  SAVINGS_MONTH_PRESETS,
  calculateSavingsInterest,
  type SavingsPayoutMode,
  type SavingsTermMode,
} from '../utils/calculators/savingsInterest';
import { formatVnInteger, formatVnPercent, formatVnd, parseVnDecimalInput } from '../utils/vnFormat';

export function SavingsInterestPage() {
  const meta = CALCULATOR_BY_SLUG['/tinh-lai-suat-tiet-kiem/'];
  const { tr } = useLanguage();

  const [depositAmount, setDepositAmount] = useState<number>(200_000_000);
  const [termMode, setTermMode] = useState<SavingsTermMode>('months');
  const [termMonths, setTermMonths] = useState<number>(12);
  const [customDays, setCustomDays] = useState<number>(180);
  const [annualRateText, setAnnualRateText] = useState<string>('5,5');
  const [payoutMode, setPayoutMode] = useState<SavingsPayoutMode>('end_of_term');

  const annualRate = Math.max(0, Math.min(30, parseVnDecimalInput(annualRateText)));

  const result = useMemo(
    () =>
      calculateSavingsInterest({
        depositAmount,
        termMode,
        termMonths,
        customDays,
        annualRate,
        payoutMode,
      }),
    [depositAmount, termMode, termMonths, customDays, annualRate, payoutMode]
  );

  const handleLoadSample = () => {
    setDepositAmount(500_000_000);
    setTermMode('months');
    setTermMonths(12);
    setAnnualRateText('5,8');
    setPayoutMode('end_of_term');
  };

  const handleReset = () => {
    setDepositAmount(100_000_000);
    setTermMode('months');
    setTermMonths(6);
    setCustomDays(180);
    setAnnualRateText('5,0');
    setPayoutMode('end_of_term');
  };

  const payoutLabel =
    payoutMode === 'end_of_term'
      ? tr('Lĩnh lãi cuối kỳ', 'End-of-Term Payout')
      : tr('Lĩnh lãi hàng tháng', 'Monthly Payout');

  const termText =
    termMode === 'months'
      ? tr(`${result.termMonths} tháng`, `${result.termMonths} months`)
      : tr(`${result.effectiveDays} ngày thực tế`, `${result.effectiveDays} exact days`);

  const breakdownRows: BreakdownRow[] = [
    {
      step: '01',
      label: tr('Số tiền gửi tiết kiệm ban đầu', 'Initial Deposit Principal'),
      formula: `${payoutLabel} · ${tr('Miễn thuế TNCN 0%', '0% PIT Exempt')}`,
      value: formatVnd(result.depositAmount),
    },
    {
      step: '02',
      label: tr('Kỳ hạn gửi & Lãi suất áp dụng', 'Deposit Term & Annual Interest Rate'),
      formula:
        termMode === 'months'
          ? tr(
              `${result.termMonths} tháng × (${formatVnPercent(annualRate)} / 12)`,
              `${result.termMonths} months × (${formatVnPercent(annualRate)} / 12)`
            )
          : tr(
              `${result.effectiveDays} ngày / 365 ngày × ${formatVnPercent(annualRate)}`,
              `${result.effectiveDays} days / 365 days × ${formatVnPercent(annualRate)}`
            ),
      value: `${formatVnPercent(annualRate)}${tr('/năm', '/yr')}`,
    },
    {
      step: '03',
      label: tr('Tiền lãi quy đổi bình quân mỗi tháng', 'Monthly Equivalent Interest'),
      formula:
        payoutMode === 'monthly'
          ? tr('Nhận đều hàng tháng vào tài khoản thanh toán', 'Paid out monthly into your checking account')
          : tr('Quy đổi bình quân theo tháng để so sánh', 'Monthly average equivalent for comparison'),
      value: `${formatVnd(result.monthlyEquivalentInterest)}${tr('/tháng', '/mo')}`,
    },
    {
      step: '04',
      label: tr('Tổng tiền lãi nhận được cả kỳ hạn', 'Total Interest Earned'),
      formula: tr(
        `Tỷ suất sinh lời thực tế cả kỳ: ${formatVnPercent(result.effectiveYieldPercent, 2)} · (~${formatVnd(result.dailyEquivalentInterest)}/ngày)`,
        `Effective term yield: ${formatVnPercent(result.effectiveYieldPercent, 2)} · (~${formatVnd(result.dailyEquivalentInterest)}/day)`
      ),
      value: `+${formatVnd(result.totalInterest)}`,
      emphasis: 'positive',
    },
    {
      step: tr('KQ', 'RES'),
      label: tr('Tổng số tiền nhận được khi đáo hạn (Gốc + Lãi)', 'Total Maturity Balance (Principal + Interest)'),
      formula: `${formatVnd(result.depositAmount)} + ${formatVnd(result.totalInterest)}`,
      value: formatVnd(result.totalMaturityBalance),
      emphasis: 'total',
    },
  ];

  const getCopyText = () =>
    [
      tr(
        'KẾT QUẢ TÍNH LÃI SUẤT GỬI TIẾT KIỆM NGÂN HÀNG (Tính Nhanh VN)',
        'BANK SAVINGS DEPOSIT INTEREST RESULT (Tính Nhanh VN)'
      ),
      `- ${tr('Số tiền gửi', 'Deposit Principal')}: ${formatVnd(result.depositAmount, 'VNĐ')}`,
      `- ${tr('Kỳ hạn', 'Term')}: ${termText} | ${tr('Lãi suất', 'Rate')}: ${formatVnPercent(annualRate)}${tr('/năm', '/yr')} | ${payoutLabel}`,
      `- ${tr('Tiền lãi bình quân/tháng', 'Monthly Equivalent')}: ${formatVnd(result.monthlyEquivalentInterest, 'VNĐ')}`,
      `- ${tr('Tổng tiền lãi nhận được', 'Total Interest Earned')}: ${formatVnd(result.totalInterest, 'VNĐ')}`,
      `- ${tr('Tổng gốc + lãi đáo hạn', 'Total Maturity Balance')}: ${formatVnd(result.totalMaturityBalance, 'VNĐ')}`,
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
            <div>
              <span className="block text-xs font-semibold text-slate-600 mb-2">
                {tr('Hình thức nhận lãi tiết kiệm', 'Interest Payout Method')}
              </span>
              <div className="grid grid-cols-2 gap-1.5 sm:gap-1 rounded-lg bg-slate-100 p-1.5 sm:p-1">
                <button
                  type="button"
                  onClick={() => setPayoutMode('end_of_term')}
                  className={`min-h-[44px] min-w-[44px] rounded-md px-3.5 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap ${
                    payoutMode === 'end_of_term'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tr('Lĩnh lãi cuối kỳ', 'End-of-Term Payout')}
                </button>
                <button
                  type="button"
                  onClick={() => setPayoutMode('monthly')}
                  className={`min-h-[44px] min-w-[44px] rounded-md px-3.5 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap ${
                    payoutMode === 'monthly'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tr('Lĩnh lãi hàng tháng', 'Monthly Payout')}
                </button>
              </div>
            </div>

            <VnCurrencyInput
              id="savings-deposit"
              label={tr('Số tiền gửi tiết kiệm (VNĐ)', 'Savings Deposit Amount (VND)')}
              value={depositAmount}
              onChange={setDepositAmount}
              presets={LOAN_AMOUNT_PRESETS}
              showPresets
            />

            <div className="grid grid-cols-1 gap-5 sm:gap-4 sm:grid-cols-2">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label htmlFor="savings-term" className="text-sm font-medium text-slate-800">
                    {tr('Kỳ hạn gửi', 'Deposit Term')}
                  </label>
                  <div className="inline-flex gap-1 rounded-md bg-slate-100 p-1 sm:p-0.5 text-xs sm:text-[11px] font-semibold">
                    <button
                      type="button"
                      onClick={() => setTermMode('months')}
                      className={`inline-flex min-h-[44px] min-w-[44px] sm:min-h-[32px] sm:min-w-0 items-center justify-center rounded px-3.5 sm:px-2.5 py-2 sm:py-1 ${
                        termMode === 'months' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                      }`}
                    >
                      {tr('Theo tháng', 'Months')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setTermMode('days')}
                      className={`inline-flex min-h-[44px] min-w-[44px] sm:min-h-[32px] sm:min-w-0 items-center justify-center rounded px-3.5 sm:px-2.5 py-2 sm:py-1 ${
                        termMode === 'days' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                      }`}
                    >
                      {tr('Theo ngày', 'Days')}
                    </button>
                  </div>
                </div>

                {termMode === 'months' ? (
                  <input
                    id="savings-term"
                    type="number"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    enterKeyHint="done"
                    min={1}
                    max={120}
                    value={termMonths}
                    onChange={(e) =>
                      setTermMonths(Math.max(1, Math.min(120, Number.parseInt(e.target.value, 10) || 1)))
                    }
                    className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 font-mono text-sm font-semibold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                ) : (
                  <input
                    id="savings-term"
                    type="number"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    enterKeyHint="done"
                    min={1}
                    max={3650}
                    value={customDays}
                    onChange={(e) =>
                      setCustomDays(Math.max(1, Math.min(3650, Number.parseInt(e.target.value, 10) || 1)))
                    }
                    className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 font-mono text-sm font-semibold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                )}
              </div>

              <div>
                <label htmlFor="savings-rate" className="block text-sm font-medium text-slate-800">
                  {tr('Lãi suất tiết kiệm (%/năm)', 'Annual Interest Rate (%/yr)')}
                </label>
                <div className="relative mt-2 sm:mt-1.5">
                  <input
                    id="savings-rate"
                    type="text"
                    inputMode="decimal"
                    enterKeyHint="done"
                    value={annualRateText}
                    onChange={(e) => setAnnualRateText(e.target.value)}
                    placeholder="5,5"
                    className="min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 pr-12 font-mono text-sm font-semibold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                  <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-slate-500">
                    {tr('%/năm', '%/yr')}
                  </span>
                </div>
              </div>
            </div>

            {termMode === 'months' && (
              <div className="flex flex-wrap gap-2.5 sm:gap-1.5">
                {SAVINGS_MONTH_PRESETS.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setTermMonths(m)}
                    className={`inline-flex min-h-[44px] min-w-[44px] sm:min-h-[34px] sm:min-w-0 items-center justify-center rounded-md border px-3.5 sm:px-2.5 py-2.5 sm:py-1 font-mono text-xs font-semibold transition-colors whitespace-nowrap ${
                      termMonths === m
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300 hover:bg-blue-50'
                    }`}
                  >
                    {m} {tr('tháng', 'mo')}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Result Card */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-5">
              <p className="text-xs font-semibold text-emerald-800">
                {payoutMode === 'monthly'
                  ? tr('Tiền lãi nhận đều mỗi tháng', 'Monthly Interest Payout')
                  : tr(`Tiền lãi nhận được (${termText})`, `Total Interest Earned (${termText})`)}
              </p>
              <p className="mt-1 font-mono text-3xl font-extrabold tabular-nums text-slate-900 sm:text-4xl">
                +
                {formatVnd(
                  payoutMode === 'monthly' ? result.monthlyEquivalentInterest : result.totalInterest
                )}
              </p>
              <p className="mt-2 text-xs text-slate-600 tabular-nums">
                {payoutMode === 'monthly'
                  ? tr(
                      `Tổng tiền lãi cả kỳ (${termText}): ${formatVnd(result.totalInterest)}`,
                      `Total interest over ${termText}: ${formatVnd(result.totalInterest)}`
                    )
                  : tr(
                      `Bình quân mỗi tháng: ${formatVnd(result.monthlyEquivalentInterest)}/tháng`,
                      `Monthly equivalent: ${formatVnd(result.monthlyEquivalentInterest)}/mo`
                    )}
              </p>

              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-emerald-200/70 pt-4 text-xs">
                <div>
                  <span className="text-slate-600 block">
                    {tr('Tổng gốc + lãi đáo hạn', 'Total Maturity Balance')}
                  </span>
                  <span className="mt-0.5 block font-mono text-sm font-bold tabular-nums text-slate-900">
                    {formatVnd(result.totalMaturityBalance)}
                  </span>
                </div>
                <div>
                  <span className="text-slate-600 block">
                    {tr('Lãi thực tế cả kỳ', 'Effective Term Yield')}
                  </span>
                  <span className="mt-0.5 block font-mono text-sm font-bold tabular-nums text-emerald-700">
                    {formatVnPercent(result.effectiveYieldPercent, 2)}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 text-xs leading-relaxed text-slate-600 space-y-1">
              <p className="font-bold text-slate-900">
                {tr('Ghi chú miễn thuế & quy đổi ngày', 'Tax-Free & Day-Count Notes')}
              </p>
              <p>
                {tr(
                  `Lãi gửi tiết kiệm ngân hàng cá nhân tại Việt Nam được miễn 100% thuế TNCN. Ước tính tiền lãi mỗi ngày: ~${formatVnInteger(result.dailyEquivalentInterest)} đ/ngày.`,
                  `Individual bank deposit interest in Vietnam is 100% exempt from PIT. Daily interest accrual: ~${formatVnInteger(result.dailyEquivalentInterest)} VND/day.`
                )}
              </p>
            </div>
          </div>
        </div>
      </div>

      <StepBreakdownTable rows={breakdownRows} />
    </CalculatorPageLayout>
  );
}
