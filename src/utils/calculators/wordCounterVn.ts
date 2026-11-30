export interface KeywordFrequencyItem {
  term: string;
  count: number;
  densityPercent: number;
}

export interface WordCounterResult {
  wordCount: number;
  charWithSpaces: number;
  charWithoutSpaces: number;
  sentenceCount: number;
  paragraphCount: number;
  readingTimeMinutes: number;
  readingTimeSeconds: number;
  speakingTimeMinutes: number;
  topKeywords: KeywordFrequencyItem[];
  topBigrams: KeywordFrequencyItem[];
}

const VIETNAMESE_COMMON_STOPWORDS = new Set([
  'và',
  'của',
  'là',
  'các',
  'cho',
  'trong',
  'với',
  'được',
  'có',
  'không',
  'này',
  'một',
  'những',
  'để',
  'khi',
  'từ',
  'tại',
  'theo',
  'đã',
  'đang',
  'sẽ',
  'hay',
  'hoặc',
  'như',
  'về',
  'trên',
  'dưới',
  'ra',
  'vào',
  'bạn',
  'bởi',
  'thì',
  'cũng',
  'rất',
  'the',
  'and',
  'for',
  'that',
  'with',
  'from',
  'this',
  'are',
  'was',
]);

export function analyzeVietnameseText(
  rawText: string,
  options: { excludeStopwords?: boolean } = {}
): WordCounterResult {
  const { excludeStopwords = true } = options;
  const charWithSpaces = rawText.length;
  const charWithoutSpaces = rawText.replace(/\s/g, '').length;

  const trimmed = rawText.trim();
  if (!trimmed) {
    return {
      wordCount: 0,
      charWithSpaces,
      charWithoutSpaces,
      sentenceCount: 0,
      paragraphCount: 0,
      readingTimeMinutes: 0,
      readingTimeSeconds: 0,
      speakingTimeMinutes: 0,
      topKeywords: [],
      topBigrams: [],
    };
  }

  // Extract Unicode word tokens (supports Vietnamese accented letters + digits)
  const rawTokens = trimmed.match(/[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu) ?? [];
  const wordCount = rawTokens.length;

  // Sentences split by ., !, ?, …, or newline breaks
  const sentenceCount = trimmed
    .split(/(?:[.!?…]+|\n+)+/)
    .map((s) => s.trim())
    .filter((s) => /[\p{L}\p{N}]/u.test(s)).length;

  // Paragraphs separated by one or more newlines
  const paragraphCount = trimmed
    .replace(/\r\n/g, '\n')
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean).length;

  // Average Vietnamese reading speed ~200 words/min, speaking ~130 words/min
  const totalReadingSeconds = Math.ceil((wordCount / 200) * 60);
  const readingTimeMinutes = Math.floor(totalReadingSeconds / 60);
  const readingTimeSeconds = totalReadingSeconds % 60;
  const speakingTimeMinutes = Number((wordCount / 130).toFixed(1));

  const normalizedTokens = rawTokens.map((t) => t.toLocaleLowerCase('vi-VN'));

  // 1-word keyword frequency
  const freqMap = new Map<string, number>();
  for (const token of normalizedTokens) {
    if (token.length < 2) continue;
    if (excludeStopwords && VIETNAMESE_COMMON_STOPWORDS.has(token)) continue;
    freqMap.set(token, (freqMap.get(token) ?? 0) + 1);
  }

  const topKeywords: KeywordFrequencyItem[] = Array.from(freqMap.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'vi'))
    .slice(0, 5)
    .map(([term, count]) => ({
      term,
      count,
      densityPercent: wordCount > 0 ? Number(((count / wordCount) * 100).toFixed(2)) : 0,
    }));

  // 2-word phrase (bigram) frequency — very natural for Vietnamese compound words (e.g. "lãi suất", "thu nhập")
  const bigramMap = new Map<string, number>();
  for (let i = 0; i < normalizedTokens.length - 1; i++) {
    const a = normalizedTokens[i];
    const b = normalizedTokens[i + 1];
    if (a.length < 2 || b.length < 2) continue;
    if (
      excludeStopwords &&
      VIETNAMESE_COMMON_STOPWORDS.has(a) &&
      VIETNAMESE_COMMON_STOPWORDS.has(b)
    ) {
      continue;
    }
    const phrase = `${a} ${b}`;
    bigramMap.set(phrase, (bigramMap.get(phrase) ?? 0) + 1);
  }

  const topBigrams: KeywordFrequencyItem[] = Array.from(bigramMap.entries())
    .filter(([, count]) => count >= 2 || bigramMap.size <= 5)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'vi'))
    .slice(0, 5)
    .map(([term, count]) => ({
      term,
      count,
      densityPercent: wordCount > 0 ? Number((((count * 2) / wordCount) * 100).toFixed(2)) : 0,
    }));

  return {
    wordCount,
    charWithSpaces,
    charWithoutSpaces,
    sentenceCount,
    paragraphCount,
    readingTimeMinutes,
    readingTimeSeconds,
    speakingTimeMinutes,
    topKeywords,
    topBigrams,
  };
}
