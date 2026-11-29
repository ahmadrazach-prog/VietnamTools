export type LoanMethod = 'reducing_balance' | 'flat_rate';

export interface LoanInput {
  principal: number;
  termMonths: number;
  annualInterestRate: number; // % per year
  promoZeroMonths: number; // optional 0% grace period months
  method: LoanMethod;
}

export interface LoanScheduleRow {
  month: number;
  openingBalance: number;
  principalPayment: number;
  interestPayment: number;
  totalPayment: number;
  closingBalance: number;
  isPromo: boolean;
}

export interface LoanResult {
  principal: number;
  termMonths: number;
  annualInterestRate: number;
  promoZeroMonths: number;
  method: LoanMethod;
  firstMonthPayment: number;
  highestMonthPayment: number;
  lowestMonthPayment: number;
  averageMonthPayment: number;
  totalInterest: number;
  totalPayment: number;
  effectiveInterestRatio: number; // totalInterest / principal * 100
  schedule: LoanScheduleRow[];
}

export function calculateLoan(input: LoanInput): LoanResult {
  const principal = Math.max(0, Math.round(input.principal));
  const termMonths = Math.max(1, Math.min(480, Math.round(input.termMonths)));
  const annualInterestRate = Math.max(0, input.annualInterestRate);
  const promoZeroMonths = Math.max(0, Math.min(termMonths, Math.round(input.promoZeroMonths)));
  const monthlyRate = annualInterestRate / 100 / 12;

  const schedule: LoanScheduleRow[] = [];
  let remaining = principal;
  let totalInterest = 0;
  let totalPayment = 0;
  let highestMonthPayment = 0;
  let lowestMonthPayment = Number.POSITIVE_INFINITY;

  const basePrincipalPerMonth = principal / termMonths;

  for (let month = 1; month <= termMonths; month++) {
    const isPromo = month <= promoZeroMonths;
    const openingBalance = remaining;
    const principalPayment =
      month === termMonths ? Math.round(openingBalance) : Math.round(basePrincipalPerMonth);

    let interestPayment = 0;
    if (!isPromo && monthlyRate > 0) {
      if (input.method === 'reducing_balance') {
        interestPayment = Math.round(openingBalance * monthlyRate);
      } else {
        interestPayment = Math.round(principal * monthlyRate);
      }
    }

    const monthTotal = principalPayment + interestPayment;
    const closingBalance = Math.max(0, openingBalance - principalPayment);

    schedule.push({
      month,
      openingBalance,
      principalPayment,
      interestPayment,
      totalPayment: monthTotal,
      closingBalance,
      isPromo,
    });

    remaining = closingBalance;
    totalInterest += interestPayment;
    totalPayment += monthTotal;
    if (monthTotal > highestMonthPayment) highestMonthPayment = monthTotal;
    if (monthTotal < lowestMonthPayment) lowestMonthPayment = monthTotal;
  }

  return {
    principal,
    termMonths,
    annualInterestRate,
    promoZeroMonths,
    method: input.method,
    firstMonthPayment: schedule[0]?.totalPayment ?? 0,
    highestMonthPayment,
    lowestMonthPayment: schedule.length > 0 ? lowestMonthPayment : 0,
    averageMonthPayment: termMonths > 0 ? Math.round(totalPayment / termMonths) : 0,
    totalInterest,
    totalPayment,
    effectiveInterestRatio: principal > 0 ? (totalInterest / principal) * 100 : 0,
    schedule,
  };
}

export type CompoundFrequency = 'monthly' | 'quarterly' | 'annually' | 'daily';

export const COMPOUND_FREQUENCY_MAP: Record<
  CompoundFrequency,
  { label: string; periodsPerYear: number }
> = {
  monthly: { label: 'Hàng tháng (12 lần/năm)', periodsPerYear: 12 },
  quarterly: { label: 'Hàng quý (4 lần/năm)', periodsPerYear: 4 },
  annually: { label: 'Hàng năm (1 lần/năm)', periodsPerYear: 1 },
  daily: { label: 'Hàng ngày (365 lần/năm)', periodsPerYear: 365 },
};

export interface CompoundInput {
  initialPrincipal: number;
  monthlyContribution: number;
  annualRate: number; // %
  years: number;
  frequency: CompoundFrequency;
}

export interface CompoundYearlyRow {
  year: number;
  startingBalance: number;
  yearlyContribution: number;
  yearlyInterest: number;
  totalContributed: number;
  totalInterest: number;
  endingBalance: number;
}

export interface CompoundResult {
  initialPrincipal: number;
  monthlyContribution: number;
  annualRate: number;
  years: number;
  frequency: CompoundFrequency;
  finalBalance: number;
  totalContributed: number;
  totalInterest: number;
  interestSharePercent: number;
  multipleOnPrincipal: number;
  yearlyRows: CompoundYearlyRow[];
}

export function calculateCompoundInterest(input: CompoundInput): CompoundResult {
  const initialPrincipal = Math.max(0, Math.round(input.initialPrincipal));
  const monthlyContribution = Math.max(0, Math.round(input.monthlyContribution));
  const annualRate = Math.max(0, input.annualRate);
  const years = Math.max(1, Math.min(60, Math.round(input.years)));

  const n = COMPOUND_FREQUENCY_MAP[input.frequency].periodsPerYear;
  const r = annualRate / 100;
  // Convert nominal annual rate compounded n times/year to effective monthly rate
  const effectiveMonthlyRate = r > 0 ? Math.pow(1 + r / n, n / 12) - 1 : 0;

  let balance = initialPrincipal;
  let totalContributed = initialPrincipal;
  const yearlyRows: CompoundYearlyRow[] = [];

  for (let year = 1; year <= years; year++) {
    const startingBalance = balance;
    let yearlyInterest = 0;
    let yearlyContribution = 0;

    for (let m = 1; m <= 12; m++) {
      const monthInterest = balance * effectiveMonthlyRate;
      balance += monthInterest + monthlyContribution;
      yearlyInterest += monthInterest;
      yearlyContribution += monthlyContribution;
      totalContributed += monthlyContribution;
    }

    const roundedEnd = Math.round(balance);
    const totalInterest = Math.max(0, roundedEnd - totalContributed);

    yearlyRows.push({
      year,
      startingBalance: Math.round(startingBalance),
      yearlyContribution: Math.round(yearlyContribution),
      yearlyInterest: Math.round(yearlyInterest),
      totalContributed: Math.round(totalContributed),
      totalInterest,
      endingBalance: roundedEnd,
    });
  }

  const finalBalance = yearlyRows[yearlyRows.length - 1]?.endingBalance ?? initialPrincipal;
  const totalInterest = Math.max(0, finalBalance - totalContributed);
  const interestSharePercent = finalBalance > 0 ? (totalInterest / finalBalance) * 100 : 0;
  const multipleOnPrincipal = totalContributed > 0 ? finalBalance / totalContributed : 1;

  return {
    initialPrincipal,
    monthlyContribution,
    annualRate,
    years,
    frequency: input.frequency,
    finalBalance,
    totalContributed,
    totalInterest,
    interestSharePercent,
    multipleOnPrincipal,
    yearlyRows,
  };
}
