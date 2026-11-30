import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy, RotateCcw, Sparkles } from 'lucide-react';
import { useCalculatorShare } from '../context/CalculatorShareContext';
import { useLanguage } from '../context/LanguageContext';
import { UI_TRANSLATIONS } from '../i18n/translations';

interface CalculatorToolbarProps {
  onLoadSample: () => void;
  onReset: () => void;
  getCopyText: () => string;
  sampleLabel?: string;
}

export function CalculatorToolbar({
  onLoadSample,
  onReset,
  getCopyText,
  sampleLabel,
}: CalculatorToolbarProps) {
  const { lang } = useLanguage();
  const t = UI_TRANSLATIONS[lang];
  const shareContext = useCalculatorShare();
  const getCopyTextRef = useRef(getCopyText);
  getCopyTextRef.current = getCopyText;

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!shareContext) return;
    return shareContext.registerResultGetter(() => getCopyTextRef.current());
  }, [shareContext]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => {
      setToastMessage(null);
      setCopied(false);
    }, 2400);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleCopy = async () => {
    const text = getCopyText();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setToastMessage(t.toolbarToastCopied);
    } catch {
      setToastMessage(t.toolbarToastCopyFail);
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-5 sm:pb-4">
      <div className="flex flex-wrap items-center gap-2.5 sm:gap-2">
        <button
          type="button"
          onClick={() => {
            onLoadSample();
            setToastMessage(t.toolbarToastSample);
          }}
          className="inline-flex min-h-[44px] min-w-[44px] sm:min-h-[38px] items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 sm:px-3.5 sm:py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap shrink-0"
        >
          <Sparkles className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
          <span>{sampleLabel ?? t.toolbarSampleData}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            onReset();
            setToastMessage(t.toolbarToastReset);
          }}
          className="inline-flex min-h-[44px] min-w-[44px] sm:min-h-[38px] items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 sm:px-3.5 sm:py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap shrink-0"
        >
          <RotateCcw className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
          <span>{t.toolbarReset}</span>
        </button>
      </div>

      <div className="flex items-center gap-3">
        {toastMessage && (
          <span
            role="status"
            aria-live="polite"
            className="text-xs font-medium text-emerald-700"
          >
            {toastMessage}
          </span>
        )}
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-[44px] min-w-[44px] sm:min-h-[38px] items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2.5 sm:py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-1 whitespace-nowrap shrink-0"
        >
          {copied ? (
            <Check className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
          ) : (
            <Copy className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
          )}
          <span>{copied ? t.toolbarCopied : t.toolbarCopyResult}</span>
        </button>
      </div>
    </div>
  );
}
