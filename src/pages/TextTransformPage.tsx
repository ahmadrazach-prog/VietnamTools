import React, { useMemo, useState } from 'react';
import { CalculatorPageLayout } from '../components/CalculatorPageLayout';
import { CalculatorToolbar } from '../components/CalculatorToolbar';
import { ResultHero, Segmented, TextArea, ToolCard, ToolGrid } from '../components/ToolFields';
import { useLanguage } from '../context/LanguageContext';
import { CALCULATOR_BY_SLUG } from '../data/calculatorsRegistry';
import {
  applyTextTransform,
  getQuickTextStats,
  type TextTransformAction,
} from '../utils/calculators/textTransformVn';
import { formatVnInteger } from '../utils/vnFormat';

const DEFAULT_TEXT = 'công ty tnhh tính nhanh việt nam\nhóa đơn giá trị gia tăng tháng 12 năm 2026';

export function TextTransformPage() {
  const meta = CALCULATOR_BY_SLUG['/chuyen-chu-thuong-sang-chu-hoa/'];
  const { tr } = useLanguage();
  const [text, setText] = useState<string>(DEFAULT_TEXT);
  const [action, setAction] = useState<TextTransformAction>('uppercase');

  const output = useMemo(() => applyTextTransform(text, action), [text, action]);
  const stats = useMemo(() => getQuickTextStats(text), [text]);

  const actions: { id: TextTransformAction; label: string }[] = [
    { id: 'uppercase', label: tr('CHỮ HOA', 'UPPERCASE') },
    { id: 'lowercase', label: tr('chữ thường', 'lowercase') },
    { id: 'title_case', label: tr('Viết Hoa Đầu Từ', 'Title Case') },
    { id: 'sentence_case', label: tr('Viết hoa đầu câu', 'Sentence case') },
    { id: 'remove_diacritics', label: tr('Xóa dấu tiếng Việt', 'Remove diacritics') },
    { id: 'clean_whitespace', label: tr('Xóa khoảng trắng thừa', 'Clean whitespace') },
  ];

  return (
    <CalculatorPageLayout meta={meta}>
      <ToolCard>
        <CalculatorToolbar
          onLoadSample={() => {
            setText('Chuyển khoản tiền hàng đơn #1024 – Nguyễn Văn Đức');
            setAction('remove_diacritics');
          }}
          onReset={() => {
            setText('');
            setAction('uppercase');
          }}
          getCopyText={() => output}
        />
        <ToolGrid
          inputs={
            <>
              <TextArea
                id="tt-input"
                label={tr('Văn bản gốc', 'Original text')}
                value={text}
                onChange={setText}
                placeholder={tr('Dán hoặc gõ văn bản vào đây…', 'Paste or type your text here…')}
              />
              <Segmented label={tr('Kiểu chuyển đổi', 'Conversion')} value={action} options={actions} onChange={setAction} />
              <TextArea id="tt-output" label={tr('Kết quả (bấm Sao chép ở trên)', 'Result (use Copy above)')} value={output} readOnly />
            </>
          }
          results={
            <ResultHero
              label={tr('Thống kê văn bản gốc', 'Original text stats')}
              value={`${formatVnInteger(stats.words)} ${tr('từ', 'words')}`}
              stats={[
                { label: tr('Ký tự (có khoảng trắng)', 'Characters (with spaces)'), value: formatVnInteger(stats.characters) },
                { label: tr('Ký tự (không khoảng trắng)', 'Characters (no spaces)'), value: formatVnInteger(stats.charactersNoSpaces) },
                { label: tr('Số dòng', 'Lines'), value: formatVnInteger(stats.lines) },
              ]}
            />
          }
        />
      </ToolCard>
    </CalculatorPageLayout>
  );
}
