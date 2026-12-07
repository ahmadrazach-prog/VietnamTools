import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { BRAND_NAME, SITE_URL } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { ALL_ROUTES, buildRouteSeoData, normalizePathname } from '../data/calculatorsRegistry';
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
    const seo = buildRouteSeoData(pathname, SITE_URL, lang);

    document.documentElement.lang = lang;
    document.title = seo.title;

    const upsertMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
      let el = document.head.querySelector(selector) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.content = content;
    };

    // Unknown URLs render the 404 page: keep them out of Google's index.
    const isKnownRoute = ALL_ROUTES.includes(pathname);
    const robotsMeta = document.head.querySelector('meta[name="robots"]');
    if (isKnownRoute) {
      robotsMeta?.remove();
    } else {
      upsertMeta('meta[name="robots"]', 'name', 'robots', 'noindex, follow');
      document.title = lang === 'en' ? 'Page not found (404) | Tính Nhanh VN' : 'Không tìm thấy trang (404) | Tính Nhanh VN';
    }

    upsertMeta('meta[name="description"]', 'name', 'description', seo.description);
    if (seo.keywordsContent) {
      upsertMeta('meta[name="keywords"]', 'name', 'keywords', seo.keywordsContent);
    }
    upsertMeta('meta[property="og:site_name"]', 'property', 'og:site_name', BRAND_NAME);
    upsertMeta(
      'meta[property="og:locale"]',
      'property',
      'og:locale',
      lang === 'en' ? 'en_US' : 'vi_VN'
    );
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', seo.ogType);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', seo.title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', seo.description);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', seo.canonicalUrl);
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', seo.title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', seo.description);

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
