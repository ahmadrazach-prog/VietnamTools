import React, { useMemo, useState } from 'react';
import { CalculatorPageLayout } from '../components/CalculatorPageLayout';
import { CalculatorToolbar } from '../components/CalculatorToolbar';
import { StepBreakdownTable, type BreakdownRow } from '../components/StepBreakdownTable';
import { useLanguage } from '../context/LanguageContext';
import { CALCULATOR_BY_SLUG } from '../data/calculatorsRegistry';
import { calculateChinaImport } from '../utils/calculators/chinaImport';
import {
  formatVnDecimal,
  formatVnInteger,
  formatVnPercent,
  formatVnd,
  parseVnDecimalInput,
} from '../utils/vnFormat';

export function ChinaImportPage() {
  const meta = CALCULATOR_BY_SLUG['/tinh-gia-nhap-hang-trung-quoc/'];
  const { tr } = useLanguage();

  const [unitPriceCnyText, setUnitPriceCnyText] = useState<string>('25');
  const [quantity, setQuantity] = useState<number>(50);
  const [domesticShippingCnyText, setDomesticShippingCnyText] = useState<string>('15');
  const [exchangeRate, setExchangeRate] = useState<number>(3_650);
  const [serviceFeeText, setServiceFeeText] = useState<string>('2');
  const [totalWeightKgText, setTotalWeightKgText] = useState<string>('12,5');
  const [freightRatePerKg, setFreightRatePerKg] = useState<number>(28_000);
  const [targetMarginText, setTargetMarginText] = useState<string>('40');

  const unitPriceCny = Math.max(0, parseVnDecimalInput(unitPriceCnyText));
  const domesticShippingCny = Math.max(0, parseVnDecimalInput(domesticShippingCnyText));
  const serviceFeePercent = Math.max(0, Math.min(30, parseVnDecimalInput(serviceFeeText)));
  const totalWeightKg = Math.max(0, parseVnDecimalInput(totalWeightKgText));
  const targetMarginPercent = Math.max(0, Math.min(90, parseVnDecimalInput(targetMarginText)));

  const result = useMemo(
    () =>
      calculateChinaImport({
        unitPriceCny,
        quantity,
        domesticShippingCny,
        exchangeRate,
        serviceFeePercent,
        totalWeightKg,
        freightRatePerKg,
        targetMarginPercent,
      }),
    [
      unitPriceCny,
      quantity,
      domesticShippingCny,
      exchangeRate,
      serviceFeePercent,
      totalWeightKg,
      freightRatePerKg,
      targetMarginPercent,
    ]
  );

  const handleLoadSample = () => {
    setUnitPriceCnyText('22');
    setQuantity(100);
    setDomesticShippingCnyText('25');
    setExchangeRate(3_650);
    setServiceFeeText('2');
    setTotalWeightKgText('25');
    setFreightRatePerKg(28_000);
    setTargetMarginText('40');
  };

  const handleReset = () => {
    setUnitPriceCnyText('0');
    setQuantity(1);
    setDomesticShippingCnyText('0');
    setExchangeRate(3_650);
    setServiceFeeText('2');
    setTotalWeightKgText('0');
    setFreightRatePerKg(28_000);
    setTargetMarginText('35');
  };

  const breakdownRows: BreakdownRow[] = [
    {
      step: '01',
      label: tr('Tiền hàng quy đổi (CNY → VNĐ)', 'Merchandise Cost (CNY → VND)'),
      formula: `${formatVnDecimal(unitPriceCny, 2, true)} ¥ × ${formatVnInteger(quantity)} ${tr('SP', 'units')} = ${formatVnDecimal(result.goodsTotalCny, 2, true)} ¥ × ${formatVnInteger(exchangeRate)} ₫`,
      value: formatVnd(result.goodsTotalVnd),
    },
    {
      step: '02',
      label: tr('Phí ship nội địa Trung Quốc', 'China Domestic Shipping'),
      formula: `${formatVnDecimal(domesticShippingCny, 2, true)} ¥ × ${formatVnInteger(exchangeRate)} ₫`,
      value: formatVnd(result.domesticShippingVnd),
    },
    {
      step: '03',
      label: tr(
        `Phí dịch vụ mua hộ / order (${formatVnPercent(serviceFeePercent, 1)})`,
        `Purchasing Agent Fee (${formatVnPercent(serviceFeePercent, 1)})`
      ),
      formula: `${formatVnPercent(serviceFeePercent, 1)} × ${formatVnd(result.goodsTotalVnd)}`,
      value: formatVnd(result.serviceFeeVnd),
    },
    {
      step: '04',
      label: tr('Cước vận chuyển Trung Quốc → Việt Nam', 'China-to-Vietnam International Freight'),
      formula: `${formatVnDecimal(totalWeightKg, 2, true)} kg × ${formatVnInteger(freightRatePerKg)} ${tr('đ/kg', 'VND/kg')}`,
      value: formatVnd(result.internationalFreightVnd),
    },
    {
      step: '05',
      label: tr('Tổng chi phí nhập hàng về tay (Cả lô)', 'Total Landed Cost (Full Batch)'),
      formula: tr(
        `Phí ship & dịch vụ chiếm ${formatVnPercent(result.logisticsSharePercent, 1)} tổng giá vốn`,
        `Shipping & agent fees represent ${formatVnPercent(result.logisticsSharePercent, 1)} of total cost`
      ),
      value: formatVnd(result.totalLandedCostVnd),
      emphasis: 'subtle',
    },
    {
      step: tr('KQ', 'RES'),
      label: tr('Giá vốn về tay / 1 sản phẩm (COGS)', 'Landed Cost per Unit (COGS)'),
      formula: `${formatVnd(result.totalLandedCostVnd)} ÷ ${formatVnInteger(quantity)} ${tr('sản phẩm', 'units')}`,
      value: formatVnd(result.landedCostPerUnitVnd),
      emphasis: 'total',
    },
    {
      step: '07',
      label: tr(
        `Giá bán lẻ gợi ý (Biên gộp ${formatVnPercent(targetMarginPercent, 0)})`,
        `Suggested Retail Price (${formatVnPercent(targetMarginPercent, 0)} Gross Margin)`
      ),
      formula: tr(
        `Lãi gộp dự kiến: +${formatVnd(result.profitPerUnitVnd)}/SP · Cả lô: +${formatVnd(result.totalExpectedProfitVnd)}`,
        `Est. gross profit: +${formatVnd(result.profitPerUnitVnd)}/unit · Batch: +${formatVnd(result.totalExpectedProfitVnd)}`
      ),
      value: formatVnd(result.suggestedRetailPriceVnd),
      emphasis: 'positive',
    },
  ];

  const getCopyText = () =>
    [
      tr(
        'KẾT QUẢ TÍNH GIÁ NHẬP HÀNG TAOBAO / 1688 VỀ VIỆT NAM (Tính Nhanh VN)',
        'TAOBAO / 1688 CHINA IMPORT LANDED COST RESULT (Tính Nhanh VN)'
      ),
      `- ${tr('Đơn giá tệ', 'Unit Price')}: ${unitPriceCnyText} ¥ × ${quantity} ${tr('SP', 'units')} | ${tr('Tỷ giá', 'Rate')}: ${formatVnInteger(exchangeRate)} ₫/¥`,
      `- ${tr('Tiền hàng', 'Goods Cost')}: ${formatVnd(result.goodsTotalVnd, 'VNĐ')}`,
      `- ${tr('Ship nội địa TQ', 'China Shipping')}: ${formatVnd(result.domesticShippingVnd, 'VNĐ')} | ${tr('Phí mua hộ', 'Service Fee')} (${serviceFeeText}%): ${formatVnd(result.serviceFeeVnd, 'VNĐ')}`,
      `- ${tr('Cước TQ → VN', 'Intl Freight')} (${totalWeightKgText} kg × ${formatVnInteger(freightRatePerKg)} đ): ${formatVnd(result.internationalFreightVnd, 'VNĐ')}`,
      `- ${tr('Tổng chi phí về tay', 'Total Landed Cost')}: ${formatVnd(result.totalLandedCostVnd, 'VNĐ')}`,
      `- ${tr('Giá vốn / 1 sản phẩm', 'Landed Unit Cost')}: ${formatVnd(result.landedCostPerUnitVnd, 'VNĐ')}`,
      `- ${tr(`Giá bán gợi ý (biên ${targetMarginText}%)`, `Suggested Retail (${targetMarginText}% margin)`)}: ${formatVnd(result.suggestedRetailPriceVnd, 'VNĐ')}`,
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
            <div className="grid grid-cols-1 gap-5 sm:gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="cn-unit-cny" className="block text-xs font-semibold text-slate-700">
                  {tr('Giá tệ / sản phẩm (¥)', 'Unit Price (CNY ¥)')}
                </label>
                <div className="relative mt-2 sm:mt-1.5">
                  <input
                    id="cn-unit-cny"
                    type="text"
                    inputMode="decimal"
                    value={unitPriceCnyText}
                    onChange={(e) => setUnitPriceCnyText(e.target.value)}
                    className="min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 pr-9 font-mono text-sm font-semibold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                  <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-slate-500">
                    ¥
                  </span>
                </div>
              </div>

              <div>
                <label htmlFor="cn-qty" className="block text-xs font-semibold text-slate-700">
                  {tr('Số lượng nhập', 'Quantity')}
                </label>
                <input
                  id="cn-qty"
                  type="number"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  min={1}
                  max={100_000}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Number.parseInt(e.target.value, 10) || 1))}
                  className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 font-mono text-sm font-semibold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="cn-dom-ship" className="block text-xs font-semibold text-slate-700">
                  {tr('Ship nội địa TQ (¥)', 'China Domestic Ship (¥)')}
                </label>
                <div className="relative mt-2 sm:mt-1.5">
                  <input
                    id="cn-dom-ship"
                    type="text"
                    inputMode="decimal"
                    value={domesticShippingCnyText}
                    onChange={(e) => setDomesticShippingCnyText(e.target.value)}
                    className="min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 pr-9 font-mono text-sm font-semibold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                  <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-slate-500">
                    ¥
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="cn-rate" className="block text-xs font-semibold text-slate-700">
                  {tr('Tỷ giá CNY → VNĐ (1 tệ)', 'Exchange Rate (1 CNY → VND)')}
                </label>
                <div className="relative mt-2 sm:mt-1.5">
                  <input
                    id="cn-rate"
                    type="number"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    min={1000}
                    max={10000}
                    step={10}
                    value={exchangeRate}
                    onChange={(e) => setExchangeRate(Math.max(1, Number.parseInt(e.target.value, 10) || 3650))}
                    className="min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 pr-12 font-mono text-sm font-semibold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                  <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-slate-500">
                    đ/¥
                  </span>
                </div>
              </div>

              <div>
                <label htmlFor="cn-service" className="block text-xs font-semibold text-slate-700">
                  {tr('Phí dịch vụ mua hộ (%)', 'Purchasing Agent Fee (%)')}
                </label>
                <div className="mt-2 sm:mt-1.5 flex flex-wrap sm:flex-nowrap items-center gap-2 sm:gap-1.5">
                  <input
                    id="cn-service"
                    type="text"
                    inputMode="decimal"
                    value={serviceFeeText}
                    onChange={(e) => setServiceFeeText(e.target.value)}
                    className="min-h-[48px] sm:min-h-[42px] min-w-[90px] flex-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 font-mono text-sm font-semibold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                  {[0, 1, 2, 3].map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setServiceFeeText(String(p))}
                      className="inline-flex min-h-[44px] min-w-[44px] sm:min-h-[42px] sm:min-w-[40px] items-center justify-center rounded-lg border border-slate-200 bg-slate-50 px-3 sm:px-2.5 font-mono text-xs font-semibold text-slate-700 hover:border-blue-300 hover:bg-blue-50 whitespace-nowrap"
                    >
                      {p}%
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:gap-4 sm:grid-cols-3 border-t border-slate-100 pt-5 sm:pt-4">
              <div>
                <label htmlFor="cn-weight" className="block text-xs font-semibold text-slate-700">
                  {tr('Tổng cân nặng (kg)', 'Total Weight (kg)')}
                </label>
                <input
                  id="cn-weight"
                  type="text"
                  inputMode="decimal"
                  value={totalWeightKgText}
                  onChange={(e) => setTotalWeightKgText(e.target.value)}
                  className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 font-mono text-sm font-semibold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="cn-freight" className="block text-xs font-semibold text-slate-700">
                  {tr('Cước TQ → VN (đ/kg)', 'Freight Rate (VND/kg)')}
                </label>
                <input
                  id="cn-freight"
                  type="number"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  min={0}
                  step={1000}
                  value={freightRatePerKg}
                  onChange={(e) => setFreightRatePerKg(Math.max(0, Number.parseInt(e.target.value, 10) || 0))}
                  className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 font-mono text-sm font-semibold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="cn-margin" className="block text-xs font-semibold text-slate-700">
                  {tr('Biên lãi mục tiêu (%)', 'Target Margin (%)')}
                </label>
                <input
                  id="cn-margin"
                  type="text"
                  inputMode="decimal"
                  value={targetMarginText}
                  onChange={(e) => setTargetMarginText(e.target.value)}
                  className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 font-mono text-sm font-semibold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Right Result Card */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-5">
              <p className="text-xs font-semibold text-emerald-800">
                {tr('Giá vốn về tay / 1 sản phẩm (COGS)', 'Landed Cost per Unit (COGS)')}
              </p>
              <p className="mt-1 font-mono text-3xl font-extrabold tabular-nums text-slate-900 sm:text-4xl">
                {formatVnd(result.landedCostPerUnitVnd)}
              </p>
              <p className="mt-2 text-xs text-slate-600 tabular-nums">
                {tr('Tổng chi phí cả lô:', 'Total Batch Landed Cost:')}{' '}
                <strong>{formatVnd(result.totalLandedCostVnd)}</strong>
              </p>

              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-emerald-200/70 pt-4 text-xs">
                <div>
                  <span className="text-slate-600 block">
                    {tr(`Giá bán gợi ý (biên ${targetMarginText}%)`, `Suggested Retail (${targetMarginText}%)`)}
                  </span>
                  <span className="mt-0.5 block font-mono text-sm font-bold tabular-nums text-emerald-700">
                    {formatVnd(result.suggestedRetailPriceVnd)}
                  </span>
                </div>
                <div>
                  <span className="text-slate-600 block">
                    {tr('Lãi gộp dự kiến / SP', 'Est. Gross Profit / Unit')}
                  </span>
                  <span className="mt-0.5 block font-mono text-sm font-bold tabular-nums text-slate-900">
                    +{formatVnd(result.profitPerUnitVnd)}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-600">{tr('Tiền hàng quy đổi', 'Goods Cost (VND)')}</span>
                <span className="font-mono font-semibold tabular-nums text-slate-900">
                  {formatVnd(result.goodsTotalVnd)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">{tr('Ship nội địa TQ', 'China Domestic Shipping')}</span>
                <span className="font-mono font-semibold tabular-nums text-slate-900">
                  {formatVnd(result.domesticShippingVnd)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">{tr('Phí mua hộ', 'Purchasing Service Fee')}</span>
                <span className="font-mono font-semibold tabular-nums text-slate-900">
                  {formatVnd(result.serviceFeeVnd)}
                </span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-2">
                <span className="text-slate-600">{tr('Cước vận chuyển TQ → VN', 'China → Vietnam Freight')}</span>
                <span className="font-mono font-semibold tabular-nums text-slate-900">
                  {formatVnd(result.internationalFreightVnd)}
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
