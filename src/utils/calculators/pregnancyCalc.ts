export type PregnancyCalcMode = 'lmp' | 'due_date' | 'ultrasound';

export interface PregnancyInput {
  mode: PregnancyCalcMode;
  lmpDateIso: string; // YYYY-MM-DD (Ngày đầu kỳ kinh cuối)
  cycleLengthDays: number; // Chu kỳ kinh nguyệt (mặc định 28 ngày)
  dueDateIso: string; // YYYY-MM-DD (Ngày dự sinh nếu nhập trực tiếp)
  ultrasoundDateIso: string; // Ngày đi siêu âm
  ultrasoundWeeks: number; // Tuổi thai siêu âm (tuần)
  ultrasoundDays: number; // Tuổi thai siêu âm (ngày lẻ 0-6)
  referenceDateIso: string; // Ngày tính hiện tại (YYYY-MM-DD)
}

export interface PrenatalMilestone {
  week: number;
  dateIso: string;
  titleVi: string;
  titleEn: string;
  detailVi: string;
  detailEn: string;
  isPassed: boolean;
}

export interface PregnancyResult {
  lmpDateIso: string;
  conceptionDateIso: string;
  dueDateIso: string;
  referenceDateIso: string;
  gestationalTotalDays: number;
  gestationalWeeks: number;
  gestationalRemainderDays: number;
  daysRemaining: number;
  trimester: 1 | 2 | 3;
  progressPercent: number;
  isOverdue: boolean;
  isNotYetStarted: boolean;
  milestones: PrenatalMilestone[];
}

const MS_PER_DAY = 86_400_000;

function parseIsoDateUtc(iso: string): Date {
  const parts = iso.split('-').map((p) => Number.parseInt(p, 10));
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) {
    return new Date(Date.UTC(2026, 10, 29));
  }
  return new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
}

