import React, { useMemo, useState } from 'react';
import { CalculatorPageLayout } from '../components/CalculatorPageLayout';
import { CalculatorToolbar } from '../components/CalculatorToolbar';
import { StepBreakdownTable, type BreakdownRow } from '../components/StepBreakdownTable';
import { useLanguage } from '../context/LanguageContext';
import { CALCULATOR_BY_SLUG } from '../data/calculatorsRegistry';
import { convertSolarToLunarVietnam } from '../utils/calculators/lunarCalendar';

function pad2(n: number) {
  return String(n).padStart(2, '0');
}

const WEEKDAY_EN_MAP: Record<string, string> = {
  'Chủ Nhật': 'Sunday',
  'Thứ Hai': 'Monday',
  'Thứ Ba': 'Tuesday',
  'Thứ Tư': 'Wednesday',
  'Thứ Năm': 'Thursday',
  'Thứ Sáu': 'Friday',
  'Thứ Bảy': 'Saturday',
};

const CON_GIAP_EN_MAP: Record<string, string> = {
  'Chuột (Tý)': 'Rat (Tý)',
  'Trâu (Sửu)': 'Water Buffalo (Sửu)',
  'Hổ (Dần)': 'Tiger (Dần)',
  'Mèo (Mão)': 'Cat (Mão)',
  'Rồng (Thìn)': 'Dragon (Thìn)',
  'Rắn (Tỵ)': 'Snake (Tỵ)',
  'Ngựa (Ngọ)': 'Horse (Ngọ)',
  'Dê (Mùi)': 'Goat (Mùi)',
  'Khỉ (Thân)': 'Monkey (Thân)',
  'Gà (Dậu)': 'Rooster (Dậu)',
  'Chó (Tuất)': 'Dog (Tuất)',
  'Lợn (Hợi)': 'Pig (Hợi)',
};

const ELEMENT_EN_MAP: Record<string, string> = {
  Kim: 'Metal (Kim)',
  Mộc: 'Wood (Mộc)',
  Thủy: 'Water (Thủy)',
  Hỏa: 'Fire (Hỏa)',
  Thổ: 'Earth (Thổ)',
};

const HOLIDAY_EN_MAP: Record<string, string> = {
  'Mùng 1 Tết Nguyên Đán': '1st Day of Tết Nguyên Đán (Lunar New Year)',
  'Mùng 2 Tết Nguyên Đán': '2nd Day of Tết Nguyên Đán',
  'Mùng 3 Tết Nguyên Đán': '3rd Day of Tết Nguyên Đán',
  'Tết Nguyên Tiêu (Rằm tháng Giêng)': 'Lantern Festival (Tết Nguyên Tiêu)',
  'Tết Hàn Thực': 'Cold Food Festival (Tết Hàn Thực)',
  'Giỗ Tổ Hùng Vương': 'Hùng Kings Commemoration Day (Giỗ Tổ Hùng Vương)',
  'Lễ Phật Đản': 'Vesak / Buddha’s Birthday (Lễ Phật Đản)',
  'Tết Đoan Ngọ': 'Mid-Year Festival (Tết Đoan Ngọ)',
  'Lễ Vu Lan (Rằm tháng Bảy)': 'Vu Lan Festival (Ghost & Filial Piety Day)',
  'Tết Trung Thu': 'Mid-Autumn Festival (Tết Trung Thu)',
  'Ông Công Ông Táo chầu trời': 'Kitchen Gods Day (Ông Công Ông Táo)',
  'Tất Niên / Đêm Giao Thừa (tùy tháng đủ/thiếu)': 'Lunar New Year’s Eve (Tất Niên / Giao Thừa)',
};

