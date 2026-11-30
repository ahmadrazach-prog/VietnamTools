import React, { useMemo, useState } from 'react';
import { CalculatorPageLayout } from '../components/CalculatorPageLayout';
import { CalculatorToolbar } from '../components/CalculatorToolbar';
import { StepBreakdownTable, type BreakdownRow } from '../components/StepBreakdownTable';
import { useLanguage } from '../context/LanguageContext';
import { CALCULATOR_BY_SLUG } from '../data/calculatorsRegistry';
import { calculateBmiAsiaPacific, type BmiCategoryId } from '../utils/calculators/bmiCalculator';
import { formatVnDecimal, parseVnDecimalInput } from '../utils/vnFormat';

const ASIA_PACIFIC_THRESHOLDS: {
  id: BmiCategoryId;
  labelVi: string;
  labelEn: string;
  range: string;
  color: string;
}[] = [
  { id: 'underweight', labelVi: 'Thiếu cân', labelEn: 'Underweight', range: '< 18,5', color: 'bg-sky-500' },
  { id: 'normal', labelVi: 'Bình thường', labelEn: 'Normal', range: '18,5 – 22,9', color: 'bg-emerald-600' },
  { id: 'overweight', labelVi: 'Thừa cân', labelEn: 'Overweight', range: '23,0 – 24,9', color: 'bg-amber-500' },
  { id: 'obese_1', labelVi: 'Béo phì độ I', labelEn: 'Obese Class I', range: '25,0 – 29,9', color: 'bg-orange-500' },
  { id: 'obese_2', labelVi: 'Béo phì độ II', labelEn: 'Obese Class II', range: '≥ 30,0', color: 'bg-rose-600' },
];

const BMI_CATEGORY_EN: Record<BmiCategoryId, { label: string; riskNote: string }> = {
  underweight: {
    label: 'Underweight',
    riskNote: 'Increased risk of nutritional deficiencies, weakened immunity, and bone density loss.',
  },
  normal: {
    label: 'Normal (Healthy)',
    riskNote: 'Ideal weight range under the Asia-Pacific (IDI & WPRO) clinical standard.',
  },
  overweight: {
    label: 'Overweight (At Risk)',
    riskNote: 'Elevated metabolic risk; consider balanced nutrition and regular physical activity.',
  },
  obese_1: {
    label: 'Obese Class I',
    riskNote: 'Moderate-to-high risk of hypertension, type 2 diabetes, and cardiovascular disease.',
  },
  obese_2: {
    label: 'Obese Class II',
    riskNote: 'Very high cardiometabolic risk; consult a physician or registered dietitian.',
  },
};

