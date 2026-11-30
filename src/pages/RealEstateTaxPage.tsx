import React, { useMemo, useState } from 'react';
import { CalculatorPageLayout } from '../components/CalculatorPageLayout';
import { CalculatorToolbar } from '../components/CalculatorToolbar';
import { StepBreakdownTable, type BreakdownRow } from '../components/StepBreakdownTable';
import { VnCurrencyInput } from '../components/VnCurrencyInput';
import { useLanguage } from '../context/LanguageContext';
import { CALCULATOR_BY_SLUG } from '../data/calculatorsRegistry';
import {
  calculateRealEstateTax,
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
  const [transactionType, setTransactionType] = useState<RealEstateTransactionType>('standard');

  const result = useMemo(
    () => calculateRealEstateTax({ transferValue, transactionType }),
    [transferValue, transactionType]
  );

  const handleLoadSample = () => {
    setTransferValue(6_000_000_000);
    setTransactionType('standard');
  };

  const handleReset = () => {
    setTransferValue(2_500_000_000);
    setTransactionType('standard');
  };

  const isExempt = transactionType === 'exempt_family';

  const breakdownRows: BreakdownRow[] = [
    {
      step: '01',
      label: tr('Giá trị chuyển nhượng nhà đất trên hợp đồng', 'Contract Transfer Value'),
      formula: isExempt
        ? tr('Tặng cho / Thừa kế giữa người thân ruột thịt (miễn thuế)', 'Immediate-family gift / inheritance (tax-exempt)')
        : tr('Giao dịch chuyển nhượng bất động sản thông thường', 'Standard real estate sale / transfer'),
      value: formatVnd(result.transferValue),
    },
    {
      step: '02',
      label: tr('Thuế Thu Nhập Cá Nhân (TNCN 2%) — Bên bán', 'Personal Income Tax (2% PIT) — Seller'),
      formula: isExempt
        ? tr('Miễn thuế TNCN (0%) theo Điều 4 Luật Thuế TNCN', 'Tax-exempt (0%) under Art. 4 Vietnam PIT Law')
        : `2% × ${formatVnd(result.transferValue)}`,
      value: formatVnd(result.pitTax),
      emphasis: result.pitTax > 0 ? 'negative' : 'positive',
    },
    {
      step: '03',
      label: tr('Lệ phí trước bạ nhà đất (0,5%) — Bên mua', 'Property Registration Fee (0.5%) — Buyer'),
      formula: isExempt
        ? tr('Miễn lệ phí trước bạ (0%) đối với người thân ruột thịt', 'Exempt (0%) for qualifying immediate family members')
        : result.registrationFeeCapped
          ? tr('0,5% chạm mức trần tối đa 500.000.000 ₫/tài sản', '0.5% capped at 500,000,000 VND maximum')
          : `0,5% × ${formatVnd(result.transferValue)} (${tr('trần 500tr', 'cap 500M')})`,
      value: formatVnd(result.registrationFee),
    },
    {
      step: '04',
      label: tr('Phí công chứng hợp đồng (TT 257/2016/TT-BTC)', 'Tiered Notary Fee (Circular 257/2016/TT-BTC)'),
      formula: lang === 'en' ? result.notaryTierDescriptionEn : result.notaryTierDescriptionVi,
      value: formatVnd(result.notaryFee),
    },
    {
      step: '05',
      label: tr('Tổng phần chi phí của Bên bán (mặc định)', 'Seller Statutory Tax Share'),
      formula: tr('Thuế TNCN 2% (có thể thỏa thuận lại trong hợp đồng)', '2% PIT (re-allocable by mutual contract agreement)'),
      value: formatVnd(result.sellerShare),
      emphasis: 'subtle',
    },
    {
      step: '06',
      label: tr('Tổng phần chi phí của Bên mua (mặc định)', 'Buyer Statutory Fee Share'),
      formula: tr('Lệ phí trước bạ 0,5% + Phí công chứng', '0.5% Registration Fee + Notary Fee'),
      value: formatVnd(result.buyerShare),
      emphasis: 'subtle',
    },
    {
      step: tr('KQ', 'RES'),
      label: tr('TỔNG THUẾ & PHÍ CHUYỂN NHƯỢNG NHÀ ĐẤT', 'TOTAL TRANSFER TAX & NOTARY COST'),
      formula: tr(
        `Tương đương ${formatVnPercent(result.effectiveCostPercent, 2)} giá trị hợp đồng`,
        `Equals ${formatVnPercent(result.effectiveCostPercent, 2)} of contract value`
      ),
      value: formatVnd(result.totalTransactionCost),
      emphasis: 'total',
    },
  ];

  const getCopyText = () =>
    [
      tr('KẾT QUẢ TÍNH THUẾ & PHÍ CHUYỂN NHƯỢNG NHÀ ĐẤT 2026 (Tính Nhanh VN)', 'VIETNAM REAL ESTATE TRANSFER TAX & FEE 2026 (Tính Nhanh VN)'),
      `- ${tr('Giá trị chuyển nhượng', 'Contract Value')}: ${formatVnd(result.transferValue, 'VNĐ')}`,
      `- ${tr('Loại giao dịch', 'Transaction Type')}: ${
        isExempt
          ? tr('Tặng cho/Thừa kế người thân (miễn thuế)', 'Family Gift/Inheritance (Exempt)')
          : tr('Chuyển nhượng thông thường', 'Standard Transfer')
      }`,
      `- ${tr('Thuế TNCN (2% - Bên bán)', 'Seller PIT (2%)')}: ${formatVnd(result.pitTax, 'VNĐ')}`,
      `- ${tr('Lệ phí trước bạ (0,5% - Bên mua)', 'Buyer Reg Fee (0.5%)')}: ${formatVnd(result.registrationFee, 'VNĐ')}`,
      `- ${tr('Phí công chứng (TT 257)', 'Notary Fee (Circular 257)')}: ${formatVnd(result.notaryFee, 'VNĐ')}`,
      `- ${tr('Tổng chi phí sang tên', 'Total Closing Cost')}: ${formatVnd(result.totalTransactionCost, 'VNĐ')} (${formatVnPercent(result.effectiveCostPercent, 2)})`,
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
                  onClick={() => setTransactionType('standard')}
                  className={`min-h-[44px] min-w-[44px] rounded-md px-3.5 py-2.5 text-xs font-semibold transition-colors ${
                    transactionType === 'standard'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tr('Chuyển nhượng thông thường', 'Standard Sale / Transfer')}
                </button>
                <button
                  type="button"
                  onClick={() => setTransactionType('exempt_family')}
                  className={`min-h-[44px] min-w-[44px] rounded-md px-3.5 py-2.5 text-xs font-semibold transition-colors ${
                    transactionType === 'exempt_family'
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
              label={tr('Giá trị chuyển nhượng nhà đất (VNĐ)', 'Property Contract Transfer Value (VND)')}
              value={transferValue}
              onChange={setTransferValue}
              presets={PROPERTY_PRESETS}
              showPresets
              helperText={tr(
                'Nhập giá trên hợp đồng công chứng (không thấp hơn khung bảng giá đất UBND tỉnh).',
                'Enter the notarized contract value (minimum per provincial land price schedule).'
              )}
            />

            <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 text-xs text-slate-600 space-y-1.5">
              <p className="font-semibold text-slate-800">
                {tr('Mức trần áp dụng theo quy định', 'Statutory Fee Caps')}
              </p>
              <p>
                {tr(
                  '• Lệ phí trước bạ 0,5% tối đa 500.000.000 ₫/tài sản · Phí công chứng TT 257/2016/TT-BTC tối đa 70.000.000 ₫/hợp đồng.',
                  '• 0.5% Registration Fee is capped at 500,000,000 VND · Circular 257 Notary Fee is capped at 70,000,000 VND per contract.'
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
                {formatVnd(result.totalTransactionCost)}
              </p>
              <p className="mt-2 text-xs text-slate-600 tabular-nums">
                {tr('Tỷ lệ trên giá trị giao dịch:', 'Effective share of contract value:')}{' '}
                <strong>{formatVnPercent(result.effectiveCostPercent, 2)}</strong>
              </p>

              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-emerald-200/70 pt-4 text-xs">
                <div>
                  <span className="text-slate-600 block">
                    {tr('Phần Bên bán (TNCN 2%)', 'Seller Share (2% PIT)')}
                  </span>
                  <span className="mt-0.5 block font-mono text-sm font-bold tabular-nums text-rose-700">
                    {formatVnd(result.sellerShare)}
                  </span>
                </div>
                <div>
                  <span className="text-slate-600 block">
                    {tr('Phần Bên mua (Trước bạ + CC)', 'Buyer Share (Reg + Notary)')}
                  </span>
                  <span className="mt-0.5 block font-mono text-sm font-bold tabular-nums text-slate-900">
                    {formatVnd(result.buyerShare)}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-600">{tr('Thuế TNCN (2%)', 'Personal Income Tax (2%)')}</span>
                <span className="font-mono font-semibold tabular-nums text-slate-900">
                  {formatVnd(result.pitTax)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">{tr('Lệ phí trước bạ (0,5%)', 'Registration Fee (0.5%)')}</span>
                <span className="font-mono font-semibold tabular-nums text-slate-900">
                  {formatVnd(result.registrationFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-2">
                <span className="text-slate-600">{tr('Phí công chứng (TT 257)', 'Tiered Notary Fee')}</span>
                <span className="font-mono font-semibold tabular-nums text-slate-900">
                  {formatVnd(result.notaryFee)}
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
