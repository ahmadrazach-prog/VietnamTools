/**
 * PHẦN 1: TÍNH ĐIỂM TRUNG BÌNH MÔN THCS & THPT (THÔNG TƯ 22/2021/TT-BGDĐT)
 * - ĐTBmHK = (Tổng ĐĐGtx + 2 * ĐĐGgk + 3 * ĐĐGck) / (Số bài ĐĐGtx + 5)
 * - ĐTBmCN = (ĐTBmHK1 + 2 * ĐTBmHK2) / 3
 * - Làm tròn đến 1 chữ số thập phân
 */

export interface HighSchoolSubjectSemesterInput {
  subjectName: string;
  /** Danh sách điểm đánh giá thường xuyên (Hệ số 1) */
  regularScores: number[];
  /** Điểm đánh giá giữa kỳ (Hệ số 2) */
  midtermScore: number;
  /** Điểm đánh giá cuối kỳ (Hệ số 3) */
  finalScore: number;
}

export interface HighSchoolSubjectResult {
  subjectName: string;
  regularSum: number;
  regularCount: number;
  weightedTotal: number;
  totalCoefficient: number;
  semesterAverage: number; // ĐTBmHK (làm tròn 1 chữ số thập phân)
}

export type HighSchoolAcademicRank = 'Tot' | 'Kha' | 'Dat' | 'ChuaDat';

export interface HighSchoolTermEvaluationResult {
  subjects: HighSchoolSubjectResult[];
  overallArithmeticMean: number;
  rank: HighSchoolAcademicRank;
  rankLabelVi: string;
  rankLabelEn: string;
  qualifiedSubjectsAbove8: number;
  qualifiedSubjectsAbove65: number;
  qualifiedSubjectsAbove5: number;
  minSubjectScore: number;
}

function roundTo1Decimal(num: number): number {
  return Math.round((num + Number.EPSILON) * 10) / 10;
}

function roundTo2Decimals(num: number): number {
  return Math.round((num + Number.EPSILON) * 100) / 100;
}

function clampScore10(score: number): number {
  return Math.min(10, Math.max(0, score));
}

export function calculateHighSchoolSubjectSemester(
  input: HighSchoolSubjectSemesterInput
): HighSchoolSubjectResult {
  const validRegulars = input.regularScores.map(clampScore10);
  const regularSum = validRegulars.reduce((acc, s) => acc + s, 0);
  const regularCount = validRegulars.length;

  const midterm = clampScore10(input.midtermScore);
  const finalExam = clampScore10(input.finalScore);

  const weightedTotal = regularSum + 2 * midterm + 3 * finalExam;
  const totalCoefficient = regularCount + 5;
  const semesterAverage = roundTo1Decimal(weightedTotal / totalCoefficient);

  return {
    subjectName: input.subjectName,
    regularSum: roundTo2Decimals(regularSum),
    regularCount,
    weightedTotal: roundTo2Decimals(weightedTotal),
    totalCoefficient,
    semesterAverage,
  };
}

export function calculateHighSchoolYearEndSubject(
  hk1Average: number,
  hk2Average: number
): number {
  const hk1 = roundTo1Decimal(clampScore10(hk1Average));
  const hk2 = roundTo1Decimal(clampScore10(hk2Average));
  return roundTo1Decimal((hk1 + 2 * hk2) / 3);
}

/**
 * Đánh giá kết quả học tập theo Thông tư 22/2021/TT-BGDĐT (với các môn đánh giá bằng nhận xét đều đạt mức Đạt)
 */
