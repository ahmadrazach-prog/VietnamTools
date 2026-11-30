import React, { useMemo, useState } from 'react';
import { CalculatorPageLayout } from '../components/CalculatorPageLayout';
import { CalculatorToolbar } from '../components/CalculatorToolbar';
import { StepBreakdownTable, type BreakdownRow } from '../components/StepBreakdownTable';
import { useLanguage } from '../context/LanguageContext';
import { CALCULATOR_BY_SLUG } from '../data/calculatorsRegistry';
import { calculateEvnBill2026 } from '../utils/calculators/evnElectricity';
import { formatVnInteger, formatVnd } from '../utils/vnFormat';

type InputMode = 'direct' | 'meter';

export function EvnElectricityPage() {
  const meta = CALCULATOR_BY_SLUG['/tinh-tien-dien-sinh-hoat/'];
  const { lang, tr } = useLanguage();

  const [inputMode, setInputMode] = useState<InputMode>('direct');
  const [directKwh, setDirectKwh] = useState<number>(320);
  const [oldReading, setOldReading] = useState<number>(12_450);
  const [newReading, setNewReading] = useState<number>(12_770);
  const [households, setHouseholds] = useState<number>(1);
  const [includeVat, setIncludeVat] = useState<boolean>(true);

  const effectiveKwh =
    inputMode === 'direct' ? directKwh : Math.max(0, newReading - oldReading);

  const result = useMemo(
    () =>
      calculateEvnBill2026({
        kwh: effectiveKwh,
        households,
        includeVat,
        vatRate: 8,
      }),
    [effectiveKwh, households, includeVat]
  );

  const handleLoadSample = () => {
    setInputMode('direct');
    setDirectKwh(520);
    setHouseholds(1);
    setIncludeVat(true);
  };

  const handleReset = () => {
    setInputMode('direct');
    setDirectKwh(0);
    setOldReading(0);
    setNewReading(0);
    setHouseholds(1);
    setIncludeVat(true);
  };

  const formatTierLabel = (tier: number, viLabel: string, viRange: string) => {
    if (lang !== 'en') return `${viLabel} (${viRange})`;
    const rangeEn = viRange.startsWith('Từ ')
      ? `${viRange.replace('Từ ', '').replace(' trở lên', '+')}`
      : viRange;
    return `Tier ${tier} (${rangeEn})`;
  };

  const breakdownRows: BreakdownRow[] = [
    ...result.tiers.map((t) => ({
      step: lang === 'en' ? `T${t.tier}` : `B${t.tier}`,
      label: formatTierLabel(t.tier, t.label, t.rangeLabel),
      formula: `${formatVnInteger(t.usedKwh)} kWh × ${formatVnInteger(t.unitPrice)} ${tr('đ/kWh', 'VND/kWh')}`,
      value: formatVnd(t.amount),
      emphasis: t.usedKwh > 0 ? ('normal' as const) : ('subtle' as const),
    })),
    {
      step: '06',
      label: tr('Tổng tiền điện trước thuế VAT', 'Subtotal Before VAT'),
      formula: tr(
        `Bình quân chưa thuế: ${formatVnInteger(result.averagePriceBeforeVat)} đ/kWh`,
        `Average pre-VAT rate: ${formatVnInteger(result.averagePriceBeforeVat)} VND/kWh`
      ),
      value: formatVnd(result.subtotalBeforeVat),
      emphasis: 'subtle',
    },
    {
      step: '07',
      label: includeVat
        ? tr('Thuế giá trị gia tăng (VAT 8%)', 'Value-Added Tax (8% VAT)')
        : tr('Thuế VAT (đang tắt)', 'VAT (Excluded)'),
      formula: includeVat
        ? `8% × ${formatVnd(result.subtotalBeforeVat)}`
        : tr('Chưa bao gồm thuế GTGT', 'Excluding VAT'),
      value: formatVnd(result.vatAmount),
    },
    {
      step: tr('KQ', 'RES'),
      label: tr('Tổng tiền điện cần thanh toán', 'Total EVN Electricity Bill'),
      formula: tr(
        `Sản lượng ${formatVnInteger(result.totalKwh)} kWh · Đơn giá bình quân ${formatVnInteger(result.averagePriceAfterVat)} đ/kWh`,
        `Usage ${formatVnInteger(result.totalKwh)} kWh · Avg. rate ${formatVnInteger(result.averagePriceAfterVat)} VND/kWh`
      ),
      value: formatVnd(result.totalPayable),
      emphasis: 'total',
    },
  ];

  const getCopyText = () =>
    [
      tr(
        'KẾT QUẢ TÍNH TIỀN ĐIỆN SINH HOẠT EVN 5 BẬC MỚI (QĐ 2892/QĐ-BCT – Tính Nhanh VN)',
        'EVN 5-TIER RESIDENTIAL ELECTRICITY BILL (Decision 2892/QD-BCT – Tính Nhanh VN)'
      ),
      `- ${tr('Sản lượng tiêu thụ', 'Total Usage')}: ${formatVnInteger(result.totalKwh)} kWh (${result.households} ${tr('hộ dùng công tơ', 'household(s) on meter')})`,
      ...result.tiers
        .filter((t) => t.usedKwh > 0)
        .map(
          (t) =>
            `  · ${formatTierLabel(t.tier, t.label, t.rangeLabel)}: ${formatVnInteger(t.usedKwh)} kWh × ${formatVnInteger(t.unitPrice)} ${tr('đ', 'VND')} = ${formatVnd(t.amount)}`
        ),
      `- ${tr('Tiền điện trước VAT', 'Subtotal before VAT')}: ${formatVnd(result.subtotalBeforeVat, 'VNĐ')}`,
      `- ${tr('Thuế VAT (8%)', 'VAT (8%)')}: ${formatVnd(result.vatAmount, 'VNĐ')}`,
      `- ${tr('Tổng thanh toán', 'Total Payable')}: ${formatVnd(result.totalPayable, 'VNĐ')} (${tr('Bình quân', 'Avg.')} ~${formatVnInteger(result.averagePriceAfterVat)} ${tr('đ/kWh', 'VND/kWh')})`,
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
            <div className="grid grid-cols-2 gap-1.5 sm:gap-1 rounded-lg bg-slate-100 p-1.5 sm:p-1">
              <button
                type="button"
                onClick={() => setInputMode('direct')}
                className={`min-h-[44px] min-w-[44px] rounded-md px-3 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap ${
                  inputMode === 'direct'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tr('Nhập trực tiếp số kWh', 'Direct kWh Input')}
              </button>
              <button
                type="button"
                onClick={() => setInputMode('meter')}
                className={`min-h-[44px] min-w-[44px] rounded-md px-3 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap ${
                  inputMode === 'meter'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tr('Chỉ số cũ – Chỉ số mới', 'Old & New Meter Reading')}
              </button>
            </div>

            {inputMode === 'direct' ? (
              <div>
                <label htmlFor="evn-kwh" className="block text-sm font-medium text-slate-800">
                  {tr('Sản lượng điện tiêu thụ trong tháng (kWh)', 'Monthly Electricity Usage (kWh)')}
                </label>
                <div className="relative mt-2 sm:mt-1.5">
                  <input
                    id="evn-kwh"
                    type="number"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    enterKeyHint="done"
                    min={0}
                    max={50_000}
                    value={directKwh}
                    onChange={(e) =>
                      setDirectKwh(Math.max(0, Number.parseInt(e.target.value, 10) || 0))
                    }
                    className="min-h-[48px] sm:min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 pr-14 font-mono text-base font-semibold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                  <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-xs font-medium text-slate-500">
                    kWh
                  </span>
                </div>
                <div className="mt-3 sm:mt-2 flex flex-wrap gap-2.5 sm:gap-1.5">
                  {[100, 200, 350, 500, 750, 1000].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setDirectKwh(preset)}
                      className="inline-flex min-h-[44px] min-w-[44px] sm:min-h-[34px] sm:min-w-0 items-center justify-center rounded-md border border-slate-200 bg-slate-50 px-3.5 sm:px-2.5 py-2.5 sm:py-1 font-mono text-xs font-medium tabular-nums text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 whitespace-nowrap"
                    >
                      {formatVnInteger(preset)} kWh
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-3 sm:space-y-2">
                <div className="grid grid-cols-1 gap-5 sm:gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="evn-old" className="block text-sm font-medium text-slate-800">
                      {tr('Chỉ số công tơ cũ (kWh)', 'Previous Meter Reading (kWh)')}
                    </label>
                    <input
                      id="evn-old"
                      type="number"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      enterKeyHint="done"
                      min={0}
                      value={oldReading}
                      onChange={(e) =>
                        setOldReading(Math.max(0, Number.parseInt(e.target.value, 10) || 0))
                      }
                      className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 font-mono text-sm font-semibold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="evn-new" className="block text-sm font-medium text-slate-800">
                      {tr('Chỉ số công tơ mới (kWh)', 'Current Meter Reading (kWh)')}
                    </label>
                    <input
                      id="evn-new"
                      type="number"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      enterKeyHint="done"
                      min={0}
                      value={newReading}
                      onChange={(e) =>
                        setNewReading(Math.max(0, Number.parseInt(e.target.value, 10) || 0))
                      }
                      className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 font-mono text-sm font-semibold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
                    />
                  </div>
                </div>
                {newReading < oldReading ? (
                  <p className="text-xs font-medium text-rose-600">
                    {tr(
                      'Chỉ số mới phải lớn hơn hoặc bằng chỉ số cũ.',
                      'Current meter reading must be greater than or equal to the previous reading.'
                    )}
                  </p>
                ) : (
                  <p className="text-xs text-slate-600 font-mono tabular-nums">
                    {tr('Điện năng tiêu thụ', 'Calculated usage')} = {formatVnInteger(effectiveKwh)}{' '}
                    kWh
                  </p>
                )}
              </div>
            )}

            <div className="grid grid-cols-1 gap-5 sm:gap-4 sm:grid-cols-2 border-t border-slate-100 pt-5 sm:pt-4">
              <div>
                <label htmlFor="evn-households" className="block text-sm font-medium text-slate-800">
                  {tr('Số hộ dùng chung công tơ', 'Households Sharing Meter')}
                </label>
                <input
                  id="evn-households"
                  type="number"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  enterKeyHint="done"
                  min={1}
                  max={20}
                  value={households}
                  onChange={(e) =>
                    setHouseholds(Math.max(1, Math.min(20, Number.parseInt(e.target.value, 10) || 1)))
                  }
                  className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 font-mono text-sm font-semibold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
                />
                <p className="mt-1 text-xs text-slate-500">
                  {tr(
                    'Định mức mỗi bậc nhân lên theo số hộ đã đăng ký với EVN',
                    'Each tier quota scales proportionally with registered EVN households'
                  )}
                </p>
              </div>

              <div className="flex items-start pt-1 sm:pt-6">
                <label className="flex min-h-[52px] items-start gap-3.5 sm:gap-3 rounded-lg border border-slate-200 p-4 sm:p-3.5 text-xs cursor-pointer hover:bg-slate-50 w-full">
                  <input
                    type="checkbox"
                    checked={includeVat}
                    onChange={(e) => setIncludeVat(e.target.checked)}
                    className="mt-0.5 h-5 w-5 shrink-0 accent-emerald-600"
                  />
                  <span>
                    <strong className="block text-slate-900">
                      {tr('Tính thuế VAT (8%)', 'Include 8% VAT')}
                    </strong>
                    <span className="text-slate-500">
                      {tr('Cộng 8% thuế GTGT vào hóa đơn', 'Add 8% VAT to the electricity invoice')}
                    </span>
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Right Result Card */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-5">
              <p className="text-xs font-semibold text-emerald-800">
                {tr('Tổng tiền điện thanh toán', 'Total EVN Bill Payable')}{' '}
                {includeVat
                  ? tr('(đã gồm VAT 8%)', '(incl. 8% VAT)')
                  : tr('(chưa VAT)', '(excl. VAT)')}
              </p>
              <p className="mt-1 font-mono text-3xl font-extrabold tabular-nums text-slate-900 sm:text-4xl">
                {formatVnd(result.totalPayable)}
              </p>
              <p className="mt-2 text-xs text-slate-600 tabular-nums">
                {tr('Đơn giá bình quân:', 'Average rate:')}{' '}
                <strong>
                  {formatVnInteger(result.averagePriceAfterVat)} {tr('đ/kWh', 'VND/kWh')}
                </strong>{' '}
                · {tr('Sản lượng:', 'Usage:')}{' '}
                <strong>{formatVnInteger(result.totalKwh)} kWh</strong>
              </p>

              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-emerald-200/70 pt-4 text-xs">
                <div>
                  <span className="text-slate-600 block">
                    {tr('Tiền điện trước thuế', 'Subtotal Before VAT')}
                  </span>
                  <span className="mt-0.5 block font-mono text-sm font-bold tabular-nums text-slate-900">
                    {formatVnd(result.subtotalBeforeVat)}
                  </span>
                </div>
                <div>
                  <span className="text-slate-600 block">{tr('Thuế VAT (8%)', 'VAT (8%)')}</span>
                  <span className="mt-0.5 block font-mono text-sm font-bold tabular-nums text-slate-900">
                    {formatVnd(result.vatAmount)}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 text-xs leading-relaxed text-slate-600 space-y-1.5">
              <p className="font-bold text-slate-900">
                {tr('Ghi chú hộ gia đình & phòng trọ', 'Household & Rental Room Notes')}
              </p>
              <p>
                {tr(
                  'Áp dụng biểu giá bán lẻ điện sinh hoạt 5 bậc mới hiệu lực từ 01/11/2026 theo Quyết định 2892/QĐ-BCT.',
                  'Applies the new 5-tier EVN residential tariff effective 01/11/2026 under Decision 2892/QĐ-BCT.'
                )}
              </p>
              <p>
                {tr(
                  `Phòng trọ không đăng ký định mức hộ được áp mức giá bán lẻ bậc 3 (${formatVnInteger(2_894)} đ/kWh chưa VAT).`,
                  `Unregistered rental rooms are billed at the flat Tier 3 retail rate (${formatVnInteger(2_894)} VND/kWh before VAT).`
                )}
              </p>
            </div>
          </div>
        </div>
      </div>

      <StepBreakdownTable
        title={tr(
          'Bảng diễn giải tiền điện theo 5 bậc mới (QĐ 2892/QĐ-BCT)',
          'Step-by-Step EVN 5-Tier Tariff Breakdown (Decision 2892/QĐ-BCT)'
        )}
        subtitle={tr(
          `Áp dụng cho ${formatVnInteger(result.totalKwh)} kWh · ${result.households} hộ dùng công tơ`,
          `Calculated for ${formatVnInteger(result.totalKwh)} kWh · ${result.households} household(s)`
        )}
        rows={breakdownRows}
      />
    </CalculatorPageLayout>
  );
}
