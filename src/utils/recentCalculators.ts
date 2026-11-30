import { CALCULATOR_BY_SLUG, normalizePathname } from '../data/calculatorsRegistry';

export const RECENT_CALCULATORS_STORAGE_KEY = 'tinhnhanh_recent_calculators';
export const RECENT_CALCULATORS_EVENT = 'tinhnhanh:recent-updated';
export const MAX_RECENT_CALCULATORS = 3;

function sanitizeSlugs(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const valid: string[] = [];

  for (const item of raw) {
    if (typeof item !== 'string') continue;
    const normalized = normalizePathname(item);
    if (!CALCULATOR_BY_SLUG[normalized] || seen.has(normalized)) continue;
    seen.add(normalized);
    valid.push(normalized);
    if (valid.length >= MAX_RECENT_CALCULATORS) break;
  }

  return valid;
}

export function getRecentCalculatorSlugs(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(RECENT_CALCULATORS_STORAGE_KEY);
    if (!raw) return [];
    return sanitizeSlugs(JSON.parse(raw));
  } catch {
    return [];
  }
}

export function recordRecentCalculatorVisit(slug: string): string[] {
  if (typeof window === 'undefined') return [];
  const normalized = normalizePathname(slug);
  if (!CALCULATOR_BY_SLUG[normalized]) {
    return getRecentCalculatorSlugs();
  }

  const current = getRecentCalculatorSlugs();
  const updated = [normalized, ...current.filter((item) => item !== normalized)].slice(
    0,
    MAX_RECENT_CALCULATORS
  );

  try {
    window.localStorage.setItem(RECENT_CALCULATORS_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent(RECENT_CALCULATORS_EVENT, { detail: updated }));
  } catch {
    // Ignore storage quota or private browsing errors
  }

  return updated;
}

export function clearRecentCalculators(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(RECENT_CALCULATORS_STORAGE_KEY);
    window.dispatchEvent(new CustomEvent(RECENT_CALCULATORS_EVENT, { detail: [] }));
  } catch {
    // Ignore storage errors
  }
}
