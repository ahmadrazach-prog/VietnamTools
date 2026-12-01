/**
 * Central production domain & brand configuration.
 *
 * Brand Preservation:
 * - Primary Vietnamese brand name strictly remains "Tính Nhanh VN".
 * - Production domain is bound to https://swiftcalcvn.com/ (no trailing slash on SITE_URL).
 */
export const SITE_URL = 'https://swiftcalcvn.com';
export const SITE_URL_WITH_SLASH = `${SITE_URL}/`;
export const BRAND_NAME = 'Tính Nhanh VN';
export const BRAND_EN_SUBTITLE = 'Tính Nhanh VN (SwiftCalc VN)';
export const DOMAIN_NAME = 'swiftcalcvn.com';
export const CONTACT_EMAIL = 'ar.acit@yahoo.com';
export const CEO_NAME = 'Ahmad Raza';

/**
 * Joins SITE_URL (or custom baseUrl) with a trailing-slash route path.
 * Always produces canonical URLs like:
 * - https://swiftcalcvn.com/
 * - https://swiftcalcvn.com/tinh-luong-gross-sang-net/
 */
export function buildSiteUrl(pathname: string, baseUrl: string = SITE_URL): string {
  const cleanBase = baseUrl.trim().replace(/\/+$/, '') || SITE_URL;
  const cleaned = (pathname || '/').split('?')[0].split('#')[0].trim();
  if (!cleaned || cleaned === '/') {
    return `${cleanBase}/`;
  }
  const withLeading = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
  const withTrailing = withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
  return `${cleanBase}${withTrailing}`;
}
