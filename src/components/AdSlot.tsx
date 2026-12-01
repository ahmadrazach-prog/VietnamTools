import React, { useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';

export type AdSlotFormat = 'auto' | 'rectangle' | 'horizontal' | 'vertical';

export interface AdSlotProps {
  /** AdSense data-ad-slot identifier or semantic placement key */
  slotId: string;
  /** Responsive format hint passed to AdSense */
  format?: AdSlotFormat;
  /** Explicit min-height classes to guarantee CLS = 0 before/after ad fill */
  minHeightClassName?: string;
  /** Optional custom disclosure label (defaults to "Quảng cáo" / "Advertisement") */
  label?: string;
  /** Optional wrapper classes (e.g. "my-8") */
  className?: string;
}

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

const ADSENSE_CLIENT_PATTERN = /^ca-pub-\d{10,20}$/i;

/**
 * Resolves a validated Google AdSense Publisher ID from Vite / Node env.
 * Returns null when unset or placeholder so local/preview builds stay clean.
 */
export function getAdSenseClientId(): string | null {
  let raw = '';

  if (typeof import.meta !== 'undefined' && import.meta.env?.VITE_ADSENSE_CLIENT) {
    raw = String(import.meta.env.VITE_ADSENSE_CLIENT).trim();
  } else if (typeof process !== 'undefined' && process.env?.VITE_ADSENSE_CLIENT) {
    raw = String(process.env.VITE_ADSENSE_CLIENT).trim();
  }

  if (!raw || !ADSENSE_CLIENT_PATTERN.test(raw)) {
    return null;
  }

  return raw;
}

/**
 * Policy-compliant, zero-CLS, SSR-safe Google AdSense display container.
 * - Reserves explicit min-height so ad fill never shifts layout (CLS = 0).
 * - Guards adsbygoogle.push({}) with a ref and data-adsbygoogle-status check
 *   so React StrictMode and re-renders never double-push the same <ins> tag.
 * - Falls back to a clean, subtle reserved container when VITE_ADSENSE_CLIENT is unset.
 */
export function AdSlot({
  slotId,
  format = 'auto',
  minHeightClassName = 'min-h-[100px] sm:min-h-[250px]',
  label,
  className = '',
}: AdSlotProps) {
  const { lang } = useLanguage();
  const insRef = useRef<HTMLModElement | null>(null);
  const pushedRef = useRef(false);

  const clientId = getAdSenseClientId();
  const displayLabel = label ?? (lang === 'en' ? 'Advertisement' : 'Quảng cáo');

  useEffect(() => {
    if (!clientId || typeof window === 'undefined') return;
    if (pushedRef.current) return;

    const insEl = insRef.current;
    if (!insEl) return;

    // Prevent duplicate push when StrictMode remounts or AdSense already initialized this element
    if (insEl.getAttribute('data-adsbygoogle-status')) {
      pushedRef.current = true;
      return;
    }

    pushedRef.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Silently ignore adblock / script load failures so calculator UX is never disrupted
    }
  }, [clientId, slotId]);

  return (
    <aside
      aria-label={displayLabel}
      data-ad-placement={slotId}
      className={`w-full ${className}`.trim()}
    >
      <div className="mb-1.5 flex items-center justify-center">
        <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400 dark:text-slate-500">
          {displayLabel}
        </span>
      </div>

      <div
        className={`relative flex w-full items-center justify-center overflow-hidden rounded-xl border border-slate-200/80 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/50 ${minHeightClassName}`}
      >
        {clientId ? (
          <ins
            ref={insRef}
            className="adsbygoogle block w-full"
            data-ad-client={clientId}
            data-ad-slot={slotId}
            data-ad-format={format}
            data-full-width-responsive="true"
          />
        ) : (
          <div className="flex flex-col items-center justify-center px-4 py-6 text-center select-none">
            <span className="text-xs font-medium text-slate-400 dark:text-slate-500">
              {displayLabel}
            </span>
          </div>
        )}
      </div>
    </aside>
  );
}
