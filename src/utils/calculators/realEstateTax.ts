export type RealEstateTransactionType =
  | 'standard_sale' // Chuyển nhượng mua bán thông thường (2% TNCN + 0.5% LPTB + Phí công chứng)
  | 'family_exempt'; // Chuyển nhượng / Tặng cho / Thừa kế giữa vợ chồng, cha mẹ - con cái (Miễn 2% TNCN & 0.5% LPTB)

export interface RealEstateTaxInput {
  /** Giá trị chuyển nhượng ghi trên hợp đồng hoặc giá bảng giá đất (VNĐ) */
  transferValue: number;
  transactionType: RealEstateTransactionType;
  /** Phí thẩm định hồ sơ cấp sổ đỏ ước tính (mặc định 0.15%, tối đa 5.000.000 VNĐ tùy địa phương) */
  includeAppraisalFee?: boolean;
}

export interface RealEstateFeeLineItem {
  key: string;
  payer: 'seller' | 'buyer' | 'shared';
  labelVi: string;
  labelEn: string;
  amount: number;
  noteVi: string;
  noteEn: string;
}

export interface RealEstateTaxResult {
  transferValue: number;
  transactionType: RealEstateTransactionType;
  personalIncomeTax: number; // Thuế TNCN 2% (Bên bán nộp theo luật)
  registrationFee: number; // Lệ phí trước bạ 0.5%, trần 500 triệu (Bên mua nộp)
  notaryFee: number; // Phí công chứng theo biểu bậc thang 2026
  appraisalFee: number; // Phí thẩm định hồ sơ (tùy chọn)
  sellerTotal: number;
  buyerTotal: number;
  grandTotal: number;
  breakdown: RealEstateFeeLineItem[];
}

/**
 * Biểu phí công chứng hợp đồng chuyển nhượng quyền sử dụng đất / nhà ở 2026:
 * - Dưới 50 triệu: 40.000đ
 * - 50 triệu – 100 triệu: 80.000đ
 * - Trên 100 triệu – 1 tỷ: 0,08%
 * - Trên 1 tỷ – 3 tỷ: 800.000đ + 0,06% phần vượt 1 tỷ
 * - Trên 3 tỷ – 5 tỷ: 2.000.000đ + 0,05% phần vượt 3 tỷ
 * - Trên 5 tỷ – 10 tỷ: 3.000.000đ + 0,04% phần vượt 5 tỷ
 * - Trên 10 tỷ: 5.000.000đ + 0,03% phần vượt 10 tỷ (tối đa 8.000.000đ)
 */
export function calculateRealEstateNotaryFee2026(value: number): number {
  if (value <= 0) return 0;

  if (value < 50_000_000) {
    return 40_000;
  }
  if (value <= 100_000_000) {
    return 80_000;
  }
  if (value <= 1_000_000_000) {
    return Math.round(value * 0.0008);
  }
  if (value <= 3_000_000_000) {
    return Math.round(800_000 + (value - 1_000_000_000) * 0.0006);
  }
  if (value <= 5_000_000_000) {
    return Math.round(2_000_000 + (value - 3_000_000_000) * 0.0005);
  }
  if (value <= 10_000_000_000) {
    return Math.round(3_000_000 + (value - 5_000_000_000) * 0.0004);
  }

  const rawFee = Math.round(5_000_000 + (value - 10_000_000_000) * 0.0003);
  return Math.min(8_000_000, rawFee);
}

export function calculateRealEstateTax2026(input: RealEstateTaxInput): RealEstateTaxResult {
  const transferValue = Math.max(0, Math.round(input.transferValue));
  const isFamilyExempt = input.transactionType === 'family_exempt';

  // 1. Thuế Thu nhập cá nhân (2% giá trị chuyển nhượng)
  const personalIncomeTax = isFamilyExempt ? 0 : Math.round(transferValue * 0.02);

  // 2. Lệ phí trước bạ nhà đất (0.5%, mức thu tối đa 500.000.000 VNĐ/tài sản)
  const registrationFee = isFamilyExempt
    ? 0
    : Math.min(500_000_000, Math.round(transferValue * 0.005));

  // 3. Phí công chứng hợp đồng (vẫn nộp ngay cả khi tặng cho/thừa kế người thân)
  const notaryFee = calculateRealEstateNotaryFee2026(transferValue);

  // 4. Phí thẩm định hồ sơ cấp giấy chứng nhận (~0.15%, trần 5.000.000đ tham khảo)
  const appraisalFee = input.includeAppraisalFee
    ? Math.min(5_000_000, Math.round(transferValue * 0.0015))
    : 0;

  const sellerTotal = personalIncomeTax;
  const buyerTotal = registrationFee + notaryFee + appraisalFee;
  const grandTotal = sellerTotal + buyerTotal;

  const breakdown: RealEstateFeeLineItem[] = [
    {
      key: 'personalIncomeTax',
      payer: 'seller',
      labelVi: 'Thuế Thu nhập cá nhân (2%)',
      labelEn: 'Personal Income Tax (2%)',
      amount: personalIncomeTax,
      noteVi: isFamilyExempt
        ? 'Được miễn thuế do quan hệ gia đình trực hệ (vợ/chồng, cha mẹ - con)'
        : 'Bên bán có nghĩa vụ nộp 2% trên giá chuyển nhượng (trừ trường hợp duy nhất 1 nhà ở đủ điều kiện)',
      noteEn: isFamilyExempt
        ? 'Exempt for direct family transfers (spouses, parents-children)'
        : 'Paid by seller at 2% of transfer value (unless sole-residence exemption applies)',
    },
    {
      key: 'registrationFee',
      payer: 'buyer',
      labelVi: 'Lệ phí trước bạ nhà đất (0,5%)',
      labelEn: 'Property Registration Fee (0.5%)',
      amount: registrationFee,
      noteVi: isFamilyExempt
        ? 'Được miễn lệ phí trước bạ khi tặng cho/thừa kế giữa người thân trực hệ'
        : 'Bên mua nộp 0,5% (tối đa không quá 500.000.000 VNĐ/tài sản)',
      noteEn: isFamilyExempt
        ? 'Exempt for direct family gifts or inheritance'
        : 'Paid by buyer at 0.5% (capped at 500,000,000 VND per property)',
    },
    {
      key: 'notaryFee',
      payer: 'shared',
      labelVi: 'Phí công chứng hợp đồng (Biểu 2026)',
      labelEn: 'Tiered Notary Fee (2026 Schedule)',
      amount: notaryFee,
      noteVi: 'Tính lũy tiến theo giá trị hợp đồng (tối đa 8.000.000 VNĐ/hợp đồng)',
      noteEn: 'Calculated progressively by contract value (capped at 8,000,000 VND)',
    },
  ];

  if (appraisalFee > 0) {
    breakdown.push({
      key: 'appraisalFee',
      payer: 'buyer',
      labelVi: 'Phí thẩm định hồ sơ sang tên (0,15%)',
      labelEn: 'Title Transfer Appraisal Fee (~0.15%)',
      amount: appraisalFee,
      noteVi: 'Mức thu tham khảo theo HĐND cấp tỉnh (tối đa 5.000.000 VNĐ)',
      noteEn: 'Estimated provincial appraisal fee (capped at 5,000,000 VND)',
    });
  }

  return {
    transferValue,
    transactionType: input.transactionType,
    personalIncomeTax,
    registrationFee,
    notaryFee,
    appraisalFee,
    sellerTotal,
    buyerTotal,
    grandTotal,
    breakdown,
  };
}
