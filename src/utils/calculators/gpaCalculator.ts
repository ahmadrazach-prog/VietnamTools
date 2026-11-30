export interface SchoolSubjectRowInput {
  id: string;
  name: string;
  regularScores: number[]; // ĐĐGtx (hệ số 1)
  midtermScore: number | null; // ĐĐGgk (hệ số 2)
  finalScore: number | null; // ĐĐGck (hệ số 3)
}

export interface SchoolSubjectRowResult {
  id: string;
  name: string;
  average: number | null;
  totalWeightedPoints: number;
  totalWeights: number;
}

export interface SchoolSemesterResult {
  subjects: SchoolSubjectRowResult[];
  validSubjectCount: number;
  semesterGpa10: number;
  rankVi: string;
  rankEn: string;
}

export type LetterGrade = 'A' | 'B+' | 'B' | 'C+' | 'C' | 'D+' | 'D' | 'F';

export interface UniversityCourseInput {
  id: string;
  name: string;
  credits: number;
  gradeMode: 'score10' | 'letter';
  score10: number;
  letter: LetterGrade;
}

export interface UniversityCourseResult {
  id: string;
  name: string;
  credits: number;
  letter: LetterGrade;
  gpa4: number;
  score10Equivalent: number;
  passed: boolean;
}

export interface UniversityGpaResult {
  courses: UniversityCourseResult[];
  totalCredits: number;
  passedCredits: number;
  gpa4: number;
  gpa10: number;
  classificationId: 'excellent' | 'good' | 'fair' | 'average' | 'weak';
  classificationVi: string;
  classificationEn: string;
}

export const LETTER_GRADE_SCALE: {
  letter: LetterGrade;
  gpa4: number;
  minScore10: number;
  midScore10: number;
  rangeLabel: string;
}[] = [
  { letter: 'A', gpa4: 4.0, minScore10: 8.5, midScore10: 9.0, rangeLabel: '8,5 – 10,0' },
  { letter: 'B+', gpa4: 3.5, minScore10: 8.0, midScore10: 8.2, rangeLabel: '8,0 – 8,4' },
  { letter: 'B', gpa4: 3.0, minScore10: 7.0, midScore10: 7.5, rangeLabel: '7,0 – 7,9' },
  { letter: 'C+', gpa4: 2.5, minScore10: 6.5, midScore10: 6.7, rangeLabel: '6,5 – 6,9' },
  { letter: 'C', gpa4: 2.0, minScore10: 5.5, midScore10: 6.0, rangeLabel: '5,5 – 6,4' },
  { letter: 'D+', gpa4: 1.5, minScore10: 5.0, midScore10: 5.2, rangeLabel: '5,0 – 5,4' },
  { letter: 'D', gpa4: 1.0, minScore10: 4.0, midScore10: 4.5, rangeLabel: '4,0 – 4,9' },
  { letter: 'F', gpa4: 0.0, minScore10: 0.0, midScore10: 2.0, rangeLabel: '< 4,0' },
];

export function score10ToLetterAndGpa4(score10: number): { letter: LetterGrade; gpa4: number } {
  const s = Math.max(0, Math.min(10, score10));
  for (const row of LETTER_GRADE_SCALE) {
    if (s >= row.minScore10) {
      return { letter: row.letter, gpa4: row.gpa4 };
    }
  }
  return { letter: 'F', gpa4: 0.0 };
}

export function letterToGpa4AndMid10(letter: LetterGrade): { gpa4: number; midScore10: number } {
  const found = LETTER_GRADE_SCALE.find((r) => r.letter === letter);
  return found ? { gpa4: found.gpa4, midScore10: found.midScore10 } : { gpa4: 0, midScore10: 0 };
}

