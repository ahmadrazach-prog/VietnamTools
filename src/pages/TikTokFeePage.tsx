import React, { useMemo, useState } from 'react';
import { CalculatorPageLayout } from '../components/CalculatorPageLayout';
import { CalculatorToolbar } from '../components/CalculatorToolbar';
import { StepBreakdownTable, type BreakdownRow } from '../components/StepBreakdownTable';
import { ECOMMERCE_PRICE_PRESETS, VnCurrencyInput } from '../components/VnCurrencyInput';
import { useLanguage } from '../context/LanguageContext';
import { CALCULATOR_BY_SLUG } from '../data/calculatorsRegistry';
import {
  TIKTOK_CATEGORY_PRESETS,
  TIKTOK_ORDER_PROCESSING_FEE,
  TIKTOK_TRANSACTION_FEE_RATE,
  calculateTikTok2026,
  type TikTokShopType,
} from '../utils/calculators/tiktok2026';
import { formatVnDecimal, formatVnPercent, formatVnd, parseVnDecimalInput } from '../utils/vnFormat';

const TIKTOK_CAT_EN: Record<string, string> = {
  electronics: 'Phones & Electronics',
  home_living: 'Home & Living',
  food_fmcg: 'Food, Beverages & FMCG',
  fashion: 'Fashion, Accessories & Footwear',
  beauty_health: 'Beauty, Cosmetics & Personal Care',
  custom: 'Custom platform commission %',
};

