export type ShopeeShopType = 'normal' | 'mall';

export interface ShopeeCategoryPreset {
  id: string;
  label: string;
  normalRate: number;
  mallRate: number;
}

export const SHOPEE_CATEGORY_PRESETS: ShopeeCategoryPreset[] = [
  { id: 'phone_laptop', label: 'Điện thoại, Laptop & Máy tính bảng', normalRate: 2.0, mallRate: 3.5 },
  { id: 'electronics', label: 'Phụ kiện điện tử & Thiết bị số', normalRate: 9.0, mallRate: 11.0 },
  { id: 'home_living', label: 'Gia dụng & Đời sống', normalRate: 10.0, mallRate: 12.0 },
  { id: 'mom_baby', label: 'Mẹ & Bé / Bách hóa', normalRate: 11.5, mallRate: 13.5 },
  { id: 'fashion', label: 'Thời trang Nam / Nữ / Giày dép', normalRate: 13.5, mallRate: 15.0 },
  { id: 'beauty_health', label: 'Mỹ phẩm, Làm đẹp & Sức khỏe', normalRate: 17.0, mallRate: 17.0 },
  { id: 'custom', label: 'Tùy chỉnh % phí cố định', normalRate: 10.0, mallRate: 12.0 },
];

export const SHOPEE_TRANSACTION_FEE_RATE = 6.0; // 6% phí thanh toán
export const SHOPEE_INFRASTRUCTURE_FEE = 3_000; // 3.000 ₫/đơn
export const SHOPEE_VOUCHER_XTRA_RATE = 5.5; // 5,5% tối đa 50.000 ₫/sản phẩm
export const SHOPEE_VOUCHER_XTRA_CAP = 50_000;
export const SHOPEE_PISHIP_FEE = 2_700; // 2.700 ₫/đơn
export const SHOPEE_FREESHIP_XTRA_PLUS_RATE = 7.85; // 7,85%
export const SHOPEE_TAX_WITHHOLDING_RATE = 1.5; // 1% GTGT + 0,5% TNCN

export interface ShopeeInput {
  sellingPrice: number;
  shopVoucher: number;
  cogs: number;
  packagingCost: number;
  shopType: ShopeeShopType;
  fixedFeeRate: number; // %
  useVoucherXtra: boolean;
  usePiShip: boolean;
  useFreeshipXtraPlus: boolean;
  withholdTax: boolean; // 1.5%
  adsAffiliateRate: number; // %
}

export interface ShopeeResult {
  sellingPrice: number;
  shopVoucher: number;
  netRevenue: number; // sellingPrice - shopVoucher
  fixedFee: number;
  transactionFee: number;
  infrastructureFee: number;
  voucherXtraFee: number;
  piShipFee: number;
  freeshipXtraPlusFee: number;
  totalPlatformFee: number;
  platformFeePercent: number;
  taxWithholding: number;
  gtgtTax: number;
  tncnTax: number;
  adsAffiliateCost: number;
  netPayout: number; // Tiền thực nhận về ví Shopee (sau phí sàn & thuế khấu trừ)
  totalProductAndOpsCost: number; // COGS + packaging + ads
  netProfit: number;
  profitMargin: number; // % on netRevenue
  roiOnCogs: number; // % on COGS
  profitBeforeAds: number;
  breakEvenRoas: number | null;
}

