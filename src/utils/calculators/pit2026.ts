export type SalaryRegion = 'I' | 'II' | 'III' | 'IV';

// Mức lương cơ sở từ 01/07/2026 theo Nghị định 161/2026/NĐ-CP (trước đó: 2.340.000 ₫).
export const BASE_SALARY_2026 = 2_530_000;
export const BHXH_BHYT_CAP_2026 = 20 * BASE_SALARY_2026; // 50.600.000 VNĐ

export const REGION_MIN_WAGE_2026: Record<
  SalaryRegion,
  { label: string; minWage: number; bhtnCap: number; areas: string }
> = {
  I: {
    label: 'Vùng I',
    minWage: 5_310_000,
    bhtnCap: 20 * 5_310_000,
    areas: 'Hà Nội, TP.HCM, Hải Phòng, Bình Dương, Đồng Nai...',
  },
  II: {
    label: 'Vùng II',
    minWage: 4_730_000,
    bhtnCap: 20 * 4_730_000,
    areas: 'Đà Nẵng, Cần Thơ, Bắc Ninh, Quảng Ninh, Khánh Hòa...',
  },
  III: {
    label: 'Vùng III',
    minWage: 4_140_000,
    bhtnCap: 20 * 4_140_000,
    areas: 'Các thành phố trực thuộc tỉnh và thị xã...',
  },
  IV: {
    label: 'Vùng IV',
    minWage: 3_700_000,
    bhtnCap: 20 * 3_700_000,
    areas: 'Các địa bàn còn lại',
  },
};

export const PERSONAL_DEDUCTION_2026 = 15_500_000;
export const DEPENDENT_DEDUCTION_2026 = 6_200_000;

export const EMPLOYEE_INSURANCE_RATES = {
  bhxh: 0.08,
  bhyt: 0.015,
  bhtn: 0.01,
  total: 0.105,
};

export const EMPLOYER_INSURANCE_RATES = {
  bhxh: 0.175, // 14% hưu trí tử tuất + 3% ốm đau thai sản + 0,5% TNLĐ-BNN
  bhyt: 0.03,
  bhtn: 0.01,
  total: 0.215,
};

export interface PitBracket {
  level: number;
  label: string;
  min: number;
  max: number | null;
  rate: number;
}

export const PIT_BRACKETS_2026: PitBracket[] = [
  { level: 1, label: 'Đến 10 triệu', min: 0, max: 10_000_000, rate: 0.05 },
  { level: 2, label: 'Trên 10 đến 30 triệu', min: 10_000_000, max: 30_000_000, rate: 0.1 },
  { level: 3, label: 'Trên 30 đến 60 triệu', min: 30_000_000, max: 60_000_000, rate: 0.2 },
  { level: 4, label: 'Trên 60 đến 100 triệu', min: 60_000_000, max: 100_000_000, rate: 0.3 },
  { level: 5, label: 'Trên 100 triệu', min: 100_000_000, max: null, rate: 0.35 },
];

export interface PitBracketBreakdown {
  level: number;
  label: string;
  rate: number;
  taxableAmount: number;
  taxAmount: number;
}

export function calculatePit2026(taxableIncome: number): {
  totalTax: number;
  brackets: PitBracketBreakdown[];
  effectiveRateOnTaxable: number;
} {
  const safeTaxable = Math.max(0, taxableIncome);
  let totalTax = 0;

  const brackets: PitBracketBreakdown[] = PIT_BRACKETS_2026.map((b) => {
    if (safeTaxable <= b.min) {
      return {
        level: b.level,
        label: b.label,
        rate: b.rate,
        taxableAmount: 0,
        taxAmount: 0,
      };
    }
    const upper = b.max === null ? safeTaxable : Math.min(safeTaxable, b.max);
    const amountInBracket = Math.max(0, upper - b.min);
    const taxInBracket = amountInBracket * b.rate;
    totalTax += taxInBracket;
    return {
      level: b.level,
      label: b.label,
      rate: b.rate,
      taxableAmount: amountInBracket,
      taxAmount: taxInBracket,
    };
  });

  return {
    totalTax: Math.round(totalTax),
    brackets,
    effectiveRateOnTaxable: safeTaxable > 0 ? (totalTax / safeTaxable) * 100 : 0,
  };
}

export interface SalaryCalculationInput {
  amount: number;
  dependents: number;
  region: SalaryRegion;
  insuranceMode: 'official' | 'custom';
  customInsuranceSalary: number;
  otherDeductions?: number;
}

export interface SalaryCalculationResult {
  gross: number;
  net: number;
  insuranceBaseBhxhBhyt: number;
  insuranceBaseBhtn: number;
  employeeBhxh: number;
  employeeBhyt: number;
  employeeBhtn: number;
  employeeInsuranceTotal: number;
  incomeBeforeTax: number;
  personalDeduction: number;
  dependentDeduction: number;
  otherDeductions: number;
  totalDeductions: number;
  taxableIncome: number;
  pitTotal: number;
  pitBrackets: PitBracketBreakdown[];
  effectivePitRate: number;
  employerBhxh: number;
  employerBhyt: number;
  employerBhtn: number;
  employerInsuranceTotal: number;
  totalEmployerCost: number;
}

