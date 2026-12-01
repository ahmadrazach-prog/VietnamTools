import { convertSolarToLunarVietnam } from './lunarCalendar';

export type GenderType = 'male' | 'female';

export interface AgeAndZodiacInput {
  birthDateIso: string; // YYYY-MM-DD
  referenceDateIso?: string; // YYYY-MM-DD (defaults to today)
  gender: GenderType;
}

export interface WesternZodiacInfo {
  nameVi: string;
  nameEn: string;
  symbol: string;
  dateRangeVi: string;
  elementVi: string;
  elementEn: string;
}

export interface CungMenhInfo {
  cungVi: string;
  cungEn: string;
  hanhVi: string;
  hanhEn: string;
  nhomTrachVi: string;
  nhomTrachEn: string;
  huongTotVi: string;
  huongTotEn: string;
}

export interface AgeAndZodiacResult {
  isValid: boolean;
  years: number;
  months: number;
  days: number;
  tuoiMu: number; // Tuổi mụ (Âm lịch)
  totalDaysLived: number;
  totalWeeksLived: number;
  totalMonthsLived: number;
  daysUntilNextBirthday: number;
  isBirthdayToday: boolean;
  nextBirthdayIso: string;
  nextBirthdayWeekdayVi: string;
  nextBirthdayWeekdayEn: string;
  westernZodiac: WesternZodiacInfo;
  lunarBirthYear: number;
  lunarBirthDateLabel: string;
  canChiYear: string;
  conGiapVi: string;
  conGiapEn: string;
  nguHanhElementVi: string;
  nguHanhElementEn: string;
  napAmVi: string;
  napAmEn: string;
  cungMenh: CungMenhInfo;
}

const CON_GIAP_LIST: { vi: string; en: string }[] = [
  { vi: 'Tý (Chuột)', en: 'Rat (Tý)' },
  { vi: 'Sửu (Trâu)', en: 'Ox (Sửu)' },
  { vi: 'Dần (Hổ)', en: 'Tiger (Dần)' },
  { vi: 'Mão (Mèo)', en: 'Cat / Rabbit (Mão)' },
  { vi: 'Thìn (Rồng)', en: 'Dragon (Thìn)' },
  { vi: 'Tỵ (Rắn)', en: 'Snake (Tỵ)' },
  { vi: 'Ngọ (Ngựa)', en: 'Horse (Ngọ)' },
  { vi: 'Mùi (Dê)', en: 'Goat (Mùi)' },
  { vi: 'Thân (Khỉ)', en: 'Monkey (Thân)' },
  { vi: 'Dậu (Gà)', en: 'Rooster (Dậu)' },
  { vi: 'Tuất (Chó)', en: 'Dog (Tuất)' },
  { vi: 'Hợi (Lợn)', en: 'Pig (Hợi)' },
];

