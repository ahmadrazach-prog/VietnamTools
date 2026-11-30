import React, { useMemo, useState } from 'react';
import { CalculatorPageLayout } from '../components/CalculatorPageLayout';
import { CalculatorToolbar } from '../components/CalculatorToolbar';
import { StepBreakdownTable, type BreakdownRow } from '../components/StepBreakdownTable';
import { useLanguage } from '../context/LanguageContext';
import { CALCULATOR_BY_SLUG } from '../data/calculatorsRegistry';
import { calculateThptScore } from '../utils/calculators/thptScore';
import { formatVnDecimal, parseVnDecimalInput } from '../utils/vnFormat';

const ELECTIVE_OPTIONS: { vi: string; en: string }[] = [
  { vi: 'Tiếng Anh', en: 'English' },
  { vi: 'Vật lí', en: 'Physics' },
  { vi: 'Hóa học', en: 'Chemistry' },
  { vi: 'Sinh học', en: 'Biology' },
  { vi: 'Lịch sử', en: 'History' },
  { vi: 'Địa lí', en: 'Geography' },
  { vi: 'GD Kinh tế & Pháp luật', en: 'Economics & Law' },
  { vi: 'Tin học', en: 'Informatics' },
  { vi: 'Công nghệ', en: 'Technology' },
];

const SUBJECT_EN_LOOKUP: Record<string, string> = {
  Toán: 'Mathematics',
  'Ngữ văn': 'Literature',
  ...Object.fromEntries(ELECTIVE_OPTIONS.map((o) => [o.vi, o.en])),
};