export function LunarCalendarPage() {
  const meta = CALCULATOR_BY_SLUG['/doi-ngay-duong-sang-am/'];
  const { lang, tr } = useLanguage();

  const [day, setDay] = useState<number>(29);
  const [month, setMonth] = useState<number>(11);
  const [year, setYear] = useState<number>(2026);

  const result = useMemo(() => convertSolarToLunarVietnam(day, month, year, 7), [day, month, year]);

  const setDateYmd = (y: number, m: number, d: number) => {
    setYear(y);
    setMonth(m);
    setDay(d);
  };

  const handleToday = () => {
    const now = new Date();
    setDateYmd(now.getFullYear(), now.getMonth() + 1, now.getDate());
  };

  const handleLoadSample = () => {
    // Leap month example in Vietnam calendar (25/07/2025 = Mùng 1 tháng 6 nhuận Ất Tỵ)
    setDateYmd(2025, 7, 25);
  };

  const handleReset = () => {
    setDateYmd(2026, 11, 29);
  };

  const solarInputValue = `${String(result.solarYear).padStart(4, '0')}-${pad2(result.solarMonth)}-${pad2(result.solarDay)}`;

  const handleNativeDateChange = (val: string) => {
    const parts = val.split('-');
    if (parts.length === 3) {
      const y = Number.parseInt(parts[0], 10);
      const m = Number.parseInt(parts[1], 10);
      const d = Number.parseInt(parts[2], 10);
      if (y >= 1900 && y <= 2100 && m >= 1 && m <= 12 && d >= 1 && d <= 31) {
        setDateYmd(y, m, d);
      }
    }
  };

  const weekdayDisplay =
    lang === 'en' ? WEEKDAY_EN_MAP[result.weekdayVi] ?? result.weekdayVi : result.weekdayVi;
  const conGiapDisplay =
    lang === 'en' ? CON_GIAP_EN_MAP[result.conGiap] ?? result.conGiap : result.conGiap;
  const holidayDisplay = result.holidayNote
    ? lang === 'en'
      ? HOLIDAY_EN_MAP[result.holidayNote] ?? result.holidayNote
      : result.holidayNote
    : null;
  const yearMenhDisplay =
    lang === 'en'
      ? ELEMENT_EN_MAP[result.nguHanhYear.menh] ?? result.nguHanhYear.menh
      : result.nguHanhYear.menh;
  const dayMenhDisplay =
    lang === 'en'
      ? ELEMENT_EN_MAP[result.nguHanhDay.menh] ?? result.nguHanhDay.menh
      : result.nguHanhDay.menh;

  const leapSuffix = result.isLeapMonth ? tr(' (Nhuận)', ' (Leap)') : '';
  const lunarDateFormatted = `${pad2(result.lunarDay)}/${pad2(result.lunarMonth)}${leapSuffix}/${result.lunarYear}`;

  const breakdownRows: BreakdownRow[] = [
    {
      step: '01',
      label: tr('Ngày Dương lịch đã chọn', 'Selected Solar (Gregorian) Date'),
      formula: tr(
        `${weekdayDisplay} · Chuẩn múi giờ Việt Nam (UTC+7)`,
        `${weekdayDisplay} · Vietnam Timezone Standard (UTC+7)`
      ),
      value: `${pad2(result.solarDay)}/${pad2(result.solarMonth)}/${result.solarYear}`,
    },
    {
      step: '02',
      label: tr('Ngày Âm lịch tương ứng', 'Corresponding Vietnamese Lunar Date'),
      formula: result.isLeapMonth
        ? tr(
            `Tháng ${result.lunarMonth} nhuận (${result.lunarMonthDays} ngày)`,
            `Leap Month ${result.lunarMonth} (${result.lunarMonthDays} days)`
          )
        : tr(
            `Tháng ${result.lunarMonth} thường (${result.lunarMonthDays === 30 ? 'Tháng đủ 30 ngày' : 'Tháng thiếu 29 ngày'})`,
            `Regular Month ${result.lunarMonth} (${result.lunarMonthDays === 30 ? 'Full 30-day month' : 'Short 29-day month'})`
          ),
      value: lunarDateFormatted,
      emphasis: 'total',
    },
    {
      step: '03',
      label: tr('Can Chi của Năm Âm lịch', 'Can Chi (Sexagenary) Lunar Year'),
      formula: tr(`Con Giáp: ${conGiapDisplay}`, `Vietnamese Zodiac: ${conGiapDisplay}`),
      value: tr(`Năm ${result.canChiYear}`, `${result.canChiYear} Year`),
    },
    {
      step: '04',
      label: tr('Can Chi của Tháng & Ngày', 'Can Chi Month & Day'),
      formula: tr(
        `Tháng ${result.canChiMonth}${result.isLeapMonth ? ' (nhuận)' : ''} · Ngày ${result.canChiDay}`,
        `Month: ${result.canChiMonth}${result.isLeapMonth ? ' (Leap)' : ''} · Day: ${result.canChiDay}`
      ),
      value: tr(`Ngày ${result.canChiDay}`, `${result.canChiDay} Day`),
    },
    {
      step: '05',
      label: tr('Ngũ Hành Nạp Âm (Năm)', 'Five Elements – Ngũ Hành Nạp Âm (Year)'),
      formula: tr(`Hành ${yearMenhDisplay}`, `Element: ${yearMenhDisplay}`),
      value: result.nguHanhYear.detail,
    },
    {
      step: '06',
      label: tr('Ngũ Hành Nạp Âm (Ngày)', 'Five Elements – Ngũ Hành Nạp Âm (Day)'),
      formula: tr(
        `Hành ${dayMenhDisplay} · Số ngày Julius (JDN): ${result.jdn}`,
        `Element: ${dayMenhDisplay} · Julian Day Number (JDN): ${result.jdn}`
      ),
      value: result.nguHanhDay.detail,
    },
  ];

  const getCopyText = () =>
    [
      tr(
        'KẾT QUẢ ĐỔI NGÀY DƯƠNG LỊCH SANG ÂM LỊCH VIỆT NAM (UTC+7 – Tính Nhanh VN)',
        'VIETNAMESE SOLAR TO LUNAR DATE CONVERSION (UTC+7 – Tính Nhanh VN)'
      ),
      `- ${tr('Dương lịch', 'Solar Date')}: ${weekdayDisplay}, ${pad2(result.solarDay)}/${pad2(result.solarMonth)}/${result.solarYear}`,
      `- ${tr('Âm lịch', 'Lunar Date')}: ${
        lang === 'en'
          ? `Day ${result.lunarDay}, Month ${result.lunarMonth}${result.isLeapMonth ? ' (Leap)' : ''}, Year ${result.canChiYear} (${result.lunarYear})`
          : `Ngày ${result.lunarDay} tháng ${result.lunarMonth}${result.isLeapMonth ? ' nhuận' : ''} năm ${result.canChiYear} (${result.lunarYear})`
      }`,
      `- ${tr('Độ dài tháng âm', 'Lunar Month Length')}: ${result.lunarMonthDays} ${tr('ngày', 'days')} (${
        result.lunarMonthDays === 30
          ? tr('Tháng đủ', 'Full month')
          : tr('Tháng thiếu', 'Short month')
      })`,
      `- Can Chi: ${tr('Ngày', 'Day')} ${result.canChiDay}, ${tr('tháng', 'Month')} ${result.canChiMonth}, ${tr('năm', 'Year')} ${result.canChiYear} (${conGiapDisplay})`,
      `- ${tr('Ngũ Hành năm', 'Year Element (Ngũ Hành)')}: ${yearMenhDisplay} – ${result.nguHanhYear.detail}`,
      ...(holidayDisplay
        ? [`- ${tr('Ngày lễ truyền thống', 'Traditional Holiday')}: ${holidayDisplay}`]
        : []),
    ].join('\n');

  return (
    <CalculatorPageLayout meta={meta}>
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <CalculatorToolbar
          onLoadSample={handleLoadSample}
          onReset={handleReset}
          getCopyText={getCopyText}
          sampleLabel={tr('Ví dụ tháng nhuận', 'Leap Month Sample')}
        />

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left Inputs */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-5">
            <div>
              <label htmlFor="lunar-date-picker" className="block text-sm font-medium text-slate-800">
                {tr('Chọn ngày Dương lịch (1900 – 2100)', 'Select Solar / Gregorian Date (1900 – 2100)')}
              </label>
              <input
                id="lunar-date-picker"
                type="date"
                min="1900-01-01"
                max="2100-12-31"
                value={solarInputValue}
                onChange={(e) => handleNativeDateChange(e.target.value)}
                className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 font-mono text-base font-semibold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              />
            </div>

            <div className="grid grid-cols-3 gap-3.5 sm:gap-3">
              <div>
                <label htmlFor="solar-day" className="block text-xs font-medium text-slate-600">
                  {tr('Ngày', 'Day')}
                </label>
                <input
                  id="solar-day"
                  type="number"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  enterKeyHint="done"
                  min={1}
                  max={31}
                  value={day}
                  onChange={(e) => setDay(Math.max(1, Math.min(31, Number(e.target.value) || 1)))}
                  className="mt-1.5 min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 sm:py-2 font-mono text-sm font-semibold tabular-nums text-slate-900"
                />
              </div>
              <div>
                <label htmlFor="solar-month" className="block text-xs font-medium text-slate-600">
                  {tr('Tháng', 'Month')}
                </label>
                <input
                  id="solar-month"
                  type="number"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  enterKeyHint="done"
                  min={1}
                  max={12}
                  value={month}
                  onChange={(e) => setMonth(Math.max(1, Math.min(12, Number(e.target.value) || 1)))}
                  className="mt-1.5 min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 sm:py-2 font-mono text-sm font-semibold tabular-nums text-slate-900"
                />
              </div>
              <div>
                <label htmlFor="solar-year" className="block text-xs font-medium text-slate-600">
                  {tr('Năm (1900–2100)', 'Year (1900–2100)')}
                </label>
                <input
                  id="solar-year"
                  type="number"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  enterKeyHint="done"
                  min={1900}
                  max={2100}
                  value={year}
                  onChange={(e) =>
                    setYear(Math.max(1900, Math.min(2100, Number(e.target.value) || 2026)))
                  }
                  className="mt-1.5 min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 sm:py-2 font-mono text-sm font-semibold tabular-nums text-slate-900"
                />
              </div>
            </div>

            {/* Quick Presets */}
            <div className="border-t border-slate-100 pt-5 sm:pt-4">
              <span className="block text-xs font-semibold text-slate-600 mb-2.5 sm:mb-2">
                {tr('Tra cứu nhanh mốc quan trọng', 'Quick Date Presets')}
              </span>
              <div className="flex flex-wrap gap-2.5 sm:gap-2">
                <button
                  type="button"
                  onClick={handleToday}
                  className="inline-flex min-h-[44px] min-w-[44px] sm:min-h-[36px] items-center justify-center rounded-lg border border-slate-200 bg-slate-50 px-3.5 sm:px-3 py-2.5 sm:py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 whitespace-nowrap"
                >
                  {tr('Hôm nay', 'Today')}
                </button>
                <button
                  type="button"
                  onClick={() => setDateYmd(2027, 2, 6)}
                  className="inline-flex min-h-[44px] min-w-[44px] sm:min-h-[36px] items-center justify-center rounded-lg border border-slate-200 bg-slate-50 px-3.5 sm:px-3 py-2.5 sm:py-1.5 text-xs font-semibold text-slate-700 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 whitespace-nowrap"
                >
                  {tr(
                    'Tết Nguyên Đán sắp tới (06/02/2027)',
                    'Upcoming Tết Nguyên Đán (06/02/2027)'
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setDateYmd(2026, 2, 17)}
                  className="inline-flex min-h-[44px] min-w-[44px] sm:min-h-[36px] items-center justify-center rounded-lg border border-slate-200 bg-slate-50 px-3.5 sm:px-3 py-2.5 sm:py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 whitespace-nowrap"
                >
                  {tr('Mùng 1 Tết Bính Ngọ (17/02/2026)', 'Tết Bính Ngọ Day 1 (17/02/2026)')}
                </button>
                <button
                  type="button"
                  onClick={() => setDateYmd(2027, 9, 15)}
                  className="inline-flex min-h-[44px] min-w-[44px] sm:min-h-[36px] items-center justify-center rounded-lg border border-slate-200 bg-slate-50 px-3.5 sm:px-3 py-2.5 sm:py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 whitespace-nowrap"
                >
                  {tr('Tết Trung Thu 2027', 'Mid-Autumn Festival 2027')}
                </button>
              </div>
            </div>
          </div>

          {/* Right Lunar Result Card */}
          <div className="lg:col-span-6 space-y-4">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-5">
              <p className="text-xs font-semibold text-emerald-800">
                {tr('Âm lịch Việt Nam (Múi giờ UTC+7)', 'Vietnamese Lunar Calendar (UTC+7)')}
              </p>
              <p className="mt-1 font-mono text-3xl font-extrabold tabular-nums text-slate-900 sm:text-4xl">
                {lunarDateFormatted}
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-800">
                {lang === 'en'
                  ? `Lunar Day ${result.lunarDay}, Month ${result.lunarMonth}${result.isLeapMonth ? ' (Leap)' : ''}, ${result.canChiYear} · ${conGiapDisplay}`
                  : `Ngày ${result.lunarDay} tháng ${result.lunarMonth}${result.isLeapMonth ? ' nhuận' : ''} năm ${result.canChiYear} · ${result.conGiap}`}
              </p>
              <p className="mt-1 text-xs text-slate-600">
                {tr('Dương lịch:', 'Solar:')} {weekdayDisplay}, {pad2(result.solarDay)}/
                {pad2(result.solarMonth)}/{result.solarYear} ·{' '}
                {result.lunarMonthDays === 30
                  ? tr('Tháng đủ (30 ngày)', 'Full month (30 days)')
                  : tr('Tháng thiếu (29 ngày)', 'Short month (29 days)')}
              </p>

              {holidayDisplay && (
                <div className="mt-3 border-t border-emerald-200/80 pt-3 text-xs font-bold text-emerald-800">
                  {tr('Ngày lễ truyền thống:', 'Traditional Holiday:')} {holidayDisplay}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
                <p className="text-xs font-medium text-slate-500">
                  {tr('Can Chi chi tiết', 'Can Chi (Stems & Branches)')}
                </p>
                <dl className="mt-2 space-y-1 text-xs">
                  <div className="flex justify-between">
                    <dt className="text-slate-600">{tr('Năm:', 'Year:')}</dt>
                    <dd className="font-bold text-slate-900">{result.canChiYear}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-slate-600">{tr('Tháng:', 'Month:')}</dt>
                    <dd className="font-bold text-slate-900">
                      {result.canChiMonth}
                      {leapSuffix}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-slate-600">{tr('Ngày:', 'Day:')}</dt>
                    <dd className="font-bold text-slate-900">{result.canChiDay}</dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
                <p className="text-xs font-medium text-slate-500">
                  {tr('Ngũ Hành Nạp Âm', 'Five Elements (Ngũ Hành Nạp Âm)')}
                </p>
                <dl className="mt-2 space-y-1 text-xs">
                  <div>
                    <dt className="text-slate-500">
                      {tr(`Mệnh năm (${yearMenhDisplay}):`, `Year Element (${yearMenhDisplay}):`)}
                    </dt>
                    <dd className="font-semibold text-slate-900">{result.nguHanhYear.detail}</dd>
                  </div>
                  <div className="pt-1">
                    <dt className="text-slate-500">
                      {tr(`Mệnh ngày (${dayMenhDisplay}):`, `Day Element (${dayMenhDisplay}):`)}
                    </dt>
                    <dd className="font-semibold text-slate-900">{result.nguHanhDay.detail}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      <StepBreakdownTable
        title={tr(
          'Bảng diễn giải quy đổi Dương lịch – Âm lịch chi tiết',
          'Step-by-Step Solar to Lunar Conversion Breakdown'
        )}
        rows={breakdownRows}
      />
    </CalculatorPageLayout>
  );
}
