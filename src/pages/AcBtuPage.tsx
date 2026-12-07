import React, { useMemo, useState } from 'react';
import { CalculatorPageLayout } from '../components/CalculatorPageLayout';
import { CalculatorToolbar } from '../components/CalculatorToolbar';
import { StepBreakdownTable, type BreakdownRow } from '../components/StepBreakdownTable';
import { Checkbox, NumberField, ResultHero, Segmented, ToolCard, ToolGrid } from '../components/ToolFields';
import { useLanguage } from '../context/LanguageContext';
import { CALCULATOR_BY_SLUG } from '../data/calculatorsRegistry';
import { calculateAcBtuSizing, type SunExposureLevel } from '../utils/calculators/acBtuSizing';
import { formatVnDecimal, formatVnInteger } from '../utils/vnFormat';

export function AcBtuPage() {
  const meta = CALCULATOR_BY_SLUG['/tinh-cong-suat-dieu-hoa/'];
  const { tr } = useLanguage();
  const [area, setArea] = useState<number>(18);
  const [height, setHeight] = useState<number>(3);
  const [sun, setSun] = useState<SunExposureLevel>('moderate');
  const [occupants, setOccupants] = useState<number>(2);
  const [appliances, setAppliances] = useState<number>(1);
  const [hours, setHours] = useState<number>(8);
  const [inverter, setInverter] = useState<boolean>(true);

  const r = useMemo(
    () =>
      calculateAcBtuSizing({
        areaM2: area,
        ceilingHeightM: height,
        sunExposure: sun,
        occupants,
        heatAppliances: appliances,
        dailyHours: hours,
        isInverter: inverter,
      }),
    [area, height, sun, occupants, appliances, hours, inverter]
  );

  const rows: BreakdownRow[] = [
    { step: '01', label: tr('Thể tích phòng', 'Room volume'), formula: `${formatVnDecimal(r.areaM2, 1, true)} m² × ${formatVnDecimal(r.ceilingHeightM, 1, true)} m`, value: `${formatVnDecimal(r.volumeM3, 1, true)} m³` },
    { step: '02', label: tr('Công suất cơ bản', 'Base load'), formula: tr('200 BTU/h cho mỗi m³', '200 BTU/h per m³'), value: `${formatVnInteger(r.baseBtu)} BTU` },
    { step: '03', label: tr('Điều chỉnh theo hướng nắng', 'Sun exposure adjustment'), formula: `× ${formatVnDecimal(r.exposureMultiplier, 2, true)}`, value: `${r.exposureAdjustmentBtu >= 0 ? '+' : ''}${formatVnInteger(r.exposureAdjustmentBtu)} BTU` },
    { step: '04', label: tr('Người ở thêm (từ người thứ 3)', 'Extra occupants (from 3rd person)'), formula: tr('+600 BTU/người', '+600 BTU/person'), value: `+${formatVnInteger(r.occupantsBtu)} BTU` },
    { step: '05', label: tr('Thiết bị tỏa nhiệt', 'Heat-generating appliances'), formula: tr('+500 BTU/thiết bị', '+500 BTU/appliance'), value: `+${formatVnInteger(r.appliancesBtu)} BTU` },
    { step: tr('KQ', 'RES'), label: tr('CÔNG SUẤT CẦN THIẾT', 'REQUIRED CAPACITY'), formula: tr(`Chọn máy ${r.recommendedTier.hpLabel} (${formatVnInteger(r.recommendedTier.btuNominal)} BTU)`, `Choose ${r.recommendedTier.hpLabel} (${formatVnInteger(r.recommendedTier.btuNominal)} BTU)`), value: `${formatVnInteger(r.requiredBtu)} BTU`, emphasis: 'total' },
  ];

  const getCopyText = () =>
    [
      tr('KẾT QUẢ TÍNH CÔNG SUẤT ĐIỀU HÒA (Tính Nhanh VN)', 'AC SIZING RESULT (Tính Nhanh VN)'),
      ...rows.map((row) => `- ${row.label}: ${row.value}`),
      `- ${tr('Điện tiêu thụ ước tính', 'Estimated consumption')}: ${formatVnInteger(r.estimatedMonthlyKwh)} kWh/${tr('tháng', 'month')}`,
    ].join('\n');

  return (
    <CalculatorPageLayout meta={meta}>
      <ToolCard>
        <CalculatorToolbar
          onLoadSample={() => {
            setArea(28);
            setHeight(3.2);
            setSun('west_intense');
            setOccupants(4);
            setAppliances(2);
          }}
          onReset={() => {
            setArea(18);
            setHeight(3);
            setSun('moderate');
            setOccupants(2);
            setAppliances(1);
            setHours(8);
            setInverter(true);
          }}
          getCopyText={getCopyText}
        />
        <ToolGrid
          inputs={
            <>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <NumberField id="ac-area" label={tr('Diện tích phòng', 'Room area')} value={area} onChange={setArea} min={1} step={0.5} suffix="m²" />
                <NumberField id="ac-height" label={tr('Chiều cao trần', 'Ceiling height')} value={height} onChange={setHeight} min={2} max={8} step={0.1} suffix="m" />
              </div>
              <Segmented
                label={tr('Mức độ nắng của phòng', 'Sun exposure')}
                value={sun}
                options={[
                  { id: 'low', label: tr('Ít nắng', 'Shaded') },
                  { id: 'moderate', label: tr('Nắng vừa', 'Moderate') },
                  { id: 'west_intense', label: tr('Hướng Tây / áp mái', 'West / top floor') },
                ]}
                onChange={setSun}
              />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <NumberField id="ac-people" label={tr('Số người thường xuyên', 'Regular occupants')} value={occupants} onChange={(v) => setOccupants(Math.max(0, Math.round(v)))} min={0} max={50} />
                <NumberField id="ac-appl" label={tr('Thiết bị tỏa nhiệt (PC, TV, tủ lạnh…)', 'Heat appliances (PC, TV, fridge…)')} value={appliances} onChange={(v) => setAppliances(Math.max(0, Math.round(v)))} min={0} max={30} />
              </div>
              <NumberField id="ac-hours" label={tr('Số giờ dùng mỗi ngày', 'Hours of use per day')} value={hours} onChange={setHours} min={1} max={24} suffix={tr('giờ', 'h')} />
              <Checkbox id="ac-inv" label={tr('Máy Inverter (tiết kiệm điện ~30%)', 'Inverter model (~30% less power)')} checked={inverter} onChange={setInverter} />
            </>
          }
          results={
            <ResultHero
              label={tr('Nên chọn điều hòa', 'Recommended AC')}
              value={r.recommendedTier.hpLabel}
              note={tr(r.recommendedTier.suitabilityNoteVi, r.recommendedTier.suitabilityNoteEn)}
              stats={[
                { label: tr('Công suất cần', 'Required load'), value: `${formatVnInteger(r.requiredBtu)} BTU` },
                { label: tr('Điện ước tính/tháng', 'Est. kWh/month'), value: `${formatVnInteger(r.estimatedMonthlyKwh)} kWh` },
              ]}
            />
          }
        />
      </ToolCard>
      <StepBreakdownTable rows={rows} />
    </CalculatorPageLayout>
  );
}