// 30 pairs of 60 Hoa Giáp Nạp Âm (index = Math.floor(sexagenaryIndex / 2))
const NAP_AM_30: {
  elementVi: string;
  elementEn: string;
  napAmVi: string;
  napAmEn: string;
}[] = [
  { elementVi: 'Kim', elementEn: 'Metal', napAmVi: 'Hải Trung Kim (Vàng trong biển)', napAmEn: 'Sea Gold (Metal)' },
  { elementVi: 'Hỏa', elementEn: 'Fire', napAmVi: 'Lư Trung Hỏa (Lửa trong lò)', napAmEn: 'Furnace Fire (Fire)' },
  { elementVi: 'Mộc', elementEn: 'Wood', napAmVi: 'Đại Lâm Mộc (Gỗ rừng già)', napAmEn: 'Great Forest Wood (Wood)' },
  { elementVi: 'Thổ', elementEn: 'Earth', napAmVi: 'Lộ Bàng Thổ (Đất ven đường)', napAmEn: 'Roadside Earth (Earth)' },
  { elementVi: 'Kim', elementEn: 'Metal', napAmVi: 'Kiếm Phong Kim (Vàng mũi kiếm)', napAmEn: 'Sword Edge Metal (Metal)' },
  { elementVi: 'Hỏa', elementEn: 'Fire', napAmVi: 'Sơn Đầu Hỏa (Lửa trên núi)', napAmEn: 'Mountain Peak Fire (Fire)' },
  { elementVi: 'Thủy', elementEn: 'Water', napAmVi: 'Giản Hạ Thủy (Nước khe suối)', napAmEn: 'Stream Water (Water)' },
  { elementVi: 'Thổ', elementEn: 'Earth', napAmVi: 'Thành Đầu Thổ (Đất trên thành)', napAmEn: 'City Wall Earth (Earth)' },
  { elementVi: 'Kim', elementEn: 'Metal', napAmVi: 'Bạch Lạp Kim (Vàng sáp ong)', napAmEn: 'White Wax Metal (Metal)' },
  { elementVi: 'Mộc', elementEn: 'Wood', napAmVi: 'Dương Liễu Mộc (Gỗ cây dương)', napAmEn: 'Willow Wood (Wood)' },
  { elementVi: 'Thủy', elementEn: 'Water', napAmVi: 'Tuyền Trung Thủy (Nước trong suối)', napAmEn: 'Spring Water (Water)' },
  { elementVi: 'Thổ', elementEn: 'Earth', napAmVi: 'Ốc Thượng Thổ (Đất nóc nhà)', napAmEn: 'Rooftop Earth (Earth)' },
  { elementVi: 'Hỏa', elementEn: 'Fire', napAmVi: 'Tích Lịch Hỏa (Lửa sấm sét)', napAmEn: 'Thunderbolt Fire (Fire)' },
  { elementVi: 'Mộc', elementEn: 'Wood', napAmVi: 'Tùng Bách Mộc (Gỗ tùng bách)', napAmEn: 'Pine & Cypress Wood (Wood)' },
  { elementVi: 'Thủy', elementEn: 'Water', napAmVi: 'Trường Lưu Thủy (Nước chảy dài)', napAmEn: 'Long River Water (Water)' },
  { elementVi: 'Kim', elementEn: 'Metal', napAmVi: 'Sa Trung Kim (Vàng trong cát)', napAmEn: 'Sand Gold (Metal)' },
  { elementVi: 'Hỏa', elementEn: 'Fire', napAmVi: 'Sơn Hạ Hỏa (Lửa dưới chân núi)', napAmEn: 'Foothill Fire (Fire)' },
  { elementVi: 'Mộc', elementEn: 'Wood', napAmVi: 'Bình Địa Mộc (Cây đồng bằng)', napAmEn: 'Flatland Wood (Wood)' },
  { elementVi: 'Thổ', elementEn: 'Earth', napAmVi: 'Bích Thượng Thổ (Đất trên vách)', napAmEn: 'Wall Earth (Earth)' },
  { elementVi: 'Kim', elementEn: 'Metal', napAmVi: 'Kim Bạch Kim (Vàng pha bạc)', napAmEn: 'Gold Foil Metal (Metal)' },
  { elementVi: 'Hỏa', elementEn: 'Fire', napAmVi: 'Phú Đăng Hỏa (Lửa đèn to)', napAmEn: 'Lamp Fire (Fire)' },
  { elementVi: 'Thủy', elementEn: 'Water', napAmVi: 'Thiên Hà Thủy (Nước trên trời)', napAmEn: 'Milky Way Water (Water)' },
  { elementVi: 'Thổ', elementEn: 'Earth', napAmVi: 'Đại Trạch Thổ (Đất nền nhà)', napAmEn: 'Great Marsh Earth (Earth)' },
  { elementVi: 'Kim', elementEn: 'Metal', napAmVi: 'Thoa Xuyến Kim (Vàng trang sức)', napAmEn: 'Jewelry Gold (Metal)' },
  { elementVi: 'Mộc', elementEn: 'Wood', napAmVi: 'Tang Đố Mộc (Gỗ cây dâu)', napAmEn: 'Mulberry Wood (Wood)' },
  { elementVi: 'Thủy', elementEn: 'Water', napAmVi: 'Đại Khê Thủy (Nước khe lớn)', napAmEn: 'Great Brook Water (Water)' },
  { elementVi: 'Thổ', elementEn: 'Earth', napAmVi: 'Sa Trung Thổ (Đất pha cát)', napAmEn: 'Sandy Soil Earth (Earth)' },
  { elementVi: 'Hỏa', elementEn: 'Fire', napAmVi: 'Thiên Thượng Hỏa (Lửa trên trời)', napAmEn: 'Celestial Fire (Fire)' },
  { elementVi: 'Mộc', elementEn: 'Wood', napAmVi: 'Thạch Lựu Mộc (Gỗ cây lựu đá)', napAmEn: 'Pomegranate Wood (Wood)' },
  { elementVi: 'Thủy', elementEn: 'Water', napAmVi: 'Đại Hải Thủy (Nước biển lớn)', napAmEn: 'Great Ocean Water (Water)' },
];

