/**
 * Vietnamese Lunar Calendar Engine (UTC+7, 1900 - 2100)
 * Based on Ho Ngoc Duc's astronomical algorithm for Vietnam (Time Zone +7).
 */

const PI = Math.PI;

const CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
const CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
const CON_GIAP = [
  'Chuột (Tý)',
  'Trâu (Sửu)',
  'Hổ (Dần)',
  'Mèo (Mão)',
  'Rồng (Thìn)',
  'Rắn (Tỵ)',
  'Ngựa (Ngọ)',
  'Dê (Mùi)',
  'Khỉ (Thân)',
  'Gà (Dậu)',
  'Chó (Tuất)',
  'Lợn (Hợi)',
];

const WEEKDAYS_VI = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];

// 30 pairs of Ngũ Hành Nạp Âm (60-year cycle: each pair covers 2 consecutive years)
const NAP_AM_30: { menh: string; detail: string }[] = [
  { menh: 'Kim', detail: 'Hải Trung Kim (Vàng trong biển)' },
  { menh: 'Hỏa', detail: 'Lư Trung Hỏa (Lửa trong lò)' },
  { menh: 'Mộc', detail: 'Đại Lâm Mộc (Gỗ rừng già)' },
  { menh: 'Thổ', detail: 'Lộ Bàng Thổ (Đất ven đường)' },
  { menh: 'Kim', detail: 'Kiếm Phong Kim (Vàng mũi kiếm)' },
  { menh: 'Hỏa', detail: 'Sơn Đầu Hỏa (Lửa trên núi)' },
  { menh: 'Thủy', detail: 'Giản Hạ Thủy (Nước khe suối)' },
  { menh: 'Thổ', detail: 'Thành Đầu Thổ (Đất đầu thành)' },
  { menh: 'Kim', detail: 'Bạch Lạp Kim (Vàng sáp ong)' },
  { menh: 'Mộc', detail: 'Dương Liễu Mộc (Gỗ cây dương)' },
  { menh: 'Thủy', detail: 'Tuyền Trung Thủy (Nước trong suối)' },
  { menh: 'Thổ', detail: 'Ốc Thượng Thổ (Đất nóc nhà)' },
  { menh: 'Hỏa', detail: 'Tích Lịch Hỏa (Lửa sấm sét)' },
  { menh: 'Mộc', detail: 'Tùng Bách Mộc (Gỗ tùng bách)' },
  { menh: 'Thủy', detail: 'Trường Lưu Thủy (Nước chảy dài)' },
  { menh: 'Kim', detail: 'Sa Trung Kim (Vàng trong cát)' },
  { menh: 'Hỏa', detail: 'Sơn Hạ Hỏa (Lửa chân núi)' },
  { menh: 'Mộc', detail: 'Bình Địa Mộc (Gỗ đồng bằng)' },
  { menh: 'Thổ', detail: 'Bích Thượng Thổ (Đất tò vò)' },
  { menh: 'Kim', detail: 'Kim Bạch Kim (Vàng pha bạc)' },
  { menh: 'Hỏa', detail: 'Phú Đăng Hỏa (Lửa đèn to)' },
  { menh: 'Thủy', detail: 'Thiên Hà Thủy (Nước trên trời)' },
  { menh: 'Thổ', detail: 'Đại Trạch Thổ (Đất nền nhà)' },
  { menh: 'Kim', detail: 'Thoa Xuyến Kim (Vàng trang sức)' },
  { menh: 'Mộc', detail: 'Tang Đố Mộc (Gỗ cây dâu)' },
  { menh: 'Thủy', detail: 'Đại Khê Thủy (Nước khe lớn)' },
  { menh: 'Thổ', detail: 'Sa Trung Thổ (Đất pha cát)' },
  { menh: 'Hỏa', detail: 'Thiên Thượng Hỏa (Lửa trên trời)' },
  { menh: 'Mộc', detail: 'Thạch Lựu Mộc (Gỗ cây lựu đá)' },
  { menh: 'Thủy', detail: 'Đại Hải Thủy (Nước biển lớn)' },
];

function intPart(d: number): number {
  return Math.floor(d);
}

