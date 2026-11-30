import React, { useEffect, useState } from 'react';
import { Check, Link2, Share2 } from 'lucide-react';
import { useCalculatorShare } from '../context/CalculatorShareContext';
import { useLanguage } from '../context/LanguageContext';
import { SITE_DOMAIN, type CalculatorMeta } from '../data/calculatorsRegistry';
import { UI_TRANSLATIONS, getLocalizedCalculatorMeta } from '../i18n/translations';

interface SocialShareProps {
  meta: CalculatorMeta;
}

function ZaloIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.03 2 11c0 2.75 1.38 5.21 3.55 6.86-.14 1.15-.6 2.38-1.32 3.31-.15.2-.01.48.24.48 1.72 0 3.43-.52 4.74-1.35.89.25 1.82.38 2.79.38 5.52 0 10-4.03 10-9S17.52 2 12 2Zm-3.6 12.2H5.65c-.38 0-.58-.45-.33-.74l2.74-3.22H5.8c-.33 0-.6-.27-.6-.6s.27-.6.6-.6h3.56c.38 0 .58.44.33.73L6.94 13h1.46c.33 0 .6.27.6.6s-.27.6-.6.6Zm3.49 0c-.3 0-.55-.25-.55-.55v-.22a1.7 1.7 0 0 1-1.26.55c-1.08 0-1.92-.88-1.92-2.01 0-1.14.84-2.02 1.92-2.02.5 0 .95.2 1.26.55v-.2c0-.3.25-.55.55-.55s.55.25.55.55v3.35c0 .3-.25.55-.55.55Zm2.03-.55c0 .3-.25.55-.55.55s-.55-.25-.55-.55V8.65c0-.3.25-.55.55-.55s.55.25.55.55v5Zm2.72.55c-1.15 0-2.05-.87-2.05-2.02 0-1.14.9-2.01 2.05-2.01s2.05.87 2.05 2.01c0 1.15-.9 2.02-2.05 2.02Zm-6.4-2.97c-.49 0-.87.39-.87.95 0 .55.38.94.87.94s.88-.39.88-.94c0-.56-.39-.95-.88-.95Zm6.4 0c-.51 0-.91.39-.91.95 0 .55.4.94.91.94s.91-.39.91-.94c0-.56-.4-.95-.91-.95Z" />
    </svg>
  );
}

function FacebookIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 21v-8.2h2.76l.41-3.2H13.5V7.55c0-.93.26-1.56 1.59-1.56h1.7V3.13c-.29-.04-1.3-.13-2.48-.13-2.45 0-4.13 1.5-4.13 4.25v2.35H7.4v3.2h2.78V21h3.32Z" />
    </svg>
  );
}

function ThreadsIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.43 11.15a5.5 5.5 0 0 0-.47-.22c-.22-2.55-1.58-4.01-3.99-4.03h-.05c-1.44 0-2.64.61-3.39 1.74l1.46 1c.5-.76 1.24-.97 1.93-.97h.03c.96.01 1.69.29 2.11.83.31.39.52.92.62 1.6a8.97 8.97 0 0 0-2.34-.22c-2.36.14-3.88 1.52-3.78 3.44.05.97.54 1.81 1.37 2.36.71.47 1.63.7 2.59.65 1.27-.07 2.27-.56 2.96-1.45.52-.67.85-1.53 1-2.6.6.36 1.04.84 1.29 1.41.41.94.44 2.49-.74 3.67-1.08 1.08-2.38 1.55-4.35 1.56-2.19-.02-3.84-.72-4.91-2.09-1.01-1.29-1.53-3.13-1.55-5.47.02-2.34.54-4.18 1.55-5.47 1.07-1.37 2.72-2.07 4.91-2.09 2.21.02 3.88.72 4.99 2.1.54.67.95 1.52 1.22 2.52l1.73-.46c-.33-1.24-.84-2.3-1.53-3.15C17.46 3.92 15.32 3.02 12.64 3h-.01c-2.69.02-4.81.92-6.29 2.68C4.99 7.29 4.3 9.54 4.28 12.35v.01c.02 2.81.71 5.06 2.06 6.67 1.48 1.76 3.6 2.66 6.29 2.68h.01c2.42-.02 4.14-.65 5.56-2.06 1.82-1.82 1.77-4.1 1.17-5.5-.44-1.02-1.26-1.84-2.44-2.35Zm-4.01 4.44c-1.06.06-2.16-.42-2.21-1.42-.04-.75.53-1.59 2.25-1.69.2-.01.4-.02.59-.02.63 0 1.21.06 1.74.18-.2 2.46-1.33 2.89-2.37 2.95Z" />
    </svg>
  );
}