export function evaluateHighSchoolTerm(
  subjectInputs: HighSchoolSubjectSemesterInput[]
): HighSchoolTermEvaluationResult {
  const subjects = subjectInputs.map(calculateHighSchoolSubjectSemester);

  if (subjects.length === 0) {
    return {
      subjects: [],
      overallArithmeticMean: 0,
      rank: 'ChuaDat',
      rankLabelVi: 'Chưa có dữ liệu môn học',
      rankLabelEn: 'No subjects entered',
      qualifiedSubjectsAbove8: 0,
      qualifiedSubjectsAbove65: 0,
      qualifiedSubjectsAbove5: 0,
      minSubjectScore: 0,
    };
  }

  const averages = subjects.map((s) => s.semesterAverage);
  const overallArithmeticMean = roundTo1Decimal(
    averages.reduce((acc, v) => acc + v, 0) / averages.length
  );

  const qualifiedSubjectsAbove8 = averages.filter((v) => v >= 8.0).length;
  const qualifiedSubjectsAbove65 = averages.filter((v) => v >= 6.5).length;
  const qualifiedSubjectsAbove5 = averages.filter((v) => v >= 5.0).length;
  const minSubjectScore = Math.min(...averages);

  let rank: HighSchoolAcademicRank = 'ChuaDat';
  let rankLabelVi = 'Chưa đạt';
  let rankLabelEn = 'Not Qualified (Chưa đạt)';

  // Tiêu chí Thông tư 22/2021/TT-BGDĐT:
  // - Tốt: Tất cả môn >= 6.5 và ít nhất 6 môn >= 8.0
  // - Khá: Tất cả môn >= 5.0 và ít nhất 6 môn >= 6.5
  // - Đạt: Ít nhất 6 môn >= 5.0 và không có môn nào < 3.5
  if (minSubjectScore >= 6.5 && qualifiedSubjectsAbove8 >= 6) {
    rank = 'Tot';
    rankLabelVi = 'Mức Tốt (Học sinh Giỏi / Xuất sắc)';
    rankLabelEn = 'Excellent (Mức Tốt)';
  } else if (minSubjectScore >= 5.0 && qualifiedSubjectsAbove65 >= 6) {
    rank = 'Kha';
    rankLabelVi = 'Mức Khá';
    rankLabelEn = 'Good (Mức Khá)';
  } else if (minSubjectScore >= 3.5 && qualifiedSubjectsAbove5 >= 6) {
    rank = 'Dat';
    rankLabelVi = 'Mức Đạt';
    rankLabelEn = 'Pass (Mức Đạt)';
  }

  return {
    subjects,
    overallArithmeticMean,
    rank,
    rankLabelVi,
    rankLabelEn,
    qualifiedSubjectsAbove8,
    qualifiedSubjectsAbove65,
    qualifiedSubjectsAbove5,
    minSubjectScore,
  };
}

/**
 * PHẦN 2: TÍNH GPA ĐẠI HỌC THANG ĐIỂM 4 (THÔNG TƯ 08/2021/TT-BGDĐT)
 * Hỗ trợ 2 chế độ quy đổi phổ biến tại các trường Đại học Việt Nam:
 * - 'standard_5': Thang 5 mức chữ chuẩn (A=4.0, B=3.0, C=2.0, D=1.0, F=0.0)
 * - 'extended_plus': Thang chi tiết có dấu + (A+/A=4.0, B+=3.5, B=3.0, C+=2.5, C=2.0, D+=1.5, D=1.0, F=0.0)
 */

export type UniversityScaleVariant = 'standard_5' | 'extended_plus';

export interface UniversityCourseInput {
  courseName: string;
  credits: number;
  /** Điểm tổng kết học phần hệ 10 (làm tròn 1 chữ số thập phân) */
  score10: number;
  /** Bỏ qua học phần không tính vào ĐTB tích lũy (ví dụ Giáo dục thể chất, GDQP - điểm P/R/I) */
  excludeFromGpa?: boolean;
}

export interface UniversityCourseResult {
  courseName: string;
  credits: number;
  score10: number;
  letterGrade: string;
  score4: number;
  weightedPoints4: number;
  weightedPoints10: number;
  passed: boolean;
  excluded: boolean;
}

export interface UniversityGpaResult {
  courses: UniversityCourseResult[];
  totalAttemptedCredits: number;
  totalPassedCredits: number;
  gpa4: number;
  gpa10: number;
  classificationVi: string;
  classificationEn: string;
}

