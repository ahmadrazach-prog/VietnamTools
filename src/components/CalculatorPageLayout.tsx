import React, { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronRight } from 'lucide-react';
import { CalculatorShareProvider } from '../context/CalculatorShareContext';
import { useLanguage } from '../context/LanguageContext';
import { getRelatedCalculators, type CalculatorMeta } from '../data/calculatorsRegistry';
import {
  UI_TRANSLATIONS,
  getLocalizedCalculatorMeta,
  getLocalizedSiloById,
} from '../i18n/translations';
import { AppLink } from '../router/RouterContext';
import { getPageHeadings } from '../seo/pageHeadings';
import { PageExtraSection } from './PageExtraSection';
import { AdSlot } from './AdSlot';
import { SocialShare } from './SocialShare';

interface CalculatorPageLayoutProps {
  meta: CalculatorMeta;
  children: React.ReactNode;
}

export function CalculatorPageLayout({ meta, children }: CalculatorPageLayoutProps) {
  const { lang } = useLanguage();
  const t = UI_TRANSLATIONS[lang];
  const localizedMeta = getLocalizedCalculatorMeta(meta.slug, lang);
  const silo = getLocalizedSiloById(localizedMeta.siloId, lang);
  const related = getRelatedCalculators(meta.slug).map((item) =>
    getLocalizedCalculatorMeta(item.slug, lang)
  );
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  // Page-specific (keyword) headings in Vietnamese; English keeps the generic UI headings.
  const pageHeadings = lang === 'vi' ? getPageHeadings(meta.slug) : undefined;
  const headingFormula = pageHeadings?.formula ?? t.sectionFormula2026;
  const headingExamples = pageHeadings?.examples ?? t.sectionWorkedExamples;
  const headingFaq = pageHeadings?.faq ?? t.sectionFaq;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Contextual Breadcrumbs */}
      <nav
        aria-label={lang === 'en' ? 'Breadcrumb' : 'Đường dẫn'}
        className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-slate-500"
      >
        <AppLink
          to="/"
          className="inline-flex min-h-[44px] sm:min-h-0 items-center py-2 sm:py-0 hover:text-slate-900 transition-colors"
        >
          {t.breadcrumbHome}
        </AppLink>
        <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
        <AppLink
          to="/"
          hash={`silo-${silo.id}`}
          className="inline-flex min-h-[44px] sm:min-h-0 items-center py-2 sm:py-0 hover:text-slate-900 transition-colors"
        >
          {silo.name}
        </AppLink>
        <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
        <span className="font-medium text-slate-800">{localizedMeta.shortTitle}</span>
      </nav>

      {/* Page Title & Unboxed Regulation Metadata */}
      <header className="mb-8 max-w-4xl">
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-[2rem] leading-tight">
          {localizedMeta.title}
        </h1>
        <p className="mt-2.5 text-sm text-slate-600 sm:text-base leading-relaxed">
          {localizedMeta.seoDescription}
        </p>
        <p className="mt-2 text-xs font-medium text-emerald-700">{localizedMeta.regulationNote}</p>
      </header>

      {/* Interactive Calculator Workspace + Breakdown + Social Share (Zero ads inside interactive controls) */}
      <CalculatorShareProvider>
        <div>{children}</div>
        <SocialShare meta={meta} />
      </CalculatorShareProvider>

      {/* Slot A: Post-Result / Below Breakdown (Zero-CLS responsive display) */}
      <AdSlot
        slotId="calc-post-result"
        format="auto"
        minHeightClassName="min-h-[100px] sm:min-h-[250px]"
        className="my-8"
      />

      {/* SEO Content Blocks + Desktop Sticky Sidebar */}
      <div className="mt-10 border-t border-slate-200 pt-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Main Editorial Column */}
          <div className="lg:col-span-8 space-y-12 min-w-0">
            {/* 1. Formula & 2026 Statutory Rules */}
            <section id="sec-formula-2026" aria-labelledby="sec-formula-2026-heading" className="scroll-mt-24">
              <h2 id="sec-formula-2026-heading" className="text-xl font-bold text-slate-900">
                {headingFormula}
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {localizedMeta.formulaPoints.map((point, index) => (
                  <div
                    key={point.label}
                    className="rounded-xl border border-slate-200 bg-white p-5"
                  >
                    <h3 className="text-sm font-bold text-slate-900">
                      {String(index + 1).padStart(2, '0')}. {point.label}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{point.detail}</p>
                  </div>
                ))}
              </div>

              {localizedMeta.legalNotes.length > 0 && (
                <div className="mt-4 rounded-xl border border-slate-200 bg-slate-100/70 p-5 space-y-2">
                  <h3 className="text-xs font-bold text-slate-800">{t.sectionPracticalNotes}</h3>
                  <ul className="space-y-1.5 text-sm leading-relaxed text-slate-700 list-disc pl-5">
                    {localizedMeta.legalNotes.map((note, idx) => (
                      <li key={idx}>{note}</li>
                    ))}
                  </ul>
                </div>
              )}
            </section>

            {/* 1b. Optional page-specific SEO section (e.g. Shopee fixed fees, QR printing) */}
            {lang === 'vi' && <PageExtraSection slug={meta.slug} />}

            {/* 2. 3 Worked Examples */}
            <section id="sec-worked-examples" aria-labelledby="sec-worked-examples-heading" className="scroll-mt-24">
              <h2 id="sec-worked-examples-heading" className="text-xl font-bold text-slate-900">
                {headingExamples}
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                {localizedMeta.workedExamples.map((example) => (
                  <article
                    key={example.title}
                    className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5"
                  >
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 leading-snug">
                        {example.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600">
                        {example.scenario}
                      </p>
                      <p className="mt-2.5 text-xs leading-relaxed text-slate-700">
                        {example.calculationSummary}
                      </p>
                    </div>

                    <div className="mt-4 border-t border-slate-100 pt-3 space-y-2.5">
                      <p className="text-xs font-semibold text-emerald-700 leading-relaxed">
                        {example.resultHighlight}
                      </p>
                      {example.relatedLink && (
                        <AppLink
                          to={example.relatedLink.slug}
                          className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-1.5 py-2 sm:py-0 text-xs font-semibold text-blue-700 hover:text-blue-800 hover:underline"
                        >
                          <span>{example.relatedLink.label}</span>
                          <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        </AppLink>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Slot B: Mid-Article (Between Worked Examples & FAQ Accordion) */}
            <AdSlot
              slotId="calc-mid-article"
              format="rectangle"
              minHeightClassName="min-h-[100px] sm:min-h-[250px]"
              className="my-8"
            />

            {/* 3. FAQ Accordion */}
            <section id="sec-faq" aria-labelledby="sec-faq-heading" className="scroll-mt-24">
              <h2 id="sec-faq-heading" className="text-xl font-bold text-slate-900">
                {headingFaq}
              </h2>
              <div className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
                {localizedMeta.faqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={faq.question}>
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="flex min-h-[52px] w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-slate-50/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600"
                      >
                        <span className="text-sm font-semibold text-slate-900">{faq.question}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-150 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 text-sm leading-relaxed text-slate-600">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Slot C: Desktop Sticky Sidebar (lg+) */}
          <aside
            aria-label={lang === 'en' ? 'Page navigation and sponsorship' : 'Mục lục và quảng cáo'}
            className="hidden lg:block lg:col-span-4 lg:sticky lg:top-24 space-y-6"
          >
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                {lang === 'en' ? 'On This Page' : 'Mục lục hướng dẫn'}
              </p>
              <nav className="mt-3 flex flex-col space-y-1.5 text-sm">
                <a
                  href="#sec-formula-2026"
                  className="rounded-md px-2.5 py-1.5 font-medium text-slate-700 hover:bg-slate-50 hover:text-emerald-700 transition-colors"
                >
                  {headingFormula}
                </a>
                <a
                  href="#sec-worked-examples"
                  className="rounded-md px-2.5 py-1.5 font-medium text-slate-700 hover:bg-slate-50 hover:text-emerald-700 transition-colors"
                >
                  {headingExamples}
                </a>
                <a
                  href="#sec-faq"
                  className="rounded-md px-2.5 py-1.5 font-medium text-slate-700 hover:bg-slate-50 hover:text-emerald-700 transition-colors"
                >
                  {headingFaq}
                </a>
                <a
                  href="#sec-related-tools"
                  className="rounded-md px-2.5 py-1.5 font-medium text-slate-700 hover:bg-slate-50 hover:text-emerald-700 transition-colors"
                >
                  {t.sectionRelatedTools}
                </a>
              </nav>
            </div>

            <AdSlot
              slotId="calc-sidebar-sticky"
              format="vertical"
              minHeightClassName="min-h-[250px]"
            />
          </aside>
        </div>

        {/* Slot D: Pre-Footer (Above Related Tools & Global Footer) */}
        <AdSlot
          slotId="calc-pre-footer"
          format="horizontal"
          minHeightClassName="min-h-[100px] sm:min-h-[90px]"
          className="my-8"
        />

        {/* 4. Related Calculators */}
        <section id="sec-related-tools" aria-labelledby="sec-related-tools-heading" className="scroll-mt-24 pt-2">
          <h2 id="sec-related-tools-heading" className="text-xl font-bold text-slate-900">
            {t.sectionRelatedTools}
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((tool) => {
              const toolSilo = getLocalizedSiloById(tool.siloId, lang);
              return (
                <AppLink
                  key={tool.slug}
                  to={tool.slug}
                  className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-emerald-300 hover:bg-emerald-50/30"
                >
                  <div>
                    <p className="text-xs text-slate-500">{toolSilo.name}</p>
                    <h3 className="mt-1 text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                      {tool.shortTitle}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 line-clamp-3">
                      {tool.cardSummary}
                    </p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-blue-700">
                    {t.openToolCta}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </AppLink>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
