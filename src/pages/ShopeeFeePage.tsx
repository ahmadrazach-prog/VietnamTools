import React, { useMemo, useState } from 'react';
import { CalculatorPageLayout } from '../components/CalculatorPageLayout';
import { CalculatorToolbar } from '../components/CalculatorToolbar';
import { StepBreakdownTable, type BreakdownRow } from '../components/StepBreakdownTable';
import { ECOMMERCE_PRICE_PRESETS, VnCurrencyInput } from '../components/VnCurrencyInput';
import { useLanguage } from '../context/LanguageContext';
import { CALCULATOR_BY_SLUG } from '../data/calculatorsRegistry';
import {
  SHOPEE_CATEGORY_PRESETS,
  SHOPEE_FREESHIP_XTRA_PLUS_RATE,
  SHOPEE_INFRASTRUCTURE_FEE,
  SHOPEE_PISHIP_FEE,
  SHOPEE_TRANSACTION_FEE_RATE,
  SHOPEE_VOUCHER_XTRA_CAP,
  SHOPEE_VOUCHER_XTRA_RATE,
  calculateShopee2026,
  solveShopeeTargetPrice,
  type ShopeeShopType,
} from '../utils/calculators/shopee2026';
import { formatVnDecimal, formatVnPercent, formatVnd, parseVnDecimalInput } from '../utils/vnFormat';

type ShopeeMode = 'profit' | 'reverse_price';

const SHOPEE_CAT_EN: Record<string, string> = {
  phone_laptop: 'Phones, Laptops & Tablets',
  electronics: 'Electronics Accessories & Digital',
  home_living: 'Home & Living',
  mom_baby: 'Mom, Baby & Groceries',
  fashion: 'Fashion & Footwear',
  beauty_health: 'Beauty, Cosmetics & Health',
  custom: 'Custom fixed fee %',
};