export function BmiCalculatorPage() {
  const meta = CALCULATOR_BY_SLUG['/tinh-chi-so-bmi-online/'];
  const { lang, tr } = useLanguage();

  const [heightCm, setHeightCm] = useState<number>(170);
  const [weightKg, setWeightKg] = useState<number>(62);
  const [age, setAge] = useState<number>(26);
  const [gender, setGender] = useState<'male' | 'female'>('male');

  const result = useMemo(
    () => calculateBmiAsiaPacific({ heightCm, weightKg, age, gender }),
    [heightCm, weightKg, age, gender]
  );

  const handleLoadSample = () => {
    setHeightCm(168);
    setWeightKg(68);
    setAge(30);
    setGender('male');
  };

  const handleReset = () => {
    setHeightCm(165);
    setWeightKg(58);
    setAge(25);
    setGender('female');
  };

  const categoryLabelDisplay =
    lang === 'en' ? BMI_CATEGORY_EN[result.categoryId].label : result.categoryLabel;
  const healthRiskDisplay =
    lang === 'en' ? BMI_CATEGORY_EN[result.categoryId].riskNote : result.healthRiskNote;

  const deltaTextDisplay =
    lang === 'en'
      ? result.weightDeltaKg === 0
        ? 'Within the ideal Asia-Pacific weight range'
        : result.weightDeltaKg > 0
          ? `Gain at least ${formatVnDecimal(result.weightDeltaKg, 1)} kg to reach normal range`
          : `Lose at least ${formatVnDecimal(Math.abs(result.weightDeltaKg), 1)} kg to return to normal range`
      : result.deltaText;

  const breakdownRows: BreakdownRow[] = [
    {
      step: '01',
      label: tr('Chiều cao quy đổi sang mét (m)', 'Height Converted to Meters (m)'),
      formula: `${formatVnDecimal(result.heightCm, 1, true)} cm / 100`,
      value: `${formatVnDecimal(result.heightM, 2)} m`,
    },
    {
      step: '02',
      label: tr('Bình phương chiều cao (m²)', 'Height Squared (m²)'),
      formula: `${formatVnDecimal(result.heightM, 2)} × ${formatVnDecimal(result.heightM, 2)}`,
      value: `${formatVnDecimal(result.heightM * result.heightM, 4)} m²`,
    },
    {
      step: '03',
      label: tr('Chỉ số khối cơ thể (BMI)', 'Body Mass Index (BMI)'),
      formula: tr(
        `Cân nặng (${formatVnDecimal(result.weightKg, 1, true)} kg) / ${formatVnDecimal(result.heightM * result.heightM, 4)} m²`,
        `Weight (${formatVnDecimal(result.weightKg, 1, true)} kg) / ${formatVnDecimal(result.heightM * result.heightM, 4)} m²`
      ),
      value: formatVnDecimal(result.bmi, 1),
      emphasis: 'total',
    },
    {
      step: '04',
      label: tr(
        'Phân loại chuẩn Châu Á – Thái Bình Dương (IDI & WPRO)',
        'Asia-Pacific Classification (IDI & WPRO)'
      ),
      formula: healthRiskDisplay,
      value: categoryLabelDisplay,
      emphasis: result.categoryId === 'normal' ? 'positive' : 'normal',
    },
    {
      step: '05',
      label: tr(
        'Khoảng cân nặng lý tưởng cho chiều cao hiện tại',
        'Healthy Weight Range for Your Height'
      ),
      formula: tr(
        `18,5 × m² đến 22,9 × m² (trung tâm BMI 21,0 ≈ ${formatVnDecimal(result.idealMidKg, 1)} kg)`,
        `18.5 × m² to 22.9 × m² (midpoint BMI 21.0 ≈ ${formatVnDecimal(result.idealMidKg, 1)} kg)`
      ),
      value: `${formatVnDecimal(result.healthyMinKg, 1)} – ${formatVnDecimal(result.healthyMaxKg, 1)} kg`,
    },
    {
      step: '06',
      label: tr('Khuyến nghị điều chỉnh cân nặng', 'Weight Adjustment Guidance'),
      formula:
        gender === 'male'
          ? tr(
              'Nam giới châu Á nên kết hợp giữ vòng eo dưới 90 cm',
              'Asian men are advised to also keep waist circumference below 90 cm'
            )
          : tr(
              'Nữ giới châu Á nên kết hợp giữ vòng eo dưới 80 cm',
              'Asian women are advised to also keep waist circumference below 80 cm'
            ),
      value: deltaTextDisplay,
    },
  ];

  const getCopyText = () =>
    [
      tr(
        'KẾT QUẢ TÍNH CHỈ SỐ BMI CHUẨN CHÂU Á – THÁI BÌNH DƯƠNG (Tính Nhanh VN)',
        'ASIA-PACIFIC BMI CALCULATOR RESULT (Tính Nhanh VN)'
      ),
      `- ${tr('Chiều cao', 'Height')}: ${formatVnDecimal(result.heightCm, 1, true)} cm | ${tr('Cân nặng', 'Weight')}: ${formatVnDecimal(result.weightKg, 1, true)} kg`,
      `- ${tr('Chỉ số BMI', 'BMI Score')}: ${formatVnDecimal(result.bmi, 1)} → ${categoryLabelDisplay}`,
      `- ${tr('Khoảng cân nặng lý tưởng', 'Healthy Weight Range')}: ${formatVnDecimal(result.healthyMinKg, 1)} – ${formatVnDecimal(result.healthyMaxKg, 1)} kg`,
      `- ${tr('Khuyến nghị', 'Guidance')}: ${deltaTextDisplay}`,
    ].join('\n');

  const statusColors: Record<string, string> = {
    underweight: 'border-sky-200 bg-sky-50/60 text-sky-900',
    normal: 'border-emerald-200 bg-emerald-50/50 text-emerald-900',
    overweight: 'border-amber-200 bg-amber-50/60 text-amber-900',
    obese_1: 'border-orange-200 bg-orange-50/60 text-orange-900',
    obese_2: 'border-rose-200 bg-rose-50/60 text-rose-900',
  };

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
          <div className="lg:col-span-7 space-y-6 sm:space-y-5">
            {/* Height */}
            <div>
              <div className="flex items-center justify-between gap-3">
                <label htmlFor="bmi-height" className="text-sm font-medium text-slate-800">
                  {tr('Chiều cao (cm)', 'Height (cm)')}
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="bmi-height"
                    type="number"
                    inputMode="decimal"
                    min={100}
                    max={230}
                    step={0.5}
                    value={heightCm}
                    onChange={(e) =>
                      setHeightCm(Math.max(100, Math.min(230, parseVnDecimalInput(e.target.value) || 100)))
                    }
                    className="min-h-[48px] sm:min-h-[42px] w-24 rounded-lg border border-slate-300 bg-white px-3 py-2.5 sm:py-2 text-right font-mono text-sm font-bold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                  <span className="text-xs font-medium text-slate-500">cm</span>
                </div>
              </div>
              <input
                type="range"
                aria-label={tr('Thanh trượt chiều cao (cm)', 'Height slider (cm)')}
                min={130}
                max={210}
                step={1}
                value={Math.max(130, Math.min(210, heightCm))}
                onChange={(e) => setHeightCm(Number(e.target.value))}
                className="min-h-[44px] my-1.5 sm:my-1 w-full accent-emerald-600"
              />
              <div className="flex justify-between font-mono text-[11px] text-slate-400">
                <span>130 cm</span>
                <span>170 cm</span>
                <span>210 cm</span>
              </div>
            </div>

            {/* Weight */}
            <div>
              <div className="flex items-center justify-between gap-3">
                <label htmlFor="bmi-weight" className="text-sm font-medium text-slate-800">
                  {tr('Cân nặng (kg)', 'Weight (kg)')}
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="bmi-weight"
                    type="number"
                    inputMode="decimal"
                    min={25}
                    max={200}
                    step={0.5}
                    value={weightKg}
                    onChange={(e) =>
                      setWeightKg(Math.max(25, Math.min(200, parseVnDecimalInput(e.target.value) || 25)))
                    }
                    className="min-h-[48px] sm:min-h-[42px] w-24 rounded-lg border border-slate-300 bg-white px-3 py-2.5 sm:py-2 text-right font-mono text-sm font-bold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                  <span className="text-xs font-medium text-slate-500">kg</span>
                </div>
              </div>
              <input
                type="range"
                aria-label={tr('Thanh trượt cân nặng (kg)', 'Weight slider (kg)')}
                min={35}
                max={140}
                step={0.5}
                value={Math.max(35, Math.min(140, weightKg))}
                onChange={(e) => setWeightKg(Number(e.target.value))}
                className="min-h-[44px] my-1.5 sm:my-1 w-full accent-blue-600"
              />
              <div className="flex justify-between font-mono text-[11px] text-slate-400">
                <span>35 kg</span>
                <span>85 kg</span>
                <span>140 kg</span>
              </div>
            </div>

            {/* Optional Age & Gender Context */}
            <div className="grid grid-cols-1 gap-5 sm:gap-4 sm:grid-cols-2 border-t border-slate-100 pt-5 sm:pt-4">
              <div>
                <span className="block text-xs font-semibold text-slate-700 mb-2 sm:mb-1.5">
                  {tr('Giới tính (tham khảo vòng eo)', 'Gender (Waist Reference)')}
                </span>
                <div className="grid grid-cols-2 gap-1.5 sm:gap-1 rounded-lg bg-slate-100 p-1.5 sm:p-1">
                  <button
                    type="button"
                    onClick={() => setGender('male')}
                    className={`min-h-[44px] min-w-[44px] sm:min-h-[38px] rounded-md py-2.5 sm:py-1.5 text-xs font-semibold transition-colors ${
                      gender === 'male' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    {tr('Nam', 'Male')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setGender('female')}
                    className={`min-h-[44px] min-w-[44px] sm:min-h-[38px] rounded-md py-2.5 sm:py-1.5 text-xs font-semibold transition-colors ${
                      gender === 'female' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    {tr('Nữ', 'Female')}
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="bmi-age" className="block text-xs font-semibold text-slate-700">
                  {tr('Độ tuổi (tùy chọn)', 'Age (Optional)')}
                </label>
                <input
                  id="bmi-age"
                  type="number"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  min={18}
                  max={100}
                  value={age}
                  onChange={(e) => setAge(Math.max(18, Math.min(100, Number(e.target.value) || 18)))}
                  className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 font-mono text-sm font-semibold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Right Result Card + Visual Range Bar */}
          <div className="lg:col-span-5 space-y-4">
            <div className={`rounded-xl border p-5 ${statusColors[result.categoryId]}`}>
              <p className="text-xs font-semibold opacity-85">
                {tr(
                  'Chỉ số BMI của bạn (Chuẩn Châu Á – Thái Bình Dương)',
                  'Your BMI Score (Asia-Pacific Standard)'
                )}
              </p>
              <div className="mt-1 flex items-baseline gap-3">
                <p className="font-mono text-4xl font-extrabold tabular-nums text-slate-900">
                  {formatVnDecimal(result.bmi, 1)}
                </p>
                <span className="text-base font-bold">{categoryLabelDisplay}</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed opacity-90">{healthRiskDisplay}</p>

              {/* Visual BMI Scale Bar (BMI 14 to 34) */}
              <div className="mt-5">
                <div className="relative h-3 w-full overflow-hidden rounded-full flex">
                  <div className="h-full bg-sky-400" style={{ width: '22.5%' }} title="< 18,5" />
                  <div className="h-full bg-emerald-500" style={{ width: '22.5%' }} title="18,5 – 22,9" />
                  <div className="h-full bg-amber-400" style={{ width: '10%' }} title="23,0 – 24,9" />
                  <div className="h-full bg-orange-500" style={{ width: '25%' }} title="25,0 – 29,9" />
                  <div className="h-full bg-rose-600" style={{ width: '20%' }} title=">= 30,0" />
                </div>
                <div className="relative h-4 mt-1">
                  <div
                    className="absolute -translate-x-1/2 top-0 flex flex-col items-center transition-all duration-150"
                    style={{ left: `${result.barPositionPercent}%` }}
                  >
                    <span className="h-2 w-0.5 bg-slate-900" />
                    <span className="font-mono text-[10px] font-bold text-slate-900">
                      {formatVnDecimal(result.bmi, 1)}
                    </span>
                  </div>
                </div>
                <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-600">
                  <span>14</span>
                  <span>18,5</span>
                  <span>23,0</span>
                  <span>25,0</span>
                  <span>30,0</span>
                  <span>34</span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-5 text-xs space-y-2.5">
              <div className="flex justify-between">
                <span className="text-slate-600">
                  {tr(`Khoảng cân nặng lý tưởng (${heightCm} cm)`, `Healthy Weight (${heightCm} cm)`)}
                </span>
                <span className="font-mono font-bold tabular-nums text-emerald-700">
                  {formatVnDecimal(result.healthyMinKg, 1)} – {formatVnDecimal(result.healthyMaxKg, 1)} kg
                </span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-slate-600 shrink-0">
                  {tr('Mục tiêu điều chỉnh', 'Adjustment Target')}
                </span>
                <span className="font-semibold text-slate-900 text-right">{deltaTextDisplay}</span>
              </div>
              <div className="border-t border-slate-200 pt-2.5 grid grid-cols-2 gap-1.5 text-[11px] text-slate-600">
                {ASIA_PACIFIC_THRESHOLDS.map((t) => (
                  <div
                    key={t.id}
                    className={`flex items-center justify-between rounded px-2 py-1 ${
                      result.categoryId === t.id ? 'bg-white font-bold text-slate-900' : ''
                    }`}
                  >
                    <span>{lang === 'en' ? t.labelEn : t.labelVi}</span>
                    <span className="font-mono">{t.range}</span>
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
