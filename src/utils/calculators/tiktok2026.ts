export type TikTokShopType = 'normal' | 'mall';

export interface TikTokCategoryPreset {
  id: string;
  label: string;
  normalRate: number;
  mallRate: number;
}

export const TIKTOK_CATEGORY_PRESETS: TikTokCategoryPreset[] = [
  { id: 'electronics', label: 'Điện thoại & Thiết bị điện tử', normalRate: 4.0, mallRate: 5.5 },
  { id: 'home_living', label: 'Đồ gia dụng & Nhà cửa đời sống', normalRate: 7.0, mallRate: 9.0 },
  { id: 'food_fmcg', label: 'Thực phẩm, Đồ uống & Tiêu dùng nhanh', normalRate: 7.5, mallRate: 9.5 },
  { id: 'fashion', label: 'Thời trang, Phụ kiện & Giày dép', normalRate: 9.0, mallRate: 11.0 },
  { id: 'beauty_health', label: 'Làm đẹp, Mỹ phẩm & Chăm sóc cá nhân', normalRate: 10.5, mallRate: 12.5 },
  { id: 'custom', label: 'Tùy chỉnh % hoa hồng sàn', normalRate: 8.0, mallRate: 10.0 },
];

export const TIKTOK_TRANSACTION_FEE_RATE = 6.0; // 6% phí giao dịch
export const TIKTOK_ORDER_PROCESSING_FEE = 3_000; // 3.000 ₫/đơn
export const TIKTOK_TAX_WITHHOLDING_RATE = 1.5; // 1% GTGT + 0,5% TNCN

export interface TikTokInput {
  sellingPrice: number;
  shopDiscount: number;
  tiktokVoucher: number;
  cogs: number;
  packagingCost: number;
  shopType: TikTokShopType;
  commissionRate: number; // % phí hoa hồng sàn
  affiliateRate: number; // % hoa hồng Creator Affiliate
  returnRate: number; // % tỷ lệ hoàn/hủy đơn
  withholdTax: boolean; // 1,5% thuế sàn khấu trừ hộ
  adsRate: number; // % chi phí quảng cáo (nếu có)
}

export interface TikTokResult {
  sellingPrice: number;
  shopDiscount: number;
  tiktokVoucher: number;
  sellerRevenue: number; // sellingPrice - shopDiscount
  buyerPayment: number; // sellingPrice - shopDiscount - tiktokVoucher
  commissionFee: number;
  transactionFee: number;
  orderProcessingFee: number;
  totalPlatformFee: number;
  affiliateFee: number;
  gtgtTax: number;
  tncnTax: number;
  taxWithholding: number;
  adsCost: number;
  netPayoutPerOrder: number; // Tiền thực nhận trên mỗi đơn thành công
  netProfitPerSuccessOrder: number;
  returnLossPerReturnedOrder: number; // Chi phí đóng gói + xử lý không thu hồi khi bị hoàn
  adjustedNetProfitPerOrder: number; // Lợi nhuận trung bình kỳ vọng sau tỷ lệ hoàn
  adjustedProfitMargin: number; // %
  profitBeforeAdsPerSuccess: number;
  breakEvenRoas: number | null;
  adjustedBreakEvenRoas: number | null;
}

export function calculateTikTok2026(input: TikTokInput): TikTokResult {
  const sellingPrice = Math.max(0, Math.round(input.sellingPrice));
  const shopDiscount = Math.min(sellingPrice, Math.max(0, Math.round(input.shopDiscount)));
  const sellerRevenue = Math.max(0, sellingPrice - shopDiscount);
  const tiktokVoucher = Math.min(sellerRevenue, Math.max(0, Math.round(input.tiktokVoucher)));
  const buyerPayment = Math.max(0, sellerRevenue - tiktokVoucher);

  const cogs = Math.max(0, Math.round(input.cogs));
  const packagingCost = Math.max(0, Math.round(input.packagingCost));
  const commissionRate = Math.max(0, input.commissionRate);
  const affiliateRate = Math.max(0, input.affiliateRate);
  const returnRate = Math.max(0, Math.min(80, input.returnRate));
  const adsRate = Math.max(0, input.adsRate);

  const commissionFee = Math.round(sellerRevenue * (commissionRate / 100));
  const transactionFee = Math.round(buyerPayment * (TIKTOK_TRANSACTION_FEE_RATE / 100));
  const orderProcessingFee = sellerRevenue > 0 ? TIKTOK_ORDER_PROCESSING_FEE : 0;
  const totalPlatformFee = commissionFee + transactionFee + orderProcessingFee;

  const affiliateFee = Math.round(sellerRevenue * (affiliateRate / 100));

  const gtgtTax = input.withholdTax ? Math.round(sellerRevenue * 0.01) : 0;
  const tncnTax = input.withholdTax ? Math.round(sellerRevenue * 0.005) : 0;
  const taxWithholding = gtgtTax + tncnTax;

  const adsCost = Math.round(sellerRevenue * (adsRate / 100));

  const netPayoutPerOrder = sellerRevenue - totalPlatformFee - affiliateFee - taxWithholding;
  const profitBeforeAdsPerSuccess = netPayoutPerOrder - cogs - packagingCost;
  const netProfitPerSuccessOrder = profitBeforeAdsPerSuccess - adsCost;

  // For returned/failed orders: packaging + ads spend + order processing overhead are sunk costs
  const returnRatio = returnRate / 100;
  const successRatio = 1 - returnRatio;
  const returnLossPerReturnedOrder = packagingCost + adsCost;
  const adjustedNetProfitPerOrder = Math.round(
    successRatio * netProfitPerSuccessOrder - returnRatio * returnLossPerReturnedOrder
  );

  const expectedRevenuePerOrder = sellerRevenue * successRatio;
  const adjustedProfitMargin =
    expectedRevenuePerOrder > 0 ? (adjustedNetProfitPerOrder / expectedRevenuePerOrder) * 100 : 0;

  const breakEvenRoas =
    profitBeforeAdsPerSuccess > 0 ? sellerRevenue / profitBeforeAdsPerSuccess : null;

  const adjustedProfitBeforeAds =
    successRatio * profitBeforeAdsPerSuccess - returnRatio * packagingCost;
  const adjustedBreakEvenRoas =
    adjustedProfitBeforeAds > 0 ? sellerRevenue / adjustedProfitBeforeAds : null;

  return {
    sellingPrice,
    shopDiscount,
    tiktokVoucher,
    sellerRevenue,
    buyerPayment,
    commissionFee,
    transactionFee,
    orderProcessingFee,
    totalPlatformFee,
    affiliateFee,
    gtgtTax,
    tncnTax,
    taxWithholding,
    adsCost,
    netPayoutPerOrder,
    netProfitPerSuccessOrder,
    returnLossPerReturnedOrder,
    adjustedNetProfitPerOrder,
    adjustedProfitMargin,
    profitBeforeAdsPerSuccess,
    breakEvenRoas,
    adjustedBreakEvenRoas,
  };
}
