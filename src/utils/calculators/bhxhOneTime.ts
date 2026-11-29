export interface BhxhPeriod {
  id: string;
  startMonth: number; // 1-12
  startYear: number;
  endMonth: number; // 1-12
  endYear: number;
  monthlySalary: number; // VNĐ
  adjustmentFactor: number; // Hệ số trượt giá (mặc định 1.0)
}

export interface BhxhPeriodDetail {
  id: string;
  label: string;
  months: number;
  pre2014Months: number;
  from2014Months: number;
  monthlySalary: number;
  adjustmentFactor: number;
  adjustedMonthlySalary: number;
  periodTotalSalary: number;
  isValid: boolean;
}

export interface BhxhOneTimeResult {
  totalMonths: number;
  pre2014Months: number;
  from2014Months: number;
  convertedPre2014Years: number;
  convertedFrom2014Years: number;
  totalConvertedYears: number;
  totalAdjustedSalary: number;
  averageMonthlySalary: number; // Mbqtl
  pre2014Benefit: number; // 1.5 x Mbqtl x yearsPre2014
  from2014Benefit: number; // 2.0 x Mbqtl x yearsFrom2014
  totalBenefit: number;
  isUnderOneYear: boolean;
  roundingNote: string;
  details: BhxhPeriodDetail[];
}

function roundOddMonthsToYears(oddMonths: number): number {
  if (oddMonths <= 0) return 0;
  if (oddMonths <= 6) return 0.5;
  return 1;
}

