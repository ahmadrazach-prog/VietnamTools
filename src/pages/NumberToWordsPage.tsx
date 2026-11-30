import React, { useMemo, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { CalculatorPageLayout } from '../components/CalculatorPageLayout';
import { CalculatorToolbar } from '../components/CalculatorToolbar';
import { StepBreakdownTable, type BreakdownRow } from '../components/StepBreakdownTable';
import { useLanguage } from '../context/LanguageContext';
import { CALCULATOR_BY_SLUG } from '../data/calculatorsRegistry';
import {
  convertNumberToVietnameseWords,
  type NumberToWordsOptions,
} from '../utils/calculators/numberToWordsVn';

const SAMPLE_NUMBERS = [
  { label: '15.500.000', value: '15500000' },
  { label: '1.005.021', value: '1005021' },
  { label: '125.450.000', value: '125450000' },
  { label: '2.450.000.000.000', value: '2450000000000' },
  { label: '12,75', value: '12,75' },
];

export function NumberToWordsPage() {
  const meta = CALCULATOR_BY_SLUG['/doc-so-thanh-chu/'];
  const { tr } = useLanguage();

  const [rawInput, setRawInput] = useState<string>('15.500.000');
  const [leStyle, setLeStyle] = useState<NumberToWordsOptions['leStyle']>('le');
  const [thousandStyle, setThousandStyle] = useState<NumberToWordsOptions['thousandStyle']>('nghin');
  const [fourStyle, setFourStyle] = useState<NumberToWordsOptions['fourStyle']>('bon');
  const [appendChan, setAppendChan] = useState<boolean>(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const result = useMemo(
    () =>
      convertNumberToVietnameseWords(rawInput, {
        leStyle,
        thousandStyle,
        fourStyle,
        appendChan,
      }),
    [rawInput, leStyle, thousandStyle, fourStyle, appendChan]
  );

  const handleLoadSample = () => {
    setRawInput('1.005.025.000');
  };

  const handleReset = () => {
    setRawInput('0');
  };

  const copySingle = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  const breakdownRows: BreakdownRow[] = [
    ...result.groupBreakdown.map((g, idx) => ({
      step: String(idx + 1).padStart(2, '0'),
      label: tr(`Lớp ${g.scaleLabel}`, `Group: ${g.scaleLabel}`),
      formula: tr(`Nhóm chữ số "${g.groupDigits}"`, `Digit group "${g.groupDigits}"`),
      value: g.spoken,
    })),
    ...(result.hasDecimal
      ? [
          {
            step: 'TP',
            label: tr('Phần thập phân sau dấu phẩy', 'Decimal Part'),
            formula: `phẩy ${result.decimalPartRaw}`,
            value: result.pureWordsLower.split(' phẩy ')[1] ?? '',
          } as BreakdownRow,
        ]
      : []),
    {
      step: tr('KQ', 'RES'),
      label: tr('Đọc thành chữ chuẩn hóa đơn (VNĐ)', 'Standard Invoice Currency Words (VND)'),
      formula: result.formattedNumber,
      value: result.currencyWordsCapitalized,
      emphasis: 'total',
    },
  ];

  const getCopyText = () =>
    [
      tr('KẾT QUẢ ĐỌC SỐ THÀNH CHỮ TIẾNG VIỆT (Tính Nhanh VN)', 'NUMBER TO VIETNAMESE WORDS RESULT (Tính Nhanh VN)'),
      `- ${tr('Số nhập vào', 'Number')}: ${result.formattedNumber}`,
      `- ${tr('Bằng chữ (Tiền tệ VNĐ)', 'Currency Words (VND)')}: ${result.currencyWordsCapitalized}`,
      `- ${tr('Bằng chữ (Số thuần)', 'Pure Number Words')}: ${result.pureWordsCapitalized}`,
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
          <div className="lg:col-span-6 space-y-6 sm:space-y-5">
            <div>
              <label htmlFor="words-number-input" className="block text-sm font-medium text-slate-800">
                {tr(
                  'Nhập số tiền hoặc chữ số (tối đa 18 chữ số nguyên & thập phân)',
                  'Enter Amount or Number (up to 18 integer digits & decimals)'
                )}
              </label>
              <input
                id="words-number-input"
                type="text"
                inputMode="decimal"
                enterKeyHint="done"
                autoComplete="off"
                spellCheck={false}
                value={rawInput}
                onChange={(e) => setRawInput(e.target.value)}
                placeholder="15.500.000"
                className="mt-2 sm:mt-1.5 min-h-[52px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 font-mono text-lg font-bold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              />
              <p className="mt-1.5 text-xs text-slate-500 font-mono tabular-nums">
                {tr('Định dạng chuẩn:', 'Formatted:')} <strong>{result.formattedNumber}</strong>
              </p>

              <div className="mt-3 sm:mt-2.5 flex flex-wrap gap-2.5 sm:gap-1.5">
                {SAMPLE_NUMBERS.map((s) => (
                  <button
                    key={s.value}
                    type="button"
                    onClick={() => setRawInput(s.label)}
                    className="inline-flex min-h-[44px] min-w-[44px] sm:min-h-[34px] sm:min-w-0 items-center justify-center rounded-md border border-slate-200 bg-slate-50 px-3.5 sm:px-2.5 py-2.5 sm:py-1 font-mono text-xs font-medium tabular-nums text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 whitespace-nowrap"
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Grammar preferences */}
            <div className="grid grid-cols-1 gap-4 sm:gap-3 sm:grid-cols-3 border-t border-slate-100 pt-5 sm:pt-4">
              <div>
                <span className="block text-xs font-semibold text-slate-600 mb-2 sm:mb-1.5">
                  {tr('Cách đọc số 0 hàng chục', 'Zero Tens Style')}
                </span>
                <div className="grid grid-cols-2 gap-1.5 sm:gap-1 rounded-lg bg-slate-100 p-1.5 sm:p-1 text-xs">
                  <button
                    type="button"
                    onClick={() => setLeStyle('le')}
                    className={`min-h-[44px] min-w-[44px] sm:min-h-[34px] rounded-md py-2 sm:py-1.5 font-semibold ${leStyle === 'le' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'}`}
                  >
                    lẻ
                  </button>
                  <button
                    type="button"
                    onClick={() => setLeStyle('linh')}
                    className={`min-h-[44px] min-w-[44px] sm:min-h-[34px] rounded-md py-2 sm:py-1.5 font-semibold ${leStyle === 'linh' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'}`}
                  >
                    linh
                  </button>
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-slate-600 mb-2 sm:mb-1.5">
                  {tr('Đơn vị hàng nghìn', 'Thousand Word')}
                </span>
                <div className="grid grid-cols-2 gap-1.5 sm:gap-1 rounded-lg bg-slate-100 p-1.5 sm:p-1 text-xs">
                  <button
                    type="button"
                    onClick={() => setThousandStyle('nghin')}
                    className={`min-h-[44px] min-w-[44px] sm:min-h-[34px] rounded-md py-2 sm:py-1.5 font-semibold ${thousandStyle === 'nghin' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'}`}
                  >
                    nghìn
                  </button>
                  <button
                    type="button"
                    onClick={() => setThousandStyle('ngan')}
                    className={`min-h-[44px] min-w-[44px] sm:min-h-[34px] rounded-md py-2 sm:py-1.5 font-semibold ${thousandStyle === 'ngan' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'}`}
                  >
                    ngàn
                  </button>
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-slate-600 mb-2 sm:mb-1.5">
                  {tr('Số 4 hàng đơn vị', 'Unit Digit 4')}
                </span>
                <div className="grid grid-cols-2 gap-1.5 sm:gap-1 rounded-lg bg-slate-100 p-1.5 sm:p-1 text-xs">
                  <button
                    type="button"
                    onClick={() => setFourStyle('bon')}
                    className={`min-h-[44px] min-w-[44px] sm:min-h-[34px] rounded-md py-2 sm:py-1.5 font-semibold ${fourStyle === 'bon' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'}`}
                  >
                    bốn
                  </button>
                  <button
                    type="button"
                    onClick={() => setFourStyle('tu')}
                    className={`min-h-[44px] min-w-[44px] sm:min-h-[34px] rounded-md py-2 sm:py-1.5 font-semibold ${fourStyle === 'tu' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'}`}
                  >
                    tư
                  </button>
                </div>
              </div>
            </div>

            <label className="flex min-h-[48px] items-center gap-3.5 sm:gap-3 rounded-lg border border-slate-200 px-4 py-3 sm:px-3 sm:py-2 text-xs text-slate-700 cursor-pointer hover:bg-slate-50">
              <input
                type="checkbox"
                checked={appendChan}
                onChange={(e) => setAppendChan(e.target.checked)}
                className="h-5 w-5 shrink-0 accent-emerald-600"
              />
              <span>
                {tr(
                  'Thêm chữ "chẵn" ở cuối (ví dụ: "... đồng chẵn" cho phiếu thu / hợp đồng)',
                  'Append "chẵn" at the end (e.g., "... đồng chẵn" for receipts & contracts)'
                )}
              </span>
            </label>
          </div>

          {/* Right Output Cards */}
          <div className="lg:col-span-6 space-y-4">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold text-emerald-800">
                  {tr('Bằng chữ chuẩn hóa đơn / phiếu thu (VNĐ)', 'Standard Invoice / Receipt Format (VND)')}
                </p>
                <button
                  type="button"
                  onClick={() => copySingle('currency', result.currencyWordsCapitalized)}
                  className="inline-flex min-h-[44px] min-w-[44px] sm:min-h-[34px] items-center justify-center gap-1.5 rounded-md border border-emerald-300 bg-white px-3.5 sm:px-2.5 py-2.5 sm:py-1 text-xs font-semibold text-emerald-800 hover:bg-emerald-50 whitespace-nowrap"
                >
                  {copiedKey === 'currency' ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{tr('Đã chép', 'Copied')}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{tr('Sao chép', 'Copy')}</span>
                    </>
                  )}
                </button>
              </div>
              <p className="mt-2.5 text-xl font-bold leading-snug text-slate-900 sm:text-2xl">
                {result.currencyWordsCapitalized}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-5 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold text-slate-600">
                  {tr('Đọc số thuần (không có chữ "đồng")', 'Pure Number Text (Without "đồng")')}
                </p>
                <button
                  type="button"
                  onClick={() => copySingle('pure', result.pureWordsCapitalized)}
                  className="inline-flex min-h-[44px] min-w-[44px] sm:min-h-[34px] items-center justify-center gap-1.5 rounded-md border border-slate-200 bg-white px-3.5 sm:px-2.5 py-2.5 sm:py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                >
                  {copiedKey === 'pure' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                      <span>{tr('Đã chép', 'Copied')}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{tr('Sao chép', 'Copy')}</span>
                    </>
                  )}
                </button>
              </div>
              <p className="text-base font-semibold leading-relaxed text-slate-900">
                {result.pureWordsCapitalized}
              </p>
              <p className="border-t border-slate-200 pt-2.5 text-xs text-slate-500">
                {tr('Chữ thường:', 'Lowercase:')} <span className="text-slate-700">{result.pureWordsLower}</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <StepBreakdownTable
        title={tr('Bảng phân tách đọc từng lớp 3 chữ số', '3-Digit Group Reading Breakdown')}
        rows={breakdownRows}
      />
    </CalculatorPageLayout>
  );
}
