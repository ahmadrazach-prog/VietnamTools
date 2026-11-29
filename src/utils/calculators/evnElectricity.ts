export interface EvnTierConfig {
  tier: number;
  label: string;
  rangeLabel: string;
  capacityPerHousehold: number | null; // kWh per tier per household
  unitPrice: number; // đ/kWh before VAT (Quyết định 2892/QĐ-BCT, áp dụng từ 01/11/2026)
}

export const EVN_TIERS_2026: EvnTierConfig[] = [
  { tier: 1, label: 'Bậc 1', rangeLabel: '0 – 100 kWh', capacityPerHousehold: 100, unitPrice: 1_901 },
  { tier: 2, label: 'Bậc 2', rangeLabel: '101 – 200 kWh', capacityPerHousehold: 100, unitPrice: 2_289 },
  { tier: 3, label: 'Bậc 3', rangeLabel: '201 – 400 kWh', capacityPerHousehold: 200, unitPrice: 2_894 },
  { tier: 4, label: 'Bậc 4', rangeLabel: '401 – 700 kWh', capacityPerHousehold: 300, unitPrice: 3_456 },
  { tier: 5, label: 'Bậc 5', rangeLabel: 'Từ 701 kWh trở lên', capacityPerHousehold: null, unitPrice: 3_844 },
];

export interface EvnInput {
  kwh: number;
  households: number; // Số hộ dùng chung công tơ (mặc định 1)
  includeVat: boolean;
  vatRate?: number; // Mặc định 8%
}

export interface EvnTierBreakdown {
  tier: number;
  label: string;
  rangeLabel: string;
  limitKwh: number | null;
  usedKwh: number;
  unitPrice: number;
  amount: number;
}

export interface EvnResult {
  totalKwh: number;
  households: number;
  vatRate: number;
  includeVat: boolean;
  subtotalBeforeVat: number;
  vatAmount: number;
  totalPayable: number;
  averagePriceBeforeVat: number;
  averagePriceAfterVat: number;
  tiers: EvnTierBreakdown[];
}

export function calculateEvnBill2026(input: EvnInput): EvnResult {
  const totalKwh = Math.max(0, Math.round(input.kwh));
  const households = Math.max(1, Math.min(20, Math.round(input.households)));
  const vatRate = input.vatRate ?? 8;

  let remaining = totalKwh;
  let subtotalBeforeVat = 0;

  const tiers: EvnTierBreakdown[] = EVN_TIERS_2026.map((t) => {
    const limitKwh = t.capacityPerHousehold !== null ? t.capacityPerHousehold * households : null;
    const usedKwh =
      limitKwh === null ? Math.max(0, remaining) : Math.max(0, Math.min(remaining, limitKwh));
    remaining = Math.max(0, remaining - usedKwh);
    const amount = usedKwh * t.unitPrice;
    subtotalBeforeVat += amount;

    const scaledRange =
      households === 1
        ? t.rangeLabel
        : t.tier === 1
          ? `0 – ${100 * households} kWh`
          : t.tier === 2
            ? `${100 * households + 1} – ${200 * households} kWh`
            : t.tier === 3
              ? `${200 * households + 1} – ${400 * households} kWh`
              : t.tier === 4
                ? `${400 * households + 1} – ${700 * households} kWh`
                : `Từ ${700 * households + 1} kWh trở lên`;

    return {
      tier: t.tier,
      label: t.label,
      rangeLabel: scaledRange,
      limitKwh,
      usedKwh,
      unitPrice: t.unitPrice,
      amount,
    };
  });

  const vatAmount = input.includeVat ? Math.round(subtotalBeforeVat * (vatRate / 100)) : 0;
  const totalPayable = subtotalBeforeVat + vatAmount;
  const averagePriceBeforeVat = totalKwh > 0 ? subtotalBeforeVat / totalKwh : 0;
  const averagePriceAfterVat = totalKwh > 0 ? totalPayable / totalKwh : 0;

  return {
    totalKwh,
    households,
    vatRate,
    includeVat: input.includeVat,
    subtotalBeforeVat,
    vatAmount,
    totalPayable,
    averagePriceBeforeVat,
    averagePriceAfterVat,
    tiers,
  };
}
