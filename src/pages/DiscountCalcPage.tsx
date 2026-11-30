import React, { useMemo, useState } from 'react';
import { CalculatorPageLayout } from '../components/CalculatorPageLayout';
import { CalculatorToolbar } from '../components/CalculatorToolbar';
import { StepBreakdownTable, type BreakdownRow } from '../components/StepBreakdownTable';
import { ECOMMERCE_PRICE_PRESETS, VnCurrencyInput } from '../components/VnCurrencyInput';
import { useLanguage } from '../context/LanguageContext';
import { CALCULATOR_BY_SLUG } from '../data/calculatorsRegistry';
import {
  calculateDiscount,
  type SecondaryDiscountMode,
} from '../utils/calculators/discountCalc';
import { formatVnInteger, formatVnPercent, formatVnd, parseVnDecimalInput } from '../utils/vnFormat';

export function DiscountCalcPage() {
  const meta = CALCULATOR_BY_SLUG['/tinh-chiet-khau-phan-tram/'];
  const { tr } = useLanguage();

  const [originalPrice, setOriginalPrice] = useState<number>(1_000_000);
  const [quantity, setQuantity] = useState<number>(1);
  const [primaryDiscountText, setPrimaryDiscountText] = useState<string>('30');
  const [secondaryMode, setSecondaryMode] = useState<SecondaryDiscountMode>('percent');
  const [secondaryPercentText, setSecondaryPercentText] = useState<string>('10');
  const [secondaryVoucherVnd, setSecondaryVoucherVnd] = useState<number>(50_000);

  const primaryDiscountPercent = Math.max(0, Math.min(100, parseVnDecimalInput(primaryDiscountText)));
  const secondaryValue =
    secondaryMode === 'percent'
      ? Math.max(0, Math.min(100, parseVnDecimalInput(secondaryPercentText)))
      : secondaryMode === 'fixed_vnd'
        ? secondaryVoucherVnd
        : 0;

  const result = useMemo(
    () =>
      calculateDiscount({
        originalPrice,
        quantity,
        primaryDiscountPercent,
        secondaryMode,
        secondaryValue,
      }),
    [originalPrice, quantity, primaryDiscountPercent, secondaryMode, secondaryValue]
  );

  const handleLoadSample = () => {
    setOriginalPrice(450_000);
    setQuantity(2);
    setPrimaryDiscountText('15');
    setSecondaryMode('fixed_vnd');
    setSecondaryVoucherVnd(50_000);
  };

  const handleReset = () => {
    setOriginalPrice(500_000);
    setQuantity(1);
    setPrimaryDiscountText('20');
    setSecondaryMode('none');
    setSecondaryPercentText('0');
    setSecondaryVoucherVnd(0);
  };

  const breakdownRows: BreakdownRow[] = [
    {
      step: '01',
      label: tr('Tổng giá gốc trước khuyến mãi', 'Original Order Subtotal'),
      formula: `${formatVnd(result.originalPrice)} × ${formatVnInteger(result.quantity)} ${tr('SP', 'unit(s)')}`,
      value: formatVnd(result.subtotalOriginal),
    },
    {
      step: '02',
      label: tr(
        `Giảm giá chính (${formatVnPercent(result.primaryDiscountPercent, 1)})`,
        `Primary Discount (${formatVnPercent(result.primaryDiscountPercent, 1)})`
      ),
      formula: `${formatVnPercent(result.primaryDiscountPercent, 1)} × ${formatVnd(result.subtotalOriginal)}`,
      value: `-${formatVnd(result.primaryDiscountAmount)}`,
      emphasis: 'positive',
    },
    {
      step: '03',
      label: tr('Giá trị đơn sau giảm lần 1', 'Subtotal After Primary Discount'),
      formula: `${formatVnd(result.subtotalOriginal)} − ${formatVnd(result.primaryDiscountAmount)}`,
      value: formatVnd(result.priceAfterPrimary),
      emphasis: 'subtle',
    },
    ...(secondaryMode !== 'none'
      ? [
          {
            step: '04',
            label:
              secondaryMode === 'percent'
                ? tr(
                    `Giảm chồng thêm (${formatVnPercent(secondaryValue, 1)})`,
                    `Stacked Extra Discount (${formatVnPercent(secondaryValue, 1)})`
                  )
                : tr('Trừ Voucher tiền mặt cố định', 'Fixed VND Cash Voucher'),
            formula:
              secondaryMode === 'percent'
                ? `${formatVnPercent(secondaryValue, 1)} × ${formatVnd(result.priceAfterPrimary)}`
                : tr('Trừ trực tiếp vào tổng đơn sau giảm lần 1', 'Deducted directly from post-primary subtotal'),
            value: `-${formatVnd(result.secondaryDiscountAmount)}`,
            emphasis: 'positive',
          } as BreakdownRow,
        ]
      : []),
    {
      step: '05',
      label: tr('Tổng số tiền tiết kiệm được', 'Total Amount Saved'),
      formula: tr(
        `Tỷ lệ chiết khấu gộp thực tế: ${formatVnPercent(result.effectiveDiscountPercent, 1)}`,
        `Effective combined discount rate: ${formatVnPercent(result.effectiveDiscountPercent, 1)}`
      ),
      value: formatVnd(result.totalSaved),
      emphasis: 'positive',
    },
    {
      step: tr('KQ', 'RES'),
      label: tr('GIÁ THANH TOÁN CUỐI CÙNG', 'FINAL DISCOUNTED PRICE'),
      formula:
        result.quantity > 1
          ? tr(
              `Đơn giá thực tế: ${formatVnd(result.finalUnitPrice)}/sản phẩm`,
              `Effective unit price: ${formatVnd(result.finalUnitPrice)}/unit`
            )
          : `${formatVnd(result.subtotalOriginal)} − ${formatVnd(result.totalSaved)}`,
      value: formatVnd(result.finalTotal),
      emphasis: 'total',
    },
  ];

  const getCopyText = () =>
    [
      tr('KẾT QUẢ TÍNH CHIẾT KHẤU PHẦN TRĂM & GIÁ SAU GIẢM (Tính Nhanh VN)', 'DISCOUNT & STACKED SALE PRICE RESULT (Tính Nhanh VN)'),
      `- ${tr('Giá gốc', 'Original Price')}: ${formatVnd(result.originalPrice, 'VNĐ')} × ${result.quantity} = ${formatVnd(result.subtotalOriginal, 'VNĐ')}`,
      `- ${tr('Giảm giá chính', 'Primary Discount')} (${formatVnPercent(result.primaryDiscountPercent, 1)}): -${formatVnd(result.primaryDiscountAmount, 'VNĐ')}`,
      ...(secondaryMode !== 'none'
        ? [
            `- ${tr('Giảm thêm / Voucher', 'Secondary / Voucher')}: -${formatVnd(result.secondaryDiscountAmount, 'VNĐ')}`,
          ]
        : []),
      `- ${tr('Tổng tiền tiết kiệm', 'Total Saved')}: ${formatVnd(result.totalSaved, 'VNĐ')} (${tr('giảm thực tế', 'effective')} ${formatVnPercent(result.effectiveDiscountPercent, 1)})`,
      `- ${tr('GIÁ SAU GIẢM', 'FINAL PRICE')}: ${formatVnd(result.finalTotal, 'VNĐ')}${
        result.quantity > 1 ? ` (${formatVnd(result.finalUnitPrice, 'VNĐ')}/${tr('SP', 'unit')})` : ''
      }`,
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
              id="disc-orig-price"
              label={tr('Giá gốc 1 sản phẩm (VNĐ)', 'Original Unit Price (VND)')}
              value={originalPrice}
              onChange={setOriginalPrice}
              presets={ECOMMERCE_PRICE_PRESETS}
              showPresets
            />

            <div className="grid grid-cols-1 gap-5 sm:gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="disc-primary" className="block text-sm font-medium text-slate-800">
                  {tr('Phần trăm giảm giá chính (%)', 'Primary Discount (%)')}
                </label>
                <div className="relative mt-2 sm:mt-1.5">
                  <input
                    id="disc-primary"
                    type="text"
                    inputMode="decimal"
                    value={primaryDiscountText}
                    onChange={(e) => setPrimaryDiscountText(e.target.value)}
                    className="min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 pr-9 font-mono text-sm font-semibold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                  <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-slate-500">
                    %
                  </span>
                </div>
                <div className="mt-2.5 sm:mt-2 flex flex-wrap gap-2.5 sm:gap-2">
                  {[10, 15, 20, 30, 50].map((pct) => (
                    <button
                      key={pct}
                      type="button"
                      onClick={() => setPrimaryDiscountText(String(pct))}
                      className="inline-flex min-h-[44px] min-w-[44px] sm:min-h-[34px] sm:min-w-0 items-center justify-center rounded-md border border-slate-200 bg-slate-50 px-3.5 py-2.5 sm:px-2.5 sm:py-1 font-mono text-xs font-medium text-slate-700 hover:border-blue-300 hover:bg-blue-50"
                    >
                      -{pct}%
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="disc-qty" className="block text-sm font-medium text-slate-800">
                  {tr('Số lượng sản phẩm', 'Quantity')}
                </label>
                <input
                  id="disc-qty"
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
            </div>

            {/* Stacked Secondary Discount / Voucher */}
            <div className="border-t border-slate-100 pt-5 sm:pt-4 space-y-3.5 sm:space-y-3">
              <span className="block text-xs font-semibold text-slate-600">
                {tr('Áp thêm giảm giá chồng / Voucher (tùy chọn)', 'Stacked Extra Discount / Voucher (Optional)')}
              </span>
              <div className="grid grid-cols-3 gap-1.5 sm:gap-1 rounded-lg bg-slate-100 p-1.5 sm:p-1">
                {(
                  [
                    { id: 'none', vi: 'Không thêm', en: 'None' },
                    { id: 'percent', vi: 'Giảm thêm %', en: 'Extra % Off' },
                    { id: 'fixed_vnd', vi: 'Voucher VNĐ', en: 'VND Voucher' },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSecondaryMode(m.id)}
                    className={`min-h-[44px] min-w-[44px] sm:min-h-[38px] rounded-md px-2.5 py-2.5 sm:py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                      secondaryMode === m.id
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tr(m.vi, m.en)}
                  </button>
                ))}
              </div>

              {secondaryMode === 'percent' && (
                <div>
                  <label htmlFor="disc-sec-pct" className="block text-xs font-semibold text-slate-700">
                    {tr('Giảm thêm (%) trên giá sau giảm lần 1', 'Extra % off post-primary subtotal')}
                  </label>
                  <input
                    id="disc-sec-pct"
                    type="text"
                    inputMode="decimal"
                    value={secondaryPercentText}
                    onChange={(e) => setSecondaryPercentText(e.target.value)}
                    className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 font-mono text-sm font-semibold tabular-nums text-slate-900"
                  />
                </div>
              )}

              {secondaryMode === 'fixed_vnd' && (
                <VnCurrencyInput
                  id="disc-sec-vnd"
                  label={tr('Giá trị Voucher giảm tiền mặt (VNĐ)', 'Fixed Cash Voucher Amount (VND)')}
                  value={secondaryVoucherVnd}
                  onChange={setSecondaryVoucherVnd}
                  presets={[
                    { label: '20.000', value: 20_000, mode: 'set' },
                    { label: '50.000', value: 50_000, mode: 'set' },
                    { label: '100.000', value: 100_000, mode: 'set' },
                    { label: '200.000', value: 200_000, mode: 'set' },
                  ]}
                  showPresets
                />
              )}
            </div>
          </div>

          {/* Right Result Card */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-5">
              <p className="text-xs font-semibold text-emerald-800">
                {tr('Giá thanh toán sau giảm', 'Final Discounted Price')}
              </p>
              <p className="mt-1 font-mono text-3xl font-extrabold tabular-nums text-slate-900 sm:text-4xl">
                {formatVnd(result.finalTotal)}
              </p>
              {result.quantity > 1 && (
                <p className="mt-1.5 text-xs text-slate-600 tabular-nums">
                  {tr('Đơn giá thực tế mỗi SP:', 'Effective unit price:')}{' '}
                  <strong>{formatVnd(result.finalUnitPrice)}</strong>
                </p>
              )}

              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-emerald-200/70 pt-4 text-xs">
                <div>
                  <span className="text-slate-600 block">
                    {tr('Tổng tiền tiết kiệm', 'Total Amount Saved')}
                  </span>
                  <span className="mt-0.5 block font-mono text-sm font-bold tabular-nums text-emerald-700">
                    {formatVnd(result.totalSaved)}
                  </span>
                </div>
                <div>
                  <span className="text-slate-600 block">
                    {tr('% Giảm thực tế gộp', 'Effective Combined % Off')}
                  </span>
                  <span className="mt-0.5 block font-mono text-sm font-bold tabular-nums text-slate-900">
                    {formatVnPercent(result.effectiveDiscountPercent, 1)}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 text-xs space-y-2">
              <div className="flex justify-between font-semibold text-slate-700">
                <span>{tr('Thanh toán', 'You Pay')} ({formatVnPercent(100 - result.effectiveDiscountPercent, 1)})</span>
                <span className="text-emerald-700">
                  {tr('Tiết kiệm', 'Saved')} ({formatVnPercent(result.effectiveDiscountPercent, 1)})
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-emerald-500 flex">
                <div
                  className="h-full bg-slate-800 transition-all duration-200"
                  style={{ width: `${Math.max(0, Math.min(100, 100 - result.effectiveDiscountPercent))}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <StepBreakdownTable rows={breakdownRows} />
    </CalculatorPageLayout>
  );
}
