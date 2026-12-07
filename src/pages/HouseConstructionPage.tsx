import React, { useMemo, useState } from 'react';
import { CalculatorPageLayout } from '../components/CalculatorPageLayout';
import { CalculatorToolbar } from '../components/CalculatorToolbar';
import { StepBreakdownTable, type BreakdownRow } from '../components/StepBreakdownTable';
import { Checkbox, NumberField, ResultHero, Segmented, ToolCard, ToolGrid } from '../components/ToolFields';
import { VnCurrencyInput } from '../components/VnCurrencyInput';
import { useLanguage } from '../context/LanguageContext';
import { CALCULATOR_BY_SLUG } from '../data/calculatorsRegistry';
import {
  PACKAGE_DEFAULT_RATES_2026,
  calculateHouseConstruction2026,
  type ConstructionPackageTier,
  type FoundationType,
  type RoofType,
} from '../utils/calculators/houseConstruction2026';
import { formatVnDecimal, formatVnd } from '../utils/vnFormat';

export function HouseConstructionPage() {
  const meta = CALCULATOR_BY_SLUG['/tinh-chi-phi-xay-nha/'];
  const { tr } = useLanguage();
  const [plotArea, setPlotArea] = useState<number>(80);
  const [floors, setFloors] = useState<number>(3);
  const [foundation, setFoundation] = useState<FoundationType>('mong_bang');
  const [roof, setRoof] = useState<RoofType>('mai_bang');
  const [pkg, setPkg] = useState<ConstructionPackageTier>('tron_goi_pho_thong');
  const [useCustomRate, setUseCustomRate] = useState<boolean>(false);
  const [customRate, setCustomRate] = useState<number>(6_500_000);

  const r = useMemo(
    () =>
      calculateHouseConstruction2026({
        plotAreaM2: plotArea,
        floors,
        foundationType: foundation,
        roofType: roof,
        packageTier: pkg,
        customUnitRateVnd: useCustomRate ? customRate : undefined,
      }),
    [plotArea, floors, foundation, roof, pkg, useCustomRate, customRate]
  );

  const rows: BreakdownRow[] = [
    ...r.breakdown.map((item, i) => ({
      step: String(i + 1).padStart(2, '0'),
      label: tr(item.labelVi, item.labelEn),
      formula: `${formatVnDecimal(item.convertedAreaM2, 1, true)} m² × ${formatVnd(r.unitRateVnd)}`,
      value: formatVnd(item.estimatedCostVnd),
    })),
    {
      step: tr('KQ', 'RES'),
      label: tr('TỔNG CHI PHÍ DỰ TOÁN', 'TOTAL ESTIMATED BUDGET'),
      formula: tr(`Tổng diện tích quy đổi ${formatVnDecimal(r.totalConvertedAreaM2, 1, true)} m²`, `Total converted area ${formatVnDecimal(r.totalConvertedAreaM2, 1, true)} m²`),
      value: formatVnd(r.totalBudgetVnd),
      emphasis: 'total',
    },
  ];

  const getCopyText = () =>
    [
      tr('DỰ TOÁN CHI PHÍ XÂY NHÀ 2026 (Tính Nhanh VN)', 'HOUSE CONSTRUCTION ESTIMATE 2026 (Tính Nhanh VN)'),
      `- ${tr('Diện tích', 'Area')}: ${plotArea} m² × ${r.floors} ${tr('tầng', 'floors')}`,
      ...rows.map((row) => `- ${row.label}: ${row.value}`),
      tr('* Chi phí tham khảo, chưa gồm thiết kế, xin phép, nội thất rời.', '* Indicative only; excludes design, permits and loose furniture.'),
    ].join('\n');

  return (
    <CalculatorPageLayout meta={meta}>
      <ToolCard>
        <CalculatorToolbar
          onLoadSample={() => {
            setPlotArea(60);
            setFloors(1);
            setFoundation('mong_don');
            setRoof('mai_thai_nhat');
            setPkg('xay_tho');
            setUseCustomRate(false);
          }}
          onReset={() => {
            setPlotArea(80);
            setFloors(3);
            setFoundation('mong_bang');
            setRoof('mai_bang');
            setPkg('tron_goi_pho_thong');
            setUseCustomRate(false);
          }}
          getCopyText={getCopyText}
        />
        <ToolGrid
          inputs={
            <>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <NumberField id="hc-area" label={tr('Diện tích sàn mỗi tầng', 'Floor area per storey')} value={plotArea} onChange={setPlotArea} min={10} suffix="m²" />
                <NumberField id="hc-floors" label={tr('Số tầng (gồm tầng trệt)', 'Floors (incl. ground)')} value={floors} onChange={(v) => setFloors(Math.max(1, Math.min(10, Math.round(v))))} min={1} max={10} />
              </div>
              <Segmented
                label={tr('Loại móng', 'Foundation')}
                value={foundation}
                options={[
                  { id: 'mong_don', label: tr('Móng đơn', 'Single') },
                  { id: 'mong_coc', label: tr('Móng cọc', 'Pile') },
                  { id: 'mong_bang', label: tr('Móng băng', 'Strip') },
                ]}
                onChange={setFoundation}
              />
              <Segmented
                label={tr('Loại mái', 'Roof')}
                value={roof}
                options={[
                  { id: 'mai_ton', label: tr('Mái tôn', 'Metal') },
                  { id: 'mai_bang', label: tr('Mái bằng BTCT', 'Flat concrete') },
                  { id: 'mai_thai_nhat', label: tr('Mái Thái / Nhật', 'Tiled (Thai/Japanese)') },
                ]}
                onChange={setRoof}
              />
              <Segmented
                label={tr('Gói thi công', 'Package')}
                value={pkg}
                options={(Object.keys(PACKAGE_DEFAULT_RATES_2026) as ConstructionPackageTier[]).map((id) => ({
                  id,
                  label: tr(PACKAGE_DEFAULT_RATES_2026[id].labelVi, PACKAGE_DEFAULT_RATES_2026[id].labelEn),
                }))}
                onChange={setPkg}
              />
              <p className="text-xs text-slate-500">
                {tr(
                  `Đơn giá tham khảo 2026: ${PACKAGE_DEFAULT_RATES_2026[pkg].rangeHintVi}`,
                  `2026 reference rate: ${PACKAGE_DEFAULT_RATES_2026[pkg].rangeHintEn}`
                )}
              </p>
              <Checkbox id="hc-custom" label={tr('Nhập đơn giá theo báo giá nhà thầu', "Use my contractor's rate")} checked={useCustomRate} onChange={setUseCustomRate} />
              {useCustomRate && (
                <VnCurrencyInput id="hc-rate" label={tr('Đơn giá (VNĐ/m²)', 'Rate (VND/m²)')} value={customRate} onChange={setCustomRate} />
              )}
            </>
          }
          results={
            <ResultHero
              label={tr('Tổng chi phí dự toán', 'Total estimated budget')}
              value={formatVnd(r.totalBudgetVnd)}
              note={tr('Chi phí tham khảo — hãy so sánh với báo giá chi tiết của nhà thầu.', 'Indicative only — compare with a detailed contractor quote.')}
              stats={[
                { label: tr('Diện tích quy đổi', 'Converted area'), value: `${formatVnDecimal(r.totalConvertedAreaM2, 1, true)} m²` },
                { label: tr('Đơn giá áp dụng', 'Unit rate'), value: formatVnd(r.unitRateVnd) },
              ]}
            />
          }
        />
      </ToolCard>
      <StepBreakdownTable rows={rows} />
    </CalculatorPageLayout>
  );
}
