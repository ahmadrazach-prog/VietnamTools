import React, { useMemo, useState } from 'react';
import { CalculatorPageLayout } from '../components/CalculatorPageLayout';
import { CalculatorToolbar } from '../components/CalculatorToolbar';
import { StepBreakdownTable, type BreakdownRow } from '../components/StepBreakdownTable';
import { useLanguage } from '../context/LanguageContext';
import { CALCULATOR_BY_SLUG } from '../data/calculatorsRegistry';
import {
  calculatePregnancy,
  formatIsoToVnDate,
  type PregnancyCalcMode,
} from '../utils/calculators/pregnancyCalc';
import { formatVnPercent } from '../utils/vnFormat';

const DEFAULT_REF_DATE = '2026-11-29';

export function PregnancyCalcPage() {
  const meta = CALCULATOR_BY_SLUG['/tinh-tuoi-thai-ngay-du-sinh/'];
  const { lang, tr } = useLanguage();

  const [mode, setMode] = useState<PregnancyCalcMode>('lmp');
  const [lmpDateIso, setLmpDateIso] = useState<string>('2026-07-01');
  const [cycleLengthDays, setCycleLengthDays] = useState<number>(28);
  const [dueDateIso, setDueDateIso] = useState<string>('2027-04-07');
  const [ultrasoundDateIso, setUltrasoundDateIso] = useState<string>('2026-10-15');
  const [ultrasoundWeeks, setUltrasoundWeeks] = useState<number>(15);
  const [ultrasoundDays, setUltrasoundDays] = useState<number>(2);
  const [referenceDateIso, setReferenceDateIso] = useState<string>(DEFAULT_REF_DATE);

  const result = useMemo(
    () =>
      calculatePregnancy({
        mode,
        lmpDateIso,
        cycleLengthDays,
        dueDateIso,
        ultrasoundDateIso,
        ultrasoundWeeks,
        ultrasoundDays,
        referenceDateIso,
      }),
    [
      mode,
      lmpDateIso,
      cycleLengthDays,
      dueDateIso,
      ultrasoundDateIso,
      ultrasoundWeeks,
      ultrasoundDays,
      referenceDateIso,
    ]
  );

  const handleLoadSample = () => {
    setMode('lmp');
    setLmpDateIso('2026-05-01');
    setCycleLengthDays(28);
    setReferenceDateIso(DEFAULT_REF_DATE);
  };

  const handleReset = () => {
    setMode('lmp');
    setLmpDateIso('2026-07-01');
    setCycleLengthDays(28);
    setDueDateIso('2027-04-07');
    setReferenceDateIso(DEFAULT_REF_DATE);
  };

  const handleSetToday = () => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    setReferenceDateIso(`${y}-${m}-${d}`);
  };

  const ageLabel = tr(
    `${result.gestationalWeeks} tuần ${result.gestationalRemainderDays} ngày`,
    `${result.gestationalWeeks} weeks ${result.gestationalRemainderDays} days`
  );

  const trimesterLabel =
    result.trimester === 1
      ? tr('Tam cá nguyệt 1 (Tuần 1 – 12)', '1st Trimester (Weeks 1 – 12)')
      : result.trimester === 2
        ? tr('Tam cá nguyệt 2 (Tuần 13 – 27)', '2nd Trimester (Weeks 13 – 27)')
        : tr('Tam cá nguyệt 3 (Tuần 28 – 40)', '3rd Trimester (Weeks 28 – 40)');

  const breakdownRows: BreakdownRow[] = [
    {
      step: '01',
      label: tr('Ngày tính tuần 0 (Kỳ kinh cuối quy chuẩn)', 'Normalized Week 0 Date (LMP)'),
      formula:
        mode === 'lmp'
          ? tr(`Chu kỳ kinh ${cycleLengthDays} ngày (Quy tắc Naegele +280 ngày)`, `${cycleLengthDays}-day cycle (Naegele’s Rule +280 days)`)
          : tr('Quy đổi ngược 280 ngày từ ngày dự sinh / siêu âm', 'Derived 280 days prior to due date / ultrasound'),
      value: formatIsoToVnDate(result.lmpDateIso),
    },
    {
      step: '02',
      label: tr('Ngày thụ thai dự kiến (Ước tính)', 'Estimated Conception Date'),
      formula: tr('Khoảng ngày thứ 14 sau mốc tuần 0', 'Approximately 14 days after Week 0'),
      value: formatIsoToVnDate(result.conceptionDateIso),
    },
    {
      step: '03',
      label: tr(`Tuổi thai tại ngày ${formatIsoToVnDate(result.referenceDateIso)}`, `Gestational Age on ${formatIsoToVnDate(result.referenceDateIso)}`),
      formula: tr(
        `Tổng cộng ${result.gestationalTotalDays} ngày thai kỳ · Hoàn thành ${formatVnPercent(result.progressPercent, 1)} chặng đường 40 tuần`,
        `${result.gestationalTotalDays} gestational days · ${formatVnPercent(result.progressPercent, 1)} of 40-week term`
      ),
      value: ageLabel,
      emphasis: 'positive',
    },
    {
      step: '04',
      label: tr('Giai đoạn thai kỳ hiện tại', 'Current Trimester'),
      formula:
        result.daysRemaining > 0
          ? tr(`Còn khoảng ${result.daysRemaining} ngày đến ngày dự sinh`, `Approx. ${result.daysRemaining} days until due date`)
          : tr('Đã đến hoặc vượt ngày dự sinh — theo dõi sát theo chỉ định bác sĩ', 'At or past estimated due date — follow OB-GYN guidance'),
      value: trimesterLabel,
    },
    {
      step: tr('KQ', 'RES'),
      label: tr('Ngày dự sinh dự kiến (40 tuần 0 ngày)', 'Estimated Due Date (40 Weeks 0 Days)'),
      formula: tr('Đa số trẻ sinh khỏe mạnh trong khoảng tuần 38 – 41', 'Most healthy births occur between weeks 38 and 41'),
      value: formatIsoToVnDate(result.dueDateIso),
      emphasis: 'total',
    },
  ];

  const getCopyText = () =>
    [
      tr('KẾT QUẢ TÍNH TUỔI THAI & NGÀY DỰ SINH (Tính Nhanh VN)', 'PREGNANCY WEEK & DUE DATE RESULT (Tính Nhanh VN)'),
      `- ${tr('Ngày kiểm tra', 'Reference Date')}: ${formatIsoToVnDate(result.referenceDateIso)}`,
      `- ${tr('Tuổi thai hiện tại', 'Gestational Age')}: ${ageLabel} (${trimesterLabel})`,
      `- ${tr('Ngày dự sinh (40 tuần)', 'Estimated Due Date')}: ${formatIsoToVnDate(result.dueDateIso)}`,
      `- ${tr('Tiến độ thai kỳ', 'Progress')}: ${formatVnPercent(result.progressPercent, 1)} (${tr(`còn ${result.daysRemaining} ngày`, `${result.daysRemaining} days left`)})`,
      ...result.milestones
        .filter((m) => [12, 22, 32].includes(m.week))
        .map(
          (m) =>
            `  · ${lang === 'en' ? m.titleEn : m.titleVi}: ${formatIsoToVnDate(m.dateIso)}`
        ),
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
          {/* Left Inputs */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-5">
            <div>
              <span className="block text-xs font-semibold text-slate-600 mb-2">
                {tr('Phương pháp tính tuổi thai', 'Calculation Method')}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 sm:gap-1 rounded-lg bg-slate-100 p-1.5 sm:p-1">
                {(
                  [
                    { id: 'lmp', vi: 'Kỳ kinh cuối (LMP)', en: 'Last Period (LMP)' },
                    { id: 'due_date', vi: 'Theo ngày dự sinh', en: 'By Due Date' },
                    { id: 'ultrasound', vi: 'Theo siêu âm', en: 'By Ultrasound' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setMode(tab.id)}
                    className={`min-h-[44px] min-w-[44px] sm:min-h-[38px] rounded-md px-3 py-2.5 sm:py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                      mode === tab.id
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tr(tab.vi, tab.en)}
                  </button>
                ))}
              </div>
            </div>

            {mode === 'lmp' && (
              <div className="grid grid-cols-1 gap-5 sm:gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="preg-lmp" className="block text-sm font-medium text-slate-800">
                    {tr('Ngày đầu kỳ kinh cuối', 'First Day of Last Period (LMP)')}
                  </label>
                  <input
                    id="preg-lmp"
                    type="date"
                    value={lmpDateIso}
                    onChange={(e) => setLmpDateIso(e.target.value)}
                    className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 font-mono text-sm font-semibold text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="preg-cycle" className="block text-sm font-medium text-slate-800">
                    {tr('Độ dài chu kỳ kinh (ngày)', 'Menstrual Cycle Length (days)')}
                  </label>
                  <input
                    id="preg-cycle"
                    type="number"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    enterKeyHint="done"
                    min={21}
                    max={45}
                    value={cycleLengthDays}
                    onChange={(e) =>
                      setCycleLengthDays(Math.max(21, Math.min(45, Number.parseInt(e.target.value, 10) || 28)))
                    }
                    className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 font-mono text-sm font-semibold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>
            )}

            {mode === 'due_date' && (
              <div>
                <label htmlFor="preg-edd" className="block text-sm font-medium text-slate-800">
                  {tr('Ngày dự sinh bác sĩ thông báo', 'Known Estimated Due Date (EDD)')}
                </label>
                <input
                  id="preg-edd"
                  type="date"
                  value={dueDateIso}
                  onChange={(e) => setDueDateIso(e.target.value)}
                  className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 font-mono text-sm font-semibold text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              </div>
            )}

            {mode === 'ultrasound' && (
              <div className="space-y-5 sm:space-y-4">
                <div>
                  <label htmlFor="preg-us-date" className="block text-sm font-medium text-slate-800">
                    {tr('Ngày đi siêu âm', 'Ultrasound Scan Date')}
                  </label>
                  <input
                    id="preg-us-date"
                    type="date"
                    value={ultrasoundDateIso}
                    onChange={(e) => setUltrasoundDateIso(e.target.value)}
                    className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 font-mono text-sm font-semibold text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="preg-us-w" className="block text-xs font-semibold text-slate-700">
                      {tr('Tuổi thai siêu âm (Tuần)', 'Scan Age (Weeks)')}
                    </label>
                    <input
                      id="preg-us-w"
                      type="number"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      enterKeyHint="done"
                      min={0}
                      max={42}
                      value={ultrasoundWeeks}
                      onChange={(e) =>
                        setUltrasoundWeeks(Math.max(0, Math.min(42, Number.parseInt(e.target.value, 10) || 0)))
                      }
                      className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 font-mono text-sm font-semibold tabular-nums text-slate-900"
                    />
                  </div>
                  <div>
                    <label htmlFor="preg-us-d" className="block text-xs font-semibold text-slate-700">
                      {tr('Ngày lẻ (0 – 6 ngày)', 'Extra Days (0 – 6)')}
                    </label>
                    <input
                      id="preg-us-d"
                      type="number"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      enterKeyHint="done"
                      min={0}
                      max={6}
                      value={ultrasoundDays}
                      onChange={(e) =>
                        setUltrasoundDays(Math.max(0, Math.min(6, Number.parseInt(e.target.value, 10) || 0)))
                      }
                      className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 font-mono text-sm font-semibold tabular-nums text-slate-900"
                    />
                  </div>
                </div>
              </div>
            )}

            <div className="border-t border-slate-100 pt-5 sm:pt-4">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="preg-ref" className="text-xs font-semibold text-slate-700">
                  {tr('Tính tuổi thai tại ngày', 'Calculate Gestational Age On')}
                </label>
                <button
                  type="button"
                  onClick={handleSetToday}
                  className="inline-flex min-h-[44px] min-w-[44px] sm:min-h-[32px] items-center justify-center rounded-md px-3 text-xs font-semibold text-blue-700 hover:bg-blue-50 hover:underline"
                >
                  {tr('Chọn hôm nay', 'Set to Today')}
                </button>
              </div>
              <input
                id="preg-ref"
                type="date"
                value={referenceDateIso}
                onChange={(e) => setReferenceDateIso(e.target.value)}
                className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 font-mono text-sm font-semibold text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>
          </div>

          {/* Right Result Card */}
          <div className="lg:col-span-6 space-y-4">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-5">
              <p className="text-xs font-semibold text-emerald-800">
                {tr('Tuổi thai hiện tại', 'Current Gestational Age')}
              </p>
              <p className="mt-1 font-mono text-3xl font-extrabold tabular-nums text-slate-900 sm:text-4xl">
                {ageLabel}
              </p>
              <p className="mt-2 text-xs font-semibold text-slate-700">{trimesterLabel}</p>

              {/* 40-Week Progress Bar */}
              <div className="mt-4">
                <div className="flex justify-between text-xs font-medium text-slate-600 mb-1.5">
                  <span>{tr('Tiến độ 40 tuần', '40-Week Progress')}</span>
                  <span className="font-mono font-bold tabular-nums text-emerald-800">
                    {formatVnPercent(result.progressPercent, 1)}
                  </span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-emerald-200/70">
                  <div
                    className="h-full bg-emerald-600 transition-all duration-200"
                    style={{ width: `${result.progressPercent}%` }}
                  />
                </div>
                <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-500">
                  <span>{tr('Tuần 0', 'Wk 0')}</span>
                  <span>{tr('12 tuần', 'Wk 12')}</span>
                  <span>{tr('28 tuần', 'Wk 28')}</span>
                  <span>{tr('40 tuần', 'Wk 40')}</span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-emerald-200/70 pt-4 text-xs">
                <div>
                  <span className="text-slate-600 block">
                    {tr('Ngày dự sinh dự kiến', 'Estimated Due Date')}
                  </span>
                  <span className="mt-0.5 block font-mono text-base font-bold tabular-nums text-slate-900">
                    {formatIsoToVnDate(result.dueDateIso)}
                  </span>
                </div>
                <div>
                  <span className="text-slate-600 block">
                    {tr('Đếm ngược đến ngày dự sinh', 'Countdown to Due Date')}
                  </span>
                  <span className="mt-0.5 block font-mono text-base font-bold tabular-nums text-emerald-800">
                    {result.daysRemaining > 0
                      ? tr(`Còn ${result.daysRemaining} ngày`, `${result.daysRemaining} days left`)
                      : tr('Đã đến kỳ dự sinh', 'Due date reached')}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Prenatal Checkup Milestones Schedule */}
      <section className="mt-6 rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="text-base font-bold text-slate-900">
            {tr('Lịch các mốc khám thai & siêu âm quan trọng', 'Key Prenatal Checkup & Ultrasound Milestones')}
          </h2>
        </div>
        <div className="divide-y divide-slate-100">
          {result.milestones.map((m) => (
            <div
              key={m.week}
              className={`flex flex-col gap-1 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between ${
                m.isPassed ? 'bg-slate-50/70' : ''
              }`}
            >
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  {lang === 'en' ? m.titleEn : m.titleVi}
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  {lang === 'en' ? m.detailEn : m.detailVi}
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0 mt-1 sm:mt-0">
                <span className="font-mono text-sm font-bold tabular-nums text-slate-900">
                  {formatIsoToVnDate(m.dateIso)}
                </span>
                <span
                  className={`text-xs font-semibold ${
                    m.isPassed ? 'text-emerald-700' : 'text-blue-700'
                  }`}
                >
                  {m.isPassed ? tr('Đã qua', 'Passed') : tr('Sắp tới', 'Upcoming')}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <StepBreakdownTable rows={breakdownRows} />
    </CalculatorPageLayout>
  );
}