const CUNG_BY_KUA: Record<number, CungMenhInfo> = {
  1: {
    cungVi: 'Khảm',
    cungEn: 'Kan (Khảm)',
    hanhVi: 'Thủy',
    hanhEn: 'Water',
    nhomTrachVi: 'Đông Tứ Mệnh',
    nhomTrachEn: 'East Life Group',
    huongTotVi: 'Đông Nam, Đông, Nam, Bắc',
    huongTotEn: 'Southeast, East, South, North',
  },
  2: {
    cungVi: 'Khôn',
    cungEn: 'Kun (Khôn)',
    hanhVi: 'Thổ',
    hanhEn: 'Earth',
    nhomTrachVi: 'Tây Tứ Mệnh',
    nhomTrachEn: 'West Life Group',
    huongTotVi: 'Đông Bắc, Tây, Tây Bắc, Tây Nam',
    huongTotEn: 'Northeast, West, Northwest, Southwest',
  },
  3: {
    cungVi: 'Chấn',
    cungEn: 'Zhen (Chấn)',
    hanhVi: 'Mộc',
    hanhEn: 'Wood',
    nhomTrachVi: 'Đông Tứ Mệnh',
    nhomTrachEn: 'East Life Group',
    huongTotVi: 'Nam, Bắc, Đông Nam, Đông',
    huongTotEn: 'South, North, Southeast, East',
  },
  4: {
    cungVi: 'Tốn',
    cungEn: 'Xun (Tốn)',
    hanhVi: 'Mộc',
    hanhEn: 'Wood',
    nhomTrachVi: 'Đông Tứ Mệnh',
    nhomTrachEn: 'East Life Group',
    huongTotVi: 'Bắc, Nam, Đông, Đông Nam',
    huongTotEn: 'North, South, East, Southeast',
  },
  6: {
    cungVi: 'Càn',
    cungEn: 'Qian (Càn)',
    hanhVi: 'Kim',
    hanhEn: 'Metal',
    nhomTrachVi: 'Tây Tứ Mệnh',
    nhomTrachEn: 'West Life Group',
    huongTotVi: 'Tây, Đông Bắc, Tây Nam, Tây Bắc',
    huongTotEn: 'West, Northeast, Southwest, Northwest',
  },
  7: {
    cungVi: 'Đoài',
    cungEn: 'Dui (Đoài)',
    hanhVi: 'Kim',
    hanhEn: 'Metal',
    nhomTrachVi: 'Tây Tứ Mệnh',
    nhomTrachEn: 'West Life Group',
    huongTotVi: 'Tây Bắc, Tây Nam, Đông Bắc, Tây',
    huongTotEn: 'Northwest, Southwest, Northeast, West',
  },
  8: {
    cungVi: 'Cấn',
    cungEn: 'Gen (Cấn)',
    hanhVi: 'Thổ',
    hanhEn: 'Earth',
    nhomTrachVi: 'Tây Tứ Mệnh',
    nhomTrachEn: 'West Life Group',
    huongTotVi: 'Tây Nam, Tây Bắc, Tây, Đông Bắc',
    huongTotEn: 'Southwest, Northwest, West, Northeast',
  },
  9: {
    cungVi: 'Ly',
    cungEn: 'Li (Ly)',
    hanhVi: 'Hỏa',
    hanhEn: 'Fire',
    nhomTrachVi: 'Đông Tứ Mệnh',
    nhomTrachEn: 'East Life Group',
    huongTotVi: 'Đông, Đông Nam, Bắc, Nam',
    huongTotEn: 'East, Southeast, North, South',
  },
};

const WEEKDAYS_VI = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
const WEEKDAYS_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

function parseIsoDateParts(iso: string): { year: number; month: number; day: number } | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const dt = new Date(Date.UTC(year, month - 1, day));
  if (
    dt.getUTCFullYear() !== year ||
    dt.getUTCMonth() + 1 !== month ||
    dt.getUTCDate() !== day
  ) {
    return null;
  }
  return { year, month, day };
}

