import { ALL_CALCULATORS, type CalculatorMeta } from '../data/calculatorsRegistry';

/**
 * Strips Vietnamese diacritics and lowercases text for accent-insensitive search.
 */
export function normalizeSearchText(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
}

const VI_BASE_BY_SLUG: Record<string, CalculatorMeta> = Object.fromEntries(
  ALL_CALCULATORS.map((calc) => [calc.slug, calc])
);

/**
 * Matches and ranks calculators across localized fields and Vietnamese source keywords.
 * Supports multi-word queries and accent-insensitive Vietnamese or English lookup.
 */
export function searchCalculators(
  query: string,
  localizedCalcs: CalculatorMeta[]
): CalculatorMeta[] {
  const normalizedQuery = normalizeSearchText(query.trim());
  if (!normalizedQuery) return localizedCalcs;

  const tokens = normalizedQuery.split(/\s+/).filter(Boolean);

  const scored: { calc: CalculatorMeta; score: number }[] = [];

  for (const calc of localizedCalcs) {
    const viBase = VI_BASE_BY_SLUG[calc.slug];

    const shortTitleNorm = normalizeSearchText(calc.shortTitle);
    const titleNorm = normalizeSearchText(calc.title);
    const viTitleNorm = viBase ? normalizeSearchText(`${viBase.shortTitle} ${viBase.title}`) : '';
    const keywordsNorm = normalizeSearchText(
      `${calc.keywords.join(' ')} ${viBase ? viBase.keywords.join(' ') : ''}`
    );
    const summaryNorm = normalizeSearchText(`${calc.cardSummary} ${calc.regulationNote}`);
    const fullHaystack = `${shortTitleNorm} ${titleNorm} ${viTitleNorm} ${keywordsNorm} ${summaryNorm}`;

    const matchesAllTokens = tokens.every((token) => fullHaystack.includes(token));
    if (!matchesAllTokens) continue;

    let score = 0;
    if (shortTitleNorm.startsWith(normalizedQuery)) score += 100;
    else if (shortTitleNorm.includes(normalizedQuery)) score += 75;
    if (titleNorm.includes(normalizedQuery) || viTitleNorm.includes(normalizedQuery)) score += 50;
    if (keywordsNorm.includes(normalizedQuery)) score += 30;

    for (const token of tokens) {
      if (shortTitleNorm.includes(token)) score += 15;
      else if (titleNorm.includes(token) || viTitleNorm.includes(token)) score += 10;
      else if (keywordsNorm.includes(token)) score += 6;
      else score += 2;
    }

    scored.push({ calc, score });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.map((entry) => entry.calc);
}