export function calculateShopee2026(input: ShopeeInput): ShopeeResult {
  const sellingPrice = Math.max(0, Math.round(input.sellingPrice));
  const shopVoucher = Math.min(sellingPrice, Math.max(0, Math.round(input.shopVoucher)));
  const netRevenue = Math.max(0, sellingPrice - shopVoucher);
  const cogs = Math.max(0, Math.round(input.cogs));
  const packagingCost = Math.max(0, Math.round(input.packagingCost));
  const fixedFeeRate = Math.max(0, input.fixedFeeRate);
  const adsAffiliateRate = Math.max(0, input.adsAffiliateRate);

  const fixedFee = Math.round(netRevenue * (fixedFeeRate / 100));
  const transactionFee = Math.round(netRevenue * (SHOPEE_TRANSACTION_FEE_RATE / 100));
  const infrastructureFee = netRevenue > 0 ? SHOPEE_INFRASTRUCTURE_FEE : 0;

  const voucherXtraFee = input.useVoucherXtra
    ? Math.min(SHOPEE_VOUCHER_XTRA_CAP, Math.round(netRevenue * (SHOPEE_VOUCHER_XTRA_RATE / 100)))
    : 0;
  const piShipFee = input.usePiShip && netRevenue > 0 ? SHOPEE_PISHIP_FEE : 0;
  const freeshipXtraPlusFee = input.useFreeshipXtraPlus
    ? Math.round(netRevenue * (SHOPEE_FREESHIP_XTRA_PLUS_RATE / 100))
    : 0;

  const totalPlatformFee =
    fixedFee +
    transactionFee +
    infrastructureFee +
    voucherXtraFee +
    piShipFee +
    freeshipXtraPlusFee;

  const gtgtTax = input.withholdTax ? Math.round(netRevenue * 0.01) : 0;
  const tncnTax = input.withholdTax ? Math.round(netRevenue * 0.005) : 0;
  const taxWithholding = gtgtTax + tncnTax;

  const adsAffiliateCost = Math.round(netRevenue * (adsAffiliateRate / 100));

  const netPayout = netRevenue - totalPlatformFee - taxWithholding;
  const profitBeforeAds = netPayout - cogs - packagingCost;
  const netProfit = profitBeforeAds - adsAffiliateCost;
  const profitMargin = netRevenue > 0 ? (netProfit / netRevenue) * 100 : 0;
  const roiOnCogs = cogs > 0 ? (netProfit / cogs) * 100 : 0;
  const platformFeePercent = netRevenue > 0 ? (totalPlatformFee / netRevenue) * 100 : 0;
  const breakEvenRoas = profitBeforeAds > 0 ? netRevenue / profitBeforeAds : null;

  return {
    sellingPrice,
    shopVoucher,
    netRevenue,
    fixedFee,
    transactionFee,
    infrastructureFee,
    voucherXtraFee,
    piShipFee,
    freeshipXtraPlusFee,
    totalPlatformFee,
    platformFeePercent,
    taxWithholding,
    gtgtTax,
    tncnTax,
    adsAffiliateCost,
    netPayout,
    totalProductAndOpsCost: cogs + packagingCost + adsAffiliateCost,
    netProfit,
    profitMargin,
    roiOnCogs,
    profitBeforeAds,
    breakEvenRoas,
  };
}

/**
 * Reverse mode: solve optimal selling price to achieve a target profit margin (%).
 */
export function solveShopeeTargetPrice(
  input: Omit<ShopeeInput, 'sellingPrice'>,
  targetMarginPercent: number
): { recommendedPrice: number | null; result: ShopeeResult | null; impossibleReason?: string } {
  const safeTarget = Math.max(0, Math.min(85, targetMarginPercent));
  // Check maximum asymptotic margin when price -> infinity (Voucher Xtra cap becomes negligible)
  const totalVariableRate =
    Math.max(0, input.fixedFeeRate) +
    SHOPEE_TRANSACTION_FEE_RATE +
    (input.useFreeshipXtraPlus ? SHOPEE_FREESHIP_XTRA_PLUS_RATE : 0) +
    (input.withholdTax ? SHOPEE_TAX_WITHHOLDING_RATE : 0) +
    Math.max(0, input.adsAffiliateRate);

  if (totalVariableRate + safeTarget >= 99.5) {
    return {
      recommendedPrice: null,
      result: null,
      impossibleReason: `Tổng tỷ lệ phí sàn, thuế, quảng cáo (${totalVariableRate.toFixed(2).replace('.', ',')}%) cộng biên lợi nhuận mục tiêu (${safeTarget.toFixed(1).replace('.', ',')}%) vượt quá 100% doanh thu.`,
    };
  }

  let low = Math.max(10_000, input.shopVoucher + input.cogs + input.packagingCost);
  let high = Math.max(low * 4, 2_000_000);

  while (
    calculateShopee2026({ ...input, sellingPrice: high }).profitMargin < safeTarget &&
    high < 500_000_000
  ) {
    high *= 2;
  }

  if (calculateShopee2026({ ...input, sellingPrice: high }).profitMargin < safeTarget) {
    return {
      recommendedPrice: null,
      result: null,
      impossibleReason: 'Không thể đạt biên lợi nhuận mục tiêu với cấu hình chi phí hiện tại.',
    };
  }

  for (let i = 0; i < 45; i++) {
    const mid = Math.floor((low + high) / 2);
    const res = calculateShopee2026({ ...input, sellingPrice: mid });
    if (res.profitMargin < safeTarget) {
      low = mid + 1;
    } else {
      high = mid;
    }
    if (low >= high) break;
  }

  // Round up to nearest 1.000 ₫ for natural Vietnamese retail pricing
  const recommendedPrice = Math.ceil(low / 1_000) * 1_000;
  return {
    recommendedPrice,
    result: calculateShopee2026({ ...input, sellingPrice: recommendedPrice }),
  };
}