export function SocialShare({ meta }: SocialShareProps) {
  const { lang } = useLanguage();
  const t = UI_TRANSLATIONS[lang];
  const localizedMeta = getLocalizedCalculatorMeta(meta.slug, lang);
  const shareContext = useCalculatorShare();

  const [shareUrl, setShareUrl] = useState<string>(`${SITE_DOMAIN}${meta.slug}`);
  const [canWebShare, setCanWebShare] = useState<boolean>(false);
  const [copiedUrl, setCopiedUrl] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setShareUrl(window.location.href);
    }
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      setCanWebShare(true);
    }
  }, [meta.slug]);

  useEffect(() => {
    if (!statusMessage) return;
    const timer = window.setTimeout(() => {
      setStatusMessage(null);
      setCopiedUrl(false);
    }, 2600);
    return () => window.clearTimeout(timer);
  }, [statusMessage]);

  const buildSharePayload = () => {
    const currentUrl =
      typeof window !== 'undefined' ? window.location.href : `${SITE_DOMAIN}${meta.slug}`;
    const liveSummary = shareContext?.getLatestResultText();
    const compactSummary = liveSummary
      ? liveSummary
          .split('\n')
          .slice(0, 4)
          .join(' | ')
      : `${localizedMeta.title} — ${localizedMeta.cardSummary}`;

    return {
      title: localizedMeta.title,
      text: compactSummary,
      url: currentUrl,
    };
  };

  const copyToClipboard = async (text: string) => {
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
  };

  const handleCopyUrl = async () => {
    const { url } = buildSharePayload();
    try {
      await copyToClipboard(url);
      setCopiedUrl(true);
      setStatusMessage(t.shareToastUrlCopied);
    } catch {
      setStatusMessage(t.toolbarToastCopyFail);
    }
  };

  const handleWebShare = async () => {
    const payload = buildSharePayload();
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: payload.title,
          text: payload.text,
          url: payload.url,
        });
        setStatusMessage(t.shareToastShared);
        return;
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') {
          return;
        }
      }
    }
    await handleCopyUrl();
  };

  const handlePlatformWebShare = async (
    event: React.MouseEvent<HTMLAnchorElement>,
    preferWebShare: boolean
  ) => {
    if (!preferWebShare || !canWebShare) return;
    event.preventDefault();
    await handleWebShare();
  };

  const fallbackText = `${localizedMeta.title} — ${localizedMeta.cardSummary}`;
  const facebookHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(fallbackText)}`;
  const threadsHref = `https://www.threads.net/intent/post?text=${encodeURIComponent(`${fallbackText}\n${shareUrl}`)}`;
  const zaloHref = `https://zalo.me/share?url=${encodeURIComponent(shareUrl)}`;

  return (
    <section
      aria-labelledby="social-share-heading"
      className="mt-6 rounded-xl border border-slate-200 bg-white p-5"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h2 id="social-share-heading" className="text-sm font-bold text-slate-900">
            {t.shareHeading}
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">{t.shareSubtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 sm:gap-2">
          {/* Copy Result URL */}
          <button
            type="button"
            onClick={handleCopyUrl}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 sm:px-3.5 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-800 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap shrink-0"
          >
            {copiedUrl ? (
              <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
            ) : (
              <Link2 className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{copiedUrl ? t.shareUrlCopiedBtn : t.shareCopyUrlBtn}</span>
          </button>

          {/* Native Web Share API button when available */}
          {canWebShare && (
            <button
              type="button"
              onClick={handleWebShare}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-1 whitespace-nowrap shrink-0"
            >
              <Share2 className="h-4 w-4" aria-hidden="true" />
              <span>{t.shareNativeBtn}</span>
            </button>
          )}

          {/* Zalo */}
          <a
            href={zaloHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => handlePlatformWebShare(e, true)}
            aria-label={t.shareZaloLabel}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-4 sm:px-3.5 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap shrink-0"
          >
            <ZaloIcon className="h-4 w-4 text-[#0068FF] dark:text-sky-400" />
            <span>Zalo</span>
          </a>

          {/* Facebook */}
          <a
            href={facebookHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => handlePlatformWebShare(e, canWebShare)}
            aria-label={t.shareFacebookLabel}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-4 sm:px-3.5 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap shrink-0"
          >
            <FacebookIcon className="h-4 w-4 text-[#1877F2] dark:text-blue-400" />
            <span>Facebook</span>
          </a>

          {/* Threads */}
          <a
            href={threadsHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => handlePlatformWebShare(e, canWebShare)}
            aria-label={t.shareThreadsLabel}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-4 sm:px-3.5 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-100 hover:text-slate-900 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap shrink-0"
          >
            <ThreadsIcon className="h-4 w-4 text-slate-900 dark:text-slate-100" />
            <span>Threads</span>
          </a>
        </div>
      </div>

      {statusMessage && (
        <p
          role="status"
          aria-live="polite"
          className="mt-2.5 text-xs font-medium text-emerald-700"
        >
          {statusMessage}
        </p>
      )}
    </section>
  );
}
