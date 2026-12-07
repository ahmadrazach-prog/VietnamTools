import { CALCULATORS_PART_1 } from './calculatorsMetaPart1';
import { CALCULATORS_PART_2 } from './calculatorsMetaPart2';
import { CALCULATORS_PART_3 } from './calculatorsMetaPart3';
import { CALCULATORS_PART_4 } from './calculatorsMetaPart4';
import { HOME_META, SILOS, type CalculatorMeta, type SiloId } from './silos';
import { SITE_URL } from '../config/siteConfig';
import { buildResolvedRouteSeo } from '../seo/seoConfig';

export { HOME_META, SILOS };
export type { CalculatorMeta, SiloId };

export const SITE_DOMAIN = SITE_URL;

const ACTIVE_PART_4_SLUGS = new Set<string>([
  '/tao-ma-qr-ngan-hang/',
  '/chuyen-chu-thuong-sang-chu-hoa/',
  '/dem-so-tu-online/',
  '/tinh-tuoi-online/',
  '/tinh-so-ngay-giua-hai-ngay/',
  '/tinh-cong-suat-dieu-hoa/',
  '/tinh-chi-phi-xay-nha/',
  '/tao-mat-khau-ngau-nhien/',
]);

export const ALL_CALCULATORS: CalculatorMeta[] = [
  ...CALCULATORS_PART_1,
  ...CALCULATORS_PART_2,
  ...CALCULATORS_PART_3,
  ...CALCULATORS_PART_4.filter((item) => ACTIVE_PART_4_SLUGS.has(item.slug)),
];

export const CALCULATOR_BY_SLUG: Record<string, CalculatorMeta> = Object.fromEntries(
  ALL_CALCULATORS.map((item) => [item.slug, item])
);

export const TRUST_ROUTES: string[] = [
  '/gioi-thieu/',
  '/chinh-sach-bao-mat/',
  '/dieu-khoan-su-dung/',
  '/lien-he/',
];

export const ALL_ROUTES: string[] = [
  '/',
  ...ALL_CALCULATORS.map((c) => c.slug),
  ...TRUST_ROUTES,
];

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.split('?')[0].split('#')[0].trim();
  if (!cleaned || cleaned === '/') return '/';
  const withLeading = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

export function getCalculatorByPathname(pathname: string): CalculatorMeta | undefined {
  return CALCULATOR_BY_SLUG[normalizePathname(pathname)];
}

export function getRelatedCalculators(slug: string): CalculatorMeta[] {
  const current = CALCULATOR_BY_SLUG[normalizePathname(slug)];
  if (!current) return ALL_CALCULATORS.slice(0, 4);
  return current.relatedSlugs
    .map((s) => CALCULATOR_BY_SLUG[s])
    .filter((item): item is CalculatorMeta => Boolean(item));
}

export function getSiloById(id: SiloId) {
  return SILOS.find((s) => s.id === id) ?? SILOS[0];
}

export function buildRouteSeoData(
  pathname: string,
  baseUrl: string = SITE_URL,
  lang: 'vi' | 'en' = 'vi'
) {
  const itemListEntries = ALL_CALCULATORS.map((calc) => ({
    name: calc.title,
    path: calc.slug,
  }));
  const resolved = buildResolvedRouteSeo(pathname, baseUrl, lang, itemListEntries);
  return {
    title: resolved.title,
    description: resolved.description,
    keywordsContent: resolved.keywordsContent,
    canonicalUrl: resolved.canonicalUrl,
    ogType: resolved.ogType,
    jsonLdSchemas: resolved.jsonLdSchemas,
  };
}
