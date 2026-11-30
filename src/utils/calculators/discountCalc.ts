export type SecondaryDiscountMode = 'none' | 'percent' | 'fixed_vnd';

export interface DiscountInput {
  originalPrice: number; // Giá gốc 1 sản phẩm (VNĐ)
  quantity: number; // Số lượng
  primaryDiscountPercent: number; // % giảm giá chính
  secondaryMode: SecondaryDiscountMode; // Giảm thêm % hoặc Voucher tiền mặt
  secondaryValue: number; // Giá trị giảm thêm (% hoặc VNĐ)
}

export interface DiscountResult {
  originalPrice: number;
  quantity: number;
  subtotalOriginal: number;
  primaryDiscountPercent: number;
  primaryDiscountAmount: number;
  priceAfterPrimary: number;
  secondaryMode: SecondaryDiscountMode;
  secondaryDiscountAmount: number;
  finalTotal: number;
  finalUnitPrice: number;
  totalSaved: number;
  effectiveDiscountPercent: number;
}

export function calculateDiscount(input: DiscountInput): DiscountResult {
  const originalPrice = Math.max(0, Math.round(input.originalPrice));
  const quantity = Math.max(1, Math.min(100_000, Math.round(input.quantity)));
  const primaryDiscountPercent = Math.max(0, Math.min(100, input.primaryDiscountPercent));

  const subtotalOriginal = originalPrice * quantity;
  const primaryDiscountAmount = Math.round(subtotalOriginal * (primaryDiscountPercent / 100));
  const priceAfterPrimary = Math.max(0, subtotalOriginal - primaryDiscountAmount);

  let secondaryDiscountAmount = 0;
  if (input.secondaryMode === 'percent') {
    const secPct = Math.max(0, Math.min(100, input.secondaryValue));
    secondaryDiscountAmount = Math.round(priceAfterPrimary * (secPct / 100));
  } else if (input.secondaryMode === 'fixed_vnd') {
    secondaryDiscountAmount = Math.min(priceAfterPrimary, Math.max(0, Math.round(input.secondaryValue)));
  }

  const finalTotal = Math.max(0, priceAfterPrimary - secondaryDiscountAmount);
  const finalUnitPrice = Math.round(finalTotal / quantity);
  const totalSaved = Math.max(0, subtotalOriginal - finalTotal);
  const effectiveDiscountPercent =
    subtotalOriginal > 0 ? (totalSaved / subtotalOriginal) * 100 : 0;

  return {
    originalPrice,
    quantity,
    subtotalOriginal,
    primaryDiscountPercent,
    primaryDiscountAmount,
    priceAfterPrimary,
    secondaryMode: input.secondaryMode,
    secondaryDiscountAmount,
    finalTotal,
    finalUnitPrice,
    totalSaved,
    effectiveDiscountPercent,
  };
}
