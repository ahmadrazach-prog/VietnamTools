import React, { useMemo, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { CalculatorPageLayout } from '../components/CalculatorPageLayout';
import { CalculatorToolbar } from '../components/CalculatorToolbar';
import { StepBreakdownTable, type BreakdownRow } from '../components/StepBreakdownTable';
import { useLanguage } from '../context/LanguageContext';
import { CALCULATOR_BY_SLUG } from '../data/calculatorsRegistry';
import {
  LETTER_GRADE_SCALE,
  calculateSchoolSemester,
  calculateUniversityGpa,
  type LetterGrade,
} from '../utils/calculators/gpaCalculator';
import { formatVnDecimal, parseVnDecimalInput } from '../utils/vnFormat';

interface SchoolRowUi {
  id: string;
  name: string;
  regularText: string; // comma/semicolon/space separated scores e.g. "8, 8.5, 9"
  midtermText: string;
  finalText: string;
}

interface UniCourseUi {
  id: string;
  name: string;
  credits: number;
  gradeMode: 'score10' | 'letter';
  score10Text: string;
  letter: LetterGrade;
}

const DEFAULT_SCHOOL_ROWS: SchoolRowUi[] = [
  { id: 's1', name: 'Toán', regularText: '8; 8,5; 9', midtermText: '8,0', finalText: '8,5' },
  { id: 's2', name: 'Ngữ văn', regularText: '7,5; 8', midtermText: '7,5', finalText: '8,0' },
  { id: 's3', name: 'Tiếng Anh', regularText: '9; 8,5', midtermText: '8,5', finalText: '9,0' },
];

const DEFAULT_UNI_COURSES: UniCourseUi[] = [
  { id: 'u1', name: 'Giải tích 1', credits: 3, gradeMode: 'score10', score10Text: '8,6', letter: 'A' },
  { id: 'u2', name: 'Kinh tế vi mô', credits: 3, gradeMode: 'letter', score10Text: '8,2', letter: 'B+' },
  { id: 'u3', name: 'Lập trình cơ bản', credits: 4, gradeMode: 'score10', score10Text: '9,0', letter: 'A' },
  { id: 'u4', name: 'Xác suất thống kê', credits: 3, gradeMode: 'letter', score10Text: '7,5', letter: 'B' },
  { id: 'u5', name: 'Tiếng Anh chuyên ngành', credits: 2, gradeMode: 'letter', score10Text: '6,8', letter: 'C+' },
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
  const [schoolRows, setSchoolRows] = useState<SchoolRowUi[]>(DEFAULT_SCHOOL_ROWS);
  const [uniCourses, setUniCourses] = useState<UniCourseUi[]>(DEFAULT_UNI_COURSES);

  const schoolResult = useMemo(
    () =>
      calculateSchoolSemester(
        schoolRows.map((r) => ({
          id: r.id,
          name: r.name,
          regularScores: parseRegularScoreList(r.regularText),
          midtermScore: r.midtermText.trim() ? parseVnDecimalInput(r.midtermText) : null,
          finalScore: r.finalText.trim() ? parseVnDecimalInput(r.finalText) : null,
        }))
      ),
    [schoolRows]
  );

  const uniResult = useMemo(
    () =>
      calculateUniversityGpa(
        uniCourses.map((c) => ({
          id: c.id,
          name: c.name,
          credits: c.credits,
          gradeMode: c.gradeMode,
          score10: parseVnDecimalInput(c.score10Text),
          letter: c.letter,
        }))
      ),
    [uniCourses]
  );

  const handleLoadSample = () => {
    setSchoolRows([
      { id: 's1', name: 'Toán', regularText: '8,5; 9; 8', midtermText: '8,5', finalText: '9,0' },
      { id: 's2', name: 'Ngữ văn', regularText: '7,5; 8; 8', midtermText: '7,75', finalText: '8,0' },
      { id: 's3', name: 'Tiếng Anh', regularText: '9; 9,5', midtermText: '9,0', finalText: '9,25' },
      { id: 's4', name: 'Vật lí', regularText: '8; 8,5', midtermText: '8,25', finalText: '8,5' },
    ]);
    setUniCourses([
      { id: 'u1', name: 'Cấu trúc dữ liệu', credits: 4, gradeMode: 'score10', score10Text: '8,8', letter: 'A' },
      { id: 'u2', name: 'Cơ sở dữ liệu', credits: 3, gradeMode: 'letter', score10Text: '8,2', letter: 'B+' },
      { id: 'u3', name: 'Mạng máy tính', credits: 3, gradeMode: 'score10', score10Text: '7,6', letter: 'B' },
      { id: 'u4', name: 'Quản trị dự án', credits: 3, gradeMode: 'letter', score10Text: '8,9', letter: 'A' },
      { id: 'u5', name: 'Toán rời rạc', credits: 2, gradeMode: 'letter', score10Text: '6,8', letter: 'C+' },
    ]);
  };

  const handleReset = () => {
    setSchoolRows([{ id: 's1', name: tr('Môn 1', 'Subject 1'), regularText: '', midtermText: '', finalText: '' }]);
    setUniCourses([
      { id: 'u1', name: tr('Học phần 1', 'Course 1'), credits: 3, gradeMode: 'score10', score10Text: '8,0', letter: 'B+' },
    ]);
  };

  const addSchoolRow = () => {
    setSchoolRows((prev) => [
      ...prev,
      {
        id: `s-${Date.now()}`,
        name: tr(`Môn ${prev.length + 1}`, `Subject ${prev.length + 1}`),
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
        name: tr(`Học phần ${prev.length + 1}`, `Course ${prev.length + 1}`),
        credits: 3,
        gradeMode: 'score10',
        score10Text: '8,0',
        letter: 'B+',
      },
    ]);
  };

  const breakdownRows: BreakdownRow[] =
    activeTab === 'school'
      ? [
          ...schoolResult.subjects.map((s, i) => ({
            step: String(i + 1).padStart(2, '0'),
            label: s.name || tr(`Môn ${i + 1}`, `Subject ${i + 1}`),
            formula: tr(
              `Tổng điểm hệ số: ${formatVnDecimal(s.totalWeightedPoints, 2)} ÷ ${s.totalWeights} hệ số`,
              `Weighted sum: ${formatVnDecimal(s.totalWeightedPoints, 2)} ÷ ${s.totalWeights} weights`
            ),
            value: s.average !== null ? `${formatVnDecimal(s.average, 1)} / 10` : '—',
          })),
          {
            step: tr('KQ', 'RES'),
            label: tr('Điểm Trung Bình Học Kỳ (Thang 10)', 'Overall Semester Average (10-Scale)'),
            formula: `${tr('Xếp loại tham khảo:', 'Reference rank:')} ${lang === 'en' ? schoolResult.rankEn : schoolResult.rankVi}`,
            value: `${formatVnDecimal(schoolResult.semesterGpa10, 2)} / 10`,
            emphasis: 'total',
          },
        ]
      : [
          ...uniResult.courses.map((c, i) => ({
            step: String(i + 1).padStart(2, '0'),
            label: `${c.name || tr(`Học phần ${i + 1}`, `Course ${i + 1}`)} (${c.credits} ${tr('TC', 'cr')})`,
            formula: `${tr('Điểm chữ', 'Letter')}: ${c.letter} · ${tr('Hệ 4', '4.0 Scale')}: ${formatVnDecimal(c.gpa4, 1)} × ${c.credits} = ${formatVnDecimal(c.gpa4 * c.credits, 1)}`,
            value: `${c.letter} (${formatVnDecimal(c.gpa4, 1)})`,
            emphasis: c.passed ? ('normal' as const) : ('negative' as const),
          })),
          {
            step: tr('KQ', 'RES'),
            label: tr('Điểm GPA Tích Lũy Đại Học (Hệ 4.0)', 'University Cumulative GPA (4.0 Scale)'),
            formula: `${tr('Tổng tín chỉ', 'Credits')}: ${uniResult.passedCredits}/${uniResult.totalCredits} · ${tr('Hệ 10 quy đổi', '10-Scale Avg')}: ${formatVnDecimal(uniResult.gpa10, 2)} · ${lang === 'en' ? uniResult.classificationEn : uniResult.classificationVi}`,
            value: `${formatVnDecimal(uniResult.gpa4, 2)} / 4,00`,
            emphasis: 'total',
          },
        ];

  const getCopyText = () =>
    activeTab === 'school'
      ? [
          tr('KẾT QUẢ TÍNH ĐIỂM TRUNG BÌNH MÔN THCS/THPT (Tính Nhanh VN)', 'SCHOOL SUBJECT AVERAGE RESULT (Tính Nhanh VN)'),
          ...schoolResult.subjects.map(
            (s) => `- ${s.name}: ${s.average !== null ? formatVnDecimal(s.average, 1) : '—'} / 10`
          ),
          `- ${tr('ĐTB Học kỳ', 'Semester Average')}: ${formatVnDecimal(schoolResult.semesterGpa10, 2)} / 10 (${lang === 'en' ? schoolResult.rankEn : schoolResult.rankVi})`,
        ].join('\n')
      : [
          tr('KẾT QUẢ TÍNH ĐIỂM GPA ĐẠI HỌC HỆ 4.0 (Tính Nhanh VN)', 'UNIVERSITY 4.0 GPA RESULT (Tính Nhanh VN)'),
          ...uniResult.courses.map(
            (c) => `- ${c.name} (${c.credits} ${tr('TC', 'cr')}): ${c.letter} (${formatVnDecimal(c.gpa4, 1)})`
          ),
          `- ${tr('GPA Hệ 4.0', '4.0 GPA')}: ${formatVnDecimal(uniResult.gpa4, 2)} / 4,00 (${lang === 'en' ? uniResult.classificationEn : uniResult.classificationVi})`,
          `- ${tr('Tín chỉ đạt', 'Credits Passed')}: ${uniResult.passedCredits} / ${uniResult.totalCredits}`,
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
            {tr('ĐTB Môn THCS / THPT (Thang 10)', 'School Subject Average (10-Scale)')}
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left Dynamic Rows */}
          <div className="lg:col-span-8 space-y-4 sm:space-y-3">
            {activeTab === 'university' ? (
              <>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-slate-600">
                    {tr('Danh sách học phần & số tín chỉ', 'Courses & Credit Units')}
                  </p>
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
                          value={course.name}
                          onChange={(e) =>
                            setUniCourses((prev) =>
                              prev.map((c) => (c.id === course.id ? { ...c, name: e.target.value } : c))
                            )
                          }
                          placeholder={tr('Tên học phần', 'Course name')}
                          className="col-span-12 sm:col-span-4 min-h-[44px] sm:min-h-[38px] rounded-md border border-slate-300 bg-white px-3 sm:px-2.5 py-2 sm:py-1.5 text-xs font-medium text-slate-900 focus:border-blue-600 focus:outline-none"
                        />
                        <div className="col-span-3 sm:col-span-2">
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
                                    ? { ...c, credits: Math.max(1, Number.parseInt(e.target.value, 10) || 1) }
                                    : c
                                )
                              )
                            }
                            className="min-h-[44px] min-w-[44px] sm:min-h-[38px] w-full rounded-md border border-slate-300 bg-white px-2.5 sm:px-2 py-2 sm:py-1.5 text-center font-mono text-xs font-semibold tabular-nums"
                          />
                        </div>
                        <select
                          aria-label={tr('Kiểu nhập điểm', 'Grade input mode')}
                          value={course.gradeMode}
                          onChange={(e) =>
                            setUniCourses((prev) =>
                              prev.map((c) =>
                                c.id === course.id
                                  ? { ...c, gradeMode: e.target.value as 'score10' | 'letter' }
                                  : c
                              )
                            )
                          }
                          className="col-span-4 sm:col-span-2 min-h-[44px] min-w-[44px] sm:min-h-[38px] rounded-md border border-slate-300 bg-white px-2.5 sm:px-1.5 py-2 sm:py-1.5 text-xs font-medium text-slate-700"
                        >
                          <option value="score10">{tr('Hệ 10', '10-Scale')}</option>
                          <option value="letter">{tr('Điểm chữ', 'Letter')}</option>
                        </select>

                        {course.gradeMode === 'score10' ? (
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
                            className="col-span-3 sm:col-span-2 min-h-[44px] min-w-[44px] sm:min-h-[38px] rounded-md border border-slate-300 bg-white px-2.5 sm:px-2 py-2 sm:py-1.5 text-center font-mono text-xs font-bold tabular-nums"
                          />
                        ) : (
                          <select
                            aria-label={tr('Chọn điểm chữ', 'Select letter grade')}
                            value={course.letter}
                            onChange={(e) =>
                              setUniCourses((prev) =>
                                prev.map((c) =>
                                  c.id === course.id ? { ...c, letter: e.target.value as LetterGrade } : c
                                )
                              )
                            }
                            className="col-span-3 sm:col-span-2 min-h-[44px] min-w-[44px] sm:min-h-[38px] rounded-md border border-slate-300 bg-white px-2.5 sm:px-2 py-2 sm:py-1.5 font-mono text-xs font-bold text-slate-900"
                          >
                            {LETTER_GRADE_SCALE.map((g) => (
                              <option key={g.letter} value={g.letter}>
                                {g.letter} ({formatVnDecimal(g.gpa4, 1)})
                              </option>
                            ))}
                          </select>
                        )}

                        <div className="col-span-2 sm:col-span-2 flex items-center justify-end gap-1">
                          <span className="font-mono text-xs font-bold text-emerald-700 tabular-nums">
                            {computed ? `${computed.letter}` : ''}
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
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-slate-600">
                    {tr(
                      'Nhập điểm ĐĐGtx (cách nhau bằng dấu ; hoặc khoảng trắng), Giữa kỳ (×2) & Cuối kỳ (×3)',
                      'Enter Regular scores (separated by ; or space), Midterm (×2) & Final (×3)'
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
                          value={row.name}
                          onChange={(e) =>
                            setSchoolRows((prev) =>
                              prev.map((r) => (r.id === row.id ? { ...r, name: e.target.value } : r))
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
                              prev.map((r) => (r.id === row.id ? { ...r, regularText: e.target.value } : r))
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
                              prev.map((r) => (r.id === row.id ? { ...r, midtermText: e.target.value } : r))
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
                              prev.map((r) => (r.id === row.id ? { ...r, finalText: e.target.value } : r))
                            )
                          }
                          placeholder={tr('CK (×3)', 'Fin (×3)')}
                          className="col-span-3 sm:col-span-2 min-h-[44px] min-w-[44px] sm:min-h-[38px] rounded-md border border-slate-300 bg-white px-2.5 sm:px-2 py-2 sm:py-1.5 text-center font-mono text-xs font-semibold tabular-nums"
                        />
                        <div className="col-span-12 sm:col-span-2 flex items-center justify-end gap-1.5 sm:gap-1">
                          <span className="font-mono text-xs font-bold text-emerald-700 tabular-nums">
                            {computed?.average !== null && computed?.average !== undefined
                              ? formatVnDecimal(computed.average, 1)
                              : '—'}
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
                  <span className="ml-1.5 font-sans text-base font-semibold text-slate-500">/ 4,00</span>
                </p>
                <p className="mt-2 text-xs font-bold text-emerald-800">
                  {tr('Xếp loại:', 'Standing:')}{' '}
                  {lang === 'en' ? uniResult.classificationEn : uniResult.classificationVi}
                </p>
                <div className="mt-4 grid grid-cols-2 gap-3 border-t border-emerald-200/70 pt-4 text-xs">
                  <div>
                    <span className="text-slate-600 block">{tr('Tín chỉ đạt / Tổng', 'Passed / Total Credits')}</span>
                    <span className="mt-0.5 block font-mono text-sm font-bold tabular-nums text-slate-900">
                      {uniResult.passedCredits} / {uniResult.totalCredits}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-600 block">{tr('Trung bình hệ 10', '10-Scale Equivalent')}</span>
                    <span className="mt-0.5 block font-mono text-sm font-bold tabular-nums text-slate-900">
                      {formatVnDecimal(uniResult.gpa10, 2)}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-5">
                <p className="text-xs font-semibold text-emerald-800">
                  {tr('Điểm trung bình học kỳ (Thang 10)', 'Semester GPA (10-Scale)')}
                </p>
                <p className="mt-1 font-mono text-4xl font-extrabold tabular-nums text-slate-900">
                  {formatVnDecimal(schoolResult.semesterGpa10, 2)}
                  <span className="ml-1.5 font-sans text-base font-semibold text-slate-500">/ 10</span>
                </p>
                <p className="mt-2 text-xs font-bold text-emerald-800">
                  {tr('Xếp loại tham khảo:', 'Reference Rank:')}{' '}
                  {lang === 'en' ? schoolResult.rankEn : schoolResult.rankVi}
                </p>
                <p className="mt-3 border-t border-emerald-200/70 pt-3 text-xs text-slate-600">
                  {tr(
                    `Tính trên ${schoolResult.validSubjectCount} môn học có điểm hợp lệ theo Thông tư 22.`,
                    `Computed across ${schoolResult.validSubjectCount} valid subject(s) under Circular 22 weights.`
                  )}
                </p>
              </div>
            )}

            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 text-xs space-y-1.5">
              <p className="font-bold text-slate-900">
                {tr('Bảng quy đổi điểm chữ Đại học', 'Vietnam 4.0 Letter Grade Scale')}
              </p>
              <div className="grid grid-cols-2 gap-1 font-mono text-[11px] text-slate-600">
                {LETTER_GRADE_SCALE.map((g) => (
                  <div key={g.letter} className="flex justify-between pr-2">
                    <span className="font-bold text-slate-800">{g.letter} ({formatVnDecimal(g.gpa4, 1)})</span>
                    <span>{g.rangeLabel}</span>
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
