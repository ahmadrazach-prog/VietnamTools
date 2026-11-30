export type SunExposureLevel = 'low' | 'moderate' | 'west_intense';

export interface AcBtuInput {
  /** Room floor area in m² (either entered directly or length × width) */
  areaM2: number;
  /** Ceiling height in meters (default 3.0m) */
  ceilingHeightM: number;
  sunExposure: SunExposureLevel;
  /** Number of regular occupants in the room */
  occupants: number;
  /** Number of heat-generating appliances (PC, TV, fridge, stove) */
  heatAppliances: number;
  /** Average daily AC usage hours (used for monthly kWh estimate, default 8h) */
  dailyHours?: number;
  /** Inverter model saves ~30% electricity vs non-inverter */
  isInverter?: boolean;
}

export interface AcRecommendationTier {
  hpLabel: string;
  btuNominal: number;
  avgRunningKwInverter: number;
  avgRunningKwStandard: number;
  suitabilityNoteVi: string;
  suitabilityNoteEn: string;
}

export interface AcBtuResult {
  areaM2: number;
  ceilingHeightM: number;
  volumeM3: number;
  baseBtu: number;
  exposureMultiplier: number;
  exposureAdjustmentBtu: number;
  occupantsBtu: number;
  appliancesBtu: number;
  requiredBtu: number;
  recommendedTier: AcRecommendationTier;
  estimatedMonthlyKwh: number;
  dailyHours: number;
  isInverter: boolean;
}

const EXPOSURE_FACTORS: Record<SunExposureLevel, { factor: number; vi: string; en: string }> = {
  low: { factor: 0.95, vi: 'Ít nắng / phòng kín mát (×0,95)', en: 'Shaded / Low Sun (×0.95)' },
  moderate: { factor: 1.0, vi: 'Nắng vừa / phòng tiêu chuẩn (×1,0)', en: 'Moderate Sun / Standard (×1.0)' },
  west_intense: {
    factor: 1.2,
    vi: 'Hướng Tây / nắng gắt / tầng áp mái (×1,2)',
    en: 'West-Facing / Intense Heat / Top Floor (×1.2)',
  },
};

const AC_TIERS: AcRecommendationTier[] = [
  {
    hpLabel: '1 HP',
    btuNominal: 9_000,
    avgRunningKwInverter: 0.55,
    avgRunningKwStandard: 0.85,
    suitabilityNoteVi: 'Phù hợp phòng ngủ nhỏ dưới 15 m² (~45 m³)',
    suitabilityNoteEn: 'Ideal for small bedrooms under 15 m² (~45 m³)',
  },
  {
    hpLabel: '1.5 HP',
    btuNominal: 12_000,
    avgRunningKwInverter: 0.78,
    avgRunningKwStandard: 1.15,
    suitabilityNoteVi: 'Phù hợp phòng ngủ lớn hoặc phòng làm việc 15 – 20 m²',
    suitabilityNoteEn: 'Ideal for master bedrooms or home offices 15–20 m²',
  },
  {
    hpLabel: '2 HP',
    btuNominal: 18_000,
    avgRunningKwInverter: 1.15,
    avgRunningKwStandard: 1.65,
    suitabilityNoteVi: 'Phù hợp phòng khách vừa hoặc phòng 20 – 30 m²',
    suitabilityNoteEn: 'Ideal for medium living rooms or 20–30 m² spaces',
  },
  {
    hpLabel: '2.5 HP',
    btuNominal: 24_000,
    avgRunningKwInverter: 1.55,
    avgRunningKwStandard: 2.2,
    suitabilityNoteVi: 'Phù hợp phòng khách rộng, văn phòng 30 – 40 m²',
    suitabilityNoteEn: 'Ideal for spacious living rooms or 30–40 m² offices',
  },
  {
    hpLabel: '3 HP+',
    btuNominal: 28_000,
    avgRunningKwInverter: 2.05,
    avgRunningKwStandard: 2.8,
    suitabilityNoteVi: 'Phòng rất rộng >40 m² — nên cân nhắc điều hòa tủ đứng hoặc chia 2 dàn lạnh',
    suitabilityNoteEn: 'Large >40 m² room — consider floor-standing unit or 2 split units',
  },
];

export function calculateAcBtuSizing(input: AcBtuInput): AcBtuResult {
  const areaM2 = Math.max(1, Number(input.areaM2) || 1);
  const ceilingHeightM = Math.max(2, Math.min(8, Number(input.ceilingHeightM) || 3));
  const volumeM3 = Number((areaM2 * ceilingHeightM).toFixed(2));
  const occupants = Math.max(0, Math.min(50, Math.round(input.occupants)));
  const heatAppliances = Math.max(0, Math.min(30, Math.round(input.heatAppliances)));
  const dailyHours = Math.max(1, Math.min(24, Number(input.dailyHours ?? 8)));
  const isInverter = input.isInverter ?? true;

  // Vietnam HVAC standard: 200 BTU per m³ (= 600 BTU/m² at 3.0m ceiling height)
  const baseBtu = Math.round(volumeM3 * 200);

  const exposureMultiplier = EXPOSURE_FACTORS[input.sunExposure].factor;
  const exposedBtu = Math.round(baseBtu * exposureMultiplier);
  const exposureAdjustmentBtu = exposedBtu - baseBtu;

  // First 2 occupants are accounted for in standard baseline; each extra person adds ~600 BTU/h
  const extraOccupants = Math.max(0, occupants - 2);
  const occupantsBtu = extraOccupants * 600;

  // Each heat-generating appliance (PC, TV, refrigerator, kitchen gear) adds ~500 BTU/h
  const appliancesBtu = heatAppliances * 500;

  const requiredBtu = Math.max(1_000, exposedBtu + occupantsBtu + appliancesBtu);

  const recommendedTier =
    AC_TIERS.find((tier) => requiredBtu <= tier.btuNominal * 1.05) ??
    AC_TIERS[AC_TIERS.length - 1];

  const runningKw = isInverter
    ? recommendedTier.avgRunningKwInverter
    : recommendedTier.avgRunningKwStandard;
  const estimatedMonthlyKwh = Math.round(runningKw * dailyHours * 30);

  return {
    areaM2,
    ceilingHeightM,
    volumeM3,
    baseBtu,
    exposureMultiplier,
    exposureAdjustmentBtu,
    occupantsBtu,
    appliancesBtu,
    requiredBtu,
    recommendedTier,
    estimatedMonthlyKwh,
    dailyHours,
    isInverter,
  };
}
