import React, { useMemo, useState } from 'react';
import { CalculatorPageLayout } from '../components/CalculatorPageLayout';
import { CalculatorToolbar } from '../components/CalculatorToolbar';
import { StepBreakdownTable, type BreakdownRow } from '../components/StepBreakdownTable';
import { VnCurrencyInput } from '../components/VnCurrencyInput';
import { useLanguage } from '../context/LanguageContext';
import { CALCULATOR_BY_SLUG } from '../data/calculatorsRegistry';
import {
  calculateRealEstateTax2026,
  type RealEstateTransactionType,
} from '../utils/calculators/realEstateTax';
import { formatVnPercent, formatVnd } from '../utils/vnFormat';

const PROPERTY_PRESETS = [
  { label: '+500.000.000', value: 500_000_000, mode: 'add' as const },
  { label: '1.500.000.000', value: 1_500_000_000, mode: 'set' as const },
  { label: '2.500.000.000', value: 2_500_000_000, mode: 'set' as const },
  { label: '5.000.000.000', value: 5_000_000_000, mode: 'set' as const },
  { label: '10.000.000.000', value: 10_000_000_000, mode: 'set' as const },
];

export function RealEstateTaxPage() {
  const meta = CALCULATOR_BY_SLUG['/tinh-thue-chuyen-nhuong-nha-dat/'];
  const { lang, tr } = useLanguage();

  const [transferValue, setTransferValue] = useState<number>(2_500_000_000);
  const [transactionType, setTransactionType] = useState<RealEstateTransactionType>('standard_sale');
  const [includeAppraisalFee, setIncludeAppraisalFee] = useState<boolean>(false);

  const result = useMemo(
    () =>
      calculateRealEstateTax2026({
        transferValue,
        transactionType,
        includeAppraisalFee,
      }),
    [transferValue, transactionType, includeAppraisalFee]
  );

  const handleLoadSample = () => {
    setTransferValue(6_000_000_000);
    setTransactionType('standard_sale');
    setIncludeAppraisalFee(true);
  };

  const handleReset = () => {
    setTransferValue(2_500_000_000);
    setTransactionType('standard_sale');
    setIncludeAppraisalFee(false);
  };

  const isExempt = transactionType === 'family_exempt';
  const effectiveCostPercent =
    result.transferValue > 0 ? (result.grandTotal / result.transferValue) * 100 : 0;

  const breakdownRows: BreakdownRow[] = [
    {
      step: '01',
      label: tr('Giá trị chuyển nhượng nhà đất trên hợp đồng', 'Contract Transfer Value'),
      formula: isExempt
        ? tr(
            'Chuyển nhượng / Tặng cho / Thừa kế người thân trực hệ (miễn thuế)',
            'Direct-family transfer / gift / inheritance (tax-exempt)'
          )
        : tr('Giao dịch chuyển nhượng bất động sản thông thường', 'Standard real estate sale / transfer'),
      value: formatVnd(result.transferValue),
    },
    ...result.breakdown.map((item, idx) => ({
      step: String(idx + 2).padStart(2, '0'),
      label: lang === 'en' ? item.labelEn : item.labelVi,
      formula: lang === 'en' ? item.noteEn : item.noteVi,
      value: formatVnd(item.amount),
      emphasis:
        item.key === 'personalIncomeTax'
          ? item.amount > 0
            ? ('negative' as const)
            : ('positive' as const)
          : ('normal' as const),
    })),
    {
      step: String(result.breakdown.length + 2).padStart(2, '0'),
      label: tr('Tổng phần chi phí của Bên bán (mặc định)', 'Seller Statutory Tax Share'),
      formula: tr(
        'Thuế TNCN 2% (có thể thỏa thuận lại trong hợp đồng)',
        '2% PIT (re-allocable by mutual contract agreement)'
      ),
      value: formatVnd(result.sellerTotal),
      emphasis: 'subtle',
    },
    {
      step: String(result.breakdown.length + 3).padStart(2, '0'),
      label: tr('Tổng phần chi phí của Bên mua (mặc định)', 'Buyer Statutory Fee Share'),
      formula: includeAppraisalFee
        ? tr(
            'Lệ phí trước bạ 0,5% + Phí công chứng + Phí thẩm định',
            '0.5% Registration Fee + Notary Fee + Appraisal Fee'
          )
        : tr('Lệ phí trước bạ 0,5% + Phí công chứng', '0.5% Registration Fee + Notary Fee'),
      value: formatVnd(result.buyerTotal),
      emphasis: 'subtle',
    },
    {
      step: tr('KQ', 'RES'),
      label: tr('TỔNG THUẾ & PHÍ CHUYỂN NHƯỢNG NHÀ ĐẤT', 'TOTAL TRANSFER TAX & CLOSING COST'),
      formula: tr(
        `Tương đương ${formatVnPercent(effectiveCostPercent, 2)} giá trị hợp đồng`,
        `Equals ${formatVnPercent(effectiveCostPercent, 2)} of contract value`
      ),
      value: formatVnd(result.grandTotal),
      emphasis: 'total',
    },
  ];

  const getCopyText = () =>
    [
      tr(
        'KẾT QUẢ TÍNH THUẾ & PHÍ CHUYỂN NHƯỢNG NHÀ ĐẤT 2026 (Tính Nhanh VN)',
        'VIETNAM REAL ESTATE TRANSFER TAX & FEE 2026 (Tính Nhanh VN)'
      ),
      `- ${tr('Giá trị chuyển nhượng', 'Contract Value')}: ${formatVnd(result.transferValue, 'VNĐ')}`,
      `- ${tr('Loại giao dịch', 'Transaction Type')}: ${
        isExempt
          ? tr('Tặng cho/Thừa kế người thân trực hệ (miễn thuế)', 'Direct-Family Gift/Inheritance (Exempt)')
          : tr('Chuyển nhượng thông thường', 'Standard Sale / Transfer')
      }`,
      `- ${tr('Thuế TNCN (2% - Bên bán)', 'Seller PIT (2%)')}: ${formatVnd(result.personalIncomeTax, 'VNĐ')}`,
      `- ${tr('Lệ phí trước bạ (0,5% - Bên mua)', 'Buyer Reg Fee (0.5%)')}: ${formatVnd(result.registrationFee, 'VNĐ')}`,
      `- ${tr('Phí công chứng (Biểu 2026)', 'Notary Fee (2026 Schedule)')}: ${formatVnd(result.notaryFee, 'VNĐ')}`,
      ...(result.appraisalFee > 0
        ? [
            `- ${tr('Phí thẩm định hồ sơ (0,15%)', 'Appraisal Fee (~0.15%)')}: ${formatVnd(result.appraisalFee, 'VNĐ')}`,
          ]
        : []),
      `- ${tr('Tổng chi phí sang tên', 'Total Closing Cost')}: ${formatVnd(result.grandTotal, 'VNĐ')} (${formatVnPercent(effectiveCostPercent, 2)})`,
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
            <div>
              <span className="block text-xs font-semibold text-slate-600 mb-2">
                {tr('Hình thức giao dịch bất động sản', 'Transaction Type')}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-1.5 rounded-lg bg-slate-100 p-1.5 sm:p-1">
                <button
                  type="button"
                  onClick={() => setTransactionType('standard_sale')}
                  className={`min-h-[44px] min-w-[44px] rounded-md px-3.5 py-2.5 text-xs font-semibold transition-colors ${
                    transactionType === 'standard_sale'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tr('Chuyển nhượng thông thường', 'Standard Sale / Transfer')}
                </button>
                <button
                  type="button"
                  onClick={() => setTransactionType('family_exempt')}
                  className={`min-h-[44px] min-w-[44px] rounded-md px-3.5 py-2.5 text-xs font-semibold transition-colors ${
                    transactionType === 'family_exempt'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tr('Tặng cho / Thừa kế người thân (Miễn thuế)', 'Family Gift / Inheritance (Exempt)')}
                </button>
              </div>
            </div>

            <VnCurrencyInput
              id="re-transfer-value"
              label={tr(
                'Giá trị chuyển nhượng nhà đất (VNĐ)',
                'Property Contract Transfer Value (VND)'
              )}
              value={transferValue}
              onChange={setTransferValue}
              presets={PROPERTY_PRESETS}
              showPresets
              helperText={tr(
                'Nhập giá trên hợp đồng công chứng (không thấp hơn khung bảng giá đất UBND tỉnh).',
                'Enter the notarized contract value (minimum per provincial land price schedule).'
              )}
            />

            <label className="flex min-h-[52px] items-start gap-3 rounded-lg border border-slate-200 p-4 sm:p-3.5 text-xs cursor-pointer hover:bg-slate-50">
              <input
                type="checkbox"
                checked={includeAppraisalFee}
                onChange={(e) => setIncludeAppraisalFee(e.target.checked)}
                className="mt-0.5 h-5 w-5 shrink-0 accent-emerald-600"
              />
              <span>
                <strong className="block text-slate-900">
                  {tr(
                    'Bao gồm phí thẩm định hồ sơ cấp sổ đỏ (~0,15%, tối đa 5 triệu)',
                    'Include Title Transfer Appraisal Fee (~0.15%, capped at 5M VND)'
                  )}
                </strong>
                <span className="text-slate-500">
                  {tr(
                    'Mức thu tham khảo theo quy định của HĐND cấp tỉnh/thành phố',
                    'Estimated provincial fee set by local People’s Councils'
                  )}
                </span>
              </span>
            </label>

            <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 text-xs text-slate-600 space-y-1.5">
              <p className="font-semibold text-slate-800">
                {tr('Mức trần áp dụng theo quy định 2026', '2026 Statutory Fee Caps')}
              </p>
              <p>
                {tr(
                  '• Lệ phí trước bạ 0,5% tối đa 500.000.000 ₫/tài sản · Phí công chứng biểu 2026 tối đa 8.000.000 ₫/hợp đồng · Phí thẩm định hồ sơ (tùy chọn) tối đa 5.000.000 ₫.',
                  '• 0.5% Registration Fee is capped at 500,000,000 VND · 2026 Notary Fee is capped at 8,000,000 VND per contract · Optional appraisal fee is capped at 5,000,000 VND.'
                )}
              </p>
            </div>
          </div>

          {/* Right Result Card */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-5">
              <p className="text-xs font-semibold text-emerald-800">
                {tr('Tổng thuế & phí sang tên nhà đất', 'Total Real Estate Transfer Cost')}
              </p>
              <p className="mt-1 font-mono text-3xl font-extrabold tabular-nums text-slate-900 sm:text-4xl">
                {formatVnd(result.grandTotal)}
              </p>
              <p className="mt-2 text-xs text-slate-600 tabular-nums">
                {tr('Tỷ lệ trên giá trị giao dịch:', 'Effective share of contract value:')}{' '}
                <strong>{formatVnPercent(effectiveCostPercent, 2)}</strong>
              </p>

              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-emerald-200/70 pt-4 text-xs">
                <div>
                  <span className="text-slate-600 block">
                    {tr('Phần Bên bán (TNCN 2%)', 'Seller Share (2% PIT)')}
                  </span>
                  <span className="mt-0.5 block font-mono text-sm font-bold tabular-nums text-rose-700">
                    {formatVnd(result.sellerTotal)}
                  </span>
                </div>
                <div>
                  <span className="text-slate-600 block">
                    {tr('Phần Bên mua (Trước bạ + CC)', 'Buyer Share (Reg + Notary)')}
                  </span>
                  <span className="mt-0.5 block font-mono text-sm font-bold tabular-nums text-slate-900">
                    {formatVnd(result.buyerTotal)}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-600">
                  {tr('Thuế TNCN (2%)', 'Personal Income Tax (2%)')}
                </span>
                <span className="font-mono font-semibold tabular-nums text-slate-900">
                  {formatVnd(result.personalIncomeTax)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">
                  {tr('Lệ phí trước bạ (0,5%)', 'Registration Fee (0.5%)')}
                </span>
                <span className="font-mono font-semibold tabular-nums text-slate-900">
                  {formatVnd(result.registrationFee)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">
                  {tr('Phí công chứng (Biểu 2026)', 'Tiered Notary Fee (2026)')}
                </span>
                <span className="font-mono font-semibold tabular-nums text-slate-900">
                  {formatVnd(result.notaryFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-2">
                <span className="text-slate-600">
                  {tr('Phí thẩm định hồ sơ (0,15%)', 'Appraisal Fee (~0.15%)')}
                </span>
                <span className="font-mono font-semibold tabular-nums text-slate-900">
                  {formatVnd(result.appraisalFee)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <StepBreakdownTable rows={breakdownRows} />
    </CalculatorPageLayout>
  );
}