function getWesternZodiac(month: number, day: number): WesternZodiacInfo {
  const md = month * 100 + day;
  if (md >= 321 && md <= 419)
    return { nameVi: 'Bạch Dương', nameEn: 'Aries', symbol: '♈', dateRangeVi: '21/03 – 19/04', elementVi: 'Lửa', elementEn: 'Fire' };
  if (md >= 420 && md <= 520)
    return { nameVi: 'Kim Ngưu', nameEn: 'Taurus', symbol: '♉', dateRangeVi: '20/04 – 20/05', elementVi: 'Đất', elementEn: 'Earth' };
  if (md >= 521 && md <= 621)
    return { nameVi: 'Song Tử', nameEn: 'Gemini', symbol: '♊', dateRangeVi: '21/05 – 21/06', elementVi: 'Khí', elementEn: 'Air' };
  if (md >= 622 && md <= 722)
    return { nameVi: 'Cự Giải', nameEn: 'Cancer', symbol: '♋', dateRangeVi: '22/06 – 22/07', elementVi: 'Nước', elementEn: 'Water' };
  if (md >= 723 && md <= 822)
    return { nameVi: 'Sư Tử', nameEn: 'Leo', symbol: '♌', dateRangeVi: '23/07 – 22/08', elementVi: 'Lửa', elementEn: 'Fire' };
  if (md >= 823 && md <= 922)
    return { nameVi: 'Xử Nữ', nameEn: 'Virgo', symbol: '♍', dateRangeVi: '23/08 – 22/09', elementVi: 'Đất', elementEn: 'Earth' };
  if (md >= 923 && md <= 1023)
    return { nameVi: 'Thiên Bình', nameEn: 'Libra', symbol: '♎', dateRangeVi: '23/09 – 23/10', elementVi: 'Khí', elementEn: 'Air' };
  if (md >= 1024 && md <= 1122)
    return { nameVi: 'Bọ Cạp (Thiên Yết)', nameEn: 'Scorpio', symbol: '♏', dateRangeVi: '24/10 – 22/11', elementVi: 'Nước', elementEn: 'Water' };
  if (md >= 1123 && md <= 1221)
    return { nameVi: 'Nhân Mã', nameEn: 'Sagittarius', symbol: '♐', dateRangeVi: '23/11 – 21/12', elementVi: 'Lửa', elementEn: 'Fire' };
  if (md >= 1222 || md <= 119)
    return { nameVi: 'Ma Kết', nameEn: 'Capricorn', symbol: '♑', dateRangeVi: '22/12 – 19/01', elementVi: 'Đất', elementEn: 'Earth' };
  if (md >= 120 && md <= 218)
    return { nameVi: 'Bảo Bình', nameEn: 'Aquarius', symbol: '♒', dateRangeVi: '20/01 – 18/02', elementVi: 'Khí', elementEn: 'Air' };
  return { nameVi: 'Song Ngư', nameEn: 'Pisces', symbol: '♓', dateRangeVi: '19/02 – 20/03', elementVi: 'Nước', elementEn: 'Water' };
}

/**
 * Computes Bát Trạch Cung Mệnh (Kua number) based on Lunar Birth Year and Gender.
 */
function calculateBatTrachCungMenh(lunarYear: number, gender: GenderType): CungMenhInfo {
  const digitSum = String(Math.abs(lunarYear))
    .split('')
    .reduce((acc, ch) => acc + Number(ch), 0);
  const rem = digitSum % 9;
  const r = rem === 0 ? 9 : rem;

  let kua: number;
  if (gender === 'male') {
    kua = 11 - r;
    if (kua > 9) kua -= 9;
    if (kua === 5) kua = 2; // Nam cung 5 quy về Khôn (2)
  } else {
    kua = r + 4;
    if (kua > 9) kua -= 9;
    if (kua === 5) kua = 8; // Nữ cung 5 quy về Cấn (8)
  }

  return CUNG_BY_KUA[kua] ?? CUNG_BY_KUA[1];
}

function getDaysInUtcMonth(year: number, month1Based: number): number {
  return new Date(Date.UTC(year, month1Based, 0)).getUTCDate();
}