export function ShopeeFeePage() {
  const { lang, tr } = useLanguage();
  const meta = CALCULATOR_BY_SLUG['/tinh-phi-ban-hang-shopee/'];

  const [mode, setMode] = useState<ShopeeMode>('profit');
  const [sellingPrice, setSellingPrice] = useState<number>(250_000);
  const [shopVoucher, setShopVoucher] = useState<number>(0);
  const [cogs, setCogs] = useState<number>(110_000);
  const [packagingCost, setPackagingCost] = useState<number>(5_000);
  const [shopType, setShopType] = useState<ShopeeShopType>('normal');
  const [categoryId, setCategoryId] = useState<string>('fashion');
  const [fixedFeeRate, setFixedFeeRate] = useState<number>(13.5);
  const [useVoucherXtra, setUseVoucherXtra] = useState<boolean>(true);
  const [usePiShip, setUsePiShip] = useState<boolean>(true);
  const [useFreeshipXtraPlus, setUseFreeshipXtraPlus] = useState<boolean>(false);
  const [withholdTax, setWithholdTax] = useState<boolean>(true);
  const [adsAffiliateRate, setAdsAffiliateRate] = useState<number>(5);
  const [targetMarginPercent, setTargetMarginPercent] = useState<number>(20);

  const handleSelectCategory = (id: string, nextShopType: ShopeeShopType = shopType) => {
    setCategoryId(id);
    const preset = SHOPEE_CATEGORY_PRESETS.find((c) => c.id === id);
    if (preset && id !== 'custom') {
      setFixedFeeRate(nextShopType === 'mall' ? preset.mallRate : preset.normalRate);
    }
  };

  const handleShopTypeChange = (nextType: ShopeeShopType) => {
    setShopType(nextType);
    const preset = SHOPEE_CATEGORY_PRESETS.find((c) => c.id === categoryId);
    if (preset && categoryId !== 'custom') {
      setFixedFeeRate(nextType === 'mall' ? preset.mallRate : preset.normalRate);
    }
  };

  const reverseOutcome = useMemo(() => {
    if (mode !== 'reverse_price') return null;
    return solveShopeeTargetPrice(
      {
        shopVoucher,
        cogs,
        packagingCost,
        shopType,
        fixedFeeRate,
        useVoucherXtra,
        usePiShip,
        useFreeshipXtraPlus,
        withholdTax,
        adsAffiliateRate,
      },
      targetMarginPercent
    );
  }, [
    mode,
    shopVoucher,
    cogs,
    packagingCost,
    shopType,
    fixedFeeRate,
    useVoucherXtra,
    usePiShip,
    useFreeshipXtraPlus,
    withholdTax,
    adsAffiliateRate,
    targetMarginPercent,
  ]);

  const activeResult = useMemo(() => {
    if (mode === 'reverse_price' && reverseOutcome?.result) {
      return reverseOutcome.result;
    }
    return calculateShopee2026({
      sellingPrice,
      shopVoucher,
      cogs,
      packagingCost,
      shopType,
      fixedFeeRate,
      useVoucherXtra,
      usePiShip,
      useFreeshipXtraPlus,
      withholdTax,
      adsAffiliateRate,
    });
  }, [
    mode,
    reverseOutcome,
    sellingPrice,
    shopVoucher,
    cogs,
    packagingCost,
    shopType,
    fixedFeeRate,
    useVoucherXtra,
    usePiShip,
    useFreeshipXtraPlus,
    withholdTax,
    adsAffiliateRate,
  ]);

  const handleLoadSample = () => {
    setMode('profit');
    setSellingPrice(349_000);
    setShopVoucher(15_000);
    setCogs(145_000);
    setPackagingCost(6_000);
    setShopType('normal');
    setCategoryId('fashion');
    setFixedFeeRate(13.5);
    setUseVoucherXtra(true);
    setUsePiShip(true);
    setUseFreeshipXtraPlus(false);
    setWithholdTax(true);
    setAdsAffiliateRate(8);
    setTargetMarginPercent(22);
  };

  const handleReset = () => {
    setSellingPrice(0);
    setShopVoucher(0);
    setCogs(0);
    setPackagingCost(0);
    setAdsAffiliateRate(0);
    setUseVoucherXtra(false);
    setUsePiShip(false);
    setUseFreeshipXtraPlus(false);
    setWithholdTax(true);
  };

  const breakdownRows: BreakdownRow[] = [
    {
      step: '01',
      label:
        mode === 'reverse_price'
          ? tr('Giá bán đề xuất niêm yết', 'Recommended Listing Price')
          : tr('Giá bán sản phẩm', 'Listing Selling Price'),
      formula:
        shopVoucher > 0
          ? tr(
              `Trừ Voucher Shop ${formatVnd(shopVoucher)} → Doanh thu ròng ${formatVnd(activeResult.netRevenue)}`,
              `Less Shop Voucher ${formatVnd(shopVoucher)} → Net revenue ${formatVnd(activeResult.netRevenue)}`
            )
          : tr('Doanh thu tính phí sàn', 'Fee calculation revenue base'),
      value: formatVnd(activeResult.sellingPrice),
    },
    {
      step: '02',
      label: tr(
        `Phí cố định ngành hàng (${formatVnPercent(fixedFeeRate)})`,
        `Category Fixed Fee (${formatVnPercent(fixedFeeRate)})`
      ),
      formula: `${shopType === 'mall' ? 'Shopee Mall' : tr('Shop thường', 'Normal Shop')} · ${tr('Tính trên', 'On')} ${formatVnd(activeResult.netRevenue)}`,
      value: `-${formatVnd(activeResult.fixedFee)}`,
      emphasis: 'negative',
    },
    {
      step: '03',
      label: tr(
        `Phí thanh toán (${formatVnPercent(SHOPEE_TRANSACTION_FEE_RATE, 0)})`,
        `Payment Processing Fee (${formatVnPercent(SHOPEE_TRANSACTION_FEE_RATE, 0)})`
      ),
      formula: `6% × ${formatVnd(activeResult.netRevenue)}`,
      value: `-${formatVnd(activeResult.transactionFee)}`,
      emphasis: 'negative',
    },
    {
      step: '04',
      label: tr('Phí hạ tầng đơn hàng', 'Order Infrastructure Fee'),
      formula: tr(
        `Cố định ${formatVnd(SHOPEE_INFRASTRUCTURE_FEE)}/đơn hàng`,
        `Flat ${formatVnd(SHOPEE_INFRASTRUCTURE_FEE)}/order`
      ),
      value: `-${formatVnd(activeResult.infrastructureFee)}`,
      emphasis: 'negative',
    },
    ...(useVoucherXtra
      ? [
          {
            step: '05',
            label: tr(
              `Phí gói Voucher Xtra (${formatVnPercent(SHOPEE_VOUCHER_XTRA_RATE)})`,
              `Voucher Xtra Program (${formatVnPercent(SHOPEE_VOUCHER_XTRA_RATE)})`
            ),
            formula: tr(
              `5,5% × doanh thu, tối đa ${formatVnd(SHOPEE_VOUCHER_XTRA_CAP)}/sản phẩm`,
              `5.5% of revenue, capped at ${formatVnd(SHOPEE_VOUCHER_XTRA_CAP)}/item`
            ),
            value: `-${formatVnd(activeResult.voucherXtraFee)}`,
            emphasis: 'negative',
          } as BreakdownRow,
        ]
      : []),
    ...(usePiShip
      ? [
          {
            step: '06',
            label: tr('Phí gói PiShip', 'PiShip Program Fee'),
            formula: tr(
              `Cố định ${formatVnd(SHOPEE_PISHIP_FEE)}/đơn hàng`,
              `Flat ${formatVnd(SHOPEE_PISHIP_FEE)}/order`
            ),
            value: `-${formatVnd(activeResult.piShipFee)}`,
            emphasis: 'negative',
          } as BreakdownRow,
        ]
      : []),
    ...(useFreeshipXtraPlus
      ? [
          {
            step: '07',
            label: tr(
              `Phí Freeship Xtra Plus (${formatVnPercent(SHOPEE_FREESHIP_XTRA_PLUS_RATE)})`,
              `Freeship Xtra Plus (${formatVnPercent(SHOPEE_FREESHIP_XTRA_PLUS_RATE)})`
            ),
            formula: `7,85% × ${formatVnd(activeResult.netRevenue)}`,
            value: `-${formatVnd(activeResult.freeshipXtraPlusFee)}`,
            emphasis: 'negative',
          } as BreakdownRow,
        ]
      : []),
    ...(withholdTax
      ? [
          {
            step: '08',
            label: tr('Thuế sàn khấu trừ hộ (1,5%)', 'Platform-Withheld Tax (1.5%)'),
            formula: tr(
              `1% GTGT (${formatVnd(activeResult.gtgtTax)}) + 0,5% TNCN (${formatVnd(activeResult.tncnTax)})`,
              `1% VAT (${formatVnd(activeResult.gtgtTax)}) + 0.5% PIT (${formatVnd(activeResult.tncnTax)})`
            ),
            value: `-${formatVnd(activeResult.taxWithholding)}`,
            emphasis: 'negative',
          } as BreakdownRow,
        ]
      : []),
    {
      step: '09',
      label: tr('Tiền thực nhận về ví Shopee', 'Net Wallet Payout from Shopee'),
      formula: tr(
        `Doanh thu ròng − Tổng phí sàn (${formatVnPercent(activeResult.platformFeePercent)}) − Thuế khấu trừ`,
        `Net Revenue − Platform Fees (${formatVnPercent(activeResult.platformFeePercent)}) − Withheld Tax`
      ),
      value: formatVnd(activeResult.netPayout),
      emphasis: 'subtle',
    },
    {
      step: '10',
      label: tr('Giá nhập hàng + Đóng gói & vận hành', 'Product COGS + Packaging & Operations'),
      formula: tr(
        `Giá nhập ${formatVnd(cogs)} + Đóng gói ${formatVnd(packagingCost)}`,
        `COGS ${formatVnd(cogs)} + Packaging ${formatVnd(packagingCost)}`
      ),
      value: `-${formatVnd(cogs + packagingCost)}`,
      emphasis: 'negative',
    },
    ...(adsAffiliateRate > 0
      ? [
          {
            step: '11',
            label: tr(
              `Chi phí Shopee Ads / Affiliate (${formatVnPercent(adsAffiliateRate)})`,
              `Shopee Ads / Affiliate Spend (${formatVnPercent(adsAffiliateRate)})`
            ),
            formula: `${formatVnPercent(adsAffiliateRate)} × ${formatVnd(activeResult.netRevenue)}`,
            value: `-${formatVnd(activeResult.adsAffiliateCost)}`,
            emphasis: 'negative',
          } as BreakdownRow,
        ]
      : []),
    {
      step: 'KQ',
      label: tr('Lợi nhuận ròng thực tế / đơn', 'Net Profit per Order'),
      formula: tr(
        `Biên lợi nhuận ròng: ${formatVnPercent(activeResult.profitMargin)} · Break-even ROAS: ${activeResult.breakEvenRoas ? formatVnDecimal(activeResult.breakEvenRoas, 2) : 'Âm trước Ads'}`,
        `Net Margin: ${formatVnPercent(activeResult.profitMargin)} · Break-even ROAS: ${activeResult.breakEvenRoas ? `${formatVnDecimal(activeResult.breakEvenRoas, 2)}x` : 'Negative before Ads'}`
      ),
      value: formatVnd(activeResult.netProfit),
      emphasis: activeResult.netProfit >= 0 ? 'total' : 'negative',
    },
  ];

  const getCopyText = () =>
    lang === 'en'
      ? [
          'SHOPEE VIETNAM 2026 FEE & PROFIT RESULT (Tính Nhanh VN)',
          `- Selling Price: ${formatVnd(activeResult.sellingPrice, 'VNĐ')} (Net Revenue: ${formatVnd(activeResult.netRevenue, 'VNĐ')})`,
          `- Total Shopee Platform Fees: ${formatVnd(activeResult.totalPlatformFee, 'VNĐ')} (${formatVnPercent(activeResult.platformFeePercent)})`,
          `- Withheld Tax (1.5%): ${formatVnd(activeResult.taxWithholding, 'VNĐ')}`,
          `- Net Wallet Payout: ${formatVnd(activeResult.netPayout, 'VNĐ')}`,
          `- COGS + Packaging + Ads: ${formatVnd(activeResult.totalProductAndOpsCost, 'VNĐ')}`,
          `- Net Profit: ${formatVnd(activeResult.netProfit, 'VNĐ')} (Margin: ${formatVnPercent(activeResult.profitMargin)})`,
          `- Break-even ROAS: ${activeResult.breakEvenRoas ? `${formatVnDecimal(activeResult.breakEvenRoas, 2)}x` : 'N/A (loss before Ads)'}`,
        ].join('\n')
      : [
          'KẾT QUẢ TÍNH PHÍ BÁN HÀNG SHOPEE 2026 (Tính Nhanh VN)',
          `- Giá bán: ${formatVnd(activeResult.sellingPrice, 'VNĐ')} (Doanh thu sau Voucher Shop: ${formatVnd(activeResult.netRevenue, 'VNĐ')})`,
          `- Tổng phí sàn Shopee: ${formatVnd(activeResult.totalPlatformFee, 'VNĐ')} (${formatVnPercent(activeResult.platformFeePercent)})`,
          `- Thuế sàn khấu trừ (1,5%): ${formatVnd(activeResult.taxWithholding, 'VNĐ')}`,
          `- Tiền thực nhận về ví: ${formatVnd(activeResult.netPayout, 'VNĐ')}`,
          `- Giá vốn + Đóng gói + Ads: ${formatVnd(activeResult.totalProductAndOpsCost, 'VNĐ')}`,
          `- Lợi nhuận ròng: ${formatVnd(activeResult.netProfit, 'VNĐ')} (Biên lãi: ${formatVnPercent(activeResult.profitMargin)})`,
          `- Break-even ROAS (hòa vốn Ads): ${activeResult.breakEvenRoas ? formatVnDecimal(activeResult.breakEvenRoas, 2) : 'Không khả thi (lỗ trước Ads)'}`,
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
            {/* Mode Switch */}
            <div className="grid grid-cols-2 gap-1.5 sm:gap-1 rounded-lg bg-slate-100 p-1.5 sm:p-1">
              <button
                type="button"
                onClick={() => setMode('profit')}
                className={`min-h-[44px] min-w-[44px] rounded-md px-3.5 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap ${
                  mode === 'profit'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tr('Tính phí & Lợi nhuận', 'Fee & Profit Mode')}
              </button>
              <button
                type="button"
                onClick={() => setMode('reverse_price')}
                className={`min-h-[44px] min-w-[44px] rounded-md px-3.5 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap ${
                  mode === 'reverse_price'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tr('Tính giá bán đề xuất', 'Recommended Price')}
              </button>
            </div>

            {mode === 'profit' ? (
              <VnCurrencyInput
                id="shopee-price"
                label={tr('Giá bán niêm yết trên Shopee', 'Shopee Listing Selling Price')}
                value={sellingPrice}
                onChange={setSellingPrice}
                presets={ECOMMERCE_PRICE_PRESETS}
                showPresets
              />
            ) : (
              <div>
                <label
                  htmlFor="shopee-target-margin"
                  className="block text-sm font-medium text-slate-800"
                >
                  {tr(
                    'Biên lợi nhuận ròng mục tiêu (% trên doanh thu)',
                    'Target Net Profit Margin (% of revenue)'
                  )}
                </label>
                <div className="mt-2 sm:mt-1.5 flex items-center gap-3">
                  <input
                    id="shopee-target-margin"
                    type="range"
                    min={5}
                    max={55}
                    step={1}
                    value={targetMarginPercent}
                    onChange={(e) => setTargetMarginPercent(Number(e.target.value))}
                    className="min-h-[44px] my-1.5 sm:my-1 w-full accent-emerald-600"
                  />
                  <span className="w-16 text-right font-mono text-base font-bold tabular-nums text-emerald-700">
                    {targetMarginPercent}%
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  {tr(
                    'Hệ thống tự động giải ngược giá bán tối ưu (đã tính trần Voucher Xtra 50.000 ₫ và phí cố định 3.000 ₫).',
                    'Automatically solves optimal listing price accounting for the 50,000 VND Voucher Xtra cap and 3,000 VND order fee.'
                  )}
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 gap-5 sm:gap-4 sm:grid-cols-3">
              <VnCurrencyInput
                id="shopee-cogs"
                label={tr('Giá nhập hàng (COGS)', 'Product Cost (COGS)')}
                value={cogs}
                onChange={setCogs}
              />
              <VnCurrencyInput
                id="shopee-packaging"
                label={tr('Đóng gói & vận hành', 'Packaging & Ops')}
                value={packagingCost}
                onChange={setPackagingCost}
              />
              <VnCurrencyInput
                id="shopee-voucher"
                label={tr('Voucher của Shop', 'Shop Voucher')}
                value={shopVoucher}
                onChange={setShopVoucher}
              />
            </div>

            {/* Shop Type & Category Fixed Fee */}
            <div className="grid grid-cols-1 gap-5 sm:gap-4 sm:grid-cols-12 border-t border-slate-100 pt-5 sm:pt-4">
              <div className="sm:col-span-4">
                <span className="block text-sm font-medium text-slate-800 mb-2 sm:mb-1.5">
                  {tr('Loại gian hàng', 'Shop Type')}
                </span>
                <div className="grid grid-cols-2 gap-1.5 sm:gap-1 rounded-lg bg-slate-100 p-1.5 sm:p-1">
                  <button
                    type="button"
                    onClick={() => handleShopTypeChange('normal')}
                    className={`min-h-[44px] min-w-[44px] sm:min-h-[38px] rounded-md py-2 sm:py-1.5 text-xs font-semibold transition-colors ${
                      shopType === 'normal'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600'
                    }`}
                  >
                    {tr('Shop thường', 'Normal')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleShopTypeChange('mall')}
                    className={`min-h-[44px] min-w-[44px] sm:min-h-[38px] rounded-md py-2 sm:py-1.5 text-xs font-semibold transition-colors ${
                      shopType === 'mall'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600'
                    }`}
                  >
                    Shopee Mall
                  </button>
                </div>
              </div>

              <div className="sm:col-span-5">
                <label htmlFor="shopee-cat" className="block text-sm font-medium text-slate-800">
                  {tr('Ngành hàng (Phí cố định)', 'Category (Fixed Fee)')}
                </label>
                <select
                  id="shopee-cat"
                  value={categoryId}
                  onChange={(e) => handleSelectCategory(e.target.value)}
                  className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 text-xs font-medium text-slate-900 focus:border-blue-600 focus:outline-none"
                >
                  {SHOPEE_CATEGORY_PRESETS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {lang === 'en' ? SHOPEE_CAT_EN[c.id] : c.label} (
                      {shopType === 'mall' ? c.mallRate : c.normalRate}%)
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-3">
                <label htmlFor="shopee-fixed-pct" className="block text-sm font-medium text-slate-800">
                  {tr('Phí cố định (%)', 'Fixed Fee (%)')}
                </label>
                <input
                  id="shopee-fixed-pct"
                  type="text"
                  inputMode="decimal"
                  enterKeyHint="done"
                  value={formatVnDecimal(fixedFeeRate, 2, true)}
                  onChange={(e) => {
                    setCategoryId('custom');
                    setFixedFeeRate(Math.max(0, Math.min(40, parseVnDecimalInput(e.target.value))));
                  }}
                  className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 font-mono text-sm font-semibold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              </div>
            </div>

            {/* Optional Fee Programs & Ads */}
            <div className="space-y-4 sm:space-y-3 border-t border-slate-100 pt-5 sm:pt-4">
              <span className="block text-sm font-medium text-slate-800">
                {tr('Gói dịch vụ sàn, Thuế khấu trừ & Quảng cáo', 'Platform Programs, Tax Withholding & Ads')}
              </span>
              <div className="grid grid-cols-1 gap-3.5 sm:gap-2.5 sm:grid-cols-2">
                <label className="flex min-h-[52px] items-start gap-3 rounded-lg border border-slate-200 p-4 sm:p-3.5 text-xs cursor-pointer hover:bg-slate-50">
                  <input
                    type="checkbox"
                    checked={useVoucherXtra}
                    onChange={(e) => setUseVoucherXtra(e.target.checked)}
                    className="mt-0.5 h-5 w-5 shrink-0 accent-emerald-600"
                  />
                  <span>
                    <strong className="block text-slate-900">Voucher Xtra (5,5%)</strong>
                    <span className="text-slate-500">
                      {tr('Tối đa 50.000 ₫/sản phẩm', 'Capped at 50,000 VND/item')}
                    </span>
                  </span>
                </label>

                <label className="flex min-h-[52px] items-start gap-3 rounded-lg border border-slate-200 p-4 sm:p-3.5 text-xs cursor-pointer hover:bg-slate-50">
                  <input
                    type="checkbox"
                    checked={usePiShip}
                    onChange={(e) => setUsePiShip(e.target.checked)}
                    className="mt-0.5 h-5 w-5 shrink-0 accent-emerald-600"
                  />
                  <span>
                    <strong className="block text-slate-900">
                      {tr('Gói PiShip (2.700 ₫/đơn)', 'PiShip Program (2,700 VND/order)')}
                    </strong>
                    <span className="text-slate-500">
                      {tr('Hỗ trợ đồng giá vận chuyển', 'Flat-rate shipping support')}
                    </span>
                  </span>
                </label>

                <label className="flex min-h-[52px] items-start gap-3 rounded-lg border border-slate-200 p-4 sm:p-3.5 text-xs cursor-pointer hover:bg-slate-50">
                  <input
                    type="checkbox"
                    checked={useFreeshipXtraPlus}
                    onChange={(e) => setUseFreeshipXtraPlus(e.target.checked)}
                    className="mt-0.5 h-5 w-5 shrink-0 accent-emerald-600"
                  />
                  <span>
                    <strong className="block text-slate-900">Freeship Xtra Plus (7,85%)</strong>
                    <span className="text-slate-500">
                      {tr('Áp dụng trên doanh thu đơn', 'Charged on net order revenue')}
                    </span>
                  </span>
                </label>

                <label className="flex min-h-[52px] items-start gap-3 rounded-lg border border-slate-200 p-4 sm:p-3.5 text-xs cursor-pointer hover:bg-slate-50">
                  <input
                    type="checkbox"
                    checked={withholdTax}
                    onChange={(e) => setWithholdTax(e.target.checked)}
                    className="mt-0.5 h-5 w-5 shrink-0 accent-emerald-600"
                  />
                  <span>
                    <strong className="block text-slate-900">
                      {tr('Khấu trừ thuế hộ/cá nhân (1,5%)', 'Seller Tax Withholding (1.5%)')}
                    </strong>
                    <span className="text-slate-500">
                      {tr('1% GTGT + 0,5% TNCN', '1% VAT + 0.5% PIT')}
                    </span>
                  </span>
                </label>
              </div>

              <div className="pt-1.5">
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="shopee-ads" className="font-medium text-slate-800">
                    {tr('Ngân sách Shopee Ads / Affiliate (% doanh thu)', 'Shopee Ads / Affiliate Budget (% of revenue)')}
                  </label>
                  <span className="font-mono font-bold tabular-nums text-blue-700">
                    {formatVnPercent(adsAffiliateRate)}
                  </span>
                </div>
                <input
                  id="shopee-ads"
                  type="range"
                  min={0}
                  max={35}
                  step={0.5}
                  value={adsAffiliateRate}
                  onChange={(e) => setAdsAffiliateRate(Number(e.target.value))}
                  className="min-h-[44px] my-1.5 sm:my-1 w-full accent-blue-600"
                />
              </div>
            </div>
          </div>

          {/* Right Result Card */}
          <div className="lg:col-span-5 space-y-4">
            {mode === 'reverse_price' && reverseOutcome?.impossibleReason ? (
              <div className="rounded-xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-800">
                <p className="font-bold">
                  {tr('Không thể tìm giá bán phù hợp', 'Cannot solve a feasible selling price')}
                </p>
                <p className="mt-1 text-xs leading-relaxed">
                  {lang === 'en'
                    ? 'Combined platform fees, tax, ads, and target margin exceed 100% of revenue. Reduce ads or target margin.'
                    : reverseOutcome.impossibleReason}
                </p>
              </div>
            ) : (
              <div
                className={`rounded-xl border p-5 ${
                  activeResult.netProfit >= 0
                    ? 'border-emerald-200 bg-emerald-50/50'
                    : 'border-rose-200 bg-rose-50/60'
                }`}
              >
                <p className="text-xs font-semibold text-slate-700">
                  {mode === 'reverse_price'
                    ? tr(
                        `Giá bán đề xuất để đạt biên lãi ≥ ${targetMarginPercent}%`,
                        `Recommended Price for ≥ ${targetMarginPercent}% Net Margin`
                      )
                    : tr('Lợi nhuận ròng thực nhận mỗi đơn', 'Net Profit per Order')}
                </p>
                <p
                  className={`mt-1 font-mono text-3xl font-extrabold tabular-nums sm:text-4xl ${
                    mode === 'reverse_price'
                      ? 'text-blue-700'
                      : activeResult.netProfit >= 0
                        ? 'text-slate-900'
                        : 'text-rose-700'
                  }`}
                >
                  {formatVnd(
                    mode === 'reverse_price'
                      ? (reverseOutcome?.recommendedPrice ?? activeResult.sellingPrice)
                      : activeResult.netProfit
                  )}
                </p>
                <p className="mt-2 text-xs text-slate-600 tabular-nums">
                  {tr('Biên lợi nhuận ròng', 'Net margin')}:{' '}
                  <strong className={activeResult.netProfit >= 0 ? 'text-emerald-700' : 'text-rose-700'}>
                    {formatVnPercent(activeResult.profitMargin)}
                  </strong>{' '}
                  · {tr('ROI trên vốn nhập', 'ROI on COGS')}:{' '}
                  <strong>{formatVnPercent(activeResult.roiOnCogs, 1)}</strong>
                </p>

                <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-200/80 pt-4 text-xs">
                  <div>
                    <span className="text-slate-600 block">
                      {tr('Tiền thực nhận về ví', 'Net Wallet Payout')}
                    </span>
                    <span className="mt-0.5 block font-mono text-sm font-bold tabular-nums text-slate-900">
                      {formatVnd(activeResult.netPayout)}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-600 block">Break-even ROAS</span>
                    <span className="mt-0.5 block font-mono text-sm font-bold tabular-nums text-blue-700">
                      {activeResult.breakEvenRoas
                        ? `${formatVnDecimal(activeResult.breakEvenRoas, 2)}x`
                        : tr('Lỗ trước Ads', 'Loss before Ads')}
                    </span>
                  </div>
                </div>
              </div>
            )}

            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-5">
              <h2 className="text-sm font-bold text-slate-900">
                {tr('Cơ cấu chi phí trên 1 đơn hàng', 'Per-Order Cost Breakdown')}
              </h2>
              <dl className="mt-3 space-y-2 text-xs">
                <div className="flex justify-between">
                  <dt className="text-slate-600">
                    {tr('Tổng phí sàn Shopee', 'Total Shopee Platform Fees')} (
                    {formatVnPercent(activeResult.platformFeePercent)})
                  </dt>
                  <dd className="font-mono font-semibold tabular-nums text-rose-700">
                    {formatVnd(activeResult.totalPlatformFee)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-600">
                    {tr('Thuế khấu trừ hộ (1,5%)', 'Withheld Tax (1.5%)')}
                  </dt>
                  <dd className="font-mono font-medium tabular-nums text-slate-800">
                    {formatVnd(activeResult.taxWithholding)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-600">
                    {tr('Chi phí Ads / Affiliate', 'Ads / Affiliate Spend')}
                  </dt>
                  <dd className="font-mono font-medium tabular-nums text-slate-800">
                    {formatVnd(activeResult.adsAffiliateCost)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-600">{tr('Giá vốn + Đóng gói', 'COGS + Packaging')}</dt>
                  <dd className="font-mono font-medium tabular-nums text-slate-800">
                    {formatVnd(cogs + packagingCost)}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-2 text-sm font-bold text-slate-900">
                  <dt>{tr('Lợi nhuận ròng / đơn', 'Net Profit / Order')}</dt>
                  <dd
                    className={`font-mono tabular-nums ${
                      activeResult.netProfit >= 0 ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {formatVnd(activeResult.netProfit)}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>

      <StepBreakdownTable
        subtitle={tr(
          'Bao gồm phí cố định ngành hàng, phí thanh toán 6%, hạ tầng 3.000 ₫/đơn và các gói dịch vụ đang bật',
          'Includes category fixed fee, 6% payment fee, 3,000 VND infrastructure fee, and selected seller add-ons'
        )}
        rows={breakdownRows}
      />
    </CalculatorPageLayout>
  );
}
