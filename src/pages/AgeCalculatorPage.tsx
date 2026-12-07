import React, { useEffect, useMemo, useState } from 'react';
import { CalculatorPageLayout } from '../components/CalculatorPageLayout';
import { CalculatorToolbar } from '../components/CalculatorToolbar';
import { StepBreakdownTable, type BreakdownRow } from '../components/StepBreakdownTable';
import { DateField, ResultHero, Segmented, ToolCard, ToolGrid, todayIsoLocal } from '../components/ToolFields';
import { useLanguage } from '../context/LanguageContext';
import { CALCULATOR_BY_SLUG } from '../data/calculatorsRegistry';
import { calculateAgeAndZodiacVn, type GenderType } from '../utils/calculators/ageAndZodiacVn';
import { formatVnInteger } from '../utils/vnFormat';

const DEFAULT_BIRTH = '1995-08-15';
// Fixed reference date for the prerendered HTML so server and browser render the same markup;
// the browser switches to the real "today" right after loading.
const PRERENDER_REFERENCE = '2026-12-01';

export function AgeCalculatorPage() {
  const meta = CALCULATOR_BY_SLUG['/tinh-tuoi-online/'];
  const { tr } = useLanguage();
  const [birthDate, setBirthDate] = useState<string>(DEFAULT_BIRTH);
  const [gender, setGender] = useState<GenderType>('male');
  const [referenceDate, setReferenceDate] = useState<string>(PRERENDER_REFERENCE);

  useEffect(() => {
    setReferenceDate(todayIsoLocal());
  }, []);

  const r = useMemo(
    () => calculateAgeAndZodiacVn({ birthDateIso: birthDate, referenceDateIso: referenceDate, gender }),
    [birthDate, referenceDate, gender]
  );

  const rows: BreakdownRow[] = r.isValid
    ? [
        { step: '01', label: tr('Tuổi dương (tuổi thật)', 'Exact age'), value: tr(`${r.years} tuổi ${r.months} tháng ${r.days} ngày`, `${r.years} y ${r.months} m ${r.days} d`) },
        { step: '02', label: tr('Tuổi mụ (tuổi âm)', 'Lunar age (tuổi mụ)'), value: tr(`${r.tuoiMu} tuổi`, `${r.tuoiMu}`) },
        { step: '03', label: tr('Ngày sinh âm lịch', 'Lunar birth date'), value: r.lunarBirthDateLabel },
        { step: '04', label: tr('Năm can chi · Con giáp', 'Stem-branch year · Zodiac animal'), value: `${r.canChiYear} · ${tr(r.conGiapVi, r.conGiapEn)}` },
        { step: '05', label: tr('Mệnh (Nạp âm)', 'Element (Nạp âm)'), value: tr(r.napAmVi, r.napAmEn) },
        {
          step: '06',
          label: tr('Cung mệnh (theo giới tính)', 'Life palace (by gender)'),
          formula: tr(`Hướng tốt: ${r.cungMenh.huongTotVi}`, `Good directions: ${r.cungMenh.huongTotEn}`),
          value: tr(`${r.cungMenh.cungVi} (${r.cungMenh.hanhVi}) · ${r.cungMenh.nhomTrachVi}`, `${r.cungMenh.cungEn} (${r.cungMenh.hanhEn}) · ${r.cungMenh.nhomTrachEn}`),
        },
        { step: '07', label: tr('Cung hoàng đạo', 'Western zodiac'), value: `${r.westernZodiac.symbol} ${tr(r.westernZodiac.nameVi, r.westernZodiac.nameEn)}` },
        {
          step: tr('KQ', 'RES'),
          label: tr('Sinh nhật tiếp theo', 'Next birthday'),
          formula: tr(r.nextBirthdayWeekdayVi, r.nextBirthdayWeekdayEn),
          value: r.isBirthdayToday ? tr('Hôm nay! 🎉', 'Today! 🎉') : tr(`còn ${r.daysUntilNextBirthday} ngày`, `in ${r.daysUntilNextBirthday} days`),
          emphasis: 'total',
        },
      ]
    : [];

  const getCopyText = () =>
    [
      tr('KẾT QUẢ TÍNH TUỔI (Tính Nhanh VN)', 'AGE CALCULATOR RESULT (Tính Nhanh VN)'),
      ...rows.map((row) => `- ${row.label}: ${row.value}`),
    ].join('\n');

  return (
    <CalculatorPageLayout meta={meta}>
      <ToolCard>
        <CalculatorToolbar
          onLoadSample={() => {
            setBirthDate('2000-02-05');
            setGender('female');
          }}
          onReset={() => {
            setBirthDate(DEFAULT_BIRTH);
            setGender('male');
          }}
          getCopyText={getCopyText}
        />
        <ToolGrid
          inputs={
            <>
              <DateField id="age-birth" label={tr('Ngày sinh (dương lịch)', 'Date of birth (solar)')} value={birthDate} onChange={setBirthDate} />
              <Segmented
                label={tr('Giới tính (để tính cung mệnh)', 'Gender (for life palace)')}
                value={gender}
                options={[
                  { id: 'male', label: tr('Nam', 'Male') },
                  { id: 'female', label: tr('Nữ', 'Female') },
                ]}
                onChange={setGender}
              />
              <DateField id="age-ref" label={tr('Tính đến ngày', 'Calculate as of')} value={referenceDate} onChange={setReferenceDate} />
            </>
          }
          results={
            <ResultHero
              label={tr('Tuổi của bạn', 'Your age')}
              value={r.isValid ? tr(`${r.years} tuổi`, `${r.years} years`) : '—'}
              note={r.isValid ? tr(`${r.months} tháng ${r.days} ngày · tuổi mụ ${r.tuoiMu}`, `${r.months} months ${r.days} days · lunar age ${r.tuoiMu}`) : tr('Ngày sinh không hợp lệ', 'Invalid date')}
              stats={
                r.isValid
                  ? [
                      { label: tr('Tổng số ngày đã sống', 'Days lived'), value: formatVnInteger(r.totalDaysLived) },
                      { label: tr('Tổng số tuần', 'Weeks lived'), value: formatVnInteger(r.totalWeeksLived) },
                      { label: tr('Con giáp', 'Zodiac animal'), value: tr(r.conGiapVi, r.conGiapEn) },
                      { label: tr('Mệnh', 'Element'), value: tr(r.nguHanhElementVi, r.nguHanhElementEn) },
                    ]
                  : []
              }
            />
          }
        />
      </ToolCard>
      {rows.length > 0 && <StepBreakdownTable rows={rows} />}
    </CalculatorPageLayout>
  );
}