export function TikTokFeePage() {
  const { lang, tr } = useLanguage();
  const meta = CALCULATOR_BY_SLUG['/tinh-phi-san-tiktok-shop/'];

  const [sellingPrice, setSellingPrice] = useState<number>(299_000);
  const [shopDiscount, setShopDiscount] = useState<number>(0);
  const [tiktokVoucher, setTiktokVoucher] = useState<number>(20_000);
  const [cogs, setCogs] = useState<number>(115_000);
  const [packagingCost, setPackagingCost] = useState<number>(6_000);
  const [shopType, setShopType] = useState<TikTokShopType>('normal');
  const [categoryId, setCategoryId] = useState<string>('fashion');
  const [commissionRate, setCommissionRate] = useState<number>(9.0);
  const [affiliateRate, setAffiliateRate] = useState<number>(10.0);
  const [returnRate, setReturnRate] = useState<number>(8.0);
  const [adsRate, setAdsRate] = useState<number>(5.0);
  const [withholdTax, setWithholdTax] = useState<boolean>(true);

  const result = useMemo(
    () =>
      calculateTikTok2026({
        sellingPrice,
        shopDiscount,
        tiktokVoucher,
        cogs,
        packagingCost,
        shopType,
        commissionRate,
        affiliateRate,
        returnRate,
        withholdTax,
        adsRate,
      }),
    [
      sellingPrice,
      shopDiscount,
      tiktokVoucher,
      cogs,
      packagingCost,
      shopType,
      commissionRate,
      affiliateRate,
      returnRate,
      withholdTax,
      adsRate,
    ]
  );

  const handleCategoryChange = (id: string, nextShopType: TikTokShopType = shopType) => {
    setCategoryId(id);
    const preset = TIKTOK_CATEGORY_PRESETS.find((c) => c.id === id);
    if (preset && id !== 'custom') {
      setCommissionRate(nextShopType === 'mall' ? preset.mallRate : preset.normalRate);
    }
  };

  const handleShopTypeChange = (nextType: TikTokShopType) => {
    setShopType(nextType);
    const preset = TIKTOK_CATEGORY_PRESETS.find((c) => c.id === categoryId);
    if (preset && categoryId !== 'custom') {
      setCommissionRate(nextType === 'mall' ? preset.mallRate : preset.normalRate);
    }
  };

  const handleLoadSample = () => {
    setSellingPrice(399_000);
    setShopDiscount(20_000);
    setTiktokVoucher(30_000);
    setCogs(140_000);
    setPackagingCost(7_000);
    setShopType('mall');
    setCategoryId('beauty_health');
    setCommissionRate(12.5);
    setAffiliateRate(10);
    setReturnRate(7);
    setAdsRate(8);
    setWithholdTax(true);
  };

  const handleReset = () => {
    setSellingPrice(0);
    setShopDiscount(0);
    setTiktokVoucher(0);
    setCogs(0);
    setPackagingCost(0);
    setAffiliateRate(0);
    setReturnRate(0);
    setAdsRate(0);
    setWithholdTax(true);
  };

  const breakdownRows: BreakdownRow[] = [
    {
      step: '01',
      label: tr('Doanh thu ghi nhận của Shop', 'Recognized Seller Revenue'),
      formula: tr(
        `Giá bán ${formatVnd(result.sellingPrice)} − Giảm giá Shop ${formatVnd(result.shopDiscount)} (Voucher sàn ${formatVnd(result.tiktokVoucher)} do TikTok trợ giá)`,
        `Listing ${formatVnd(result.sellingPrice)} − Shop Discount ${formatVnd(result.shopDiscount)} (TikTok voucher ${formatVnd(result.tiktokVoucher)} is platform-funded)`
      ),
      value: formatVnd(result.sellerRevenue),
    },
    {
      step: '02',
      label: tr(
        `Phí hoa hồng sàn (${formatVnPercent(commissionRate)})`,
        `Platform Commission (${formatVnPercent(commissionRate)})`
      ),
      formula: `${shopType === 'mall' ? 'TikTok Shop Mall' : tr('Shop thường', 'Normal Shop')} × ${formatVnd(result.sellerRevenue)}`,
      value: `-${formatVnd(result.commissionFee)}`,
      emphasis: 'negative',
    },
    {
      step: '03',
      label: tr(
        `Phí giao dịch (${formatVnPercent(TIKTOK_TRANSACTION_FEE_RATE, 0)})`,
        `Transaction Fee (${formatVnPercent(TIKTOK_TRANSACTION_FEE_RATE, 0)})`
      ),
      formula: tr(
        `6% × Tiền khách thanh toán (${formatVnd(result.buyerPayment)})`,
        `6% × Buyer checkout amount (${formatVnd(result.buyerPayment)})`
      ),
      value: `-${formatVnd(result.transactionFee)}`,
      emphasis: 'negative',
    },
    {
      step: '04',
      label: tr('Phí xử lý đơn hàng', 'Order Processing Fee'),
      formula: tr(
        `Cố định ${formatVnd(TIKTOK_ORDER_PROCESSING_FEE)}/đơn hàng`,
        `Flat ${formatVnd(TIKTOK_ORDER_PROCESSING_FEE)}/order`
      ),
      value: `-${formatVnd(result.orderProcessingFee)}`,
      emphasis: 'negative',
    },
    {
      step: '05',
      label: tr(
        `Hoa hồng Creator Affiliate (${formatVnPercent(affiliateRate)})`,
        `Creator Affiliate Commission (${formatVnPercent(affiliateRate)})`
      ),
      formula: `${formatVnPercent(affiliateRate)} × ${formatVnd(result.sellerRevenue)}`,
      value: result.affiliateFee > 0 ? `-${formatVnd(result.affiliateFee)}` : '0 ₫',
      emphasis: result.affiliateFee > 0 ? 'negative' : 'normal',
    },
    ...(withholdTax
      ? [
          {
            step: '06',
            label: tr('Thuế khấu trừ hộ cá nhân/hộ KD (1,5%)', 'Seller Tax Withholding (1.5%)'),
            formula: tr(
              `1% GTGT (${formatVnd(result.gtgtTax)}) + 0,5% TNCN (${formatVnd(result.tncnTax)})`,
              `1% VAT (${formatVnd(result.gtgtTax)}) + 0.5% PIT (${formatVnd(result.tncnTax)})`
            ),
            value: `-${formatVnd(result.taxWithholding)}`,
            emphasis: 'negative',
          } as BreakdownRow,
        ]
      : []),
    {
      step: '07',
      label: tr('Tiền thực nhận về ví (mỗi đơn giao thành công)', 'Net Payout per Delivered Order'),
      formula: tr(
        'Doanh thu Shop − Tổng phí sàn − Hoa hồng Affiliate − Thuế khấu trừ',
        'Seller Revenue − Platform Fees − Affiliate − Tax Withholding'
      ),
      value: formatVnd(result.netPayoutPerOrder),
      emphasis: 'subtle',
    },
    {
      step: '08',
      label: tr('Giá nhập + Đóng gói + Quảng cáo TikTok Ads', 'COGS + Packaging + TikTok Ads'),
      formula: tr(
        `Giá nhập ${formatVnd(cogs)} + Đóng gói ${formatVnd(packagingCost)} + Ads ${formatVnd(result.adsCost)}`,
        `COGS ${formatVnd(cogs)} + Packaging ${formatVnd(packagingCost)} + Ads ${formatVnd(result.adsCost)}`
      ),
      value: `-${formatVnd(cogs + packagingCost + result.adsCost)}`,
      emphasis: 'negative',
    },
    {
      step: '09',
      label: tr('Lợi nhuận ròng trên 1 đơn giao thành công', 'Net Profit per Successful Order'),
      formula: tr('Chưa tính tỷ lệ hoàn/hủy đơn', 'Before accounting for returns'),
      value: formatVnd(result.netProfitPerSuccessOrder),
      emphasis: result.netProfitPerSuccessOrder >= 0 ? 'positive' : 'negative',
    },
    {
      step: 'KQ',
      label: tr(
        `Lợi nhuận kỳ vọng sau tỷ lệ hoàn ${formatVnPercent(returnRate)}`,
        `Return-Adjusted Expected Profit (${formatVnPercent(returnRate)} returns)`
      ),
      formula: tr(
        `(${formatVnPercent(100 - returnRate)} × lãi đơn thành công) − (${formatVnPercent(returnRate)} × tổn thất đơn hoàn ${formatVnd(result.returnLossPerReturnedOrder)})`,
        `(${formatVnPercent(100 - returnRate)} × delivered profit) − (${formatVnPercent(returnRate)} × sunk return cost ${formatVnd(result.returnLossPerReturnedOrder)})`
      ),
      value: formatVnd(result.adjustedNetProfitPerOrder),
      emphasis: result.adjustedNetProfitPerOrder >= 0 ? 'total' : 'negative',
    },
  ];

  const getCopyText = () =>
    lang === 'en'
      ? [
          'TIKTOK SHOP VIETNAM 2026 FEE & PROFIT RESULT (Tính Nhanh VN)',
          `- Seller Revenue: ${formatVnd(result.sellerRevenue, 'VNĐ')} (Buyer pays: ${formatVnd(result.buyerPayment, 'VNĐ')})`,
          `- Total Platform Fees (Commission + 6% + 3,000 VND): ${formatVnd(result.totalPlatformFee, 'VNĐ')}`,
          `- Creator Affiliate (${formatVnPercent(affiliateRate)}): ${formatVnd(result.affiliateFee, 'VNĐ')}`,
          `- Withheld Tax (1.5%): ${formatVnd(result.taxWithholding, 'VNĐ')}`,
          `- Net Payout / Delivered Order: ${formatVnd(result.netPayoutPerOrder, 'VNĐ')}`,
          `- Delivered Net Profit: ${formatVnd(result.netProfitPerSuccessOrder, 'VNĐ')}`,
          `- Return-Adjusted Profit (${formatVnPercent(returnRate)} returns): ${formatVnd(result.adjustedNetProfitPerOrder, 'VNĐ')} (Margin: ${formatVnPercent(result.adjustedProfitMargin)})`,
          `- Return-Adjusted Break-even ROAS: ${result.adjustedBreakEvenRoas ? `${formatVnDecimal(result.adjustedBreakEvenRoas, 2)}x` : 'N/A'}`,
        ].join('\n')
      : [
          'KẾT QUẢ TÍNH PHÍ SÀN TIKTOK SHOP 2026 (Tính Nhanh VN)',
          `- Doanh thu Shop: ${formatVnd(result.sellerRevenue, 'VNĐ')} (Khách trả: ${formatVnd(result.buyerPayment, 'VNĐ')})`,
          `- Tổng phí sàn (Hoa hồng + Giao dịch 6% + Xử lý 3.000₫): ${formatVnd(result.totalPlatformFee, 'VNĐ')}`,
          `- Hoa hồng Affiliate (${formatVnPercent(affiliateRate)}): ${formatVnd(result.affiliateFee, 'VNĐ')}`,
          `- Thuế khấu trừ (1,5%): ${formatVnd(result.taxWithholding, 'VNĐ')}`,
          `- Tiền thực nhận / đơn thành công: ${formatVnd(result.netPayoutPerOrder, 'VNĐ')}`,
          `- Lợi nhuận ròng (đơn thành công): ${formatVnd(result.netProfitPerSuccessOrder, 'VNĐ')}`,
          `- Lợi nhuận kỳ vọng sau ${formatVnPercent(returnRate)} hoàn: ${formatVnd(result.adjustedNetProfitPerOrder, 'VNĐ')} (Biên: ${formatVnPercent(result.adjustedProfitMargin)})`,
          `- Break-even ROAS (đã tính hoàn): ${result.adjustedBreakEvenRoas ? `${formatVnDecimal(result.adjustedBreakEvenRoas, 2)}x` : 'Không khả thi'}`,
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
              id="tiktok-price"
              label={tr('Giá bán niêm yết trên TikTok Shop', 'TikTok Shop Listing Price')}
              value={sellingPrice}
              onChange={setSellingPrice}
              presets={ECOMMERCE_PRICE_PRESETS}
              showPresets
            />

            <div className="grid grid-cols-1 gap-5 sm:gap-4 sm:grid-cols-2">
              <VnCurrencyInput
                id="tiktok-shop-discount"
                label={tr('Giảm giá / Voucher của Shop', 'Shop Discount / Voucher')}
                value={shopDiscount}
                onChange={setShopDiscount}
              />
              <VnCurrencyInput
                id="tiktok-platform-voucher"
                label={tr('Voucher sàn TikTok trợ giá', 'TikTok Platform Voucher')}
                value={tiktokVoucher}
                onChange={setTiktokVoucher}
                helperText={tr(
                  'TikTok tài trợ, giảm tiền khách trả nhưng không trừ doanh thu Shop',
                  'Subsidized by TikTok — lowers buyer checkout without reducing seller revenue'
                )}
              />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:gap-4 sm:grid-cols-2">
              <VnCurrencyInput
                id="tiktok-cogs"
                label={tr('Giá nhập hàng (COGS)', 'Product Cost (COGS)')}
                value={cogs}
                onChange={setCogs}
              />
              <VnCurrencyInput
                id="tiktok-packaging"
                label={tr('Chi phí đóng gói & xử lý', 'Packaging & Fulfillment')}
                value={packagingCost}
                onChange={setPackagingCost}
              />
            </div>

            {/* Shop Type & Category Commission */}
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
                    Shop Mall
                  </button>
                </div>
              </div>

              <div className="sm:col-span-5">
                <label htmlFor="tiktok-cat" className="block text-sm font-medium text-slate-800">
                  {tr('Ngành hàng (Hoa hồng sàn)', 'Category Commission')}
                </label>
                <select
                  id="tiktok-cat"
                  value={categoryId}
                  onChange={(e) => handleCategoryChange(e.target.value)}
                  className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 text-xs font-medium text-slate-900 focus:border-blue-600 focus:outline-none"
                >
                  {TIKTOK_CATEGORY_PRESETS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {lang === 'en' ? TIKTOK_CAT_EN[c.id] : c.label} (
                      {shopType === 'mall' ? c.mallRate : c.normalRate}%)
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-3">
                <label htmlFor="tiktok-comm-pct" className="block text-sm font-medium text-slate-800">
                  {tr('Hoa hồng (%)', 'Comm. (%)')}
                </label>
                <input
                  id="tiktok-comm-pct"
                  type="text"
                  inputMode="decimal"
                  enterKeyHint="done"
                  value={formatVnDecimal(commissionRate, 2, true)}
                  onChange={(e) => {
                    setCategoryId('custom');
                    setCommissionRate(Math.max(0, Math.min(40, parseVnDecimalInput(e.target.value))));
                  }}
                  className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 font-mono text-sm font-semibold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              </div>
            </div>

            {/* Affiliate, Return Rate, Ads & Tax */}
            <div className="space-y-5 sm:space-y-4 border-t border-slate-100 pt-5 sm:pt-4">
              <div className="grid grid-cols-1 gap-5 sm:gap-4 sm:grid-cols-3">
                <div>
                  <div className="flex justify-between text-xs font-medium text-slate-800">
                    <label htmlFor="tiktok-aff">Creator Affiliate</label>
                    <span className="font-mono font-bold text-blue-700">
                      {formatVnPercent(affiliateRate)}
                    </span>
                  </div>
                  <input
                    id="tiktok-aff"
                    type="range"
                    min={0}
                    max={30}
                    step={0.5}
                    value={affiliateRate}
                    onChange={(e) => setAffiliateRate(Number(e.target.value))}
                    className="min-h-[44px] my-1.5 sm:my-1 w-full accent-blue-600"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium text-slate-800">
                    <label htmlFor="tiktok-return">{tr('Tỷ lệ hoàn/hủy', 'Return Rate')}</label>
                    <span className="font-mono font-bold text-amber-700">
                      {formatVnPercent(returnRate)}
                    </span>
                  </div>
                  <input
                    id="tiktok-return"
                    type="range"
                    min={0}
                    max={40}
                    step={1}
                    value={returnRate}
                    onChange={(e) => setReturnRate(Number(e.target.value))}
                    className="min-h-[44px] my-1.5 sm:my-1 w-full accent-amber-600"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium text-slate-800">
                    <label htmlFor="tiktok-ads">TikTok Ads (%)</label>
                    <span className="font-mono font-bold text-slate-800">
                      {formatVnPercent(adsRate)}
                    </span>
                  </div>
                  <input
                    id="tiktok-ads"
                    type="range"
                    min={0}
                    max={35}
                    step={0.5}
                    value={adsRate}
                    onChange={(e) => setAdsRate(Number(e.target.value))}
                    className="min-h-[44px] my-1.5 sm:my-1 w-full accent-slate-700"
                  />
                </div>
              </div>

              <label className="flex min-h-[52px] items-start gap-3 rounded-lg border border-slate-200 p-4 sm:p-3.5 text-xs cursor-pointer hover:bg-slate-50">
                <input
                  type="checkbox"
                  checked={withholdTax}
                  onChange={(e) => setWithholdTax(e.target.checked)}
                  className="mt-0.5 h-5 w-5 shrink-0 accent-emerald-600"
                />
                <span>
                  <strong className="block text-slate-900">
                    {tr(
                      'Khấu trừ thuế hộ/cá nhân kinh doanh (1,5% trên doanh thu)',
                      'Individual / Household Seller Tax Withholding (1.5%)'
                    )}
                  </strong>
                  <span className="text-slate-500">
                    {tr('Bao gồm 1% thuế GTGT và 0,5% thuế TNCN', '1% VAT + 0.5% PIT on goods revenue')}
                  </span>
                </span>
              </label>
            </div>
          </div>

          {/* Right Result Card */}
          <div className="lg:col-span-5 space-y-4">
            <div
              className={`rounded-xl border p-5 ${
                result.adjustedNetProfitPerOrder >= 0
                  ? 'border-emerald-200 bg-emerald-50/50'
                  : 'border-rose-200 bg-rose-50/60'
              }`}
            >
              <p className="text-xs font-semibold text-slate-700">
                {tr(
                  `Lợi nhuận kỳ vọng / đơn (đã tính ${formatVnPercent(returnRate)} hoàn)`,
                  `Return-Adjusted Profit / Order (${formatVnPercent(returnRate)} returns)`
                )}
              </p>
              <p
                className={`mt-1 font-mono text-3xl font-extrabold tabular-nums sm:text-4xl ${
                  result.adjustedNetProfitPerOrder >= 0 ? 'text-slate-900' : 'text-rose-700'
                }`}
              >
                {formatVnd(result.adjustedNetProfitPerOrder)}
              </p>
              <p className="mt-2 text-xs text-slate-600 tabular-nums">
                {tr('Lãi đơn giao thành công', 'Delivered order profit')}:{' '}
                <strong className="text-slate-900">{formatVnd(result.netProfitPerSuccessOrder)}</strong>{' '}
                · {tr('Biên ròng sau hoàn', 'Adjusted margin')}:{' '}
                <strong>{formatVnPercent(result.adjustedProfitMargin)}</strong>
              </p>

              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-200/80 pt-4 text-xs">
                <div>
                  <span className="text-slate-600 block">
                    {tr('Thực nhận về ví / đơn', 'Net Payout / Order')}
                  </span>
                  <span className="mt-0.5 block font-mono text-sm font-bold tabular-nums text-slate-900">
                    {formatVnd(result.netPayoutPerOrder)}
                  </span>
                </div>
                <div>
                  <span className="text-slate-600 block">
                    {tr('ROAS hòa vốn (sau hoàn)', 'Break-even ROAS (adj.)')}
                  </span>
                  <span className="mt-0.5 block font-mono text-sm font-bold tabular-nums text-blue-700">
                    {result.adjustedBreakEvenRoas
                      ? `${formatVnDecimal(result.adjustedBreakEvenRoas, 2)}x`
                      : tr('Lỗ trước Ads', 'Loss before Ads')}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-5">
              <h2 className="text-sm font-bold text-slate-900">
                {tr('Tóm tắt phí & Mô phỏng 100 đơn', 'Fee Stack & 100-Order Simulation')}
              </h2>
              <dl className="mt-3 space-y-2 text-xs">
                <div className="flex justify-between">
                  <dt className="text-slate-600">
                    {tr('Tổng phí sàn TikTok (Hoa hồng + 6% + 3.000₫)', 'TikTok Fees (Comm. + 6% + 3k)')}
                  </dt>
                  <dd className="font-mono font-semibold tabular-nums text-rose-700">
                    {formatVnd(result.totalPlatformFee)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-600">
                    {tr('Hoa hồng Creator Affiliate', 'Creator Affiliate')}
                  </dt>
                  <dd className="font-mono font-semibold tabular-nums text-slate-800">
                    {formatVnd(result.affiliateFee)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-600">
                    {tr('Thuế khấu trừ (1,5%)', 'Withheld Tax (1.5%)')}
                  </dt>
                  <dd className="font-mono font-medium tabular-nums text-slate-800">
                    {formatVnd(result.taxWithholding)}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-2 text-sm font-bold text-slate-900">
                  <dt>{tr('Lãi ròng dự kiến trên 100 đơn', 'Projected Net Profit (100 orders)')}</dt>
                  <dd
                    className={`font-mono tabular-nums ${
                      result.adjustedNetProfitPerOrder >= 0 ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {formatVnd(result.adjustedNetProfitPerOrder * 100)}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>

      <StepBreakdownTable
        subtitle={tr(
          'Phân tách phí sàn TikTok Shop 2026, hoa hồng Affiliate, khấu trừ thuế 1,5% và tác động tỷ lệ hoàn',
          'Full breakdown of 2026 TikTok Shop fees, Creator Affiliate, 1.5% tax withholding, and return-rate drag'
        )}
        rows={breakdownRows}
      />
    </CalculatorPageLayout>
  );
}