export function jdFromDate(dd: number, mm: number, yy: number): number {
  const a = intPart((14 - mm) / 12);
  const y = yy + 4800 - a;
  const m = mm + 12 * a - 3;
  let jd =
    dd +
    intPart((153 * m + 2) / 5) +
    365 * y +
    intPart(y / 4) -
    intPart(y / 100) +
    intPart(y / 400) -
    32045;
  if (jd < 2299161) {
    jd = dd + intPart((153 * m + 2) / 5) + 365 * y + intPart(y / 4) - 32083;
  }
  return jd;
}

function getNewMoonDay(k: number, timeZone: number): number {
  const T = k / 1236.85;
  const T2 = T * T;
  const T3 = T2 * T;
  const dr = PI / 180;
  let Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
  Jd1 = Jd1 + 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
  const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
  const Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
  const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
  let C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
  C1 = C1 - 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr);
  C1 = C1 - 0.0004 * Math.sin(dr * 3 * Mpr);
  C1 = C1 + 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr));
  C1 = C1 - 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
  C1 = C1 - 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr));
  C1 = C1 + 0.001 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));
  let deltat: number;
  if (T < -11) {
    deltat = 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3;
  } else {
    deltat = -0.000278 + 0.000265 * T + 0.000262 * T2;
  }
  const JdNew = Jd1 + C1 - deltat;
  return intPart(JdNew + 0.5 + timeZone / 24);
}

function getSunLongitude(jdn: number, timeZone: number): number {
  const T = (jdn - 2451545.5 - timeZone / 24) / 36525;
  const T2 = T * T;
  const dr = PI / 180;
  const M = 357.5291 + 35999.0503 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
  const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
  let DL = (1.9146 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
  DL = DL + (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.00029 * Math.sin(dr * 3 * M);
  let L = L0 + DL;
  L = L * dr;
  L = L - PI * 2 * intPart(L / (PI * 2));
  return intPart((L / PI) * 6);
}

function getLunarMonth11(yy: number, timeZone: number): number {
  const off = jdFromDate(31, 12, yy) - 2415021;
  const k = intPart(off / 29.530588853);
  let nm = getNewMoonDay(k, timeZone);
  const sunLong = getSunLongitude(nm, timeZone);
  if (sunLong >= 9) {
    nm = getNewMoonDay(k - 1, timeZone);
  }
  return nm;
}

function getLeapMonthOffset(a11: number, timeZone: number): number {
  const k = intPart((a11 - 2415021.076998695) / 29.530588853 + 0.5);
  let last = 0;
  let i = 1;
  let arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone);
  do {
    last = arc;
    i++;
    arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone);
  } while (arc !== last && i < 14);
  return i - 1;
}

export interface LunarConversionResult {
  solarDay: number;
  solarMonth: number;
  solarYear: number;
  weekdayVi: string;
  lunarDay: number;
  lunarMonth: number;
  lunarYear: number;
  isLeapMonth: boolean;
  lunarMonthDays: number; // 29 or 30
  jdn: number;
  canChiYear: string;
  canChiMonth: string;
  canChiDay: string;
  conGiap: string;
  nguHanhYear: { menh: string; detail: string };
  nguHanhDay: { menh: string; detail: string };
  holidayNote: string | null;
}

function getCycle60Index(canIndex: number, chiIndex: number): number {
  for (let i = 0; i < 60; i++) {
    if (i % 10 === canIndex && i % 12 === chiIndex) return i;
  }
  return 0;
}

function getLunarHolidayNote(lunarDay: number, lunarMonth: number, isLeapMonth: boolean): string | null {
  if (isLeapMonth) return null;
  if (lunarMonth === 1 && lunarDay === 1) return 'Mùng 1 Tết Nguyên Đán';
  if (lunarMonth === 1 && lunarDay === 2) return 'Mùng 2 Tết Nguyên Đán';
  if (lunarMonth === 1 && lunarDay === 3) return 'Mùng 3 Tết Nguyên Đán';
  if (lunarMonth === 1 && lunarDay === 15) return 'Tết Nguyên Tiêu (Rằm tháng Giêng)';
  if (lunarMonth === 3 && lunarDay === 3) return 'Tết Hàn Thực';
  if (lunarMonth === 3 && lunarDay === 10) return 'Giỗ Tổ Hùng Vương';
  if (lunarMonth === 4 && lunarDay === 15) return 'Lễ Phật Đản';
  if (lunarMonth === 5 && lunarDay === 5) return 'Tết Đoan Ngọ';
  if (lunarMonth === 7 && lunarDay === 15) return 'Lễ Vu Lan (Rằm tháng Bảy)';
  if (lunarMonth === 8 && lunarDay === 15) return 'Tết Trung Thu';
  if (lunarMonth === 12 && lunarDay === 23) return 'Ông Công Ông Táo chầu trời';
  if (lunarMonth === 12 && (lunarDay === 29 || lunarDay === 30)) return 'Tất Niên / Đêm Giao Thừa (tùy tháng đủ/thiếu)';
  return null;
}

