export interface ChinaImportInput {
  unitPriceCny: number; // Giá tệ (¥) / sản phẩm
  quantity: number; // Số lượng nhập
  domesticShippingCny: number; // Phí ship nội địa Trung Quốc (¥)
  exchangeRate: number; // Tỷ giá 1 CNY → VNĐ (mặc định 3.650)
  serviceFeePercent: number; // Phí dịch vụ mua hộ (%) (thường 1% - 3%)
  totalWeightKg: number; // Tổng cân nặng kiện hàng (kg)
  freightRatePerKg: number; // Cước vận chuyển TQ -> VN (VNĐ/kg)
  targetMarginPercent: number; // Biên lợi nhuận gộp kỳ vọng (%) để gợi ý giá bán lẻ
}

export interface ChinaImportResult {
  goodsTotalCny: number;
  goodsTotalVnd: number;
  domesticShippingCny: number;
  domesticShippingVnd: number;
  serviceFeePercent: number;
  serviceFeeVnd: number;
  totalWeightKg: number;
  freightRatePerKg: number;
  internationalFreightVnd: number;
  totalLandedCostVnd: number;
  landedCostPerUnitVnd: number;
  targetMarginPercent: number;
  suggestedRetailPriceVnd: number;
  profitPerUnitVnd: number;
  totalExpectedProfitVnd: number;
  logisticsSharePercent: number;
}

export function calculateChinaImport(input: ChinaImportInput): ChinaImportResult {
  const unitPriceCny = Math.max(0, input.unitPriceCny);
  const quantity = Math.max(1, Math.round(input.quantity));
  const domesticShippingCny = Math.max(0, input.domesticShippingCny);
  const exchangeRate = Math.max(1, Math.round(input.exchangeRate));
  const serviceFeePercent = Math.max(0, Math.min(30, input.serviceFeePercent));
  const totalWeightKg = Math.max(0, input.totalWeightKg);
  const freightRatePerKg = Math.max(0, Math.round(input.freightRatePerKg));
  const targetMarginPercent = Math.max(0, Math.min(90, input.targetMarginPercent));

  const goodsTotalCny = unitPriceCny * quantity;
  const goodsTotalVnd = Math.round(goodsTotalCny * exchangeRate);
  const domesticShippingVnd = Math.round(domesticShippingCny * exchangeRate);
  const serviceFeeVnd = Math.round(goodsTotalVnd * (serviceFeePercent / 100));
  const internationalFreightVnd = Math.round(totalWeightKg * freightRatePerKg);

  const totalLandedCostVnd =
    goodsTotalVnd + domesticShippingVnd + serviceFeeVnd + internationalFreightVnd;
  const landedCostPerUnitVnd = Math.round(totalLandedCostVnd / quantity);

  const rawSuggestedRetail =
    targetMarginPercent < 95
      ? landedCostPerUnitVnd / (1 - targetMarginPercent / 100)
      : landedCostPerUnitVnd;
  const suggestedRetailPriceVnd =
    rawSuggestedRetail > 0 ? Math.ceil(rawSuggestedRetail / 1000) * 1000 : 0;
  const profitPerUnitVnd = Math.max(0, suggestedRetailPriceVnd - landedCostPerUnitVnd);
  const totalExpectedProfitVnd = profitPerUnitVnd * quantity;

  const nonGoodsCost = domesticShippingVnd + serviceFeeVnd + internationalFreightVnd;
  const logisticsSharePercent =
    totalLandedCostVnd > 0 ? (nonGoodsCost / totalLandedCostVnd) * 100 : 0;

  return {
    goodsTotalCny,
    goodsTotalVnd,
    domesticShippingCny,
    domesticShippingVnd,
    serviceFeePercent,
    serviceFeeVnd,
    totalWeightKg,
    freightRatePerKg,
    internationalFreightVnd,
    totalLandedCostVnd,
    landedCostPerUnitVnd,
    targetMarginPercent,
    suggestedRetailPriceVnd,
    profitPerUnitVnd,
    totalExpectedProfitVnd,
    logisticsSharePercent,
  };
}