export function convertScore10ToUniversityGrade(
  rawScore10: number,
  variant: UniversityScaleVariant = 'standard_5'
): { score10: number; letterGrade: string; score4: number; passed: boolean } {
  const s = roundTo1Decimal(clampScore10(rawScore10));

  if (variant === 'extended_plus') {
    if (s >= 9.0) return { score10: s, letterGrade: 'A+', score4: 4.0, passed: true };
    if (s >= 8.5) return { score10: s, letterGrade: 'A', score4: 4.0, passed: true };
    if (s >= 8.0) return { score10: s, letterGrade: 'B+', score4: 3.5, passed: true };
    if (s >= 7.0) return { score10: s, letterGrade: 'B', score4: 3.0, passed: true };
    if (s >= 6.5) return { score10: s, letterGrade: 'C+', score4: 2.5, passed: true };
    if (s >= 5.5) return { score10: s, letterGrade: 'C', score4: 2.0, passed: true };
    if (s >= 5.0) return { score10: s, letterGrade: 'D+', score4: 1.5, passed: true };
    if (s >= 4.0) return { score10: s, letterGrade: 'D', score4: 1.0, passed: true };
    return { score10: s, letterGrade: 'F', score4: 0.0, passed: false };
  }

  // Khung chuẩn 5 bậc theo Thông tư 08/2021/TT-BGDĐT
  if (s >= 8.5) return { score10: s, letterGrade: 'A', score4: 4.0, passed: true };
  if (s >= 7.0) return { score10: s, letterGrade: 'B', score4: 3.0, passed: true };
  if (s >= 5.5) return { score10: s, letterGrade: 'C', score4: 2.0, passed: true };
  if (s >= 4.0) return { score10: s, letterGrade: 'D', score4: 1.0, passed: true };
  return { score10: s, letterGrade: 'F', score4: 0.0, passed: false };
}

export function classifyUniversityGpa4(gpa4: number): {
  classificationVi: string;
  classificationEn: string;
} {
  if (gpa4 >= 3.6) {
    return { classificationVi: 'Xuất sắc', classificationEn: 'Summa Cum Laude / Outstanding' };
  }
  if (gpa4 >= 3.2) {
    return { classificationVi: 'Giỏi', classificationEn: 'Magna Cum Laude / Very Good' };
  }
  if (gpa4 >= 2.5) {
    return { classificationVi: 'Khá', classificationEn: 'Cum Laude / Good' };
  }
  if (gpa4 >= 2.0) {
    return { classificationVi: 'Trung bình', classificationEn: 'Average' };
  }
  if (gpa4 >= 1.0) {
    return {
      classificationVi: 'Yếu (Cảnh báo học vụ)',
      classificationEn: 'Below Average (Academic Warning)',
    };
  }
  return { classificationVi: 'Kém', classificationEn: 'Poor' };
}

export function calculateUniversityGpa(
  courseInputs: UniversityCourseInput[],
  variant: UniversityScaleVariant = 'standard_5'
): UniversityGpaResult {
  let totalAttemptedCredits = 0;
  let totalPassedCredits = 0;
  let sumWeighted4 = 0;
  let sumWeighted10 = 0;

  const courses: UniversityCourseResult[] = courseInputs.map((c) => {
    const credits = Math.max(0, c.credits);
    const converted = convertScore10ToUniversityGrade(c.score10, variant);
    const excluded = Boolean(c.excludeFromGpa) || credits === 0;

    const weightedPoints4 = excluded ? 0 : roundTo2Decimals(converted.score4 * credits);
    const weightedPoints10 = excluded ? 0 : roundTo2Decimals(converted.score10 * credits);

    if (!excluded) {
      totalAttemptedCredits += credits;
      if (converted.passed) {
        totalPassedCredits += credits;
      }
      sumWeighted4 += converted.score4 * credits;
      sumWeighted10 += converted.score10 * credits;
    }

    return {
      courseName: c.courseName,
      credits,
      score10: converted.score10,
      letterGrade: converted.letterGrade,
      score4: converted.score4,
      weightedPoints4,
      weightedPoints10,
      passed: converted.passed,
      excluded,
    };
  });

  const gpa4 =
    totalAttemptedCredits > 0 ? roundTo2Decimals(sumWeighted4 / totalAttemptedCredits) : 0;
  const gpa10 =
    totalAttemptedCredits > 0 ? roundTo2Decimals(sumWeighted10 / totalAttemptedCredits) : 0;

  const { classificationVi, classificationEn } = classifyUniversityGpa4(gpa4);

  return {
    courses,
    totalAttemptedCredits,
    totalPassedCredits,
    gpa4,
    gpa10,
    classificationVi,
    classificationEn,
  };
}