export function convertSolarToLunarVietnam(
  dd: number,
  mm: number,
  yy: number,
  timeZone = 7
): LunarConversionResult {
  const safeYear = Math.max(1900, Math.min(2100, Math.round(yy)));
  const safeMonth = Math.max(1, Math.min(12, Math.round(mm)));
  const maxDayInMonth = new Date(safeYear, safeMonth, 0).getDate();
  const safeDay = Math.max(1, Math.min(maxDayInMonth, Math.round(dd)));

  const dayNumber = jdFromDate(safeDay, safeMonth, safeYear);
  const k = intPart((dayNumber - 2415021.076998695) / 29.530588853);
  let monthStart = getNewMoonDay(k + 1, timeZone);
  let nextMonthStart: number;
  if (monthStart > dayNumber) {
    nextMonthStart = monthStart;
    monthStart = getNewMoonDay(k, timeZone);
  } else {
    nextMonthStart = getNewMoonDay(k + 2, timeZone);
  }
  const lunarMonthDays = nextMonthStart - monthStart;

  let a11 = getLunarMonth11(safeYear, timeZone);
  let b11 = a11;
  let lunarYear: number;
  if (a11 >= monthStart) {
    lunarYear = safeYear;
    a11 = getLunarMonth11(safeYear - 1, timeZone);
  } else {
    lunarYear = safeYear + 1;
    b11 = getLunarMonth11(safeYear + 1, timeZone);
  }

  const lunarDay = dayNumber - monthStart + 1;
  const diff = intPart((monthStart - a11) / 29);
  let isLeapMonth = false;
  let lunarMonth = diff + 11;

  if (b11 - a11 > 365) {
    const leapMonthDiff = getLeapMonthOffset(a11, timeZone);
    if (diff >= leapMonthDiff) {
      lunarMonth = diff + 10;
      if (diff === leapMonthDiff) {
        isLeapMonth = true;
      }
    }
  }

  if (lunarMonth > 12) {
    lunarMonth = lunarMonth - 12;
  }
  if (lunarMonth >= 11 && diff < 4) {
    lunarYear -= 1;
  }

  const yearCanIdx = (lunarYear + 6) % 10;
  const yearChiIdx = (lunarYear + 8) % 12;
  const monthCanIdx = (lunarYear * 12 + lunarMonth + 3) % 10;
  const monthChiIdx = (lunarMonth + 1) % 12;
  const dayCanIdx = (dayNumber + 9) % 10;
  const dayChiIdx = (dayNumber + 1) % 12;

  const yearCycleIdx = getCycle60Index(yearCanIdx, yearChiIdx);
  const dayCycleIdx = getCycle60Index(dayCanIdx, dayChiIdx);

  const weekdayIndex = (dayNumber + 1) % 7;

  return {
    solarDay: safeDay,
    solarMonth: safeMonth,
    solarYear: safeYear,
    weekdayVi: WEEKDAYS_VI[weekdayIndex],
    lunarDay,
    lunarMonth,
    lunarYear,
    isLeapMonth,
    lunarMonthDays,
    jdn: dayNumber,
    canChiYear: `${CAN[yearCanIdx]} ${CHI[yearChiIdx]}`,
    canChiMonth: `${CAN[monthCanIdx]} ${CHI[monthChiIdx]}`,
    canChiDay: `${CAN[dayCanIdx]} ${CHI[dayChiIdx]}`,
    conGiap: CON_GIAP[yearChiIdx],
    nguHanhYear: NAP_AM_30[Math.floor(yearCycleIdx / 2)],
    nguHanhDay: NAP_AM_30[Math.floor(dayCycleIdx / 2)],
    holidayNote: getLunarHolidayNote(lunarDay, lunarMonth, isLeapMonth),
  };
}
