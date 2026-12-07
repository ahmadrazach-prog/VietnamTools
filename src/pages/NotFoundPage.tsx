import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ALL_CALCULATORS } from '../data/calculatorsRegistry';
import { AppLink } from '../router/RouterContext';

/**
 * Shown for any URL that is not a real page.
 * The server must return HTTP 404 with dist/404.html (see deploy/nginx-swiftcalcvn.conf),
 * so Google does not index unknown URLs as copies of the homepage (soft 404).
 */
export function NotFoundPage() {
  const { tr } = useLanguage();
  const popular = ALL_CALCULATORS.slice(0, 12);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="text-sm font-semibold uppercase tracking-wide text-emerald-600">404</p>
      <h1 className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-slate-100">
        {tr('Không tìm thấy trang', 'Page not found')}
      </h1>
      <p className="mt-3 text-slate-600 dark:text-slate-300">
        {tr(
          'Trang bạn tìm không tồn tại hoặc đã được chuyển. Hãy quay về trang chủ hoặc chọn một công cụ tính phổ biến bên dưới.',
          'The page you are looking for does not exist or has moved. Go back to the homepage or pick a popular calculator below.'
        )}
      </p>
      <AppLink
        to="/"
        className="mt-6 inline-block rounded-lg bg-emerald-600 px-5 py-2.5 font-semibold text-white hover:bg-emerald-700"
      >
        {tr('Về trang chủ', 'Back to homepage')}
      </AppLink>
      <h2 className="mt-10 text-lg font-bold text-slate-900 dark:text-slate-100">
        {tr('Công cụ tính phổ biến', 'Popular calculators')}
      </h2>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {popular.map((calc) => (
          <li key={calc.slug}>
            <AppLink
              to={calc.slug}
              className="block rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-800 hover:border-emerald-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              {calc.shortTitle || calc.title}
            </AppLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
