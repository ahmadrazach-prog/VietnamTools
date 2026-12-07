import React, { useMemo, useState } from 'react';
import { CalculatorPageLayout } from '../components/CalculatorPageLayout';
import { CalculatorToolbar } from '../components/CalculatorToolbar';
import { StepBreakdownTable, type BreakdownRow } from '../components/StepBreakdownTable';
import { Checkbox, DateField, NumberField, ResultHero, Segmented, ToolCard, ToolGrid } from '../components/ToolFields';
import { useLanguage } from '../context/LanguageContext';
import { CALCULATOR_BY_SLUG } from '../data/calculatorsRegistry';
import {
  calculateDateDifference,
  calculateDateShift,
  type DateDiffMode,
  type DateShiftDirection,
} from '../utils/calculators/dateDiffVn';
import { formatVnInteger } from '../utils/vnFormat';

function isoToVn(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  return m ? `${m[3]}/${m[2]}/${m[1]}` : iso;
}

export function DateDiffPage() {
  const meta = CALCULATOR_BY_SLUG['/tinh-so-ngay-giua-hai-ngay/'];
  const { tr } = useLanguage();
  const [mode, setMode] = useState<DateDiffMode>('between');
  const [startDate, setStartDate] = useState<string>('2026-01-01');
  const [endDate, setEndDate] = useState<string>('2026-12-31');
  const [includeEnd, setIncludeEnd] = useState<boolean>(false);
  const [baseDate, setBaseDate] = useState<string>('2026-12-07');
  const [direction, setDirection] = useState<DateShiftDirection>('add');
  const [daysCount, setDaysCount] = useState<number>(30);
  const [businessOnly, setBusinessOnly] = useState<boolean>(false);

  const between = useMemo(
    () => calculateDateDifference({ startDateIso: startDate, endDateIso: endDate, includeEndDate: includeEnd }),
    [startDate, endDate, includeEnd]
  );
  const shift = useMemo(
    () => calculateDateShift({ baseDateIso: baseDate, direction, daysCount, businessDaysOnly: businessOnly }),
    [baseDate, direction, daysCount, businessOnly]
  );

  const betweenRows: BreakdownRow[] = between.isValid
    ? [
        { step: '01', label: tr('Tổng số ngày', 'Total days'), formula: includeEnd ? tr('Có tính cả ngày kết thúc', 'Including end date') : tr('Không tính ngày kết thúc', 'Excluding end date'), value: formatVnInteger(between.totalCalendarDays) },
        { step: '02', label: tr('Quy đổi năm – tháng – ngày', 'Years – months – days'), value: tr(`${between.years} năm ${between.months} tháng ${between.days} ngày`, `${between.years} y ${between.months} m ${between.days} d`) },
        { step: '03', label: tr('Quy đổi tuần', 'Weeks'), value: tr(`${between.weeks} tuần ${between.remainingDaysAfterWeeks} ngày`, `${between.weeks} weeks ${between.remainingDaysAfterWeeks} days`) },
        { step: '04', label: tr('Ngày làm việc (Thứ 2 – Thứ 6)', 'Business days (Mon – Fri)'), formula: tr('Chưa trừ ngày lễ, Tết', 'Public holidays not excluded'), value: formatVnInteger(between.businessDays) },
        { step: '05', label: tr('Ngày cuối tuần', 'Weekend days'), formula: tr(`${between.saturdayCount} Thứ 7 + ${between.sundayCount} Chủ nhật`, `${between.saturdayCount} Sat + ${between.sundayCount} Sun`), value: formatVnInteger(between.weekendDays) },
        { step: '06', label: tr('Tổng số giờ', 'Total hours'), value: formatVnInteger(between.totalHours), emphasis: 'subtle' },
      ]
    : [];

  const heroValue =
    mode === 'between'
      ? between.isValid
        ? tr(`${formatVnInteger(between.totalCalendarDays)} ngày`, `${formatVnInteger(between.totalCalendarDays)} days`)
        : '—'
      : shift.isValid
        ? shift.resultDisplayVi
        : '—';

  const getCopyText = () =>
    mode === 'between'
      ? [
          tr('KẾT QUẢ TÍNH SỐ NGÀY (Tính Nhanh VN)', 'DAYS BETWEEN DATES (Tính Nhanh VN)'),
          `- ${isoToVn(startDate)} → ${isoToVn(endDate)}`,
          ...betweenRows.map((row) => `- ${row.label}: ${row.value}`),
        ].join('\n')
      : [
          tr('KẾT QUẢ CỘNG/TRỪ NGÀY (Tính Nhanh VN)', 'ADD/SUBTRACT DAYS (Tính Nhanh VN)'),
          `- ${isoToVn(baseDate)} ${direction === 'add' ? '+' : '−'} ${daysCount} ${businessOnly ? tr('ngày làm việc', 'business days') : tr('ngày', 'days')}`,
          `- ${tr('Kết quả', 'Result')}: ${shift.resultDisplayVi} (${tr(shift.weekdayVi, shift.weekdayEn)})`,
        ].join('\n');

  return (
    <CalculatorPageLayout meta={meta}>
      <ToolCard>
        <CalculatorToolbar
          onLoadSample={() => {
            setMode('add_subtract');
            setBaseDate('2026-12-07');
            setDirection('add');
            setDaysCount(45);
            setBusinessOnly(true);
          }}
          onReset={() => {
            setMode('between');
            setStartDate('2026-01-01');
            setEndDate('2026-12-31');
            setIncludeEnd(false);
          }}
          getCopyText={getCopyText}
        />
        <ToolGrid
          inputs={
            <>
              <Segmented
                value={mode}
                options={[
                  { id: 'between', label: tr('Số ngày giữa 2 ngày', 'Days between dates') },
                  { id: 'add_subtract', label: tr('Cộng / trừ ngày', 'Add / subtract days') },
                ]}
                onChange={setMode}
              />
              {mode === 'between' ? (
                <>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <DateField id="dd-start" label={tr('Từ ngày', 'Start date')} value={startDate} onChange={setStartDate} />
                    <DateField id="dd-end" label={tr('Đến ngày', 'End date')} value={endDate} onChange={setEndDate} />
                  </div>
                  <Checkbox id="dd-incl" label={tr('Tính cả ngày kết thúc', 'Include the end date')} checked={includeEnd} onChange={setIncludeEnd} />
                </>
              ) : (
                <>
                  <DateField id="dd-base" label={tr('Ngày bắt đầu', 'Start date')} value={baseDate} onChange={setBaseDate} />
                  <Segmented
                    value={direction}
                    options={[
                      { id: 'add', label: tr('Cộng thêm', 'Add') },
                      { id: 'subtract', label: tr('Trừ đi', 'Subtract') },
                    ]}
                    onChange={setDirection}
                  />
                  <NumberField id="dd-count" label={tr('Số ngày', 'Number of days')} value={daysCount} onChange={(v) => setDaysCount(Math.max(0, Math.round(v)))} min={0} max={36500} />
                  <Checkbox id="dd-biz" label={tr('Chỉ tính ngày làm việc (bỏ Thứ 7, Chủ nhật)', 'Business days only (skip weekends)')} checked={businessOnly} onChange={setBusinessOnly} />
                </>
              )}
            </>
          }
          results={
            <ResultHero
              label={mode === 'between' ? tr('Khoảng cách giữa 2 ngày', 'Days between') : tr('Ngày kết quả', 'Resulting date')}
              value={heroValue}
              note={
                mode === 'between'
                  ? between.isReversed
                    ? tr('Ngày kết thúc trước ngày bắt đầu — đã tự đảo chiều.', 'End date is before start date — swapped automatically.')
                    : tr(`${isoToVn(startDate)} → ${isoToVn(endDate)}`, `${isoToVn(startDate)} → ${isoToVn(endDate)}`)
                  : shift.isValid
                    ? tr(`${shift.weekdayVi} · cách ${Math.abs(shift.calendarDaysDelta)} ngày lịch`, `${shift.weekdayEn} · ${Math.abs(shift.calendarDaysDelta)} calendar days away`)
                    : undefined
              }
              stats={
                mode === 'between' && between.isValid
                  ? [
                      { label: tr('Ngày làm việc', 'Business days'), value: formatVnInteger(between.businessDays) },
                      { label: tr('Số tuần', 'Weeks'), value: formatVnInteger(between.weeks) },
                    ]
                  : []
              }
            />
          }
        />
      </ToolCard>
      {mode === 'between' && betweenRows.length > 0 && <StepBreakdownTable rows={betweenRows} />}
    </CalculatorPageLayout>
  );
}