function formatDateUtcIso(d: Date): string {
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function formatIsoToVnDate(iso: string): string {
  const parts = iso.split('-');
  if (parts.length !== 3) return iso;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function addDaysUtc(d: Date, days: number): Date {
  return new Date(d.getTime() + days * MS_PER_DAY);
}

export function calculatePregnancy(input: PregnancyInput): PregnancyResult {
  const refDate = parseIsoDateUtc(input.referenceDateIso);
  const safeCycle = Math.max(21, Math.min(45, Math.round(input.cycleLengthDays || 28)));
  const cycleAdjustment = safeCycle - 28;

  let effectiveLmpDate: Date;
  let dueDate: Date;

  if (input.mode === 'lmp') {
    const rawLmp = parseIsoDateUtc(input.lmpDateIso);
    // Naegele's rule: 280 days from LMP + cycle length adjustment
    dueDate = addDaysUtc(rawLmp, 280 + cycleAdjustment);
    // Normalized gestational LMP (280 days prior to EDD)
    effectiveLmpDate = addDaysUtc(dueDate, -280);
  } else if (input.mode === 'due_date') {
    dueDate = parseIsoDateUtc(input.dueDateIso);
    effectiveLmpDate = addDaysUtc(dueDate, -280);
  } else {
    // Ultrasound gestational age at scan date
    const scanDate = parseIsoDateUtc(input.ultrasoundDateIso);
    const scanAgeDays =
      Math.max(0, Math.min(42, Math.round(input.ultrasoundWeeks))) * 7 +
      Math.max(0, Math.min(6, Math.round(input.ultrasoundDays)));
    effectiveLmpDate = addDaysUtc(scanDate, -scanAgeDays);
    dueDate = addDaysUtc(effectiveLmpDate, 280);
  }

  const conceptionDate = addDaysUtc(effectiveLmpDate, 14);
  const rawDiffDays = Math.round((refDate.getTime() - effectiveLmpDate.getTime()) / MS_PER_DAY);

  const isNotYetStarted = rawDiffDays < 0;
  const isOverdue = rawDiffDays > 280;
  const clampedDays = Math.max(0, rawDiffDays);

  const gestationalWeeks = Math.floor(clampedDays / 7);
  const gestationalRemainderDays = clampedDays % 7;
  const daysRemaining = Math.max(0, 280 - clampedDays);
  const progressPercent = Math.max(0, Math.min(100, (clampedDays / 280) * 100));

  let trimester: 1 | 2 | 3 = 1;
  if (gestationalWeeks >= 28) {
    trimester = 3;
  } else if (gestationalWeeks >= 13) {
    trimester = 2;
  }

  const milestoneSpecs = [
    {
      week: 12,
      titleVi: 'Mốc 12 tuần — Đo độ mờ da gáy & Double Test / NIPT',
      titleEn: 'Week 12 — Nuchal Translucency Scan & NIPT / Double Test',
      detailVi: 'Sàng lọc dị tật nhiễm sắc thể sớm và xác nhận chính xác ngày dự sinh.',
      detailEn: 'Early chromosomal screening and accurate due date confirmation.',
    },
    {
      week: 16,
      titleVi: 'Mốc 16 tuần — Khám thai định kỳ & Triple Test',
      titleEn: 'Week 16 — Routine Prenatal Check & Triple Test',
      detailVi: 'Kiểm tra tăng trưởng thai nhi, đo huyết áp và xét nghiệm máu/nước tiểu.',
      detailEn: 'Monitor fetal growth, maternal blood pressure, and blood/urine tests.',
    },
    {
      week: 22,
      titleVi: 'Mốc 22 tuần — Siêu âm hình thái học 4D quan trọng nhất',
      titleEn: 'Week 22 — Detailed 4D Fetal Anatomy & Anomaly Scan',
      detailVi: 'Khảo sát chi tiết cấu trúc tim, não, cột sống, tứ chi và các cơ quan nội tạng.',
      detailEn: 'Detailed structural scan of heart, brain, spine, limbs, and internal organs.',
    },
    {
      week: 28,
      titleVi: 'Mốc 28 tuần — Nghiệm pháp dung nạp đường huyết & tiêm uốn ván',
      titleEn: 'Week 28 — Gestational Diabetes Screening & Tetanus Vaccine',
      detailVi: 'Bước vào Tam cá nguyệt 3; kiểm tra tiểu đường thai kỳ và nước ối.',
      detailEn: 'Start of 3rd trimester; glucose tolerance test and amniotic fluid check.',
    },
    {
      week: 32,
      titleVi: 'Mốc 32 tuần — Siêu âm Doppler, ngôi thai & cân nặng ước tính',
      titleEn: 'Week 32 — Doppler Growth Scan & Fetal Position Check',
      detailVi: 'Đánh giá tuần hoàn nhau thai, ngôi thai và chuẩn bị kế hoạch sinh.',
      detailEn: 'Evaluate placental blood flow, fetal presentation, and birth plan.',
    },
    {
      week: 36,
      titleVi: 'Mốc 36 tuần — Khám thai hàng tuần & xét nghiệm GBS',
      titleEn: 'Week 36 — Weekly Prenatal Visits & GBS Screening',
      detailVi: 'Theo dõi tim thai (Monitoring), kiểm tra cổ tử cung và sẵn sàng chuyển dạ.',
      detailEn: 'Fetal heart rate monitoring and final pre-labor readiness checks.',
    },
  ];

  const milestones: PrenatalMilestone[] = milestoneSpecs.map((m) => {
    const mDate = addDaysUtc(effectiveLmpDate, m.week * 7);
    return {
      week: m.week,
      dateIso: formatDateUtcIso(mDate),
      titleVi: m.titleVi,
      titleEn: m.titleEn,
      detailVi: m.detailVi,
      detailEn: m.detailEn,
      isPassed: clampedDays >= m.week * 7,
    };
  });

  return {
    lmpDateIso: formatDateUtcIso(effectiveLmpDate),
    conceptionDateIso: formatDateUtcIso(conceptionDate),
    dueDateIso: formatDateUtcIso(dueDate),
    referenceDateIso: formatDateUtcIso(refDate),
    gestationalTotalDays: clampedDays,
    gestationalWeeks,
    gestationalRemainderDays,
    daysRemaining,
    trimester,
    progressPercent,
    isOverdue,
    isNotYetStarted,
    milestones,
  };
}