export function calculateBhxhOneTime2026(periods: BhxhPeriod[]): BhxhOneTimeResult {
  let totalMonths = 0;
  let pre2014Months = 0;
  let from2014Months = 0;
  let totalAdjustedSalary = 0;

  const details: BhxhPeriodDetail[] = periods.map((p) => {
    const startIndex = p.startYear * 12 + (p.startMonth - 1);
    const endIndex = p.endYear * 12 + (p.endMonth - 1);
    const isValid = endIndex >= startIndex && p.monthlySalary >= 0;
    const months = isValid ? endIndex - startIndex + 1 : 0;

    const jan2014Index = 2014 * 12; // Tháng 1/2014
    let pPre2014 = 0;
    let pFrom2014 = 0;

    if (isValid && months > 0) {
      if (endIndex < jan2014Index) {
        pPre2014 = months;
      } else if (startIndex >= jan2014Index) {
        pFrom2014 = months;
      } else {
        pPre2014 = jan2014Index - startIndex;
        pFrom2014 = endIndex - jan2014Index + 1;
      }
    }

    const factor = p.adjustmentFactor > 0 ? p.adjustmentFactor : 1;
    const adjustedMonthlySalary = Math.round(p.monthlySalary * factor);
    const periodTotalSalary = adjustedMonthlySalary * months;

    totalMonths += months;
    pre2014Months += pPre2014;
    from2014Months += pFrom2014;
    totalAdjustedSalary += periodTotalSalary;

    const pad = (m: number) => String(m).padStart(2, '0');
    return {
      id: p.id,
      label: `${pad(p.startMonth)}/${p.startYear} – ${pad(p.endMonth)}/${p.endYear}`,
      months,
      pre2014Months: pPre2014,
      from2014Months: pFrom2014,
      monthlySalary: p.monthlySalary,
      adjustmentFactor: factor,
      adjustedMonthlySalary,
      periodTotalSalary,
      isValid,
    };
  });

  if (totalMonths === 0) {
    return {
      totalMonths: 0,
      pre2014Months: 0,
      from2014Months: 0,
      convertedPre2014Years: 0,
      convertedFrom2014Years: 0,
      totalConvertedYears: 0,
      totalAdjustedSalary: 0,
      averageMonthlySalary: 0,
      pre2014Benefit: 0,
      from2014Benefit: 0,
      totalBenefit: 0,
      isUnderOneYear: false,
      roundingNote: 'Chưa có giai đoạn đóng BHXH hợp lệ.',
      details,
    };
  }

  const averageMonthlySalary = Math.round(totalAdjustedSalary / totalMonths);
  const isUnderOneYear = totalMonths < 12;

  if (isUnderOneYear) {
    // Đóng chưa đủ 1 năm: bằng 22% tổng mức lương đã đóng, tối đa 2 tháng Mbqtl
    const benefit = Math.min(
      Math.round(totalAdjustedSalary * 0.22),
      Math.round(averageMonthlySalary * 2)
    );
    return {
      totalMonths,
      pre2014Months,
      from2014Months,
      convertedPre2014Years: 0,
      convertedFrom2014Years: 0,
      totalConvertedYears: 0,
      totalAdjustedSalary,
      averageMonthlySalary,
      pre2014Benefit: 0,
      from2014Benefit: benefit,
      totalBenefit: benefit,
      isUnderOneYear: true,
      roundingNote: `Đóng dưới 1 năm (${totalMonths} tháng): hưởng 22% tổng mức lương đã đóng, tối đa không quá 2 tháng Mbqtl.`,
      details,
    };
  }

  // Theo quy định: tháng lẻ trước 2014 được chuyển sang giai đoạn từ 2014 trở đi
  const pre2014FullYears = Math.floor(pre2014Months / 12);
  const pre2014Remainder = pre2014Months % 12;

  let convertedPre2014Years = pre2014FullYears;
  let convertedFrom2014Years = 0;
  let roundingNote = '';

  if (from2014Months > 0) {
    const combinedFrom2014Months = from2014Months + pre2014Remainder;
    const from2014FullYears = Math.floor(combinedFrom2014Months / 12);
    const oddMonths = combinedFrom2014Months % 12;
    const roundedOddYears = roundOddMonthsToYears(oddMonths);
    convertedFrom2014Years = from2014FullYears + roundedOddYears;

    if (oddMonths === 0) {
      roundingNote = 'Số năm đóng tròn, không phát sinh tháng lẻ.';
    } else if (oddMonths <= 6) {
      roundingNote = `Có ${oddMonths} tháng lẻ (từ 1–6 tháng) được làm tròn thành 0,5 năm (hệ số 2 tháng/năm).`;
    } else {
      roundingNote = `Có ${oddMonths} tháng lẻ (từ 7–11 tháng) được làm tròn thành 1 năm (hệ số 2 tháng/năm).`;
    }
    if (pre2014Remainder > 0) {
      roundingNote = `Chuyển ${pre2014Remainder} tháng lẻ trước 2014 sang giai đoạn từ 2014. ` + roundingNote;
    }
  } else {
    const roundedOddYears = roundOddMonthsToYears(pre2014Remainder);
    convertedPre2014Years = pre2014FullYears + roundedOddYears;
    roundingNote =
      pre2014Remainder === 0
        ? 'Toàn bộ thời gian đóng trước năm 2014 (hệ số 1,5 tháng/năm).'
        : `Có ${pre2014Remainder} tháng lẻ trước 2014 được làm tròn thành ${roundedOddYears === 0.5 ? '0,5' : '1'} năm.`;
  }

  const pre2014Benefit = Math.round(1.5 * averageMonthlySalary * convertedPre2014Years);
  const from2014Benefit = Math.round(2.0 * averageMonthlySalary * convertedFrom2014Years);
  const totalBenefit = pre2014Benefit + from2014Benefit;

  return {
    totalMonths,
    pre2014Months,
    from2014Months,
    convertedPre2014Years,
    convertedFrom2014Years,
    totalConvertedYears: convertedPre2014Years + convertedFrom2014Years,
    totalAdjustedSalary,
    averageMonthlySalary,
    pre2014Benefit,
    from2014Benefit,
    totalBenefit,
    isUnderOneYear: false,
    roundingNote,
    details,
  };
}
