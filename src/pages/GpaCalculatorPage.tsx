import React, { useMemo, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { CalculatorPageLayout } from '../components/CalculatorPageLayout';
import { CalculatorToolbar } from '../components/CalculatorToolbar';
import { StepBreakdownTable, type BreakdownRow } from '../components/StepBreakdownTable';
import { useLanguage } from '../context/LanguageContext';
import { CALCULATOR_BY_SLUG } from '../data/calculatorsRegistry';
import {
  calculateHighSchoolYearEndSubject,
  calculateUniversityGpa,
  evaluateHighSchoolTerm,
  type UniversityScaleVariant,
} from '../utils/calculators/gpaCalculator';
import { formatVnDecimal, parseVnDecimalInput } from '../utils/vnFormat';

interface SchoolRowUi {
  id: string;
  subjectName: string;
  regularText: string; // semicolon/space separated scores e.g. "8; 8,5; 9"
  midtermText: string;
  finalText: string;
}

interface UniCourseUi {
  id: string;
  courseName: string;
  credits: number;
  score10Text: string;
  excludeFromGpa: boolean;
}

const DEFAULT_SCHOOL_ROWS: SchoolRowUi[] = [
  { id: 's1', subjectName: 'Toán', regularText: '8,5; 8; 9', midtermText: '8,5', finalText: '8,5' },
  { id: 's2', subjectName: 'Ngữ văn', regularText: '7,5; 8', midtermText: '7,5', finalText: '8,0' },
  { id: 's3', subjectName: 'Tiếng Anh', regularText: '9; 8,5', midtermText: '8,5', finalText: '9,0' },
  { id: 's4', subjectName: 'Vật lí', regularText: '8; 8,5', midtermText: '8,0', finalText: '8,5' },
  { id: 's5', subjectName: 'Hóa học', regularText: '8; 8', midtermText: '8,0', finalText: '8,2' },
  { id: 's6', subjectName: 'Lịch sử', regularText: '8,5; 8', midtermText: '8,0', finalText: '8,5' },
];

const DEFAULT_UNI_COURSES: UniCourseUi[] = [
  { id: 'u1', courseName: 'Giải tích 1', credits: 3, score10Text: '8,6', excludeFromGpa: false },
  { id: 'u2', courseName: 'Kinh tế vi mô', credits: 3, score10Text: '8,2', excludeFromGpa: false },
  { id: 'u3', courseName: 'Lập trình cơ bản', credits: 4, score10Text: '9,1', excludeFromGpa: false },
  { id: 'u4', courseName: 'Xác suất thống kê', credits: 3, score10Text: '7,5', excludeFromGpa: false },
  { id: 'u5', courseName: 'Tiếng Anh chuyên ngành', credits: 2, score10Text: '6,8', excludeFromGpa: false },
  { id: 'u6', courseName: 'Giáo dục thể chất (P)', credits: 2, score10Text: '7,0', excludeFromGpa: true },
];

const STANDARD_5_SCALE_REFERENCE = [
  { letter: 'A', score4: '4,0', range: '8,5 – 10,0' },
  { letter: 'B', score4: '3,0', range: '7,0 – 8,4' },
  { letter: 'C', score4: '2,0', range: '5,5 – 6,9' },
  { letter: 'D', score4: '1,0', range: '4,0 – 5,4' },
  { letter: 'F', score4: '0,0', range: '< 4,0' },
];

const EXTENDED_PLUS_SCALE_REFERENCE = [
  { letter: 'A+', score4: '4,0', range: '9,0 – 10,0' },
  { letter: 'A', score4: '4,0', range: '8,5 – 8,9' },
  { letter: 'B+', score4: '3,5', range: '8,0 – 8,4' },
  { letter: 'B', score4: '3,0', range: '7,0 – 7,9' },
  { letter: 'C+', score4: '2,5', range: '6,5 – 6,9' },
  { letter: 'C', score4: '2,0', range: '5,5 – 6,4' },
  { letter: 'D+', score4: '1,5', range: '5,0 – 5,4' },
  { letter: 'D', score4: '1,0', range: '4,0 – 4,9' },
  { letter: 'F', score4: '0,0', range: '< 4,0' },
];

function parseRegularScoreList(text: string): number[] {
  return text
    .split(/[;\s/]+/)
    .map((token) => token.trim())
    .filter(Boolean)
    .map((token) => parseVnDecimalInput(token))
    .filter((n) => !Number.isNaN(n) && n >= 0 && n <= 10);
}

export function GpaCalculatorPage() {
  const meta = CALCULATOR_BY_SLUG['/tinh-diem-trung-binh-mon/'];
  const { lang, tr } = useLanguage();

  const [activeTab, setActiveTab] = useState<'school' | 'university'>('university');
  const [scaleVariant, setScaleVariant] = useState<UniversityScaleVariant>('extended_plus');
  const [schoolRows, setSchoolRows] = useState<SchoolRowUi[]>(DEFAULT_SCHOOL_ROWS);
  const [uniCourses, setUniCourses] = useState<UniCourseUi[]>(DEFAULT_UNI_COURSES);
  const [hk1Text, setHk1Text] = useState<string>('8,2');
  const [hk2Text, setHk2Text] = useState<string>('8,7');

  const schoolResult = useMemo(
    () =>
      evaluateHighSchoolTerm(
        schoolRows.map((r) => ({
          subjectName: r.subjectName,
          regularScores: parseRegularScoreList(r.regularText),
          midtermScore: parseVnDecimalInput(r.midtermText),
          finalScore: parseVnDecimalInput(r.finalText),
        }))
      ),
    [schoolRows]
  );

  const yearEndSubjectAvg = useMemo(
    () =>
      calculateHighSchoolYearEndSubject(
        parseVnDecimalInput(hk1Text),
        parseVnDecimalInput(hk2Text)
      ),
    [hk1Text, hk2Text]
  );

  const uniResult = useMemo(
    () =>
      calculateUniversityGpa(
        uniCourses.map((c) => ({
          courseName: c.courseName,
          credits: c.credits,
          score10: parseVnDecimalInput(c.score10Text),
          excludeFromGpa: c.excludeFromGpa,
        })),
        scaleVariant
      ),
    [uniCourses, scaleVariant]
  );

  const handleLoadSample = () => {
    setSchoolRows([
      { id: 's1', subjectName: 'Toán', regularText: '8,5; 9; 8', midtermText: '8,5', finalText: '9,0' },
      { id: 's2', subjectName: 'Ngữ văn', regularText: '7,5; 8; 8', midtermText: '7,75', finalText: '8,0' },
      { id: 's3', subjectName: 'Tiếng Anh', regularText: '9; 9,5', midtermText: '9,0', finalText: '9,25' },
      { id: 's4', subjectName: 'Vật lí', regularText: '8; 8,5', midtermText: '8,25', finalText: '8,5' },
      { id: 's5', subjectName: 'Hóa học', regularText: '8; 8,5', midtermText: '8,0', finalText: '8,5' },
      { id: 's6', subjectName: 'Tin học', regularText: '9; 9', midtermText: '8,5', finalText: '9,0' },
    ]);
    setHk1Text('8,3');
    setHk2Text('8,8');
    setUniCourses([
      { id: 'u1', courseName: 'Cấu trúc dữ liệu', credits: 4, score10Text: '9,1', excludeFromGpa: false },
      { id: 'u2', courseName: 'Cơ sở dữ liệu', credits: 3, score10Text: '8,2', excludeFromGpa: false },
      { id: 'u3', courseName: 'Mạng máy tính', credits: 3, score10Text: '7,6', excludeFromGpa: false },
      { id: 'u4', courseName: 'Quản trị dự án', credits: 3, score10Text: '8,8', excludeFromGpa: false },
      { id: 'u5', courseName: 'Toán rời rạc', credits: 2, score10Text: '6,8', excludeFromGpa: false },
      { id: 'u6', courseName: 'GD Quốc phòng (P)', credits: 3, score10Text: '8,0', excludeFromGpa: true },
    ]);
  };

  const handleReset = () => {
    setSchoolRows([
      { id: 's1', subjectName: tr('Môn 1', 'Subject 1'), regularText: '8', midtermText: '8', finalText: '8' },
    ]);
    setHk1Text('8,0');
    setHk2Text('8,0');
    setUniCourses([
      {
        id: 'u1',
        courseName: tr('Học phần 1', 'Course 1'),
        credits: 3,
        score10Text: '8,0',
        excludeFromGpa: false,
      },
    ]);
  };

  const addSchoolRow = () => {
    setSchoolRows((prev) => [
      ...prev,
      {
        id: `s-${Date.now()}`,
        subjectName: tr(`Môn ${prev.length + 1}`, `Subject ${prev.length + 1}`),
        regularText: '8; 8,5',
        midtermText: '8,0',
        finalText: '8,0',
      },
    ]);
  };

  const addUniCourse = () => {
    setUniCourses((prev) => [
      ...prev,
      {
        id: `u-${Date.now()}`,
        courseName: tr(`Học phần ${prev.length + 1}`, `Course ${prev.length + 1}`),
        credits: 3,
        score10Text: '8,0',
        excludeFromGpa: false,
      },
    ]);
  };

  const activeScaleReference =
    scaleVariant === 'extended_plus'
      ? EXTENDED_PLUS_SCALE_REFERENCE
      : STANDARD_5_SCALE_REFERENCE;

  const breakdownRows: BreakdownRow[] =
    activeTab === 'school'
      ? [
          ...schoolResult.subjects.map((s, i) => ({
            step: String(i + 1).padStart(2, '0'),
            label: s.subjectName || tr(`Môn ${i + 1}`, `Subject ${i + 1}`),
            formula: tr(
              `(${formatVnDecimal(s.regularSum, 2)} + 2×GK + 3×CK) = ${formatVnDecimal(s.weightedTotal, 2)} ÷ ${s.totalCoefficient} hệ số`,
              `Weighted sum ${formatVnDecimal(s.weightedTotal, 2)} ÷ ${s.totalCoefficient} coefficients`
            ),
            value: `${formatVnDecimal(s.semesterAverage, 1)} / 10`,
            emphasis: s.semesterAverage < 5 ? ('negative' as const) : ('normal' as const),
          })),
          {
            step: tr('KQ', 'RES'),
            label: tr(
              'ĐTB Chung & Đánh Giá Theo Thông Tư 22/2021',
              'Term Average & Circular 22 Evaluation'
            ),
            formula: `${lang === 'en' ? schoolResult.rankLabelEn : schoolResult.rankLabelVi} · ${tr(
              `${schoolResult.qualifiedSubjectsAbove8} môn ≥ 8,0 · ${schoolResult.qualifiedSubjectsAbove65} môn ≥ 6,5`,
              `${schoolResult.qualifiedSubjectsAbove8} ≥ 8.0 · ${schoolResult.qualifiedSubjectsAbove65} ≥ 6.5`
            )}`,
            value: `${formatVnDecimal(schoolResult.overallArithmeticMean, 1)} / 10`,
            emphasis: 'total',
          },
        ]
      : [
          ...uniResult.courses.map((c, i) => ({
            step: String(i + 1).padStart(2, '0'),
            label: `${c.courseName || tr(`Học phần ${i + 1}`, `Course ${i + 1}`)} (${c.credits} ${tr('TC', 'cr')})`,
            formula: c.excluded
              ? tr(
                  'Không tính vào GPA tích lũy (GDTC / GDQP / Điểm P)',
                  'Excluded from cumulative GPA (PE / Defense / Pass-only)'
                )
              : `${tr('Hệ 10', '10-Scale')}: ${formatVnDecimal(c.score10, 1)} → ${c.letterGrade} (${formatVnDecimal(c.score4, 1)}) × ${c.credits} = ${formatVnDecimal(c.weightedPoints4, 2)}`,
            value: c.excluded
              ? tr('Miễn tính', 'Excluded')
              : `${c.letterGrade} (${formatVnDecimal(c.score4, 1)})`,
            emphasis: c.excluded
              ? ('subtle' as const)
              : c.passed
                ? ('normal' as const)
                : ('negative' as const),
          })),
          {
            step: tr('KQ', 'RES'),
            label: tr(
              'Điểm GPA Tích Lũy Đại Học (Thông tư 08/2021)',
              'University Cumulative GPA (Circular 08/2021)'
            ),
            formula: `${tr('Tín chỉ đạt/tính', 'Passed/Attempted')}: ${uniResult.totalPassedCredits}/${uniResult.totalAttemptedCredits} · ${tr('Hệ 10', '10-Scale')}: ${formatVnDecimal(uniResult.gpa10, 2)} · ${lang === 'en' ? uniResult.classificationEn : uniResult.classificationVi}`,
            value: `${formatVnDecimal(uniResult.gpa4, 2)} / 4,00`,
            emphasis: 'total',
          },
        ];

  const getCopyText = () =>
    activeTab === 'school'
      ? [
          tr(
            'KẾT QUẢ TÍNH ĐIỂM TRUNG BÌNH MÔN THCS/THPT - THÔNG TƯ 22 (Tính Nhanh VN)',
            'SCHOOL SUBJECT AVERAGE RESULT - CIRCULAR 22 (Tính Nhanh VN)'
          ),
          ...schoolResult.subjects.map(
            (s) => `- ${s.subjectName}: ${formatVnDecimal(s.semesterAverage, 1)} / 10`
          ),
          `- ${tr('ĐTB Chung các môn', 'Arithmetic Mean')}: ${formatVnDecimal(schoolResult.overallArithmeticMean, 1)} / 10`,
          `- ${tr('Đánh giá Thông tư 22', 'Circular 22 Rank')}: ${lang === 'en' ? schoolResult.rankLabelEn : schoolResult.rankLabelVi}`,
        ].join('\n')
      : [
          tr(
            'KẾT QUẢ TÍNH ĐIỂM GPA ĐẠI HỌC HỆ 4.0 - THÔNG TƯ 08 (Tính Nhanh VN)',
            'UNIVERSITY 4.0 GPA RESULT - CIRCULAR 08 (Tính Nhanh VN)'
          ),
          ...uniResult.courses.map((c) =>
            c.excluded
              ? `- ${c.courseName} (${c.credits} ${tr('TC', 'cr')}): ${tr('Không tính GPA', 'Excluded')}`
              : `- ${c.courseName} (${c.credits} ${tr('TC', 'cr')}): ${formatVnDecimal(c.score10, 1)} → ${c.letterGrade} (${formatVnDecimal(c.score4, 1)})`
          ),
          `- ${tr('GPA Hệ 4.0', '4.0 GPA')}: ${formatVnDecimal(uniResult.gpa4, 2)} / 4,00 (${lang === 'en' ? uniResult.classificationEn : uniResult.classificationVi})`,
          `- ${tr('Tín chỉ đạt / tính GPA', 'Passed / Attempted Credits')}: ${uniResult.totalPassedCredits} / ${uniResult.totalAttemptedCredits}`,
        ].join('\n');

  return (
    <CalculatorPageLayout meta={meta}>
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <CalculatorToolbar
          onLoadSample={handleLoadSample}
          onReset={handleReset}
          getCopyText={getCopyText}
        />

        {/* Mode Switcher */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-1 rounded-lg bg-slate-100 p-1.5 sm:p-1">
          <button
            type="button"
            onClick={() => setActiveTab('university')}
            className={`min-h-[44px] min-w-[44px] rounded-md px-3 py-2.5 text-sm font-semibold transition-colors ${
              activeTab === 'university'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {tr('GPA Đại Học (Hệ 4 & Tín Chỉ)', 'University 4.0 Credit GPA')}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('school')}
            className={`min-h-[44px] min-w-[44px] rounded-md px-3 py-2.5 text-sm font-semibold transition-colors ${
              activeTab === 'school'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {tr('ĐTB Môn THCS / THPT (Thông tư 22)', 'School Subject Average (Circular 22)')}
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left Dynamic Rows */}
          <div className="lg:col-span-8 space-y-4 sm:space-y-3">
            {activeTab === 'university' ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex rounded-lg bg-slate-100 p-1 gap-1">
                    <button
                      type="button"
                      onClick={() => setScaleVariant('extended_plus')}
                      className={`min-h-[44px] sm:min-h-[34px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                        scaleVariant === 'extended_plus'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {tr('Thang chi tiết (A+, B+, C+, D+)', 'Extended (+ Grades)')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setScaleVariant('standard_5')}
                      className={`min-h-[44px] sm:min-h-[34px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                        scaleVariant === 'standard_5'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {tr('Chuẩn 5 mức TT 08 (A–F)', 'Standard 5-Level (A–F)')}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={addUniCourse}
                    className="inline-flex min-h-[44px] min-w-[44px] sm:min-h-[36px] items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-4 sm:px-3 py-2.5 sm:py-1.5 text-xs font-semibold text-slate-800 hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-800 whitespace-nowrap"
                  >
                    <Plus className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                    <span>{tr('Thêm học phần', 'Add Course')}</span>
                  </button>
                </div>

                <div className="space-y-3.5 sm:space-y-2.5">
                  {uniCourses.map((course, idx) => {
                    const computed = uniResult.courses[idx];
                    return (
                      <div
                        key={course.id}
                        className="grid grid-cols-12 gap-3 sm:gap-2 items-center rounded-lg border border-slate-200 bg-slate-50/50 p-3.5 sm:p-2.5"
                      >
                        <input
                          type="text"
                          enterKeyHint="done"
                          aria-label={tr('Tên học phần', 'Course name')}
                          value={course.courseName}
                          onChange={(e) =>
                            setUniCourses((prev) =>
                              prev.map((c) =>
                                c.id === course.id ? { ...c, courseName: e.target.value } : c
                              )
                            )
                          }
                          placeholder={tr('Tên học phần', 'Course name')}
                          className="col-span-12 sm:col-span-4 min-h-[44px] sm:min-h-[38px] rounded-md border border-slate-300 bg-white px-3 sm:px-2.5 py-2 sm:py-1.5 text-xs font-medium text-slate-900 focus:border-blue-600 focus:outline-none"
                        />
                        <div className="col-span-4 sm:col-span-2">
                          <input
                            type="number"
                            inputMode="numeric"
                            pattern="[0-9]*"
                            enterKeyHint="done"
                            aria-label={tr('Số tín chỉ', 'Credits')}
                            min={1}
                            max={15}
                            value={course.credits}
                            onChange={(e) =>
                              setUniCourses((prev) =>
                                prev.map((c) =>
                                  c.id === course.id
                                    ? {
                                        ...c,
                                        credits: Math.max(
                                          1,
                                          Number.parseInt(e.target.value, 10) || 1
                                        ),
                                      }
                                    : c
                                )
                              )
                            }
                            className="min-h-[44px] min-w-[44px] sm:min-h-[38px] w-full rounded-md border border-slate-300 bg-white px-2.5 sm:px-2 py-2 sm:py-1.5 text-center font-mono text-xs font-semibold tabular-nums"
                          />
                        </div>
                        <div className="col-span-4 sm:col-span-2">
                          <input
                            type="text"
                            inputMode="decimal"
                            enterKeyHint="done"
                            aria-label={tr('Điểm hệ 10', '10-scale score')}
                            value={course.score10Text}
                            onChange={(e) =>
                              setUniCourses((prev) =>
                                prev.map((c) =>
                                  c.id === course.id ? { ...c, score10Text: e.target.value } : c
                                )
                              )
                            }
                            placeholder="8,5"
                            className="min-h-[44px] min-w-[44px] sm:min-h-[38px] w-full rounded-md border border-slate-300 bg-white px-2.5 sm:px-2 py-2 sm:py-1.5 text-center font-mono text-xs font-bold tabular-nums"
                          />
                        </div>

                        <label
                          className="col-span-4 sm:col-span-2 inline-flex min-h-[44px] sm:min-h-[38px] items-center justify-center gap-1.5 rounded-md border border-slate-200 bg-white px-2 text-[11px] font-medium text-slate-600 cursor-pointer select-none"
                          title={tr(
                            'Bỏ qua học phần không tính vào ĐTB tích lũy (GDTC, GDQP...)',
                            'Exclude from cumulative GPA (PE, Defense, Pass-only)'
                          )}
                        >
                          <input
                            type="checkbox"
                            checked={course.excludeFromGpa}
                            onChange={(e) =>
                              setUniCourses((prev) =>
                                prev.map((c) =>
                                  c.id === course.id
                                    ? { ...c, excludeFromGpa: e.target.checked }
                                    : c
                                )
                              )
                            }
                            className="h-4 w-4 accent-slate-700"
                          />
                          <span>{tr('Miễn', 'Excl.')}</span>
                        </label>

                        <div className="col-span-12 sm:col-span-2 flex items-center justify-end gap-1.5">
                          <span
                            className={`font-mono text-xs font-bold tabular-nums ${
                              computed?.excluded
                                ? 'text-slate-400'
                                : computed?.passed
                                  ? 'text-emerald-700'
                                  : 'text-rose-700'
                            }`}
                          >
                            {computed
                              ? computed.excluded
                                ? '—'
                                : `${computed.letterGrade} (${formatVnDecimal(computed.score4, 1)})`
                              : ''}
                          </span>
                          {uniCourses.length > 1 && (
                            <button
                              type="button"
                              aria-label={tr('Xóa học phần', 'Remove course')}
                              onClick={() =>
                                setUniCourses((prev) => prev.filter((c) => c.id !== course.id))
                              }
                              className="inline-flex min-h-[44px] min-w-[44px] sm:min-h-[34px] sm:min-w-[34px] items-center justify-center rounded-md text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                            >
                              <Trash2 className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-slate-600">
                    {tr(
                      'ĐĐGtx (hệ số 1, cách nhau bằng ; hoặc khoảng trắng) · Giữa kỳ (×2) · Cuối kỳ (×3)',
                      'Regular scores (×1, separated by ; or space) · Midterm (×2) · Final (×3)'
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={addSchoolRow}
                    className="inline-flex min-h-[44px] min-w-[44px] sm:min-h-[36px] items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-4 sm:px-3 py-2.5 sm:py-1.5 text-xs font-semibold text-slate-800 hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-800 whitespace-nowrap"
                  >
                    <Plus className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                    <span>{tr('Thêm môn học', 'Add Subject')}</span>
                  </button>
                </div>

                <div className="space-y-3.5 sm:space-y-2.5">
                  {schoolRows.map((row, idx) => {
                    const computed = schoolResult.subjects[idx];
                    return (
                      <div
                        key={row.id}
                        className="grid grid-cols-12 gap-3 sm:gap-2 items-center rounded-lg border border-slate-200 bg-slate-50/50 p-3.5 sm:p-2.5"
                      >
                        <input
                          type="text"
                          enterKeyHint="done"
                          aria-label={tr('Tên môn học', 'Subject name')}
                          value={row.subjectName}
                          onChange={(e) =>
                            setSchoolRows((prev) =>
                              prev.map((r) =>
                                r.id === row.id ? { ...r, subjectName: e.target.value } : r
                              )
                            )
                          }
                          placeholder={tr('Môn học', 'Subject')}
                          className="col-span-12 sm:col-span-3 min-h-[44px] sm:min-h-[38px] rounded-md border border-slate-300 bg-white px-3 sm:px-2.5 py-2 sm:py-1.5 text-xs font-medium"
                        />
                        <input
                          type="text"
                          enterKeyHint="done"
                          aria-label={tr('Điểm thường xuyên (hệ số 1)', 'Regular scores (x1)')}
                          value={row.regularText}
                          onChange={(e) =>
                            setSchoolRows((prev) =>
                              prev.map((r) =>
                                r.id === row.id ? { ...r, regularText: e.target.value } : r
                              )
                            )
                          }
                          placeholder="8; 8,5; 9"
                          className="col-span-6 sm:col-span-3 min-h-[44px] sm:min-h-[38px] rounded-md border border-slate-300 bg-white px-3 sm:px-2.5 py-2 sm:py-1.5 font-mono text-xs tabular-nums"
                        />
                        <input
                          type="text"
                          inputMode="decimal"
                          enterKeyHint="done"
                          aria-label={tr('Điểm giữa kỳ (hệ số 2)', 'Midterm (x2)')}
                          value={row.midtermText}
                          onChange={(e) =>
                            setSchoolRows((prev) =>
                              prev.map((r) =>
                                r.id === row.id ? { ...r, midtermText: e.target.value } : r
                              )
                            )
                          }
                          placeholder={tr('GK (×2)', 'Mid (×2)')}
                          className="col-span-3 sm:col-span-2 min-h-[44px] min-w-[44px] sm:min-h-[38px] rounded-md border border-slate-300 bg-white px-2.5 sm:px-2 py-2 sm:py-1.5 text-center font-mono text-xs font-semibold tabular-nums"
                        />
                        <input
                          type="text"
                          inputMode="decimal"
                          enterKeyHint="done"
                          aria-label={tr('Điểm cuối kỳ (hệ số 3)', 'Final (x3)')}
                          value={row.finalText}
                          onChange={(e) =>
                            setSchoolRows((prev) =>
                              prev.map((r) =>
                                r.id === row.id ? { ...r, finalText: e.target.value } : r
                              )
                            )
                          }
                          placeholder={tr('CK (×3)', 'Fin (×3)')}
                          className="col-span-3 sm:col-span-2 min-h-[44px] min-w-[44px] sm:min-h-[38px] rounded-md border border-slate-300 bg-white px-2.5 sm:px-2 py-2 sm:py-1.5 text-center font-mono text-xs font-semibold tabular-nums"
                        />
                        <div className="col-span-12 sm:col-span-2 flex items-center justify-end gap-1.5 sm:gap-1">
                          <span className="font-mono text-xs font-bold text-emerald-700 tabular-nums">
                            {computed ? formatVnDecimal(computed.semesterAverage, 1) : '—'}
                          </span>
                          {schoolRows.length > 1 && (
                            <button
                              type="button"
                              aria-label={tr('Xóa môn', 'Remove subject')}
                              onClick={() =>
                                setSchoolRows((prev) => prev.filter((r) => r.id !== row.id))
                              }
                              className="inline-flex min-h-[44px] min-w-[44px] sm:min-h-[34px] sm:min-w-[34px] items-center justify-center rounded-md text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                            >
                              <Trash2 className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Year-end Subject Average Quick Calculator */}
                <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
                  <p className="text-xs font-bold text-slate-800">
                    {tr(
                      'Tính nhanh ĐTB môn Cả năm: ĐTBmCN = (ĐTBmHK1 + 2 × ĐTBmHK2) / 3',
                      'Quick Year-End Subject Average: (Sem1 + 2 × Sem2) / 3'
                    )}
                  </p>
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3 items-end">
                    <div>
                      <label htmlFor="hs-hk1" className="block text-[11px] font-semibold text-slate-600">
                        {tr('ĐTB Học kỳ 1', 'Semester 1 Avg')}
                      </label>
                      <input
                        id="hs-hk1"
                        type="text"
                        inputMode="decimal"
                        enterKeyHint="done"
                        value={hk1Text}
                        onChange={(e) => setHk1Text(e.target.value)}
                        className="mt-1 min-h-[44px] sm:min-h-[38px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 font-mono text-xs font-semibold tabular-nums"
                      />
                    </div>
                    <div>
                      <label htmlFor="hs-hk2" className="block text-[11px] font-semibold text-slate-600">
                        {tr('ĐTB Học kỳ 2 (×2)', 'Semester 2 Avg (×2)')}
                      </label>
                      <input
                        id="hs-hk2"
                        type="text"
                        inputMode="decimal"
                        enterKeyHint="done"
                        value={hk2Text}
                        onChange={(e) => setHk2Text(e.target.value)}
                        className="mt-1 min-h-[44px] sm:min-h-[38px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 font-mono text-xs font-semibold tabular-nums"
                      />
                    </div>
                    <div className="rounded-md border border-emerald-200 bg-emerald-50/60 px-3 py-2 text-center">
                      <span className="block text-[11px] text-emerald-800 font-semibold">
                        {tr('ĐTBm Cả năm', 'Year-End Avg')}
                      </span>
                      <span className="font-mono text-base font-extrabold tabular-nums text-slate-900">
                        {formatVnDecimal(yearEndSubjectAvg, 1)} / 10
                      </span>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Right Summary Card */}
          <div className="lg:col-span-4 space-y-4">
            {activeTab === 'university' ? (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-5">
                <p className="text-xs font-semibold text-emerald-800">
                  {tr('Điểm GPA Đại học (Thang 4.0)', 'University GPA (4.0 Scale)')}
                </p>
                <p className="mt-1 font-mono text-4xl font-extrabold tabular-nums text-slate-900">
                  {formatVnDecimal(uniResult.gpa4, 2)}
                  <span className="ml-1.5 font-sans text-base font-semibold text-slate-500">
                    / 4,00
                  </span>
                </p>
                <p className="mt-2 text-xs font-bold text-emerald-800">
                  {tr('Xếp loại:', 'Standing:')}{' '}
                  {lang === 'en' ? uniResult.classificationEn : uniResult.classificationVi}
                </p>
                <div className="mt-4 grid grid-cols-2 gap-3 border-t border-emerald-200/70 pt-4 text-xs">
                  <div>
                    <span className="text-slate-600 block">
                      {tr('Tín chỉ đạt / Tính GPA', 'Passed / Attempted')}
                    </span>
                    <span className="mt-0.5 block font-mono text-sm font-bold tabular-nums text-slate-900">
                      {uniResult.totalPassedCredits} / {uniResult.totalAttemptedCredits}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-600 block">
                      {tr('Trung bình hệ 10', '10-Scale Average')}
                    </span>
                    <span className="mt-0.5 block font-mono text-sm font-bold tabular-nums text-slate-900">
                      {formatVnDecimal(uniResult.gpa10, 2)}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-5">
                <p className="text-xs font-semibold text-emerald-800">
                  {tr('Điểm trung bình học kỳ (Thang 10)', 'Semester Average (10-Scale)')}
                </p>
                <p className="mt-1 font-mono text-4xl font-extrabold tabular-nums text-slate-900">
                  {formatVnDecimal(schoolResult.overallArithmeticMean, 1)}
                  <span className="ml-1.5 font-sans text-base font-semibold text-slate-500">
                    / 10
                  </span>
                </p>
                <p className="mt-2 text-xs font-bold text-emerald-800">
                  {tr('Đánh giá Thông tư 22:', 'Circular 22 Rank:')}{' '}
                  {lang === 'en' ? schoolResult.rankLabelEn : schoolResult.rankLabelVi}
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-emerald-200/70 pt-3.5 text-xs">
                  <div>
                    <span className="text-slate-600 block">{tr('Số môn ≥ 8,0', 'Subjects ≥ 8.0')}</span>
                    <span className="font-mono font-bold text-slate-900">
                      {schoolResult.qualifiedSubjectsAbove8} / {schoolResult.subjects.length}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-600 block">{tr('Số môn ≥ 6,5', 'Subjects ≥ 6.5')}</span>
                    <span className="font-mono font-bold text-slate-900">
                      {schoolResult.qualifiedSubjectsAbove65} / {schoolResult.subjects.length}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-600 block">{tr('Số môn ≥ 5,0', 'Subjects ≥ 5.0')}</span>
                    <span className="font-mono font-bold text-slate-900">
                      {schoolResult.qualifiedSubjectsAbove5} / {schoolResult.subjects.length}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-600 block">{tr('Môn thấp nhất', 'Lowest Subject')}</span>
                    <span className="font-mono font-bold text-slate-900">
                      {formatVnDecimal(schoolResult.minSubjectScore, 1)}
                    </span>
                  </div>
                </div>
              </div>
            )}

            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 text-xs space-y-1.5">
              <p className="font-bold text-slate-900">
                {scaleVariant === 'extended_plus'
                  ? tr('Bảng quy đổi điểm chữ (Thang dấu +)', 'Extended 4.0 Scale (+ Grades)')
                  : tr('Bảng quy đổi chuẩn 5 mức (TT 08/2021)', 'Standard 5-Level Scale (Circular 08)')}
              </p>
              <div className="grid grid-cols-2 gap-1 font-mono text-[11px] text-slate-600">
                {activeScaleReference.map((g) => (
                  <div key={g.letter} className="flex justify-between pr-2">
                    <span className="font-bold text-slate-800">
                      {g.letter} ({g.score4})
                    </span>
                    <span>{g.range}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <StepBreakdownTable rows={breakdownRows} />
    </CalculatorPageLayout>
  );
}
