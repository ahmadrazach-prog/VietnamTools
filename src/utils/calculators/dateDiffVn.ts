export type DateDiffMode = 'between' | 'add_subtract';
export type DateShiftDirection = 'add' | 'subtract';

export interface DateBetweenInput {
  startDateIso: string; // YYYY-MM-DD
  endDateIso: string; // YYYY-MM-DD
  includeEndDate?: boolean;
}

export interface DateBetweenResult {
  isValid: boolean;
  isReversed: boolean;
  totalCalendarDays: number;
  weeks: number;
  remainingDaysAfterWeeks: number;
  years: number;
  months: number;
  days: number;
  businessDays: number;
  weekendDays: number;
  saturdayCount: number;
  sundayCount: number;
  totalHours: number;
}

export interface DateShiftInput {
  baseDateIso: string; // YYYY-MM-DD
  direction: DateShiftDirection;
  daysCount: number;
  businessDaysOnly?: boolean;
}

export interface DateShiftResult {
  isValid: boolean;
  resultDateIso: string;
  resultDisplayVi: string;
  weekdayVi: string;
  weekdayEn: string;
  calendarDaysDelta: number;
}

const WEEKDAYS_VI = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
const WEEKDAYS_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

function parseUtcDate(iso: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  const dt = new Date(Date.UTC(y, mo - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() + 1 !== mo || dt.getUTCDate() !== d) {
    return null;
  }
  return dt;
}

function formatUtcIso(dt: Date): string {
  const y = dt.getUTCFullYear();
  const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const d = String(dt.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatUtcVn(dt: Date): string {
  const d = String(dt.getUTCDate()).padStart(2, '0');
  const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const y = dt.getUTCFullYear();
  return `${d}/${m}/${y}`;
}

function daysInUtcMonth(year: number, month1Based: number): number {
  return new Date(Date.UTC(year, month1Based, 0)).getUTCDate();
}

export function calculateDateDifference(input: DateBetweenInput): DateBetweenResult {
  const startRaw = parseUtcDate(input.startDateIso);
  const endRaw = parseUtcDate(input.endDateIso);

  if (!startRaw || !endRaw) {
    return {
      isValid: false,
      isReversed: false,
      totalCalendarDays: 0,
      weeks: 0,
      remainingDaysAfterWeeks: 0,
      years: 0,
      months: 0,
      days: 0,
      businessDays: 0,
      weekendDays: 0,
      saturdayCount: 0,
      sundayCount: 0,
      totalHours: 0,
    };
  }

  const isReversed = endRaw.getTime() < startRaw.getTime();
  const from = isReversed ? endRaw : startRaw;
  const to = isReversed ? startRaw : endRaw;

  const diffDaysRaw = Math.round((to.getTime() - from.getTime()) / 86_400_000);
  const totalCalendarDays = diffDaysRaw + (input.includeEndDate ? 1 : 0);

  // Calendar years, months, days breakdown
  const effectiveTo = input.includeEndDate
    ? new Date(to.getTime() + 86_400_000)
    : to;

  let years = effectiveTo.getUTCFullYear() - from.getUTCFullYear();
  let months = effectiveTo.getUTCMonth() - from.getUTCMonth();
  let days = effectiveTo.getUTCDate() - from.getUTCDate();

  if (days < 0) {
    months -= 1;
    const prevMonth = effectiveTo.getUTCMonth() === 0 ? 12 : effectiveTo.getUTCMonth();
    const prevYear =
      effectiveTo.getUTCMonth() === 0
        ? effectiveTo.getUTCFullYear() - 1
        : effectiveTo.getUTCFullYear();
    days += daysInUtcMonth(prevYear, prevMonth);
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  // Exact O(1) weekday/weekend counting
  const fullWeeks = Math.floor(totalCalendarDays / 7);
  const rem = totalCalendarDays % 7;
  let saturdayCount = fullWeeks;
  let sundayCount = fullWeeks;

  const startDow = from.getUTCDay();
  for (let i = 0; i < rem; i++) {
    const dow = (startDow + i) % 7;
    if (dow === 6) saturdayCount += 1;
    if (dow === 0) sundayCount += 1;
  }

  const weekendDays = saturdayCount + sundayCount;
  const businessDays = Math.max(0, totalCalendarDays - weekendDays);

  return {
    isValid: true,
    isReversed,
    totalCalendarDays,
    weeks: Math.floor(totalCalendarDays / 7),
    remainingDaysAfterWeeks: totalCalendarDays % 7,
    years: Math.max(0, years),
    months: Math.max(0, months),
    days: Math.max(0, days),
    businessDays,
    weekendDays,
    saturdayCount,
    sundayCount,
    totalHours: totalCalendarDays * 24,
  };
}

export function calculateDateShift(input: DateShiftInput): DateShiftResult {
  const base = parseUtcDate(input.baseDateIso);
  if (!base) {
    return {
      isValid: false,
      resultDateIso: '',
      resultDisplayVi: '',
      weekdayVi: '',
      weekdayEn: '',
      calendarDaysDelta: 0,
    };
  }

  const step = input.direction === 'subtract' ? -1 : 1;
  const count = Math.max(0, Math.min(36_500, Math.round(input.daysCount)));

  let current = new Date(base.getTime());

  if (input.businessDaysOnly) {
    let remaining = count;
    while (remaining > 0) {
      current = new Date(current.getTime() + step * 86_400_000);
      const dow = current.getUTCDay();
      if (dow !== 0 && dow !== 6) {
        remaining -= 1;
      }
    }
  } else {
    current = new Date(base.getTime() + step * count * 86_400_000);
  }

  const calendarDaysDelta = Math.round((current.getTime() - base.getTime()) / 86_400_000);
  const dow = current.getUTCDay();

  return {
    isValid: true,
    resultDateIso: formatUtcIso(current),
    resultDisplayVi: formatUtcVn(current),
    weekdayVi: WEEKDAYS_VI[dow],
    weekdayEn: WEEKDAYS_EN[dow],
    calendarDaysDelta,
  };
}
