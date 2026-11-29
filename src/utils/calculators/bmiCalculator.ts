export type BmiCategoryId = 'underweight' | 'normal' | 'overweight' | 'obese_1' | 'obese_2';

export interface BmiInput {
  heightCm: number;
  weightKg: number;
  age?: number;
  gender?: 'male' | 'female' | 'other';
}

export interface BmiResult {
  heightCm: number;
  heightM: number;
  weightKg: number;
  bmi: number;
  categoryId: BmiCategoryId;
  categoryLabel: string;
  shortCategoryLabel: string;
  healthRiskNote: string;
  healthyMinKg: number;
  healthyMaxKg: number;
  idealMidKg: number;
  weightDeltaKg: number; // positive = need to gain, negative = need to lose, 0 = in range
  deltaText: string;
  barPositionPercent: number; // 0-100 for visual scale bar (BMI 14 to 35)
}

export function calculateBmiAsiaPacific(input: BmiInput): BmiResult {
  const heightCm = Math.max(80, Math.min(250, input.heightCm));
  const weightKg = Math.max(20, Math.min(250, input.weightKg));
  const heightM = heightCm / 100;
  const bmiRaw = weightKg / (heightM * heightM);
  const bmi = Math.round(bmiRaw * 10) / 10;

  let categoryId: BmiCategoryId;
  let categoryLabel: string;
  let shortCategoryLabel: string;
  let healthRiskNote: string;

  if (bmi < 18.5) {
    categoryId = 'underweight';
    categoryLabel = 'Thiếu cân (Gầy)';
    shortCategoryLabel = 'Thiếu cân';
    healthRiskNote = 'Nguy cơ thiếu vi chất dinh dưỡng, giảm sức đề kháng và loãng xương.';
  } else if (bmi < 23.0) {
    categoryId = 'normal';
    categoryLabel = 'Bình thường (Cân đối)';
    shortCategoryLabel = 'Bình thường';
    healthRiskNote = 'Cân nặng lý tưởng theo chuẩn Châu Á - Thái Bình Dương (IDI & WPRO).';
  } else if (bmi < 25.0) {
    categoryId = 'overweight';
    categoryLabel = 'Thừa cân (Tiền béo phì)';
    shortCategoryLabel = 'Thừa cân';
    healthRiskNote = 'Nguy cơ bắt đầu gia tăng các bệnh chuyển hóa; nên điều chỉnh dinh dưỡng và vận động.';
  } else if (bmi < 30.0) {
    categoryId = 'obese_1';
    categoryLabel = 'Béo phì độ I';
    shortCategoryLabel = 'Béo phì độ I';
    healthRiskNote = 'Nguy cơ cao huyết áp, đái tháo đường tuýp 2 và bệnh tim mạch ở mức trung bình - cao.';
  } else {
    categoryId = 'obese_2';
    categoryLabel = 'Béo phì độ II';
    shortCategoryLabel = 'Béo phì độ II';
    healthRiskNote = 'Nguy cơ bệnh lý tim mạch và chuyển hóa rất cao; nên tham vấn bác sĩ dinh dưỡng.';
  }

  const healthyMinKg = Math.round(18.5 * heightM * heightM * 10) / 10;
  const healthyMaxKg = Math.round(22.9 * heightM * heightM * 10) / 10;
  const idealMidKg = Math.round(21.0 * heightM * heightM * 10) / 10;

  let weightDeltaKg = 0;
  let deltaText = 'Đang nằm trong khoảng cân nặng lý tưởng';
  if (weightKg < healthyMinKg) {
    weightDeltaKg = Math.round((healthyMinKg - weightKg) * 10) / 10;
    deltaText = `Nên tăng tối thiểu ${weightDeltaKg.toFixed(1).replace('.', ',')} kg để đạt mức bình thường`;
  } else if (weightKg > healthyMaxKg) {
    weightDeltaKg = -Math.round((weightKg - healthyMaxKg) * 10) / 10;
    deltaText = `Nên giảm tối thiểu ${Math.abs(weightDeltaKg).toFixed(1).replace('.', ',')} kg để về mức bình thường`;
  }

  // Visual gauge covers BMI 14 to 34
  const barPositionPercent = Math.max(0, Math.min(100, ((bmi - 14) / (34 - 14)) * 100));

  return {
    heightCm,
    heightM,
    weightKg,
    bmi,
    categoryId,
    categoryLabel,
    shortCategoryLabel,
    healthRiskNote,
    healthyMinKg,
    healthyMaxKg,
    idealMidKg,
    weightDeltaKg,
    deltaText,
    barPositionPercent,
  };
}