export function ThptScorePage() {
  const meta = CALCULATOR_BY_SLUG['/tinh-diem-xet-tot-nghiep-thpt/'];
  const { lang, tr } = useLanguage();

  const [toanText, setToanText] = useState('7,5');
  const [nguVanText, setNguVanText] = useState('7,25');
  const [tuChon1Label, setTuChon1Label] = useState('Tiếng Anh');
  const [tuChon1Text, setTuChon1Text] = useState('8,0');
  const [tuChon2Label, setTuChon2Label] = useState('Vật lí');
  const [tuChon2Text, setTuChon2Text] = useState('7,25');

  const [gpa10Text, setGpa10Text] = useState('7,8');
  const [gpa11Text, setGpa11Text] = useState('8,0');
  const [gpa12Text, setGpa12Text] = useState('8,3');

  const [priorityText, setPriorityText] = useState('0');
  const [incentiveText, setIncentiveText] = useState('0');

  const result = useMemo(
    () =>
      calculateThptScore({
        toan: parseVnDecimalInput(toanText),
        nguVan: parseVnDecimalInput(nguVanText),
        tuChon1: parseVnDecimalInput(tuChon1Text),
        tuChon2: parseVnDecimalInput(tuChon2Text),
        tuChon1Label,
        tuChon2Label,
        gpa10: parseVnDecimalInput(gpa10Text),
        gpa11: parseVnDecimalInput(gpa11Text),
        gpa12: parseVnDecimalInput(gpa12Text),
        priorityPoints: parseVnDecimalInput(priorityText),
        incentivePoints: parseVnDecimalInput(incentiveText),
      }),
    [
      toanText,
      nguVanText,
      tuChon1Text,
      tuChon2Text,
      tuChon1Label,
      tuChon2Label,
      gpa10Text,
      gpa11Text,
      gpa12Text,
      priorityText,
      incentiveText,
    ]
  );

  const handleLoadSample = () => {
    setToanText('8,2');
    setNguVanText('7,5');
    setTuChon1Label('Tiếng Anh');
    setTuChon1Text('8,4');
    setTuChon2Label('Hóa học');
    setTuChon2Text('7,75');
    setGpa10Text('8,1');
    setGpa11Text('8,3');
    setGpa12Text('8,6');
    setPriorityText('0,25');
    setIncentiveText('1,5');
  };

  const handleReset = () => {
    setToanText('0');
    setNguVanText('0');
    setTuChon1Text('0');
    setTuChon2Text('0');
    setGpa10Text('0');
    setGpa11Text('0');
    setGpa12Text('0');
    setPriorityText('0');
    setIncentiveText('0');
  };

  const getSubjectDisplay = (viName: string) =>
    lang === 'en' ? SUBJECT_EN_LOOKUP[viName] ?? viName : viName;

  const tc1Display = getSubjectDisplay(tuChon1Label);
  const tc2Display = getSubjectDisplay(tuChon2Label);
  const failingSubjectsDisplay = result.failingSubjects.map(getSubjectDisplay).join(', ');

  const statusLabelDisplay =
    lang === 'en'
      ? result.hasFailingSubject
        ? `Not Eligible — Failing score (≤ 1.0) in: ${failingSubjectsDisplay}`
        : result.finalGraduationScore < 5.0
          ? 'Not Eligible — Graduation score (ĐXTN) below 5.00'
          : 'Eligible for High School Graduation (ĐXTN ≥ 5.00, no failing subjects)'
      : result.statusLabel;

  const breakdownRows: BreakdownRow[] = [
    {
      step: '01',
      label: tr('Tổng điểm 4 môn thi tốt nghiệp THPT', 'Total Score of 4 THPT Exam Subjects'),
      formula: `${tr('Toán', 'Math')} (${toanText}) + ${tr('Ngữ văn', 'Literature')} (${nguVanText}) + ${tc1Display} (${tuChon1Text}) + ${tc2Display} (${tuChon2Text})`,
      value: `${formatVnDecimal(result.totalExamScore, 2)} ${tr('điểm', 'pts')}`,
    },
    {
      step: '02',
      label: tr('Điểm trung bình 4 môn thi (chưa cộng ĐKK)', '4-Subject Exam Average (Before Bonus)'),
      formula: tr('Tổng điểm 4 môn / 4', 'Total 4 exam subjects / 4'),
      value: `${formatVnDecimal(result.examAverage, 3)} ${tr('điểm', 'pts')}`,
    },
    {
      step: '03',
      label: tr('Đóng góp điểm khuyến khích (ĐKK / 4)', 'Incentive Bonus Contribution (ĐKK / 4)'),
      formula: tr(
        `${formatVnDecimal(parseVnDecimalInput(incentiveText), 2)} / 4 → Bình quân thi + KK = ${formatVnDecimal(result.examWithKkAverage, 3)}`,
        `${formatVnDecimal(parseVnDecimalInput(incentiveText), 2)} / 4 → Exam avg + bonus = ${formatVnDecimal(result.examWithKkAverage, 3)}`
      ),
      value: `+${formatVnDecimal(result.kkContribution, 3)} ${tr('điểm', 'pts')}`,
    },
    {
      step: '04',
      label: tr(
        'Điểm trung bình các năm học THPT (Lớp 10–12)',
        'Weighted High School Transcript GPA (Grades 10–12)'
      ),
      formula: tr(
        `(ĐTB_10 + 2 × ĐTB_11 + 3 × ĐTB_12) / 6 = (${gpa10Text} + 2×${gpa11Text} + 3×${gpa12Text}) / 6`,
        `(GPA_10 + 2×GPA_11 + 3×GPA_12) / 6 = (${gpa10Text} + 2×${gpa11Text} + 3×${gpa12Text}) / 6`
      ),
      value: `${formatVnDecimal(result.weightedGpa, 3)} ${tr('điểm', 'pts')}`,
      emphasis: 'subtle',
    },
    {
      step: '05',
      label: tr('Điểm ưu tiên đối tượng (ĐƯT)', 'Priority Points (ĐƯT)'),
      formula: tr('Cộng trực tiếp vào kết quả cuối cùng', 'Added directly to the final score'),
      value: `+${formatVnDecimal(parseVnDecimalInput(priorityText), 2)} ${tr('điểm', 'pts')}`,
    },
    {
      step: '06',
      label: tr(
        'Kiểm tra điều kiện điểm liệt (> 1,0 điểm/môn)',
        'Failing Score Check (> 1.0 per subject)'
      ),
      formula: result.hasFailingSubject
        ? tr(
            `Vi phạm điểm liệt tại môn: ${failingSubjectsDisplay}`,
            `Failing score (≤ 1.0) in: ${failingSubjectsDisplay}`
          )
        : tr(
            'Tất cả 4 môn thi đều > 1,0 điểm (Hợp lệ)',
            'All 4 exam subjects scored > 1.0 (Passed)'
          ),
      value: result.hasFailingSubject ? tr('Không đạt', 'Failed') : tr('Hợp lệ', 'Passed'),
      emphasis: result.hasFailingSubject ? 'negative' : 'positive',
    },
    {
      step: tr('KQ', 'RES'),
      label: tr(
        'Điểm xét tốt nghiệp THPT (làm tròn 2 chữ số)',
        'Final THPT Graduation Score (Rounded to 2 Decimals)'
      ),
      formula: `[( ${formatVnDecimal(result.examWithKkAverage, 3)} + ${formatVnDecimal(result.weightedGpa, 3)} ) / 2] + ${formatVnDecimal(parseVnDecimalInput(priorityText), 2)} = ${formatVnDecimal(result.rawGraduationScore, 4)}`,
      value: `${formatVnDecimal(result.finalGraduationScore, 2)} ${tr('điểm', 'pts')}`,
      emphasis: result.passedGraduation ? 'total' : 'negative',
    },
  ];

  const getCopyText = () =>
    [
      tr(
        'KẾT QUẢ TÍNH ĐIỂM XÉT TỐT NGHIỆP THPT (Tính Nhanh VN)',
        'VIETNAM THPT HIGH SCHOOL GRADUATION SCORE RESULT (Tính Nhanh VN)'
      ),
      `- ${tr('Điểm 4 môn thi', '4 Exam Subjects')}: ${tr('Toán', 'Math')} ${toanText} | ${tr('Ngữ văn', 'Literature')} ${nguVanText} | ${tc1Display} ${tuChon1Text} | ${tc2Display} ${tuChon2Text} (${tr('TB', 'Avg')}: ${formatVnDecimal(result.examAverage, 2)})`,
      `- ${tr('ĐTB học bạ Lớp 10–12 (trọng số 1-2-3)', 'Weighted Transcript GPA 10–12 (1-2-3)')}: ${formatVnDecimal(result.weightedGpa, 2)}`,
      `- ${tr('Điểm khuyến khích (ĐKK)', 'Incentive Bonus (ĐKK)')}: ${incentiveText} | ${tr('Điểm ưu tiên (ĐƯT)', 'Priority (ĐƯT)')}: ${priorityText}`,
      `- ${tr('Điểm xét tốt nghiệp (ĐXTN)', 'Graduation Score (ĐXTN)')}: ${formatVnDecimal(result.finalGraduationScore, 2)} ${tr('điểm', 'pts')}`,
      `- ${tr('Trạng thái', 'Status')}: ${statusLabelDisplay}`,
    ].join('\n');

  return (
    <CalculatorPageLayout meta={meta}>
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <CalculatorToolbar
          onLoadSample={handleLoadSample}
          onReset={handleReset}
          getCopyText={getCopyText}
        />

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Inputs */}
          <div className="lg:col-span-7 space-y-7 sm:space-y-6">
            {/* 4 Exam Subjects */}
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                {tr(
                  '1. Điểm 4 môn thi tốt nghiệp THPT (thang 0 – 10)',
                  '1. 4 THPT Graduation Exam Subjects (0 – 10 Scale)'
                )}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {tr(
                  'Hỗ trợ nhập dấu phẩy (8,5) hoặc dấu chấm (8.5)',
                  'Accepts both comma (8,5) and dot (8.5) decimal notation'
                )}
              </p>

              <div className="mt-3.5 sm:mt-3 grid grid-cols-1 gap-5 sm:gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="thpt-toan" className="block text-xs font-semibold text-slate-700">
                    {tr('Toán (bắt buộc)', 'Mathematics (Compulsory)')}
                  </label>
                  <input
                    id="thpt-toan"
                    type="text"
                    inputMode="decimal"
                    enterKeyHint="done"
                    value={toanText}
                    onChange={(e) => setToanText(e.target.value)}
                    className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 font-mono text-sm font-semibold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="thpt-van" className="block text-xs font-semibold text-slate-700">
                    {tr('Ngữ văn (bắt buộc)', 'Literature (Compulsory)')}
                  </label>
                  <input
                    id="thpt-van"
                    type="text"
                    inputMode="decimal"
                    enterKeyHint="done"
                    value={nguVanText}
                    onChange={(e) => setNguVanText(e.target.value)}
                    className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 font-mono text-sm font-semibold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label htmlFor="thpt-tc1" className="text-xs font-semibold text-slate-700">
                      {tr('Môn tự chọn 1', 'Elective Subject 1')}
                    </label>
                    <select
                      aria-label={tr('Chọn tên môn tự chọn 1', 'Select Elective Subject 1')}
                      value={tuChon1Label}
                      onChange={(e) => setTuChon1Label(e.target.value)}
                      className="min-h-[44px] min-w-[44px] sm:min-h-[34px] rounded-md border border-slate-200 bg-slate-50 px-3 py-2 sm:px-2 sm:py-1 text-xs font-medium text-blue-700 focus:border-blue-600 focus:outline-none"
                    >
                      {ELECTIVE_OPTIONS.map((opt) => (
                        <option key={opt.vi} value={opt.vi}>
                          {lang === 'en' ? opt.en : opt.vi}
                        </option>
                      ))}
                    </select>
                  </div>
                  <input
                    id="thpt-tc1"
                    type="text"
                    inputMode="decimal"
                    enterKeyHint="done"
                    value={tuChon1Text}
                    onChange={(e) => setTuChon1Text(e.target.value)}
                    className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 font-mono text-sm font-semibold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label htmlFor="thpt-tc2" className="text-xs font-semibold text-slate-700">
                      {tr('Môn tự chọn 2', 'Elective Subject 2')}
                    </label>
                    <select
                      aria-label={tr('Chọn tên môn tự chọn 2', 'Select Elective Subject 2')}
                      value={tuChon2Label}
                      onChange={(e) => setTuChon2Label(e.target.value)}
                      className="min-h-[44px] min-w-[44px] sm:min-h-[34px] rounded-md border border-slate-200 bg-slate-50 px-3 py-2 sm:px-2 sm:py-1 text-xs font-medium text-blue-700 focus:border-blue-600 focus:outline-none"
                    >
                      {ELECTIVE_OPTIONS.map((opt) => (
                        <option key={opt.vi} value={opt.vi}>
                          {lang === 'en' ? opt.en : opt.vi}
                        </option>
                      ))}
                    </select>
                  </div>
                  <input
                    id="thpt-tc2"
                    type="text"
                    inputMode="decimal"
                    enterKeyHint="done"
                    value={tuChon2Text}
                    onChange={(e) => setTuChon2Text(e.target.value)}
                    className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 font-mono text-sm font-semibold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Academic GPA 10, 11, 12 */}
            <div className="border-t border-slate-100 pt-5">
              <h2 className="text-sm font-bold text-slate-900">
                {tr(
                  '2. Điểm trung bình cả năm học bạ (trọng số 1 – 2 – 3)',
                  '2. High School Transcript GPA (Weights 1 – 2 – 3)'
                )}
              </h2>
              <div className="mt-3.5 sm:mt-3 grid grid-cols-3 gap-3.5 sm:gap-3">
                <div>
                  <label htmlFor="gpa-10" className="block text-xs font-semibold text-slate-700">
                    {tr('ĐTB Lớp 10 (×1)', 'Grade 10 GPA (×1)')}
                  </label>
                  <input
                    id="gpa-10"
                    type="text"
                    inputMode="decimal"
                    enterKeyHint="done"
                    value={gpa10Text}
                    onChange={(e) => setGpa10Text(e.target.value)}
                    className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 sm:py-2 font-mono text-sm font-semibold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="gpa-11" className="block text-xs font-semibold text-slate-700">
                    {tr('ĐTB Lớp 11 (×2)', 'Grade 11 GPA (×2)')}
                  </label>
                  <input
                    id="gpa-11"
                    type="text"
                    inputMode="decimal"
                    enterKeyHint="done"
                    value={gpa11Text}
                    onChange={(e) => setGpa11Text(e.target.value)}
                    className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 sm:py-2 font-mono text-sm font-semibold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="gpa-12" className="block text-xs font-semibold text-slate-700">
                    {tr('ĐTB Lớp 12 (×3)', 'Grade 12 GPA (×3)')}
                  </label>
                  <input
                    id="gpa-12"
                    type="text"
                    inputMode="decimal"
                    enterKeyHint="done"
                    value={gpa12Text}
                    onChange={(e) => setGpa12Text(e.target.value)}
                    className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 sm:py-2 font-mono text-sm font-semibold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Priority & Incentive points */}
            <div className="border-t border-slate-100 pt-5 grid grid-cols-1 gap-5 sm:gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="thpt-dut" className="block text-xs font-semibold text-slate-700">
                  {tr('Điểm ưu tiên (ĐƯT: 0 / 0,25 / 0,5)', 'Priority Points (ĐƯT: 0 / 0.25 / 0.5)')}
                </label>
                <input
                  id="thpt-dut"
                  type="text"
                  inputMode="decimal"
                  enterKeyHint="done"
                  value={priorityText}
                  onChange={(e) => setPriorityText(e.target.value)}
                  className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 font-mono text-sm font-semibold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="thpt-dkk" className="block text-xs font-semibold text-slate-700">
                  {tr('Điểm khuyến khích (ĐKK: tối đa 4,0)', 'Incentive Points (ĐKK: max 4.0)')}
                </label>
                <input
                  id="thpt-dkk"
                  type="text"
                  inputMode="decimal"
                  enterKeyHint="done"
                  value={incentiveText}
                  onChange={(e) => setIncentiveText(e.target.value)}
                  className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 font-mono text-sm font-semibold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Right Result Card */}
          <div className="lg:col-span-5 space-y-4">
            <div
              className={`rounded-xl border p-5 ${
                result.passedGraduation
                  ? 'border-emerald-200 bg-emerald-50/50'
                  : 'border-rose-200 bg-rose-50/60'
              }`}
            >
              <p className="text-xs font-semibold text-slate-700">
                {tr('Điểm xét tốt nghiệp THPT (ĐXTN)', 'THPT Graduation Score (ĐXTN)')}
              </p>
              <p
                className={`mt-1 font-mono text-4xl font-extrabold tabular-nums ${
                  result.passedGraduation ? 'text-slate-900' : 'text-rose-700'
                }`}
              >
                {formatVnDecimal(result.finalGraduationScore, 2)}
                <span className="ml-1.5 font-sans text-base font-semibold text-slate-500">
                  / 10
                </span>
              </p>
              <p
                className={`mt-2 text-xs font-bold ${
                  result.passedGraduation ? 'text-emerald-800' : 'text-rose-700'
                }`}
              >
                {statusLabelDisplay}
              </p>

              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-200/80 pt-4 text-xs">
                <div>
                  <span className="text-slate-600 block">
                    {tr('ĐTB 4 môn thi', '4-Subject Exam Avg')}
                  </span>
                  <span className="mt-0.5 block font-mono text-sm font-bold tabular-nums text-slate-900">
                    {formatVnDecimal(result.examAverage, 2)}
                  </span>
                </div>
                <div>
                  <span className="text-slate-600 block">
                    {tr('ĐTB học bạ (10–12)', 'Weighted GPA (10–12)')}
                  </span>
                  <span className="mt-0.5 block font-mono text-sm font-bold tabular-nums text-slate-900">
                    {formatVnDecimal(result.weightedGpa, 2)}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-5 text-xs space-y-2.5">
              <h2 className="text-sm font-bold text-slate-900">
                {tr('Kiểm tra 2 điều kiện bắt buộc', '2 Compulsory Passing Conditions')}
              </h2>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">
                  {tr(
                    '1. Không có môn thi bị điểm liệt (> 1,0)',
                    '1. No failing exam subject (> 1.0)'
                  )}
                </span>
                <span
                  className={`font-bold ${
                    result.hasFailingSubject ? 'text-rose-700' : 'text-emerald-700'
                  }`}
                >
                  {result.hasFailingSubject ? tr('Không đạt', 'Failed') : tr('Đạt', 'Passed')}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">
                  {tr('2. Điểm xét tốt nghiệp ≥ 5,00', '2. Graduation Score (ĐXTN) ≥ 5.00')}
                </span>
                <span
                  className={`font-bold ${
                    result.finalGraduationScore >= 5.0 ? 'text-emerald-700' : 'text-rose-700'
                  }`}
                >
                  {result.finalGraduationScore >= 5.0
                    ? tr('Đạt', 'Passed')
                    : tr('Chưa đạt', 'Not Met')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <StepBreakdownTable rows={breakdownRows} />
    </CalculatorPageLayout>
  );
}
