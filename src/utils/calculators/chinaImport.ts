export type ChinaShippingLine =
  | 'tmdt_nhanh' // Vận chuyển TMĐT / Nhanh (2–5 ngày)
  | 'tieu_chuan' // Vận chuyển tiêu chuẩn (5–8 ngày)
  | 'hang_lo_nang'; // Hàng lô / Hàng nặng theo khối lượng hoặc thể tích

export interface ChinaImportInput {
  /** Giá sản phẩm tại Trung Quốc (Nhân dân tệ - CNY) */
  unitPriceCny: number;
  /** Số lượng sản phẩm */
  quantity: number;
  /** Phí vận chuyển nội địa Trung Quốc (CNY) */
  domesticShippingCny?: number;
  /** Tỷ giá quy đổi 1 CNY sang VNĐ (mặc định tham khảo 3.885 VNĐ/CNY) */
  exchangeRateVnd?: number;
  /** Phí dịch vụ mua hộ / thanh toán hộ (% trên tiền hàng + ship nội địa, thường 1%–3%) */
  purchasingServiceFeeRate?: number;
  /** Tổng cân nặng quy đổi của kiện hàng (kg) */
  totalWeightKg: number;
  /** Đơn giá cước vận chuyển Trung Quốc -> Việt Nam (VNĐ/kg) */
  freightRatePerKgVnd: number;
  /** Phí kiểm đếm / đóng gỗ / bảo hiểm hàng hóa tùy chọn (VNĐ) */
  extraPackagingFeeVnd?: number;
  /** Biên lợi nhuận mục tiêu khi bán lẻ tại Việt Nam (tùy chọn, vd: 0.30 = 30%) */
  targetRetailMargin?: number;
}

export interface ChinaImportLineItem {
  key: string;
  labelVi: string;
  labelEn: string;
  amountVnd: number;
  noteVi: string;
  noteEn: string;
}

export interface ChinaImportResult {
  goodsTotalCny: number;
  domesticShippingCny: number;
  subtotalCny: number;
  exchangeRateVnd: number;
  goodsAndDomesticVnd: number;
  purchasingServiceFeeVnd: number;
  internationalFreightVnd: number;
  extraPackagingFeeVnd: number;
  totalLandedCostVnd: number;
  landedCostPerUnitVnd: number;
  suggestedSellingPriceVnd: number | null;
  breakdown: ChinaImportLineItem[];
}

export function calculateChinaImportLandedCost(
  input: ChinaImportInput
): ChinaImportResult {
  const unitPriceCny = Math.max(0, input.unitPriceCny);
  const quantity = Math.max(1, Math.round(input.quantity));
  const domesticShippingCny = Math.max(0, input.domesticShippingCny ?? 0);
  const exchangeRateVnd = Math.max(1, input.exchangeRateVnd ?? 3_885);
  const purchasingServiceFeeRate = Math.max(0, input.purchasingServiceFeeRate ?? 0.015);
  const totalWeightKg = Math.max(0, input.totalWeightKg);
  const freightRatePerKgVnd = Math.max(0, input.freightRatePerKgVnd);
  const extraPackagingFeeVnd = Math.max(0, Math.round(input.extraPackagingFeeVnd ?? 0));

  // 1. Tổng tiền tệ (CNY)
  const goodsTotalCny = Number((unitPriceCny * quantity).toFixed(2));
  const subtotalCny = Number((goodsTotalCny + domesticShippingCny).toFixed(2));

  // 2. Quy đổi sang VNĐ
  const goodsAndDomesticVnd = Math.round(subtotalCny * exchangeRateVnd);

  // 3. Phí dịch vụ mua hộ (%)
  const purchasingServiceFeeVnd = Math.round(
    goodsAndDomesticVnd * purchasingServiceFeeRate
  );

  // 4. Cước vận chuyển quốc tế Trung - Việt (VNĐ)
  const internationalFreightVnd = Math.round(totalWeightKg * freightRatePerKgVnd);

  // 5. Tổng giá vốn về tay & Giá vốn trên 1 đơn vị sản phẩm
  const totalLandedCostVnd =
    goodsAndDomesticVnd +
    purchasingServiceFeeVnd +
    internationalFreightVnd +
    extraPackagingFeeVnd;

  const landedCostPerUnitVnd = Math.round(totalLandedCostVnd / quantity);

  // 6. Giá bán đề xuất (nếu nhập biên lợi nhuận mục tiêu)
  let suggestedSellingPriceVnd: number | null = null;
  if (
    typeof input.targetRetailMargin === 'number' &&
    input.targetRetailMargin > 0 &&
    input.targetRetailMargin < 0.95
  ) {
    suggestedSellingPriceVnd = Math.round(
      landedCostPerUnitVnd / (1 - input.targetRetailMargin)
    );
  }

  const feeRateDisplay = `${(purchasingServiceFeeRate * 100)
    .toFixed(1)
    .replace(/\.0$/, '')
    .replace('.', ',')}%`;

  const breakdown: ChinaImportLineItem[] = [
    {
      key: 'goodsAndDomestic',
      labelVi: `Tiền hàng & ship nội địa TQ (${subtotalCny} ¥)`,
      labelEn: `Goods & China Domestic Shipping (${subtotalCny} CNY)`,
      amountVnd: goodsAndDomesticVnd,
      noteVi: `Tỷ giá ${exchangeRateVnd.toLocaleString('vi-VN')} VNĐ/CNY`,
      noteEn: `Exchange rate: ${exchangeRateVnd.toLocaleString('en-US')} VND/CNY`,
    },
    {
      key: 'purchasingServiceFee',
      labelVi: `Phí dịch vụ đặt hàng (${feeRateDisplay})`,
      labelEn: `Purchasing Service Fee (${feeRateDisplay})`,
      amountVnd: purchasingServiceFeeVnd,
      noteVi: 'Tính trên tổng tiền hàng + ship nội địa Trung Quốc',
      noteEn: 'Applied on goods + domestic China shipping',
    },
    {
      key: 'internationalFreight',
      labelVi: `Cước vận chuyển TQ → VN (${totalWeightKg} kg)`,
      labelEn: `China → Vietnam Freight (${totalWeightKg} kg)`,
      amountVnd: internationalFreightVnd,
      noteVi: `Đơn giá ${freightRatePerKgVnd.toLocaleString('vi-VN')} VNĐ/kg`,
      noteEn: `Rate: ${freightRatePerKgVnd.toLocaleString('en-US')} VND/kg`,
    },
  ];

  if (extraPackagingFeeVnd > 0) {
    breakdown.push({
      key: 'extraPackaging',
      labelVi: 'Phí đóng gỗ / kiểm đếm / bảo hiểm',
      labelEn: 'Crating / Inspection / Insurance Fee',
      amountVnd: extraPackagingFeeVnd,
      noteVi: 'Chi phí gia cố hàng dễ vỡ hoặc kiểm đếm số lượng',
      noteEn: 'Optional fragile crating or item count inspection',
    });
  }

  return {
    goodsTotalCny,
    domesticShippingCny,
    subtotalCny,
    exchangeRateVnd,
    goodsAndDomesticVnd,
    purchasingServiceFeeVnd,
    internationalFreightVnd,
    extraPackagingFeeVnd,
    totalLandedCostVnd,
    landedCostPerUnitVnd,
    suggestedSellingPriceVnd,
    breakdown,
  };
}