export function calculateAgeAndZodiacVn(input: AgeAndZodiacInput): AgeAndZodiacResult {
  const birth = parseIsoDateParts(input.birthDateIso);
  const now = new Date();
  const fallbackRefIso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const ref = parseIsoDateParts(input.referenceDateIso || fallbackRefIso) ?? {
    year: 2026,
    month: 11,
    day: 30,
  };

  if (!birth) {
    return {
      isValid: false,
      years: 0,
      months: 0,
      days: 0,
      tuoiMu: 0,
      totalDaysLived: 0,
      totalWeeksLived: 0,
      totalMonthsLived: 0,
      daysUntilNextBirthday: 0,
      isBirthdayToday: false,
      nextBirthdayIso: fallbackRefIso,
      nextBirthdayWeekdayVi: '',
      nextBirthdayWeekdayEn: '',
      westernZodiac: getWesternZodiac(1, 1),
      lunarBirthYear: ref.year,
      lunarBirthDateLabel: '',
      canChiYear: '',
      conGiapVi: '',
      conGiapEn: '',
      nguHanhElementVi: '',
      nguHanhElementEn: '',
      napAmVi: '',
      napAmEn: '',
      cungMenh: CUNG_BY_KUA[1],
    };
  }

  const birthUtc = Date.UTC(birth.year, birth.month - 1, birth.day);
  const refUtc = Date.UTC(ref.year, ref.month - 1, ref.day);
  const totalDaysLived = Math.max(0, Math.floor((refUtc - birthUtc) / 86_400_000));
  const totalWeeksLived = Math.floor(totalDaysLived / 7);

  // Exact Years, Months, Days
  let years = ref.year - birth.year;
  let months = ref.month - birth.month;
  let days = ref.day - birth.day;

  if (days < 0) {
    months -= 1;
    const prevMonth = ref.month === 1 ? 12 : ref.month - 1;
    const prevMonthYear = ref.month === 1 ? ref.year - 1 : ref.year;
    days += getDaysInUtcMonth(prevMonthYear, prevMonth);
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  if (years < 0) {
    years = 0;
    months = 0;
    days = 0;
  }

  const totalMonthsLived = years * 12 + months;

  // Countdown to next birthday
  const isBirthdayToday = birth.month === ref.month && birth.day === ref.day;
  let nextBdayYear = ref.year;
  let nextBdayDay = Math.min(birth.day, getDaysInUtcMonth(nextBdayYear, birth.month));
  let nextBdayUtc = Date.UTC(nextBdayYear, birth.month - 1, nextBdayDay);

  if (!isBirthdayToday && nextBdayUtc <= refUtc) {
    nextBdayYear += 1;
    nextBdayDay = Math.min(birth.day, getDaysInUtcMonth(nextBdayYear, birth.month));
    nextBdayUtc = Date.UTC(nextBdayYear, birth.month - 1, nextBdayDay);
  }

  const daysUntilNextBirthday = isBirthdayToday
    ? 0
    : Math.max(0, Math.round((nextBdayUtc - refUtc) / 86_400_000));
  const nextBdayDate = new Date(nextBdayUtc);
  const nextBirthdayIso = `${nextBdayYear}-${String(birth.month).padStart(2, '0')}-${String(nextBdayDay).padStart(2, '0')}`;
  const nextBdayDow = nextBdayDate.getUTCDay();

  // Vietnamese Lunar calendar conversion (1900..2100 via convertSolarToLunarVietnam)
  const clampedSolarYear = Math.max(1900, Math.min(2100, birth.year));
  const lunarBirth = convertSolarToLunarVietnam(birth.day, birth.month, clampedSolarYear);
  const lunarRef = convertSolarToLunarVietnam(
    ref.day,
    ref.month,
    Math.max(1900, Math.min(2100, ref.year))
  );

  const lunarBirthYear = lunarBirth.lunarYear;
  const tuoiMu = Math.max(1, lunarRef.lunarYear - lunarBirthYear + 1);
  const lunarBirthDateLabel = `${String(lunarBirth.lunarDay).padStart(2, '0')}/${String(lunarBirth.lunarMonth).padStart(2, '0')}${lunarBirth.isLeapMonth ? ' (nhuận)' : ''}/${lunarBirthYear}`;

  const chiIdx = ((lunarBirthYear + 8) % 12 + 12) % 12;
  const conGiap = CON_GIAP_LIST[chiIdx];

  const sexagenaryIdx = ((lunarBirthYear - 4) % 60 + 60) % 60;
  const napAm = NAP_AM_30[Math.floor(sexagenaryIdx / 2)];
  const cungMenh = calculateBatTrachCungMenh(lunarBirthYear, input.gender);

  return {
    isValid: true,
    years,
    months,
    days,
    tuoiMu,
    totalDaysLived,
    totalWeeksLived,
    totalMonthsLived,
    daysUntilNextBirthday,
    isBirthdayToday,
    nextBirthdayIso,
    nextBirthdayWeekdayVi: WEEKDAYS_VI[nextBdayDow],
    nextBirthdayWeekdayEn: WEEKDAYS_EN[nextBdayDow],
    westernZodiac: getWesternZodiac(birth.month, birth.day),
    lunarBirthYear,
    lunarBirthDateLabel,
    canChiYear: lunarBirth.canChiYear,
    conGiapVi: conGiap.vi,
    conGiapEn: conGiap.en,
    nguHanhElementVi: napAm.elementVi,
    nguHanhElementEn: napAm.elementEn,
    napAmVi: napAm.napAmVi,
    napAmEn: napAm.napAmEn,
    cungMenh,
  };
}