export function calculateSchoolSemester(rows: SchoolSubjectRowInput[]): SchoolSemesterResult {
  const subjects: SchoolSubjectRowResult[] = rows.map((row) => {
    const validRegular = row.regularScores.filter((n) => !Number.isNaN(n) && n >= 0 && n <= 10);
    let weightedSum = validRegular.reduce((acc, s) => acc + s, 0);
    let totalWeights = validRegular.length;

    if (row.midtermScore !== null && !Number.isNaN(row.midtermScore)) {
      weightedSum += Math.max(0, Math.min(10, row.midtermScore)) * 2;
      totalWeights += 2;
    }
    if (row.finalScore !== null && !Number.isNaN(row.finalScore)) {
      weightedSum += Math.max(0, Math.min(10, row.finalScore)) * 3;
      totalWeights += 3;
    }

    const average = totalWeights > 0 ? Math.round((weightedSum / totalWeights) * 10) / 10 : null;
    return {
      id: row.id,
      name: row.name,
      average,
      totalWeightedPoints: weightedSum,
      totalWeights,
    };
  });

  const valid = subjects.filter((s) => s.average !== null);
  const semesterGpa10 =
    valid.length > 0
      ? Math.round((valid.reduce((acc, s) => acc + (s.average ?? 0), 0) / valid.length) * 100) / 100
      : 0;

  let rankVi = 'Chưa đạt';
  let rankEn = 'Below Passing';
  if (semesterGpa10 >= 8.0) {
    rankVi = 'Tốt (Giỏi)';
    rankEn = 'Excellent (Tốt / Giỏi)';
  } else if (semesterGpa10 >= 6.5) {
    rankVi = 'Khá';
    rankEn = 'Good (Khá)';
  } else if (semesterGpa10 >= 5.0) {
    rankVi = 'Đạt (Trung bình)';
    rankEn = 'Satisfactory (Đạt)';
  }

  return {
    subjects,
    validSubjectCount: valid.length,
    semesterGpa10,
    rankVi,
    rankEn,
  };
}

export function calculateUniversityGpa(coursesInput: UniversityCourseInput[]): UniversityGpaResult {
  let totalCredits = 0;
  let passedCredits = 0;
  let totalQualityPoints4 = 0;
  let totalQualityPoints10 = 0;

  const courses: UniversityCourseResult[] = coursesInput.map((c) => {
    const credits = Math.max(0, Math.min(20, Math.round(c.credits)));
    let letter: LetterGrade;
    let gpa4: number;
    let score10Equivalent: number;

    if (c.gradeMode === 'score10') {
      const clamped10 = Math.max(0, Math.min(10, c.score10));
      const mapped = score10ToLetterAndGpa4(clamped10);
      letter = mapped.letter;
      gpa4 = mapped.gpa4;
      score10Equivalent = clamped10;
    } else {
      letter = c.letter;
      const mapped = letterToGpa4AndMid10(c.letter);
      gpa4 = mapped.gpa4;
      score10Equivalent = mapped.midScore10;
    }

    const passed = letter !== 'F';
    totalCredits += credits;
    if (passed) passedCredits += credits;
    totalQualityPoints4 += credits * gpa4;
    totalQualityPoints10 += credits * score10Equivalent;

    return {
      id: c.id,
      name: c.name,
      credits,
      letter,
      gpa4,
      score10Equivalent,
      passed,
    };
  });

  const gpa4 = totalCredits > 0 ? Math.round((totalQualityPoints4 / totalCredits) * 100) / 100 : 0;
  const gpa10 = totalCredits > 0 ? Math.round((totalQualityPoints10 / totalCredits) * 100) / 100 : 0;

  let classificationId: UniversityGpaResult['classificationId'] = 'weak';
  let classificationVi = 'Yếu / Kém';
  let classificationEn = 'Weak / Probation';

  if (gpa4 >= 3.6) {
    classificationId = 'excellent';
    classificationVi = 'Xuất sắc';
    classificationEn = 'Summa Cum Laude (Xuất sắc)';
  } else if (gpa4 >= 3.2) {
    classificationId = 'good';
    classificationVi = 'Giỏi';
    classificationEn = 'Distinction (Giỏi)';
  } else if (gpa4 >= 2.5) {
    classificationId = 'fair';
    classificationVi = 'Khá';
    classificationEn = 'Merit (Khá)';
  } else if (gpa4 >= 2.0) {
    classificationId = 'average';
    classificationVi = 'Trung bình';
    classificationEn = 'Average (Trung bình)';
  }

  return {
    courses,
    totalCredits,
    passedCredits,
    gpa4,
    gpa10,
    classificationId,
    classificationVi,
    classificationEn,
  };
}