export function calculateGrossToNet2026(input: SalaryCalculationInput): SalaryCalculationResult {
  const gross = Math.max(0, Math.round(input.amount));
  const dependents = Math.max(0, Math.floor(input.dependents));
  const otherDeductions = Math.max(0, Math.round(input.otherDeductions ?? 0));

  const rawInsuranceBase =
    input.insuranceMode === 'custom'
      ? Math.max(0, Math.round(input.customInsuranceSalary))
      : gross;

  const regionConfig = REGION_MIN_WAGE_2026[input.region];
  const insuranceBaseBhxhBhyt = Math.min(rawInsuranceBase, BHXH_BHYT_CAP_2026);
  const insuranceBaseBhtn = Math.min(rawInsuranceBase, regionConfig.bhtnCap);

  const employeeBhxh = Math.round(insuranceBaseBhxhBhyt * EMPLOYEE_INSURANCE_RATES.bhxh);
  const employeeBhyt = Math.round(insuranceBaseBhxhBhyt * EMPLOYEE_INSURANCE_RATES.bhyt);
  const employeeBhtn = Math.round(insuranceBaseBhtn * EMPLOYEE_INSURANCE_RATES.bhtn);
  const employeeInsuranceTotal = employeeBhxh + employeeBhyt + employeeBhtn;

  const incomeBeforeTax = Math.max(0, gross - employeeInsuranceTotal);
  const personalDeduction = PERSONAL_DEDUCTION_2026;
  const dependentDeduction = dependents * DEPENDENT_DEDUCTION_2026;
  const totalDeductions = personalDeduction + dependentDeduction + otherDeductions;
  const taxableIncome = Math.max(0, incomeBeforeTax - totalDeductions);

  const pit = calculatePit2026(taxableIncome);
  const pitTotal = pit.totalTax;
  const net = Math.max(0, incomeBeforeTax - pitTotal);

  const employerBhxh = Math.round(insuranceBaseBhxhBhyt * EMPLOYER_INSURANCE_RATES.bhxh);
  const employerBhyt = Math.round(insuranceBaseBhxhBhyt * EMPLOYER_INSURANCE_RATES.bhyt);
  const employerBhtn = Math.round(insuranceBaseBhtn * EMPLOYER_INSURANCE_RATES.bhtn);
  const employerInsuranceTotal = employerBhxh + employerBhyt + employerBhtn;
  const totalEmployerCost = gross + employerInsuranceTotal;

  return {
    gross,
    net,
    insuranceBaseBhxhBhyt,
    insuranceBaseBhtn,
    employeeBhxh,
    employeeBhyt,
    employeeBhtn,
    employeeInsuranceTotal,
    incomeBeforeTax,
    personalDeduction,
    dependentDeduction,
    otherDeductions,
    totalDeductions,
    taxableIncome,
    pitTotal,
    pitBrackets: pit.brackets,
    effectivePitRate: gross > 0 ? (pitTotal / gross) * 100 : 0,
    employerBhxh,
    employerBhyt,
    employerBhtn,
    employerInsuranceTotal,
    totalEmployerCost,
  };
}

/**
 * Exact binary-search inversion from target Net to Gross within 1 VNĐ precision.
 */
export function calculateNetToGross2026(input: SalaryCalculationInput): SalaryCalculationResult {
  const targetNet = Math.max(0, Math.round(input.amount));
  if (targetNet === 0) {
    return calculateGrossToNet2026({ ...input, amount: 0 });
  }

  let low = targetNet;
  let high = Math.max(targetNet * 2 + 20_000_000, 100_000_000);

  while (calculateGrossToNet2026({ ...input, amount: high }).net < targetNet) {
    high *= 2;
  }

  for (let i = 0; i < 60; i++) {
    const mid = Math.floor((low + high) / 2);
    const res = calculateGrossToNet2026({ ...input, amount: mid });
    if (res.net < targetNet) {
      low = mid + 1;
    } else {
      high = mid;
    }
    if (low >= high) break;
  }

  // Refine around converged gross for exact 1 VNĐ match
  let best = calculateGrossToNet2026({ ...input, amount: low });
  let bestDiff = Math.abs(best.net - targetNet);

  for (let candidate = Math.max(0, low - 3); candidate <= low + 3; candidate++) {
    const res = calculateGrossToNet2026({ ...input, amount: candidate });
    const diff = Math.abs(res.net - targetNet);
    if (diff < bestDiff) {
      best = res;
      bestDiff = diff;
    }
  }

  return best;
}
