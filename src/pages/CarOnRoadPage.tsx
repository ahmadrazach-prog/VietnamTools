import React, { useMemo, useState } from 'react';
import { CalculatorPageLayout } from '../components/CalculatorPageLayout';
import { CalculatorToolbar } from '../components/CalculatorToolbar';
import { StepBreakdownTable, type BreakdownRow } from '../components/StepBreakdownTable';
import { LOAN_AMOUNT_PRESETS, VnCurrencyInput } from '../components/VnCurrencyInput';
import { useLanguage } from '../context/LanguageContext';
import { CALCULATOR_BY_SLUG } from '../data/calculatorsRegistry';
import {
  calculateCarOnRoad2026,
  type CarOwnerType,
  type CarRegistrationRegion,
  type CarVehicleType,
} from '../utils/calculators/carOnRoad2026';
import { formatVnPercent, formatVnd } from '../utils/vnFormat';

export function CarOnRoadPage() {
  const meta = CALCULATOR_BY_SLUG['/tinh-gia-lan-banh-o-to/'];
  const { lang, tr } = useLanguage();

  const [listedPrice, setListedPrice] = useState<number>(650_000_000);
  const [dealerDiscount, setDealerDiscount] = useState<number>(0);
  const [vehicleType, setVehicleType] = useState<CarVehicleType>('passenger_under_9');
  const [region, setRegion] = useState<CarRegistrationRegion>('hcmc');
  const [ownerType, setOwnerType] = useState<CarOwnerType>('individual');
  const [includeHullInsurance, setIncludeHullInsurance] = useState<boolean>(false);

  const result = useMemo(
    () =>
      calculateCarOnRoad2026({
        listedPrice,
        dealerDiscount,
        vehicleType,
        region,
        ownerType,
        includeHullInsurance,
      }),
    [listedPrice, dealerDiscount, vehicleType, region, ownerType, includeHullInsurance]
  );

  const handleLoadSample = () => {
    setListedPrice(1_000_000_000);
    setDealerDiscount(30_000_000);
    setVehicleType('passenger_under_9');
    setRegion('hanoi');
    setOwnerType('individual');
    setIncludeHullInsurance(true);
  };

  const handleReset = () => {
    setListedPrice(550_000_000);
    setDealerDiscount(0);
    setVehicleType('passenger_under_9');
    setRegion('hcmc');
    setOwnerType('individual');
    setIncludeHullInsurance(false);
  };

  const vehicleLabel =
    vehicleType === 'passenger_under_9'
      ? tr('Xe con dưới 9 chỗ', 'Passenger Car (≤9 seats)')
      : vehicleType === 'pickup_van'
        ? tr('Xe bán tải / Tải VAN', 'Pickup Truck / Van')
        : tr('Ô tô điện chạy pin (EV)', 'Battery Electric Vehicle (EV)');

  const regionLabel =
    region === 'hanoi'
      ? tr('Hà Nội', 'Hanoi')
      : region === 'hcmc'
        ? tr('TP. Hồ Chí Minh', 'Ho Chi Minh City')
        : region === 'high_tax_province'
          ? tr('Tỉnh/TP trần 12% (Khu vực II)', '12% Tax Provinces (Region II)')
          : tr('Tỉnh/TP khác (Khu vực II)', 'Other Provinces (Region II)');

  const regRatePercent = result.registrationFeeRate * 100;
  const feeSharePercent =
    result.totalOnRoadPrice > 0
      ? (result.totalRegistrationCost / result.totalOnRoadPrice) * 100
      : 0;

  const breakdownRows: BreakdownRow[] = [
    ...result.breakdown.map((item, idx) => ({
      step: String(idx + 1).padStart(2, '0'),
      label: lang === 'en' ? item.labelEn : item.labelVi,
      formula: lang === 'en' ? item.noteEn : item.noteVi,
      value: formatVnd(item.amount),
      emphasis:
        item.key === 'actualCarPayment'
          ? ('subtle' as const)
          : item.key === 'registrationFee' && item.amount === 0
            ? ('positive' as const)
            : ('normal' as const),
    })),
    {
      step: String(result.breakdown.length + 1).padStart(2, '0'),
      label: tr('Tổng thuế & phí đăng ký lăn bánh', 'Total Registration Taxes & Fees'),
      formula: tr(
        `Chiếm ${formatVnPercent(feeSharePercent, 1)} tổng giá lăn bánh`,
        `${formatVnPercent(feeSharePercent, 1)} of total on-the-road price`
      ),
      value: formatVnd(result.totalRegistrationCost),
      emphasis: 'negative',
    },
    {
      step: tr('KQ', 'RES'),
      label: tr('TỔNG GIÁ LĂN BÁNH Ô TÔ 2026', 'TOTAL 2026 ON-THE-ROAD PRICE'),
      formula: `${formatVnd(result.actualCarPayment)} + ${formatVnd(result.totalRegistrationCost)}`,
      value: formatVnd(result.totalOnRoadPrice),
      emphasis: 'total',
    },
  ];

  const getCopyText = () =>
    [
      tr(
        'KẾT QUẢ TÍNH GIÁ LĂN BÁNH Ô TÔ 2026 (Tính Nhanh VN)',
        'VIETNAM 2026 CAR ON-THE-ROAD PRICE (Tính Nhanh VN)'
      ),
      `- ${tr('Loại xe', 'Vehicle')}: ${vehicleLabel} | ${tr('Khu vực', 'Region')}: ${regionLabel}`,
      `- ${tr('Giá niêm yết', 'Listed Price')}: ${formatVnd(result.listedPrice, 'VNĐ')}${
        result.dealerDiscount > 0
          ? ` (${tr('Ưu đãi', 'Discount')}: -${formatVnd(result.dealerDiscount, 'VNĐ')})`
          : ''
      }`,
      `- ${tr('Lệ phí trước bạ', 'Registration Fee')} (${formatVnPercent(regRatePercent, 1)}): ${formatVnd(result.registrationFee, 'VNĐ')}`,
      `- ${tr('Lệ phí biển số (TT 155/2025)', 'License Plate Fee (2026)')}: ${formatVnd(result.licensePlateFee, 'VNĐ')}`,
      `- ${tr('Đường bộ + Sổ đăng kiểm + BH TNDS', 'Road + Inspection + Civil Ins.')}: ${formatVnd(
        result.roadMaintenanceFee + result.inspectionFee + result.compulsoryInsuranceFee,
        'VNĐ'
      )}`,
      ...(result.hullInsuranceFee > 0
        ? [
            `- ${tr('BH vật chất thân xe (1,5%)', 'Hull Insurance (1.5%)')}: ${formatVnd(result.hullInsuranceFee, 'VNĐ')}`,
          ]
        : []),
      `- ${tr('Tổng thuế & phí', 'Total Fees & Taxes')}: ${formatVnd(result.totalRegistrationCost, 'VNĐ')}`,
      `- ${tr('TỔNG GIÁ LĂN BÁNH', 'TOTAL ON-THE-ROAD PRICE')}: ${formatVnd(result.totalOnRoadPrice, 'VNĐ')}`,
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
                {tr('Loại xe ô tô', 'Vehicle Type')}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-1.5 rounded-lg bg-slate-100 p-1.5 sm:p-1">
                {(
                  [
                    { id: 'passenger_under_9', vi: 'Xe con ≤ 9 chỗ', en: 'Passenger ≤9 Seats' },
                    { id: 'pickup_van', vi: 'Bán tải / Tải VAN', en: 'Pickup / Van' },
                    { id: 'battery_ev', vi: 'Ô tô điện chạy pin', en: 'Battery EV (0%)' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setVehicleType(item.id)}
                    className={`min-h-[44px] min-w-[44px] sm:min-h-[38px] rounded-md px-3.5 py-2.5 sm:px-3 sm:py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                      vehicleType === item.id
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tr(item.vi, item.en)}
                  </button>
                ))}
              </div>
              {vehicleType === 'battery_ev' && (
                <p className="mt-2 text-xs text-emerald-700">
                  {tr(
                    'Nghị định 51/2025/NĐ-CP: Miễn 100% lệ phí trước bạ lần đầu cho ô tô điện chạy pin đến hết 28/02/2027.',
                    'Decree 51/2025/ND-CP: 0% first-time registration fee for battery EVs through Feb 28, 2027.'
                  )}
                </p>
              )}
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-600 mb-2">
                {tr(
                  'Khu vực đăng ký biển số (Thông tư 155/2025/TT-BTC)',
                  'Registration Region (Circular 155/2025/TT-BTC)'
                )}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-1.5 rounded-lg bg-slate-100 p-1.5 sm:p-1">
                {(
                  [
                    {
                      id: 'hanoi',
                      vi: 'Hà Nội (12% · Biển 14tr)',
                      en: 'Hanoi (12% · 14M Plate)',
                    },
                    {
                      id: 'hcmc',
                      vi: 'TP.HCM (10% · Biển 14tr)',
                      en: 'HCMC (10% · 14M Plate)',
                    },
                    {
                      id: 'high_tax_province',
                      vi: 'Tỉnh trần 12% · Biển 140k (HP, QN, CT...)',
                      en: '12% Provinces · 140k Plate (HP, QN, CT...)',
                    },
                    {
                      id: 'other_province',
                      vi: 'Tỉnh/TP khác (10% · Biển 140k)',
                      en: 'Other Provinces (10% · 140k Plate)',
                    },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setRegion(item.id)}
                    className={`min-h-[44px] min-w-[44px] sm:min-h-[38px] rounded-md px-3.5 py-2.5 sm:px-2.5 sm:py-2 text-xs font-semibold transition-colors text-left sm:text-center ${
                      region === item.id
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tr(item.vi, item.en)}
                  </button>
                ))}
              </div>
            </div>

            <VnCurrencyInput
              id="car-listed-price"
              label={tr(
                'Giá niêm yết / Giá tính LPTB Bộ Tài chính (VNĐ)',
                'Official Listed Price / Tax Base (VND)'
              )}
              value={listedPrice}
              onChange={setListedPrice}
              presets={LOAN_AMOUNT_PRESETS}
              showPresets
            />

            <VnCurrencyInput
              id="car-dealer-discount"
              label={tr(
                'Ưu đãi giảm giá tiền mặt từ đại lý (tùy chọn)',
                'Dealer Cash Discount (Optional)'
              )}
              value={dealerDiscount}
              onChange={setDealerDiscount}
              presets={[
                { label: '0', value: 0, mode: 'set' },
                { label: '+10.000.000', value: 10_000_000, mode: 'add' },
                { label: '30.000.000', value: 30_000_000, mode: 'set' },
                { label: '50.000.000', value: 50_000_000, mode: 'set' },
              ]}
              showPresets
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 border-t border-slate-100 pt-5 sm:pt-4">
              <div>
                <span className="block text-xs font-semibold text-slate-600 mb-2">
                  {tr('Chủ sở hữu đứng tên xe', 'Registered Owner Type')}
                </span>
                <div className="grid grid-cols-2 gap-1.5 sm:gap-1 rounded-lg bg-slate-100 p-1.5 sm:p-1">
                  <button
                    type="button"
                    onClick={() => setOwnerType('individual')}
                    className={`min-h-[44px] min-w-[44px] sm:min-h-[38px] rounded-md px-3 py-2 text-xs font-semibold transition-colors ${
                      ownerType === 'individual'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tr('Cá nhân', 'Individual')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setOwnerType('organization')}
                    className={`min-h-[44px] min-w-[44px] sm:min-h-[38px] rounded-md px-3 py-2 text-xs font-semibold transition-colors ${
                      ownerType === 'organization'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tr('Tổ chức / DN', 'Corporate')}
                  </button>
                </div>
              </div>

              <label className="flex min-h-[52px] items-start gap-3 rounded-lg border border-slate-200 p-4 sm:p-3.5 text-xs cursor-pointer hover:bg-slate-50 self-end">
                <input
                  type="checkbox"
                  checked={includeHullInsurance}
                  onChange={(e) => setIncludeHullInsurance(e.target.checked)}
                  className="mt-0.5 h-5 w-5 shrink-0 accent-emerald-600"
                />
                <span>
                  <strong className="block text-slate-900">
                    {tr('Bảo hiểm vật chất thân xe (1,5%)', 'Comprehensive Hull Insurance (1.5%)')}
                  </strong>
                  <span className="text-slate-500">
                    {tr('Tính trên giá niêm yết (cần khi vay trả góp)', 'On listed price (required for auto loans)')}
                  </span>
                </span>
              </label>
            </div>
          </div>

          {/* Right Result Card */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-5">
              <p className="text-xs font-semibold text-emerald-800">
                {tr(
                  `Tổng giá lăn bánh tại ${regionLabel}`,
                  `Total On-The-Road Price (${regionLabel})`
                )}
              </p>
              <p className="mt-1 font-mono text-3xl font-extrabold tabular-nums text-slate-900 sm:text-4xl">
                {formatVnd(result.totalOnRoadPrice)}
              </p>
              <p className="mt-2 text-xs text-slate-600 tabular-nums">
                {tr('Giá xe thực tế:', 'Net Car Price:')}{' '}
                <strong>{formatVnd(result.actualCarPayment)}</strong> ·{' '}
                {tr('Tổng thuế phí:', 'Taxes & Fees:')}{' '}
                <strong className="text-rose-700">{formatVnd(result.totalRegistrationCost)}</strong>
              </p>

              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-emerald-200/70 pt-4 text-xs">
                <div>
                  <span className="text-slate-600 block">
                    {tr('Lệ phí trước bạ', 'Registration Fee')} ({formatVnPercent(regRatePercent, 1)})
                  </span>
                  <span className="mt-0.5 block font-mono text-sm font-bold tabular-nums text-slate-900">
                    {formatVnd(result.registrationFee)}
                  </span>
                </div>
                <div>
                  <span className="text-slate-600 block">
                    {tr('Lệ phí biển số', 'License Plate Fee')}
                  </span>
                  <span className="mt-0.5 block font-mono text-sm font-bold tabular-nums text-slate-900">
                    {formatVnd(result.licensePlateFee)}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-600">
                  {tr('Phí đường bộ (12 tháng)', 'Road Maintenance (12 mos)')}
                </span>
                <span className="font-mono font-semibold tabular-nums text-slate-900">
                  {formatVnd(result.roadMaintenanceFee)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">
                  {tr('Lệ phí cấp sổ đăng kiểm', 'Inspection Certificate Fee')}
                </span>
                <span className="font-mono font-semibold tabular-nums text-slate-900">
                  {formatVnd(result.inspectionFee)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">
                  {tr('BH TNDS bắt buộc (gồm VAT)', 'Civil Liability Ins. (incl. VAT)')}
                </span>
                <span className="font-mono font-semibold tabular-nums text-slate-900">
                  {formatVnd(result.compulsoryInsuranceFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-2">
                <span className="text-slate-600">
                  {tr('BH vật chất thân xe (1,5%)', 'Comprehensive Hull Ins. (1.5%)')}
                </span>
                <span className="font-mono font-semibold tabular-nums text-slate-900">
                  {formatVnd(result.hullInsuranceFee)}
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
