import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { buildRouteSeoData, normalizePathname } from '../data/calculatorsRegistry';
import { getLocalizedCalculatorMeta } from '../i18n/translations';
import { recordRecentCalculatorVisit } from '../utils/recentCalculators';

interface RouterContextValue {
  pathname: string;
  navigate: (to: string, hash?: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  pathname: '/',
  navigate: () => {},
});

interface RouterProviderProps {
  initialPath?: string;
  children: React.ReactNode;
}

export function RouterProvider({ initialPath, children }: RouterProviderProps) {
  const { lang } = useLanguage();
  const [pathname, setPathname] = useState<string>(() => {
    if (initialPath) return normalizePathname(initialPath);
    if (typeof window !== 'undefined') {
      return normalizePathname(window.location.pathname);
    }
    return '/';
  });

  const navigate = useCallback((to: string, hash?: string) => {
    const targetPath = normalizePathname(to);
    if (typeof window !== 'undefined') {
      const fullUrl = hash ? `${targetPath}#${hash}` : targetPath;
      if (window.location.pathname !== targetPath || (hash && window.location.hash !== `#${hash}`)) {
        window.history.pushState({}, '', fullUrl);
      }
      setPathname(targetPath);
      if (hash) {
        requestAnimationFrame(() => {
          const el = document.getElementById(hash);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      setPathname(targetPath);
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handlePopState = () => {
      setPathname(normalizePathname(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    recordRecentCalculatorVisit(pathname);
  }, [pathname]);

  // Sync document head SEO metadata & JSON-LD during SPA navigation
  useEffect(() => {
    if (typeof document === 'undefined' || typeof window === 'undefined') return;
    const origin = window.location.origin;
    const seo = buildRouteSeoData(pathname, origin);
    const localizedCalc = pathname === '/' ? null : getLocalizedCalculatorMeta(pathname, lang);
    const activeTitle =
      lang === 'en'
        ? localizedCalc
          ? localizedCalc.seoTitle
          : 'Tính Nhanh VN – Vietnam 2026 Salary, Tax, E-Commerce & Everyday Calculators'
        : seo.title;
    const activeDescription =
      lang === 'en'
        ? localizedCalc
          ? localizedCalc.seoDescription
          : '11 fast online calculators for Vietnam 2026: Gross-Net Salary, 5-Bracket PIT, Shopee & TikTok Shop Fees, Bank Loans, Compound Interest, BHXH 1-Time, EVN 5-Tier Electricity, Lunar Calendar, THPT Score, and Asia-Pacific BMI.'
        : seo.description;

    document.documentElement.lang = lang;
    document.title = activeTitle;

    const upsertMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
      let el = document.head.querySelector(selector) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.content = content;
    };

    upsertMeta('meta[name="description"]', 'name', 'description', activeDescription);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', activeTitle);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', activeDescription);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', seo.canonicalUrl);
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', activeTitle);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', activeDescription);

    let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = seo.canonicalUrl;

    // Replace runtime JSON-LD scripts cleanly
    document.head
      .querySelectorAll('script[type="application/ld+json"][data-tinhnhanh-ld="true"]')
      .forEach((node) => node.remove());

    seo.jsonLdSchemas.forEach((schema) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-tinhnhanh-ld', 'true');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });
  }, [pathname, lang]);

  return (
    <RouterContext.Provider value={{ pathname, navigate }}>{children}</RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

interface AppLinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string;
  hash?: string;
}

export function AppLink({ to, hash, onClick, children, ...rest }: AppLinkProps) {
  const { navigate } = useRouter();
  const normalized = normalizePathname(to);
  const href = hash ? `${normalized}#${hash}` : normalized;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    navigate(normalized, hash);
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
