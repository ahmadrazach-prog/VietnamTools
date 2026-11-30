export type SavingsTermMode = 'months' | 'days';
export type SavingsPayoutMode = 'end_of_term' | 'monthly';

export interface SavingsInterestInput {
  depositAmount: number; // Số tiền gửi tiết kiệm (VNĐ)
  termMode: SavingsTermMode;
  termMonths: number; // Kỳ hạn theo tháng (1, 2, 3, 6, 9, 12, 18, 24, 36...)
  customDays: number; // Kỳ hạn theo số ngày thực tế
  annualRate: number; // Lãi suất (%/năm)
  payoutMode: SavingsPayoutMode; // Lĩnh lãi cuối kỳ vs Lĩnh lãi hàng tháng
}

export interface SavingsInterestResult {
  depositAmount: number;
  termMode: SavingsTermMode;
  termMonths: number;
  effectiveDays: number;
  annualRate: number;
  payoutMode: SavingsPayoutMode;
  totalInterest: number; // Tổng tiền lãi nhận được
  monthlyEquivalentInterest: number; // Tiền lãi quy đổi bình quân mỗi tháng
  dailyEquivalentInterest: number; // Tiền lãi bình quân mỗi ngày
  totalMaturityBalance: number; // Tổng gốc + lãi nhận được
  effectiveYieldPercent: number; // Tỷ suất sinh lời thực tế cho cả kỳ hạn (%)
}

export const SAVINGS_MONTH_PRESETS = [1, 2, 3, 6, 9, 12, 18, 24, 36];

export function calculateSavingsInterest(input: SavingsInterestInput): SavingsInterestResult {
  const depositAmount = Math.max(0, Math.round(input.depositAmount));
  const annualRate = Math.max(0, Math.min(30, input.annualRate));
  const termMonths = Math.max(1, Math.min(120, Math.round(input.termMonths)));
  const customDays = Math.max(1, Math.min(3650, Math.round(input.customDays)));

  let totalInterest = 0;
  let monthlyEquivalentInterest = 0;
  let effectiveDays = 0;

  if (input.termMode === 'months') {
    totalInterest = Math.round(depositAmount * (annualRate / 100) * (termMonths / 12));
    monthlyEquivalentInterest = Math.round(totalInterest / termMonths);
    effectiveDays = Math.round(termMonths * 30.4167);
  } else {
    totalInterest = Math.round(depositAmount * (annualRate / 100) * (customDays / 365));
    monthlyEquivalentInterest = Math.round((totalInterest / customDays) * 30);
    effectiveDays = customDays;
  }

  const dailyEquivalentInterest = effectiveDays > 0 ? Math.round(totalInterest / effectiveDays) : 0;
  const totalMaturityBalance = depositAmount + totalInterest;
  const effectiveYieldPercent =
    depositAmount > 0 ? (totalInterest / depositAmount) * 100 : 0;

  return {
    depositAmount,
    termMode: input.termMode,
    termMonths,
    effectiveDays,
    annualRate,
    payoutMode: input.payoutMode,
    totalInterest,
    monthlyEquivalentInterest,
    dailyEquivalentInterest,
    totalMaturityBalance,
    effectiveYieldPercent,
  };
}
