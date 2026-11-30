import React, { useMemo, useState } from 'react';
import { CalculatorPageLayout } from '../components/CalculatorPageLayout';
import { CalculatorToolbar } from '../components/CalculatorToolbar';
import { StepBreakdownTable, type BreakdownRow } from '../components/StepBreakdownTable';
import { VnCurrencyInput } from '../components/VnCurrencyInput';
import { useLanguage } from '../context/LanguageContext';
import { CALCULATOR_BY_SLUG } from '../data/calculatorsRegistry';
import {
  calculateChinaImportLandedCost,
  type ChinaShippingLine,
} from '../utils/calculators/chinaImport';
import {
  formatVnDecimal,
  formatVnInteger,
  formatVnPercent,
  formatVnd,
  parseVnDecimalInput,
} from '../utils/vnFormat';

const SHIPPING_LINE_PRESETS: {
  id: ChinaShippingLine;
  vi: string;
  en: string;
  rateVnd: number;
}[] = [
  { id: 'tmdt_nhanh', vi: 'TMĐT / Nhanh (2–5 ngày)', en: 'Express Line (2–5d)', rateVnd: 35_000 },
  { id: 'tieu_chuan', vi: 'Tiêu chuẩn (5–8 ngày)', en: 'Standard Line (5–8d)', rateVnd: 28_000 },
  { id: 'hang_lo_nang', vi: 'Hàng lô / Hàng nặng', en: 'Bulk / Heavy Cargo', rateVnd: 18_000 },
];

