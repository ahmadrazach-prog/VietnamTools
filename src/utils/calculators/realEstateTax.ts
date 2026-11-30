export type RealEstateTransactionType = 'standard' | 'exempt_family';

export interface RealEstateTaxInput {
  transferValue: number; // Giá trị chuyển nhượng trên hợp đồng (VNĐ)
  transactionType: RealEstateTransactionType;
}

export interface RealEstateTaxResult {
  transferValue: number;
  transactionType: RealEstateTransactionType;
  pitTax: number; // Thuế TNCN 2% (Bên bán)
  registrationFee: number; // Lệ phí trước bạ 0,5% tối đa 500 triệu (Bên mua)
  registrationFeeCapped: boolean;
  notaryFee: number; // Phí công chứng lũy tiến (Thông tư 257/2016/TT-BTC)
  notaryTierDescriptionVi: string;
  notaryTierDescriptionEn: string;
  notaryFeeCapped: boolean;
  sellerShare: number; // Bên bán chịu (Thuế TNCN 2%)
  buyerShare: number; // Bên mua chịu (Trước bạ 0,5% + Công chứng)
  totalTransactionCost: number;
  effectiveCostPercent: number;
}

export const REAL_ESTATE_CAPS = {
  PIT_RATE: 0.02,
  REG_FEE_RATE: 0.005,
  REG_FEE_CAP: 500_000_000,
  NOTARY_FEE_CAP: 70_000_000,
};

/**
 * Tiered Notary Fee per Circular 257/2016/TT-BTC:
 * - Under 50M: 50,000 VND
 * - 50M to <100M: 100,000 VND
 * - 100M to 1B: 0.1%
 * - >1B to 3B: 1,000,000 + 0.06% of excess over 1B
 * - >3B to 5B: 2,200,000 + 0.05% of excess over 3B
 * - >5B to 10B: 3,200,000 + 0.04% of excess over 5B
 * - >10B: 5,200,000 + 0.03% of excess over 10B (capped at 70,000,000 VND)
 */
export function calculateNotaryFee257(value: number): {
  fee: number;
  capped: boolean;
  descVi: string;
  descEn: string;
} {
  const v = Math.max(0, Math.round(value));
  if (v <= 0) {
    return { fee: 0, capped: false, descVi: 'Giá trị 0 ₫', descEn: 'Zero contract value' };
  }
  if (v < 50_000_000) {
    return {
      fee: 50_000,
      capped: false,
      descVi: 'Dưới 50 triệu: mức cố định 50.000 ₫',
      descEn: 'Under 50M VND: flat 50,000 VND',
    };
  }
  if (v < 100_000_000) {
    return {
      fee: 100_000,
      capped: false,
      descVi: 'Từ 50 triệu đến dưới 100 triệu: mức cố định 100.000 ₫',
      descEn: '50M to under 100M VND: flat 100,000 VND',
    };
  }
  if (v <= 1_000_000_000) {
    return {
      fee: Math.round(v * 0.001),
      capped: false,
      descVi: 'Từ 100 triệu đến 1 tỷ: 0,1% giá trị tài sản',
      descEn: '100M to 1B VND: 0.1% of contract value',
    };
  }
  if (v <= 3_000_000_000) {
    return {
      fee: 1_000_000 + Math.round((v - 1_000_000_000) * 0.0006),
      capped: false,
      descVi: 'Trên 1 tỷ đến 3 tỷ: 1.000.000 ₫ + 0,06% phần vượt 1 tỷ',
      descEn: '1B to 3B VND: 1,000,000 VND + 0.06% of excess over 1B',
    };
  }
  if (v <= 5_000_000_000) {
    return {
      fee: 2_200_000 + Math.round((v - 3_000_000_000) * 0.0005),
      capped: false,
      descVi: 'Trên 3 tỷ đến 5 tỷ: 2.200.000 ₫ + 0,05% phần vượt 3 tỷ',
      descEn: '3B to 5B VND: 2,200,000 VND + 0.05% of excess over 3B',
    };
  }
  if (v <= 10_000_000_000) {
    return {
      fee: 3_200_000 + Math.round((v - 5_000_000_000) * 0.0004),
      capped: false,
      descVi: 'Trên 5 tỷ đến 10 tỷ: 3.200.000 ₫ + 0,04% phần vượt 5 tỷ',
      descEn: '5B to 10B VND: 3,200,000 VND + 0.04% of excess over 5B',
    };
  }
  const raw = 5_200_000 + Math.round((v - 10_000_000_000) * 0.0003);
  const capped = raw > REAL_ESTATE_CAPS.NOTARY_FEE_CAP;
  return {
    fee: Math.min(REAL_ESTATE_CAPS.NOTARY_FEE_CAP, raw),
    capped,
    descVi: capped
      ? 'Trên 10 tỷ: chạm trần tối đa 70.000.000 ₫/hợp đồng'
      : 'Trên 10 tỷ: 5.200.000 ₫ + 0,03% phần vượt 10 tỷ (tối đa 70 triệu)',
    descEn: capped
      ? 'Over 10B VND: capped at 70,000,000 VND maximum'
      : 'Over 10B VND: 5,200,000 VND + 0.03% of excess over 10B (max 70M)',
  };
}

export function calculateRealEstateTax(input: RealEstateTaxInput): RealEstateTaxResult {
  const transferValue = Math.max(0, Math.round(input.transferValue));
  const isExempt = input.transactionType === 'exempt_family';

  const pitTax = isExempt ? 0 : Math.round(transferValue * REAL_ESTATE_CAPS.PIT_RATE);

  const rawRegFee = isExempt ? 0 : Math.round(transferValue * REAL_ESTATE_CAPS.REG_FEE_RATE);
  const registrationFeeCapped = !isExempt && rawRegFee > REAL_ESTATE_CAPS.REG_FEE_CAP;
  const registrationFee = Math.min(REAL_ESTATE_CAPS.REG_FEE_CAP, rawRegFee);

  const notary = calculateNotaryFee257(transferValue);

  const sellerShare = pitTax;
  const buyerShare = registrationFee + notary.fee;
  const totalTransactionCost = sellerShare + buyerShare;
  const effectiveCostPercent =
    transferValue > 0 ? (totalTransactionCost / transferValue) * 100 : 0;

  return {
    transferValue,
    transactionType: input.transactionType,
    pitTax,
    registrationFee,
    registrationFeeCapped,
    notaryFee: notary.fee,
    notaryTierDescriptionVi: notary.descVi,
    notaryTierDescriptionEn: notary.descEn,
    notaryFeeCapped: notary.capped,
    sellerShare,
    buyerShare,
    totalTransactionCost,
    effectiveCostPercent,
  };
}
