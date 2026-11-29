export interface ThptScoreInput {
  toan: number;
  nguVan: number;
  tuChon1: number;
  tuChon2: number;
  tuChon1Label: string;
  tuChon2Label: string;
  gpa10: number;
  gpa11: number;
  gpa12: number;
  priorityPoints: number; // Điểm ưu tiên (ĐƯT): 0, 0.25, 0.5
  incentivePoints: number; // Điểm khuyến khích (ĐKK): 0 - 4.0
}

export interface ThptScoreResult {
  totalExamScore: number;
  examAverage: number;
  kkContribution: number; // ĐKK / 4
  examWithKkAverage: number; // (Tổng 4 môn + ĐKK) / 4
  weightedGpa: number; // (ĐTB10 + 2*ĐTB11 + 3*ĐTB12) / 6
  rawGraduationScore: number;
  finalGraduationScore: number; // Làm tròn 2 chữ số thập phân
  hasFailingSubject: boolean; // Có môn <= 1,0 điểm (điểm liệt)
  failingSubjects: string[];
  passedGraduation: boolean; // Không bị điểm liệt và ĐXTN >= 5,00
  statusLabel: string;
}

function clampScore(value: number, max = 10): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(max, value));
}

export function calculateThptScore(input: ThptScoreInput): ThptScoreResult {
  const toan = clampScore(input.toan, 10);
  const nguVan = clampScore(input.nguVan, 10);
  const tuChon1 = clampScore(input.tuChon1, 10);
  const tuChon2 = clampScore(input.tuChon2, 10);

  const gpa10 = clampScore(input.gpa10, 10);
  const gpa11 = clampScore(input.gpa11, 10);
  const gpa12 = clampScore(input.gpa12, 10);

  const priorityPoints = clampScore(input.priorityPoints, 2);
  const incentivePoints = clampScore(input.incentivePoints, 4);

  const totalExamScore = toan + nguVan + tuChon1 + tuChon2;
  const examAverage = totalExamScore / 4;
  const kkContribution = incentivePoints / 4;
  const examWithKkAverage = (totalExamScore + incentivePoints) / 4;
  const weightedGpa = (gpa10 + 2 * gpa11 + 3 * gpa12) / 6;

  // Công thức xét tốt nghiệp THPT theo Thông tư 24/2024/TT-BGDĐT (áp dụng 2025–2026)
  const rawGraduationScore = (examWithKkAverage + weightedGpa) / 2 + priorityPoints;
  const finalGraduationScore = Math.round(rawGraduationScore * 100) / 100;

  const failingSubjects: string[] = [];
  if (toan <= 1.0) failingSubjects.push('Toán');
  if (nguVan <= 1.0) failingSubjects.push('Ngữ văn');
  if (tuChon1 <= 1.0) failingSubjects.push(input.tuChon1Label || 'Môn tự chọn 1');
  if (tuChon2 <= 1.0) failingSubjects.push(input.tuChon2Label || 'Môn tự chọn 2');

  const hasFailingSubject = failingSubjects.length > 0;
  const passedGraduation = !hasFailingSubject && finalGraduationScore >= 5.0;

  let statusLabel = 'Đủ điều kiện đỗ tốt nghiệp THPT';
  if (hasFailingSubject) {
    statusLabel = `Không đạt — Có môn điểm liệt (≤ 1,0): ${failingSubjects.join(', ')}`;
  } else if (finalGraduationScore < 5.0) {
    statusLabel = 'Chưa đạt — Điểm xét tốt nghiệp dưới 5,00';
  }

  return {
    totalExamScore,
    examAverage,
    kkContribution,
    examWithKkAverage,
    weightedGpa,
    rawGraduationScore,
    finalGraduationScore,
    hasFailingSubject,
    failingSubjects,
    passedGraduation,
    statusLabel,
  };
}