export function ChinaImportPage() {
  const meta = CALCULATOR_BY_SLUG['/tinh-gia-nhap-hang-trung-quoc/'];
  const { lang, tr } = useLanguage();

  const [shippingLine, setShippingLine] = useState<ChinaShippingLine>('tieu_chuan');
  const [unitPriceCnyText, setUnitPriceCnyText] = useState<string>('25');
  const [quantity, setQuantity] = useState<number>(50);
  const [domesticShippingCnyText, setDomesticShippingCnyText] = useState<string>('15');
  const [exchangeRateVnd, setExchangeRateVnd] = useState<number>(3_885);
  const [serviceFeeText, setServiceFeeText] = useState<string>('1,5');
  const [totalWeightKgText, setTotalWeightKgText] = useState<string>('12,5');
  const [freightRatePerKgVnd, setFreightRatePerKgVnd] = useState<number>(28_000);
  const [extraPackagingFeeVnd, setExtraPackagingFeeVnd] = useState<number>(0);
  const [targetMarginText, setTargetMarginText] = useState<string>('35');

  const unitPriceCny = Math.max(0, parseVnDecimalInput(unitPriceCnyText));
  const domesticShippingCny = Math.max(0, parseVnDecimalInput(domesticShippingCnyText));
  const serviceFeePercent = Math.max(0, Math.min(30, parseVnDecimalInput(serviceFeeText)));
  const totalWeightKg = Math.max(0, parseVnDecimalInput(totalWeightKgText));
  const targetMarginPercent = Math.max(0, Math.min(94, parseVnDecimalInput(targetMarginText)));

  const result = useMemo(
    () =>
      calculateChinaImportLandedCost({
        unitPriceCny,
        quantity,
        domesticShippingCny,
        exchangeRateVnd,
        purchasingServiceFeeRate: serviceFeePercent / 100,
        totalWeightKg,
        freightRatePerKgVnd,
        extraPackagingFeeVnd,
        targetRetailMargin: targetMarginPercent > 0 ? targetMarginPercent / 100 : undefined,
      }),
    [
      unitPriceCny,
      quantity,
      domesticShippingCny,
      exchangeRateVnd,
      serviceFeePercent,
      totalWeightKg,
      freightRatePerKgVnd,
      extraPackagingFeeVnd,
      targetMarginPercent,
    ]
  );

  const handleSelectShippingLine = (line: ChinaShippingLine, rateVnd: number) => {
    setShippingLine(line);
    setFreightRatePerKgVnd(rateVnd);
  };

  const handleLoadSample = () => {
    setShippingLine('tieu_chuan');
    setUnitPriceCnyText('22');
    setQuantity(100);
    setDomesticShippingCnyText('25');
    setExchangeRateVnd(3_885);
    setServiceFeeText('1,5');
    setTotalWeightKgText('25');
    setFreightRatePerKgVnd(28_000);
    setExtraPackagingFeeVnd(120_000);
    setTargetMarginText('40');
  };

  const handleReset = () => {
    setShippingLine('tieu_chuan');
    setUnitPriceCnyText('0');
    setQuantity(1);
    setDomesticShippingCnyText('0');
    setExchangeRateVnd(3_885);
    setServiceFeeText('1,5');
    setTotalWeightKgText('0');
    setFreightRatePerKgVnd(28_000);
    setExtraPackagingFeeVnd(0);
    setTargetMarginText('35');
  };

  const profitPerUnitVnd =
    result.suggestedSellingPriceVnd !== null
      ? Math.max(0, result.suggestedSellingPriceVnd - result.landedCostPerUnitVnd)
      : 0;
  const totalExpectedProfitVnd = profitPerUnitVnd * Math.max(1, quantity);
  const nonGoodsCostVnd =
    result.purchasingServiceFeeVnd +
    result.internationalFreightVnd +
    result.extraPackagingFeeVnd;
  const logisticsSharePercent =
    result.totalLandedCostVnd > 0 ? (nonGoodsCostVnd / result.totalLandedCostVnd) * 100 : 0;

  const breakdownRows: BreakdownRow[] = [
    ...result.breakdown.map((item, idx) => ({
      step: String(idx + 1).padStart(2, '0'),
      label: lang === 'en' ? item.labelEn : item.labelVi,
      formula: lang === 'en' ? item.noteEn : item.noteVi,
      value: formatVnd(item.amountVnd),
    })),
    {
      step: String(result.breakdown.length + 1).padStart(2, '0'),
      label: tr('Tổng chi phí nhập hàng về tay (Cả lô)', 'Total Landed Cost (Full Batch)'),
      formula: tr(
        `Phí dịch vụ, cước & đóng gói chiếm ${formatVnPercent(logisticsSharePercent, 1)} tổng giá vốn`,
        `Service, freight & packaging represent ${formatVnPercent(logisticsSharePercent, 1)} of landed cost`
      ),
      value: formatVnd(result.totalLandedCostVnd),
      emphasis: 'subtle',
    },
    {
      step: tr('KQ', 'RES'),
      label: tr('Giá vốn về tay / 1 sản phẩm (COGS)', 'Landed Cost per Unit (COGS)'),
      formula: `${formatVnd(result.totalLandedCostVnd)} ÷ ${formatVnInteger(Math.max(1, quantity))} ${tr('sản phẩm', 'units')}`,
      value: formatVnd(result.landedCostPerUnitVnd),
      emphasis: 'total',
    },
    ...(result.suggestedSellingPriceVnd !== null
      ? [
          {
            step: String(result.breakdown.length + 3).padStart(2, '0'),
            label: tr(
              `Giá bán lẻ đề xuất (Biên gộp ${formatVnPercent(targetMarginPercent, 0)})`,
              `Suggested Retail Price (${formatVnPercent(targetMarginPercent, 0)} Margin)`
            ),
            formula: tr(
              `Lãi gộp dự kiến: +${formatVnd(profitPerUnitVnd)}/SP · Cả lô: +${formatVnd(totalExpectedProfitVnd)}`,
              `Est. gross profit: +${formatVnd(profitPerUnitVnd)}/unit · Batch: +${formatVnd(totalExpectedProfitVnd)}`
            ),
            value: formatVnd(result.suggestedSellingPriceVnd),
            emphasis: 'positive' as const,
          },
        ]
      : []),
  ];

  const getCopyText = () =>
    [
      tr(
        'KẾT QUẢ TÍNH GIÁ NHẬP HÀNG TAOBAO / 1688 VỀ VIỆT NAM (Tính Nhanh VN)',
        'TAOBAO / 1688 CHINA IMPORT LANDED COST RESULT (Tính Nhanh VN)'
      ),
      `- ${tr('Đơn giá tệ', 'Unit Price')}: ${unitPriceCnyText} ¥ × ${quantity} ${tr('SP', 'units')} + ${tr('Ship nội địa', 'Domestic Ship')} ${domesticShippingCnyText} ¥ = ${formatVnDecimal(result.subtotalCny, 2, true)} ¥`,
      `- ${tr('Quy đổi VNĐ', 'Converted VND')} (${formatVnInteger(result.exchangeRateVnd)} đ/¥): ${formatVnd(result.goodsAndDomesticVnd, 'VNĐ')}`,
      `- ${tr('Phí mua hộ', 'Service Fee')} (${serviceFeeText}%): ${formatVnd(result.purchasingServiceFeeVnd, 'VNĐ')}`,
      `- ${tr('Cước TQ → VN', 'Intl Freight')} (${totalWeightKgText} kg × ${formatVnInteger(freightRatePerKgVnd)} đ): ${formatVnd(result.internationalFreightVnd, 'VNĐ')}`,
      ...(result.extraPackagingFeeVnd > 0
        ? [
            `- ${tr('Phí đóng gỗ / kiểm đếm / bảo hiểm', 'Packaging / Inspection Fee')}: ${formatVnd(result.extraPackagingFeeVnd, 'VNĐ')}`,
          ]
        : []),
      `- ${tr('Tổng chi phí về tay', 'Total Landed Cost')}: ${formatVnd(result.totalLandedCostVnd, 'VNĐ')}`,
      `- ${tr('Giá vốn / 1 sản phẩm', 'Landed Unit Cost')}: ${formatVnd(result.landedCostPerUnitVnd, 'VNĐ')}`,
      ...(result.suggestedSellingPriceVnd !== null
        ? [
            `- ${tr(`Giá bán đề xuất (biên ${targetMarginText}%)`, `Suggested Retail (${targetMarginText}% margin)`)}: ${formatVnd(result.suggestedSellingPriceVnd, 'VNĐ')}`,
          ]
        : []),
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
                {tr('Tuyến vận chuyển Trung Quốc → Việt Nam (gợi ý cước/kg)', 'China → Vietnam Shipping Line (Preset Rate)')}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-1.5 rounded-lg bg-slate-100 p-1.5 sm:p-1">
                {SHIPPING_LINE_PRESETS.map((line) => (
                  <button
                    key={line.id}
                    type="button"
                    onClick={() => handleSelectShippingLine(line.id, line.rateVnd)}
                    className={`min-h-[44px] min-w-[44px] sm:min-h-[38px] rounded-md px-3 py-2 text-xs font-semibold transition-colors ${
                      shippingLine === line.id
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tr(line.vi, line.en)}
                  </button>
                ))}
              </div>
            </div>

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
                    enterKeyHint="done"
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
                  enterKeyHint="done"
                  min={1}
                  max={100_000}
                  value={quantity}
                  onChange={(e) =>
                    setQuantity(Math.max(1, Number.parseInt(e.target.value, 10) || 1))
                  }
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
                    enterKeyHint="done"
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
                    enterKeyHint="done"
                    min={1000}
                    max={10000}
                    step={5}
                    value={exchangeRateVnd}
                    onChange={(e) =>
                      setExchangeRateVnd(Math.max(1, Number.parseInt(e.target.value, 10) || 3885))
                    }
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
                    enterKeyHint="done"
                    value={serviceFeeText}
                    onChange={(e) => setServiceFeeText(e.target.value)}
                    className="min-h-[48px] sm:min-h-[42px] min-w-[78px] flex-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 font-mono text-sm font-semibold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                  {['0', '1', '1,5', '2', '3'].map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setServiceFeeText(p)}
                      className="inline-flex min-h-[44px] min-w-[44px] sm:min-h-[42px] sm:min-w-[38px] items-center justify-center rounded-lg border border-slate-200 bg-slate-50 px-2.5 sm:px-2 font-mono text-xs font-semibold text-slate-700 hover:border-blue-300 hover:bg-blue-50 whitespace-nowrap"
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
                  {tr('Tổng cân nặng quy đổi (kg)', 'Total Weight (kg)')}
                </label>
                <input
                  id="cn-weight"
                  type="text"
                  inputMode="decimal"
                  enterKeyHint="done"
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
                  enterKeyHint="done"
                  min={0}
                  step={1000}
                  value={freightRatePerKgVnd}
                  onChange={(e) =>
                    setFreightRatePerKgVnd(Math.max(0, Number.parseInt(e.target.value, 10) || 0))
                  }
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
                  enterKeyHint="done"
                  value={targetMarginText}
                  onChange={(e) => setTargetMarginText(e.target.value)}
                  className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 font-mono text-sm font-semibold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              </div>
            </div>

            <VnCurrencyInput
              id="cn-extra-packaging"
              label={tr(
                'Phí đóng gỗ / kiểm đếm / bảo hiểm hàng hóa (tùy chọn)',
                'Crating / Inspection / Cargo Insurance Fee (Optional)'
              )}
              value={extraPackagingFeeVnd}
              onChange={setExtraPackagingFeeVnd}
              presets={[
                { label: '0', value: 0, mode: 'set' },
                { label: '50.000', value: 50_000, mode: 'set' },
                { label: '150.000', value: 150_000, mode: 'set' },
                { label: '300.000', value: 300_000, mode: 'set' },
              ]}
              showPresets
            />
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
                    {tr(
                      `Giá bán đề xuất (biên ${targetMarginText}%)`,
                      `Suggested Retail (${targetMarginText}%)`
                    )}
                  </span>
                  <span className="mt-0.5 block font-mono text-sm font-bold tabular-nums text-emerald-700">
                    {result.suggestedSellingPriceVnd !== null
                      ? formatVnd(result.suggestedSellingPriceVnd)
                      : '—'}
                  </span>
                </div>
                <div>
                  <span className="text-slate-600 block">
                    {tr('Lãi gộp dự kiến / SP', 'Est. Gross Profit / Unit')}
                  </span>
                  <span className="mt-0.5 block font-mono text-sm font-bold tabular-nums text-slate-900">
                    {result.suggestedSellingPriceVnd !== null
                      ? `+${formatVnd(profitPerUnitVnd)}`
                      : '—'}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-600">
                  {tr(
                    `Tiền hàng + ship nội địa (${formatVnDecimal(result.subtotalCny, 2, true)} ¥)`,
                    `Goods + China Ship (${formatVnDecimal(result.subtotalCny, 2, true)} CNY)`
                  )}
                </span>
                <span className="font-mono font-semibold tabular-nums text-slate-900">
                  {formatVnd(result.goodsAndDomesticVnd)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">
                  {tr('Phí dịch vụ đặt hàng', 'Purchasing Service Fee')}
                </span>
                <span className="font-mono font-semibold tabular-nums text-slate-900">
                  {formatVnd(result.purchasingServiceFeeVnd)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">
                  {tr('Cước vận chuyển TQ → VN', 'China → Vietnam Freight')}
                </span>
                <span className="font-mono font-semibold tabular-nums text-slate-900">
                  {formatVnd(result.internationalFreightVnd)}
                </span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-2">
                <span className="text-slate-600">
                  {tr('Phí đóng gỗ / kiểm đếm / BH', 'Crating / Inspection / Ins.')}
                </span>
                <span className="font-mono font-semibold tabular-nums text-slate-900">
                  {formatVnd(result.extraPackagingFeeVnd)}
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
