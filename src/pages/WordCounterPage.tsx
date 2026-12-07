import React, { useMemo, useState } from 'react';
import { CalculatorPageLayout } from '../components/CalculatorPageLayout';
import { CalculatorToolbar } from '../components/CalculatorToolbar';
import { StepBreakdownTable, type BreakdownRow } from '../components/StepBreakdownTable';
import { Checkbox, ResultHero, TextArea, ToolCard, ToolGrid } from '../components/ToolFields';
import { useLanguage } from '../context/LanguageContext';
import { CALCULATOR_BY_SLUG } from '../data/calculatorsRegistry';
import { analyzeVietnameseText } from '../utils/calculators/wordCounterVn';
import { formatVnInteger, formatVnPercent } from '../utils/vnFormat';

const DEFAULT_TEXT =
  'Lãi suất tiết kiệm năm 2026 có nhiều thay đổi. Người gửi tiền nên so sánh lãi suất giữa các ngân hàng trước khi gửi.\n\nCông cụ đếm số từ giúp bạn kiểm tra độ dài bài viết, thời gian đọc và mật độ từ khóa.';

export function WordCounterPage() {
  const meta = CALCULATOR_BY_SLUG['/dem-so-tu-online/'];
  const { tr } = useLanguage();
  const [text, setText] = useState<string>(DEFAULT_TEXT);
  const [excludeStopwords, setExcludeStopwords] = useState<boolean>(true);

  const result = useMemo(() => analyzeVietnameseText(text, { excludeStopwords }), [text, excludeStopwords]);

  const readingTime =
    result.readingTimeMinutes > 0
      ? tr(
          `${result.readingTimeMinutes} phút ${result.readingTimeSeconds} giây`,
          `${result.readingTimeMinutes} min ${result.readingTimeSeconds} s`
        )
      : tr(`${result.readingTimeSeconds} giây`, `${result.readingTimeSeconds} s`);

  const keywordRows: BreakdownRow[] = [
    ...result.topKeywords.map((k, i) => ({
      step: String(i + 1).padStart(2, '0'),
      label: k.term,
      formula: tr(`${k.count} lần xuất hiện`, `${k.count} occurrences`),
      value: formatVnPercent(k.densityPercent, 2),
    })),
    ...result.topBigrams.map((k, i) => ({
      step: `C${i + 1}`,
      label: k.term,
      formula: tr(`Cụm 2 từ · ${k.count} lần`, `2-word phrase · ${k.count} times`),
      value: formatVnPercent(k.densityPercent, 2),
      emphasis: 'subtle' as const,
    })),
  ];

  const getCopyText = () =>
    [
      tr('KẾT QUẢ ĐẾM SỐ TỪ (Tính Nhanh VN)', 'WORD COUNT RESULT (Tính Nhanh VN)'),
      `- ${tr('Số từ', 'Words')}: ${formatVnInteger(result.wordCount)}`,
      `- ${tr('Ký tự (có khoảng trắng)', 'Characters (with spaces)')}: ${formatVnInteger(result.charWithSpaces)}`,
      `- ${tr('Ký tự (không khoảng trắng)', 'Characters (no spaces)')}: ${formatVnInteger(result.charWithoutSpaces)}`,
      `- ${tr('Số câu', 'Sentences')}: ${formatVnInteger(result.sentenceCount)} · ${tr('Số đoạn', 'Paragraphs')}: ${formatVnInteger(result.paragraphCount)}`,
      `- ${tr('Thời gian đọc', 'Reading time')}: ${readingTime}`,
    ].join('\n');

  return (
    <CalculatorPageLayout meta={meta}>
      <ToolCard>
        <CalculatorToolbar
          onLoadSample={() => setText(DEFAULT_TEXT)}
          onReset={() => setText('')}
          getCopyText={getCopyText}
        />
        <ToolGrid
          inputs={
            <>
              <TextArea
                id="wc-input"
                label={tr('Dán văn bản cần đếm', 'Paste your text')}
                value={text}
                onChange={setText}
                rows={12}
                placeholder={tr('Dán bài viết, tiểu luận, mô tả sản phẩm…', 'Paste an article, essay, product description…')}
              />
              <Checkbox
                id="wc-stop"
                label={tr('Bỏ qua từ phổ biến (và, của, là…) khi tính mật độ từ khóa', 'Ignore common words when ranking keywords')}
                checked={excludeStopwords}
                onChange={setExcludeStopwords}
              />
            </>
          }
          results={
            <ResultHero
              label={tr('Tổng số từ', 'Total words')}
              value={formatVnInteger(result.wordCount)}
              note={tr(`Thời gian đọc ước tính: ${readingTime}`, `Estimated reading time: ${readingTime}`)}
              stats={[
                { label: tr('Ký tự (có khoảng trắng)', 'Chars (with spaces)'), value: formatVnInteger(result.charWithSpaces) },
                { label: tr('Ký tự (không khoảng trắng)', 'Chars (no spaces)'), value: formatVnInteger(result.charWithoutSpaces) },
                { label: tr('Số câu', 'Sentences'), value: formatVnInteger(result.sentenceCount) },
                { label: tr('Số đoạn văn', 'Paragraphs'), value: formatVnInteger(result.paragraphCount) },
                { label: tr('Thời gian nói (phút)', 'Speaking time (min)'), value: String(result.speakingTimeMinutes).replace('.', ',') },
              ]}
            />
          }
        />
      </ToolCard>
      {keywordRows.length > 0 && (
        <StepBreakdownTable
          title={tr('Từ khóa xuất hiện nhiều nhất', 'Top keywords')}
          subtitle={tr('Mật độ = số lần xuất hiện / tổng số từ', 'Density = occurrences / total words')}
          rows={keywordRows}
        />
      )}
    </CalculatorPageLayout>
  );
}
