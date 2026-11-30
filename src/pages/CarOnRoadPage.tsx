import React, { useMemo, useState } from 'react';
import { CalculatorPageLayout } from '../components/CalculatorPageLayout';
import { CalculatorToolbar } from '../components/CalculatorToolbar';
import { StepBreakdownTable, type BreakdownRow } from '../components/StepBreakdownTable';
import { LOAN_AMOUNT_PRESETS, VnCurrencyInput } from '../components/VnCurrencyInput';
import { useLanguage } from '../context/LanguageContext';
import { CALCULATOR_BY_SLUG } from '../data/calculatorsRegistry';
import {
  calculateCarOnRoad2026,
  type CarRegion,
  type CarVehicleType,
} from '../utils/calculators/carOnRoad2026';
import { formatVnPercent, formatVnd } from '../utils/vnFormat';

export function CarOnRoadPage() {
  const meta = CALCULATOR_BY_SLUG['/tinh-gia-lan-banh-o-to/'];
  const { tr } = useLanguage();

  const [listedPrice, setListedPrice] = useState<number>(650_000_000);
  const [dealerDiscount, setDealerDiscount] = useState<number>(0);
  const [vehicleType, setVehicleType] = useState<CarVehicleType>('passenger_under_9');
  const [region, setRegion] = useState<CarRegion>('hcm');
  const [evZeroRegFee, setEvZeroRegFee] = useState<boolean>(true);
  const [includeHullInsurance, setIncludeHullInsurance] = useState<boolean>(false);

  const result = useMemo(
    () =>
      calculateCarOnRoad2026({
        listedPrice,
        dealerDiscount,
        vehicleType,
        region,
        evZeroRegFee,
        includeHullInsurance,
      }),
    [listedPrice, dealerDiscount, vehicleType, region, evZeroRegFee, includeHullInsurance]
  );

  const handleLoadSample = () => {
    setListedPrice(1_000_000_000);
    setDealerDiscount(30_000_000);
    setVehicleType('passenger_under_9');
    setRegion('hanoi');
    setEvZeroRegFee(true);
    setIncludeHullInsurance(true);
  };

  const handleReset = () => {
    setListedPrice(550_000_000);
    setDealerDiscount(0);
    setVehicleType('passenger_under_9');
    setRegion('hcm');
    setEvZeroRegFee(true);
    setIncludeHullInsurance(false);
  };

  const vehicleLabel =
    vehicleType === 'passenger_under_9'
      ? tr('Xe con dưới 9 chỗ', 'Passenger Car (<9 seats)')
      : vehicleType === 'pickup_van'
        ? tr('Xe bán tải / Van', 'Pickup Truck / Van')
        : tr('Xe điện chạy pin (EV)', 'Battery Electric Vehicle (EV)');

  const regionLabel =
    region === 'hanoi'
      ? tr('Hà Nội', 'Hanoi')
      : region === 'hcm'
        ? tr('TP. Hồ Chí Minh', 'Ho Chi Minh City')
        : tr('Tỉnh / Thành phố khác', 'Other Provinces');

  const breakdownRows: BreakdownRow[] = [
    {
      step: '01',
      label: tr('Giá niêm yết hãng (căn cứ tính trước bạ)', 'Official Listed Price (Tax Base)'),
      formula: `${vehicleLabel} · ${regionLabel}`,
      value: formatVnd(result.listedPrice),
    },
    ...(result.dealerDiscount > 0
      ? [
          {
            step: '02',
            label: tr('Ưu đãi giảm giá tiền mặt từ đại lý', 'Dealer Cash Discount'),
            formula: tr(
              'Trừ trực tiếp vào tiền mua xe (không giảm lệ phí trước bạ)',
              'Deducted from purchase price (does not lower registration fee)'
            ),
            value: `-${formatVnd(result.dealerDiscount)}`,
            emphasis: 'positive',
          } as BreakdownRow,
          {
            step: '03',
            label: tr('Giá mua xe thực tế sau ưu đãi', 'Effective Car Purchase Price'),
            formula: `${formatVnd(result.listedPrice)} − ${formatVnd(result.dealerDiscount)}`,
            value: formatVnd(result.effectiveCarPrice),
            emphasis: 'subtle',
          } as BreakdownRow,
        ]
      : []),
    {
      step: '04',
      label: tr(
        `Lệ phí trước bạ (${formatVnPercent(result.registrationFeeRate, 1)})`,
        `Registration Fee (${formatVnPercent(result.registrationFeeRate, 1)})`
      ),
      formula:
        result.registrationFeeRate === 0
          ? tr('Áp dụng ưu đãi 0% lệ phí trước bạ cho xe điện chạy pin', '0% EV registration fee exemption applied')
          : `${formatVnPercent(result.registrationFeeRate, 1)} × ${formatVnd(result.listedPrice)}`,
      value: formatVnd(result.registrationFee),
    },
    {
      step: '05',
      label: tr('Phí cấp biển số đăng ký mới', 'New License Plate Fee'),
      formula:
        region === 'other'
          ? tr('Mức thu tại tỉnh / thành phố khác', 'Provincial registration rate')
          : tr('Mức thu Khu vực I (Hà Nội / TP.HCM)', 'Region I rate (Hanoi / HCMC)'),
      value: formatVnd(result.licensePlateFee),
    },
    {
      step: '06',
      label: tr('Phí bảo trì đường bộ (1 năm)', 'Road Maintenance Fee (1 Year)'),
      formula:
        vehicleType === 'pickup_van'
          ? tr('Xe bán tải / Van: 180.000 ₫/tháng × 12 tháng', 'Pickup / Van: 180,000 VND/mo × 12 months')
          : tr('Xe cá nhân <9 chỗ: 130.000 ₫/tháng × 12 tháng', 'Individual <9 seats: 130,000 VND/mo × 12 months'),
      value: formatVnd(result.roadMaintenanceFee),
    },
    {
      step: '07',
      label: tr('Phí đăng kiểm & BH TNDS bắt buộc', 'Inspection & Compulsory Civil Liability Insurance'),
      formula: tr(
        `Đăng kiểm ${formatVnd(result.inspectionFee)} + BH TNDS (gồm VAT) ${formatVnd(result.civilLiabilityInsurance)}`,
        `Inspection ${formatVnd(result.inspectionFee)} + Civil Liability (incl. VAT) ${formatVnd(result.civilLiabilityInsurance)}`
      ),
      value: formatVnd(result.inspectionFee + result.civilLiabilityInsurance),
    },
    {
      step: '08',
      label: tr('Bảo hiểm vật chất thân xe (tùy chọn 1,5%)', 'Optional Physical Hull Insurance (1.5%)'),
      formula: includeHullInsurance
        ? `1,5% × ${formatVnd(result.effectiveCarPrice)}`
        : tr('Không chọn mua (có thể bật nếu vay trả góp)', 'Not included (enable if financing)'),
      value: formatVnd(result.hullInsurance),
      emphasis: includeHullInsurance ? 'normal' : 'subtle',
    },
    {
      step: '09',
      label: tr('Tổng thuế & phí lăn bánh', 'Total Taxes & Registration Fees'),
      formula: tr(
        `Chiếm ${formatVnPercent(result.feeSharePercent, 1)} tổng chi phí lăn bánh`,
        `${formatVnPercent(result.feeSharePercent, 1)} of total on-the-road price`
      ),
      value: formatVnd(result.totalFeesAndTaxes),
      emphasis: 'negative',
    },
    {
      step: tr('KQ', 'RES'),
      label: tr('TỔNG GIÁ LĂN BÁNH Ô TÔ', 'TOTAL ON-THE-ROAD PRICE'),
      formula: `${formatVnd(result.effectiveCarPrice)} + ${formatVnd(result.totalFeesAndTaxes)}`,
      value: formatVnd(result.totalOnRoadPrice),
      emphasis: 'total',
    },
  ];

  const getCopyText = () =>
    [
      tr('KẾT QUẢ TÍNH GIÁ LĂN BÁNH Ô TÔ 2026 (Tính Nhanh VN)', 'VIETNAM 2026 CAR ON-THE-ROAD PRICE (Tính Nhanh VN)'),
      `- ${tr('Loại xe', 'Vehicle')}: ${vehicleLabel} | ${tr('Khu vực', 'Region')}: ${regionLabel}`,
      `- ${tr('Giá niêm yết', 'Listed Price')}: ${formatVnd(result.listedPrice, 'VNĐ')}${
        result.dealerDiscount > 0 ? ` (${tr('Ưu đãi', 'Discount')}: -${formatVnd(result.dealerDiscount, 'VNĐ')})` : ''
      }`,
      `- ${tr('Lệ phí trước bạ', 'Registration Fee')} (${formatVnPercent(result.registrationFeeRate, 1)}): ${formatVnd(result.registrationFee, 'VNĐ')}`,
      `- ${tr('Phí biển số', 'License Plate Fee')}: ${formatVnd(result.licensePlateFee, 'VNĐ')}`,
      `- ${tr('Đường bộ + Đăng kiểm + BH TNDS', 'Road + Inspection + Civil Ins.')}: ${formatVnd(result.roadMaintenanceFee + result.inspectionFee + result.civilLiabilityInsurance, 'VNĐ')}`,
      ...(includeHullInsurance ? [`- ${tr('BH vật chất thân xe (1,5%)', 'Hull Insurance (1.5%)')}: ${formatVnd(result.hullInsurance, 'VNĐ')}`] : []),
      `- ${tr('Tổng thuế & phí', 'Total Fees & Taxes')}: ${formatVnd(result.totalFeesAndTaxes, 'VNĐ')}`,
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
                    { id: 'passenger_under_9', vi: 'Xe con < 9 chỗ', en: 'Passenger <9 Seats' },
                    { id: 'pickup_van', vi: 'Bán tải / Van', en: 'Pickup / Van' },
                    { id: 'battery_ev', vi: 'Xe điện chạy pin', en: 'Battery EV' },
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
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-600 mb-2">
                {tr('Khu vực đăng ký biển số', 'Registration Region')}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-1.5 rounded-lg bg-slate-100 p-1.5 sm:p-1">
                {(
                  [
                    { id: 'hanoi', vi: 'Hà Nội (12%)', en: 'Hanoi (12%)' },
                    { id: 'hcm', vi: 'TP.HCM (10%)', en: 'HCMC (10%)' },
                    { id: 'other', vi: 'Tỉnh khác (10%)', en: 'Provinces (10%)' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setRegion(item.id)}
                    className={`min-h-[44px] min-w-[44px] sm:min-h-[38px] rounded-md px-3.5 py-2.5 sm:px-2.5 sm:py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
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
              label={tr('Giá niêm yết của xe (VNĐ)', 'Official Listed Car Price (VND)')}
              value={listedPrice}
              onChange={setListedPrice}
              presets={LOAN_AMOUNT_PRESETS}
              showPresets
            />

            <VnCurrencyInput
              id="car-dealer-discount"
              label={tr('Ưu đãi giảm giá tiền mặt từ đại lý (tùy chọn)', 'Dealer Cash Discount (Optional)')}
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

            <div className="grid grid-cols-1 gap-3.5 sm:gap-3 sm:grid-cols-2 border-t border-slate-100 pt-5 sm:pt-4">
              {vehicleType === 'battery_ev' && (
                <label className="flex min-h-[52px] items-start gap-3 rounded-lg border border-emerald-200 bg-emerald-50/40 p-4 sm:p-3.5 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={evZeroRegFee}
                    onChange={(e) => setEvZeroRegFee(e.target.checked)}
                    className="mt-0.5 h-5 w-5 accent-emerald-600"
                  />
                  <span>
                    <strong className="block text-slate-900">
                      {tr('Miễn 0% lệ phí trước bạ xe điện', 'Apply 0% Battery EV Reg Fee')}
                    </strong>
                    <span className="text-slate-600">
                      {tr('Bỏ chọn để tính mức phí thông thường', 'Uncheck to apply standard rates')}
                    </span>
                  </span>
                </label>
              )}

              <label className="flex min-h-[52px] items-start gap-3 rounded-lg border border-slate-200 p-4 sm:p-3.5 text-xs cursor-pointer hover:bg-slate-50">
                <input
                  type="checkbox"
                  checked={includeHullInsurance}
                  onChange={(e) => setIncludeHullInsurance(e.target.checked)}
                  className="mt-0.5 h-5 w-5 accent-emerald-600"
                />
                <span>
                  <strong className="block text-slate-900">
                    {tr('Bảo hiểm vật chất thân xe (1,5%)', 'Physical Hull Insurance (1.5%)')}
                  </strong>
                  <span className="text-slate-500">
                    {tr('Khuyến nghị / bắt buộc khi vay trả góp', 'Recommended / required for auto loans')}
                  </span>
                </span>
              </label>
            </div>
          </div>

          {/* Right Result Card */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-5">
              <p className="text-xs font-semibold text-emerald-800">
                {tr(`Tổng giá lăn bánh tại ${regionLabel}`, `Total On-The-Road Price (${regionLabel})`)}
              </p>
              <p className="mt-1 font-mono text-3xl font-extrabold tabular-nums text-slate-900 sm:text-4xl">
                {formatVnd(result.totalOnRoadPrice)}
              </p>
              <p className="mt-2 text-xs text-slate-600 tabular-nums">
                {tr('Giá xe thực tế:', 'Effective Car Price:')}{' '}
                <strong>{formatVnd(result.effectiveCarPrice)}</strong> ·{' '}
                {tr('Tổng thuế phí:', 'Taxes & Fees:')}{' '}
                <strong className="text-rose-700">{formatVnd(result.totalFeesAndTaxes)}</strong>
              </p>

              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-emerald-200/70 pt-4 text-xs">
                <div>
                  <span className="text-slate-600 block">
                    {tr('Lệ phí trước bạ', 'Registration Fee')} ({formatVnPercent(result.registrationFeeRate, 1)})
                  </span>
                  <span className="mt-0.5 block font-mono text-sm font-bold tabular-nums text-slate-900">
                    {formatVnd(result.registrationFee)}
                  </span>
                </div>
                <div>
                  <span className="text-slate-600 block">{tr('Phí biển số', 'License Plate Fee')}</span>
                  <span className="mt-0.5 block font-mono text-sm font-bold tabular-nums text-slate-900">
                    {formatVnd(result.licensePlateFee)}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-600">{tr('Phí đường bộ (1 năm)', 'Road Maintenance (1 yr)')}</span>
                <span className="font-mono font-semibold tabular-nums text-slate-900">
                  {formatVnd(result.roadMaintenanceFee)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">{tr('Phí đăng kiểm', 'Inspection Certificate')}</span>
                <span className="font-mono font-semibold tabular-nums text-slate-900">
                  {formatVnd(result.inspectionFee)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">{tr('BH TNDS bắt buộc (gồm VAT)', 'Civil Liability Ins. (incl. VAT)')}</span>
                <span className="font-mono font-semibold tabular-nums text-slate-900">
                  {formatVnd(result.civilLiabilityInsurance)}
                </span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-2">
                <span className="text-slate-600">{tr('BH vật chất thân xe (1,5%)', 'Physical Hull Ins. (1.5%)')}</span>
                <span className="font-mono font-semibold tabular-nums text-slate-900">
                  {formatVnd(result.hullInsurance)}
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
