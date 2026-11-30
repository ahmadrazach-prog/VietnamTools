import { CALCULATORS_PART_1 } from './calculatorsMetaPart1';
import { CALCULATORS_PART_2 } from './calculatorsMetaPart2';
import { CALCULATORS_PART_3 } from './calculatorsMetaPart3';
import { CALCULATORS_PART_4 } from './calculatorsMetaPart4';
import { HOME_META, SILOS, type CalculatorMeta, type SiloId } from './silos';

export { HOME_META, SILOS };
export type { CalculatorMeta, SiloId };

export const SITE_DOMAIN = 'https://tinhnhanhvn.com';

const ACTIVE_PART_4_SLUGS = new Set<string>(['/tao-ma-qr-ngan-hang/']);

export const ALL_CALCULATORS: CalculatorMeta[] = [
  ...CALCULATORS_PART_1,
  ...CALCULATORS_PART_2,
  ...CALCULATORS_PART_3,
  ...CALCULATORS_PART_4.filter((item) => ACTIVE_PART_4_SLUGS.has(item.slug)),
];

export const CALCULATOR_BY_SLUG: Record<string, CalculatorMeta> = Object.fromEntries(
  ALL_CALCULATORS.map((item) => [item.slug, item])
);

export const ALL_ROUTES: string[] = ['/', ...ALL_CALCULATORS.map((c) => c.slug)];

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

export function buildRouteSeoData(pathname: string, baseUrl: string) {
  const normalized = normalizePathname(pathname);
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const canonicalUrl = normalized === '/' ? `${cleanBase}/` : `${cleanBase}${normalized}`;
  const calc = CALCULATOR_BY_SLUG[normalized];

  if (!calc) {
    const webAppSchema = {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'Tính Nhanh VN',
      url: canonicalUrl,
      inLanguage: 'vi',
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'All',
      description: HOME_META.seoDescription,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'VND',
      },
    };

    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: HOME_META.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer,
        },
      })),
    };

    return {
      title: HOME_META.seoTitle,
      description: HOME_META.seoDescription,
      canonicalUrl,
      jsonLdSchemas: [webAppSchema, faqSchema],
    };
  }

  const appCategory =
    calc.siloId === 'doi-song-hoc-tap' || calc.siloId === 'van-phong-tien-ich-so'
      ? 'UtilitiesApplication'
      : 'FinanceApplication';

  const webAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: calc.title,
    url: canonicalUrl,
    inLanguage: 'vi',
    applicationCategory: appCategory,
    operatingSystem: 'All',
    description: calc.seoDescription,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'VND',
    },
    provider: {
      '@type': 'Organization',
      name: 'Tính Nhanh VN',
      url: `${cleanBase}/`,
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: calc.faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };

  return {
    title: calc.seoTitle,
    description: calc.seoDescription,
    canonicalUrl,
    jsonLdSchemas: [webAppSchema, faqSchema],
  };
}
