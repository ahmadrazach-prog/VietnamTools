export type FoundationType = 'mong_don' | 'mong_bang' | 'mong_coc';
export type RoofType = 'mai_ton' | 'mai_bang' | 'mai_thai_nhat';
export type ConstructionPackageTier = 'xay_tho' | 'tron_goi_pho_thong' | 'tron_goi_cao_cap';

export interface HouseConstructionInput {
  /** Diện tích sàn mỗi tầng / diện tích đất xây dựng (m²) */
  plotAreaM2: number;
  /** Số tầng (bao gồm tầng trệt, ví dụ 1 = nhà cấp 4, 3 = 1 trệt 2 lầu) */
  floors: number;
  foundationType: FoundationType;
  roofType: RoofType;
  packageTier: ConstructionPackageTier;
  /** Đơn giá xây dựng tùy chỉnh (VNĐ/m²). Nếu bỏ trống sẽ dùng đơn giá mặc định 2026 của gói */
  customUnitRateVnd?: number;
}

export interface AreaConversionItem {
  key: string;
  labelVi: string;
  labelEn: string;
  ratioPercent: number;
  convertedAreaM2: number;
  estimatedCostVnd: number;
}

export interface HouseConstructionResult {
  plotAreaM2: number;
  floors: number;
  foundationAreaM2: number;
  floorsAreaM2: number;
  roofAreaM2: number;
  totalConvertedAreaM2: number;
  unitRateVnd: number;
  totalBudgetVnd: number;
  costPerPlotM2Vnd: number;
  breakdown: AreaConversionItem[];
}

export const FOUNDATION_COEFFICIENTS: Record<
  FoundationType,
  { ratio: number; labelVi: string; labelEn: string }
> = {
  mong_don: { ratio: 0.3, labelVi: 'Móng đơn (30%)', labelEn: 'Single Footing (30%)' },
  mong_coc: { ratio: 0.4, labelVi: 'Móng cọc (40%)', labelEn: 'Pile Foundation (40%)' },
  mong_bang: { ratio: 0.5, labelVi: 'Móng băng (50%)', labelEn: 'Strip Foundation (50%)' },
};

export const ROOF_COEFFICIENTS: Record<
  RoofType,
  { ratio: number; labelVi: string; labelEn: string }
> = {
  mai_ton: { ratio: 0.3, labelVi: 'Mái tôn (30%)', labelEn: 'Corrugated Metal Roof (30%)' },
  mai_bang: {
    ratio: 0.5,
    labelVi: 'Mái bằng bê tông cốt thép (50%)',
    labelEn: 'Flat Reinforced Concrete Roof (50%)',
  },
  mai_thai_nhat: {
    ratio: 0.7,
    labelVi: 'Mái Thái / Mái Nhật lợp ngói (70%)',
    labelEn: 'Thai / Japanese Tiled Roof (70%)',
  },
};

export const PACKAGE_DEFAULT_RATES_2026: Record<
  ConstructionPackageTier,
  { defaultRateVnd: number; labelVi: string; labelEn: string; rangeHintVi: string; rangeHintEn: string }
> = {
  xay_tho: {
    defaultRateVnd: 3_650_000,
    labelVi: 'Xây thô & nhân công hoàn thiện',
    labelEn: 'Shell & Finishing Labor',
    rangeHintVi: '3,4 – 4,0 triệu/m²',
    rangeHintEn: '3.4M – 4.0M VND/m²',
  },
  tron_goi_pho_thong: {
    defaultRateVnd: 6_200_000,
    labelVi: 'Trọn gói chìa khóa trao tay (Phổ thông)',
    labelEn: 'Turnkey Full Package (Standard)',
    rangeHintVi: '5,8 – 6,8 triệu/m²',
    rangeHintEn: '5.8M – 6.8M VND/m²',
  },
  tron_goi_cao_cap: {
    defaultRateVnd: 7_800_000,
    labelVi: 'Trọn gói chìa khóa trao tay (Khá – Cao cấp)',
    labelEn: 'Turnkey Full Package (Premium)',
    rangeHintVi: '7,2 – 9,0 triệu/m²',
    rangeHintEn: '7.2M – 9.0M VND/m²',
  },
};

export function calculateHouseConstruction2026(
  input: HouseConstructionInput
): HouseConstructionResult {
  const plotAreaM2 = Math.max(10, Number(input.plotAreaM2) || 10);
  const floors = Math.max(1, Math.min(10, Math.round(input.floors)));

  const foundationInfo = FOUNDATION_COEFFICIENTS[input.foundationType];
  const roofInfo = ROOF_COEFFICIENTS[input.roofType];
  const packageInfo = PACKAGE_DEFAULT_RATES_2026[input.packageTier];

  const unitRateVnd = Math.max(
    1_000_000,
    Math.round(input.customUnitRateVnd ?? packageInfo.defaultRateVnd)
  );

  const foundationAreaM2 = Number((plotAreaM2 * foundationInfo.ratio).toFixed(2));
  const floorsAreaM2 = Number((plotAreaM2 * floors).toFixed(2));
  const roofAreaM2 = Number((plotAreaM2 * roofInfo.ratio).toFixed(2));
  const totalConvertedAreaM2 = Number(
    (foundationAreaM2 + floorsAreaM2 + roofAreaM2).toFixed(2)
  );

  const foundationCost = Math.round(foundationAreaM2 * unitRateVnd);
  const floorsCost = Math.round(floorsAreaM2 * unitRateVnd);
  const roofCost = Math.round(roofAreaM2 * unitRateVnd);
  const totalBudgetVnd = foundationCost + floorsCost + roofCost;
  const costPerPlotM2Vnd = Math.round(totalBudgetVnd / plotAreaM2);

  const breakdown: AreaConversionItem[] = [
    {
      key: 'foundation',
      labelVi: `Phần móng — ${foundationInfo.labelVi}`,
      labelEn: `Foundation — ${foundationInfo.labelEn}`,
      ratioPercent: Math.round(foundationInfo.ratio * 100),
      convertedAreaM2: foundationAreaM2,
      estimatedCostVnd: foundationCost,
    },
    {
      key: 'floors',
      labelVi: `Phần thân (${floors} tầng × 100% diện tích sàn)`,
      labelEn: `Main Structure (${floors} floor${floors > 1 ? 's' : ''} × 100% floor area)`,
      ratioPercent: floors * 100,
      convertedAreaM2: floorsAreaM2,
      estimatedCostVnd: floorsCost,
    },
    {
      key: 'roof',
      labelVi: `Phần mái — ${roofInfo.labelVi}`,
      labelEn: `Roof — ${roofInfo.labelEn}`,
      ratioPercent: Math.round(roofInfo.ratio * 100),
      convertedAreaM2: roofAreaM2,
      estimatedCostVnd: roofCost,
    },
  ];

  return {
    plotAreaM2,
    floors,
    foundationAreaM2,
    floorsAreaM2,
    roofAreaM2,
    totalConvertedAreaM2,
    unitRateVnd,
    totalBudgetVnd,
    costPerPlotM2Vnd,
    breakdown,
  };
}
