import React, { useEffect, useMemo, useState } from 'react';
import {
  Building2,
  Check,
  Copy,
  CreditCard,
  Download,
  QrCode,
  ShieldCheck,
  Store,
} from 'lucide-react';
import QRCode from 'qrcode';
import { CalculatorPageLayout } from '../components/CalculatorPageLayout';
import { CalculatorToolbar } from '../components/CalculatorToolbar';
import { StepBreakdownTable, type BreakdownRow } from '../components/StepBreakdownTable';
import { VnCurrencyInput, type CurrencyPreset } from '../components/VnCurrencyInput';
import { useLanguage } from '../context/LanguageContext';
import { CALCULATOR_BY_SLUG } from '../data/calculatorsRegistry';
import {
  VIETNAM_BANKS,
  buildVietQrDownloadFilename,
  buildVietQrTlvBreakdown,
  generateVietQrPayload,
  type VietQrResult,
  type VietQrTemplateStyle,
} from '../utils/calculators/vietQrGenerator';
import { formatVnInteger, formatVnd } from '../utils/vnFormat';

const QUICK_BANK_BINS = ['970436', '970407', '970422', '970418', '970415', '970416'];

const VIETQR_AMOUNT_PRESETS: CurrencyPreset[] = [
  { label: '0 (QR Tĩnh)', value: 0, mode: 'set' },
  { label: '100.000', value: 100_000, mode: 'set' },
  { label: '200.000', value: 200_000, mode: 'set' },
  { label: '500.000', value: 500_000, mode: 'set' },
  { label: '1.000.000', value: 1_000_000, mode: 'set' },
];

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

async function renderVietQrCardToPngDataUrl(
  result: VietQrResult,
  templateStyle: VietQrTemplateStyle,
  lang: 'vi' | 'en'
): Promise<string> {
  const qrCanvas = document.createElement('canvas');
  const qrSize = templateStyle === 'compact' ? 620 : 540;
  await QRCode.toCanvas(qrCanvas, result.payload, {
    width: qrSize,
    margin: 2,
    errorCorrectionLevel: 'M',
    color: {
      dark: '#0f172a',
      light: '#ffffff',
    },
  });

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return qrCanvas.toDataURL('image/png');
  }

  const accent = result.bank.accentHex;
  const fontSans = '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  const fontMono = '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace';

  if (templateStyle === 'compact') {
    const width = 760;
    const height = 880;
    canvas.width = width;
    canvas.height = height;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);

    // Subtle outer border
    drawRoundedRect(ctx, 20, 20, width - 40, height - 40, 28);
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Accent top bar
    ctx.fillStyle = accent;
    drawRoundedRect(ctx, 20, 20, width - 40, 14, 14);
    ctx.fill();

    // QR Code
    const qrX = (width - qrSize) / 2;
    const qrY = 64;
    ctx.drawImage(qrCanvas, qrX, qrY, qrSize, qrSize);

    // Footer text
    ctx.textAlign = 'center';
    ctx.fillStyle = '#0f172a';
    ctx.font = `700 32px ${fontSans}`;
    ctx.fillText(
      `${result.bank.shortName} · ${result.sanitizedAccountNumber}`,
      width / 2,
      qrY + qrSize + 56
    );

    if (result.sanitizedHolderName) {
      ctx.fillStyle = '#475569';
      ctx.font = `600 24px ${fontSans}`;
      ctx.fillText(result.sanitizedHolderName, width / 2, qrY + qrSize + 98);
    }

    ctx.fillStyle = accent;
    ctx.font = `700 20px ${fontSans}`;
    ctx.fillText('VIETQR · NAPAS 247', width / 2, height - 48);

    return canvas.toDataURL('image/png');
  }

  const isCounter = templateStyle === 'store_counter';
  const width = 900;
  const hasAmount = result.amountVnd > 0;
  const hasNote = result.sanitizedTransferNote.length > 0;
  const height = isCounter
    ? 1220 + (hasAmount ? 72 : 0) + (hasNote ? 56 : 0)
    : 1080 + (hasAmount ? 72 : 0) + (hasNote ? 56 : 0);

  canvas.width = width;
  canvas.height = height;

  // Background
  ctx.fillStyle = isCounter ? '#f8fafc' : '#ffffff';
  ctx.fillRect(0, 0, width, height);

  // Main Card Container
  const pad = 36;
  const cardW = width - pad * 2;
  const cardH = height - pad * 2;

  ctx.save();
  drawRoundedRect(ctx, pad, pad, cardW, cardH, 36);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.clip();

  // Header Banner
  const headerH = isCounter ? 200 : 148;
  ctx.fillStyle = accent;
  ctx.fillRect(pad, pad, cardW, headerH);

  ctx.textAlign = 'center';
  if (isCounter) {
    ctx.fillStyle = 'rgba(255,255,255,0.88)';
    ctx.font = `700 22px ${fontSans}`;
    ctx.fillText('VIETQR · NAPAS 247', width / 2, pad + 54);

    ctx.fillStyle = '#ffffff';
    ctx.font = `800 44px ${fontSans}`;
    ctx.fillText(
      lang === 'en' ? 'SCAN TO PAY' : 'QUÉT MÃ THANH TOÁN',
      width / 2,
      pad + 116
    );

    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.font = `600 24px ${fontSans}`;
    ctx.fillText(
      lang === 'en'
        ? 'Supported by all Vietnamese banking apps'
        : 'Hỗ trợ mọi ứng dụng Ngân hàng & Ví điện tử',
      width / 2,
      pad + 162
    );
  } else {
    ctx.fillStyle = 'rgba(255,255,255,0.86)';
    ctx.font = `700 20px ${fontSans}`;
    ctx.fillText('VIETQR · NAPAS 247', width / 2, pad + 52);

    ctx.fillStyle = '#ffffff';
    ctx.font = `800 40px ${fontSans}`;
    ctx.fillText(result.bank.shortName.toUpperCase(), width / 2, pad + 106);
  }

  // QR Frame Box
  const qrBoxSize = qrSize + 44;
  const qrBoxX = (width - qrBoxSize) / 2;
  const qrBoxY = pad + headerH + 44;

  drawRoundedRect(ctx, qrBoxX, qrBoxY, qrBoxSize, qrBoxSize, 24);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.strokeStyle = isCounter ? accent : '#e2e8f0';
  ctx.lineWidth = isCounter ? 4 : 3;
  ctx.stroke();

  ctx.drawImage(qrCanvas, qrBoxX + 22, qrBoxY + 22, qrSize, qrSize);

  // Account Details Section
  let cursorY = qrBoxY + qrBoxSize + 64;

  if (isCounter) {
    ctx.fillStyle = accent;
    ctx.font = `800 32px ${fontSans}`;
    ctx.fillText(
      `${result.bank.shortName} (BIN ${result.bank.bin})`,
      width / 2,
      cursorY
    );
    cursorY += 54;
  } else {
    ctx.fillStyle = '#64748b';
    ctx.font = `600 22px ${fontSans}`;
    ctx.fillText(
      `${lang === 'en' ? 'Bank BIN' : 'Mã BIN ngân hàng'}: ${result.bank.bin}`,
      width / 2,
      cursorY
    );
    cursorY += 48;
  }

  // Account Number pill box
  const acctBoxW = cardW - 120;
  const acctBoxX = (width - acctBoxW) / 2;
  drawRoundedRect(ctx, acctBoxX, cursorY - 38, acctBoxW, 74, 16);
  ctx.fillStyle = '#f1f5f9';
  ctx.fill();

  ctx.fillStyle = '#0f172a';
  ctx.font = `700 38px ${fontMono}`;
  ctx.fillText(result.sanitizedAccountNumber, width / 2, cursorY + 12);
  cursorY += 78;

  if (result.sanitizedHolderName) {
    ctx.fillStyle = '#1e293b';
    ctx.font = `700 30px ${fontSans}`;
    ctx.fillText(result.sanitizedHolderName, width / 2, cursorY);
    cursorY += 48;
  }

  if (hasAmount) {
    ctx.fillStyle = '#047857';
    ctx.font = `800 40px ${fontMono}`;
    ctx.fillText(`${formatVnInteger(result.amountVnd)} VNĐ`, width / 2, cursorY + 8);
    cursorY += 64;
  }

  if (hasNote) {
    ctx.fillStyle = '#475569';
    ctx.font = `600 24px ${fontSans}`;
    const notePrefix = lang === 'en' ? 'Note: ' : 'Nội dung: ';
    const wrapped = wrapCanvasText(
      ctx,
      `${notePrefix}${result.sanitizedTransferNote}`,
      cardW - 120
    );
    for (const line of wrapped.slice(0, 2)) {
      ctx.fillText(line, width / 2, cursorY);
      cursorY += 32;
    }
  }

  // Quiet bottom strip
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(pad, pad + cardH - 68, cardW, 68);
  ctx.fillStyle = '#64748b';
  ctx.font = `600 20px ${fontSans}`;
  ctx.fillText(
    lang === 'en'
      ? 'Generated locally via Tính Nhanh VN · EMVCo Standard'
      : 'Tạo trực tiếp trên trình duyệt tại Tính Nhanh VN · Chuẩn EMVCo',
    width / 2,
    pad + cardH - 26
  );

  ctx.restore();
  return canvas.toDataURL('image/png');
}

export function VietQrPage() {
  const meta = CALCULATOR_BY_SLUG['/tao-ma-qr-ngan-hang/'];
  const { lang, tr } = useLanguage();

  const [bankBin, setBankBin] = useState<string>('970436');
  const [accountNumber, setAccountNumber] = useState<string>('0011004289912');
  const [accountHolderName, setAccountHolderName] = useState<string>('NGUYEN VAN MINH');
  const [amountVnd, setAmountVnd] = useState<number>(450_000);
  const [transferNote, setTransferNote] = useState<string>('THANH TOAN DON HANG 2026');
  const [templateStyle, setTemplateStyle] = useState<VietQrTemplateStyle>('card_classic');

  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copiedPayload, setCopiedPayload] = useState<boolean>(false);
  const [downloadingType, setDownloadingType] = useState<'card' | 'qr' | null>(null);

  const result = useMemo(
    () =>
      generateVietQrPayload({
        bankBin,
        accountNumber,
        accountHolderName,
        amountVnd,
        transferNote,
        templateStyle,
      }),
    [bankBin, accountNumber, accountHolderName, amountVnd, transferNote, templateStyle]
  );

  // SSR-safe client-side QR rendering
  useEffect(() => {
    let active = true;
    if (!result.isValid || !result.payload) {
      setQrDataUrl('');
      return;
    }

    QRCode.toDataURL(result.payload, {
      width: 360,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#0f172a',
        light: '#ffffff',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });

    return () => {
      active = false;
    };
  }, [result.isValid, result.payload]);

  const handleLoadSample = () => {
    setBankBin('970422');
    setAccountNumber('0988123456');
    setAccountHolderName('TRAN THI LAN ANH');
    setAmountVnd(250_000);
    setTransferNote('CHUYEN KHOAN TIEN CA PHE');
    setTemplateStyle('store_counter');
  };

  const handleReset = () => {
    setBankBin('970436');
    setAccountNumber('');
    setAccountHolderName('');
    setAmountVnd(0);
    setTransferNote('');
    setTemplateStyle('card_classic');
  };

  const handleCopyPayload = async () => {
    if (!result.payload) return;
    try {
      await navigator.clipboard.writeText(result.payload);
      setCopiedPayload(true);
      window.setTimeout(() => setCopiedPayload(false), 1800);
    } catch {
      // Ignore clipboard restrictions
    }
  };

  const triggerDownload = (dataUrl: string, filename: string) => {
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadCard = async () => {
    if (!result.isValid) return;
    setDownloadingType('card');
    try {
      const dataUrl = await renderVietQrCardToPngDataUrl(result, templateStyle, lang);
      const filename = buildVietQrDownloadFilename(
        result.bank.shortName,
        result.sanitizedAccountNumber,
        templateStyle
      );
      triggerDownload(dataUrl, filename);
    } finally {
      setDownloadingType(null);
    }
  };

  const handleDownloadQrOnly = async () => {
    if (!result.isValid) return;
    setDownloadingType('qr');
    try {
      const dataUrl = await QRCode.toDataURL(result.payload, {
        width: 800,
        margin: 3,
        errorCorrectionLevel: 'M',
        color: {
          dark: '#0f172a',
          light: '#ffffff',
        },
      });
      const filename = buildVietQrDownloadFilename(
        result.bank.shortName,
        result.sanitizedAccountNumber,
        'compact'
      );
      triggerDownload(dataUrl, filename);
    } finally {
      setDownloadingType(null);
    }
  };

  const tlvFields = useMemo(() => buildVietQrTlvBreakdown(result), [result]);

  const breakdownRows: BreakdownRow[] = useMemo(() => {
    if (!result.isValid) return [];
    return [
      ...tlvFields.map((field) => ({
        step: `T${field.tag}`,
        label: lang === 'en' ? field.labelEn : field.labelVi,
        formula: lang === 'en' ? field.formulaEn : field.formulaVi,
        value: field.value,
      })),
      {
        step: tr('KQ', 'RES'),
        label: tr('Độ dài chuỗi VietQR EMVCo hợp lệ', 'Valid EMVCo VietQR Payload Length'),
        formula: tr(
          `${result.isDynamicQr ? 'QR Động (Tag 01 = 12)' : 'QR Tĩnh (Tag 01 = 11)'} · CRC-16: ${result.crc16}`,
          `${result.isDynamicQr ? 'Dynamic QR (Tag 01 = 12)' : 'Static QR (Tag 01 = 11)'} · CRC-16: ${result.crc16}`
        ),
        value: tr(`${result.payload.length} ký tự`, `${result.payload.length} chars`),
        emphasis: 'total',
      },
    ];
  }, [tlvFields, result, lang, tr]);

  const getCopyText = () =>
    [
      tr('THÔNG TIN MÃ QR CHUYỂN KHOẢN VIETQR (Tính Nhanh VN)', 'VIETQR BANK TRANSFER DETAILS (Tính Nhanh VN)'),
      `- ${tr('Ngân hàng', 'Bank')}: ${result.bank.shortName} (BIN ${result.bank.bin})`,
      `- ${tr('Số tài khoản', 'Account Number')}: ${result.sanitizedAccountNumber || '—'}`,
      ...(result.sanitizedHolderName
        ? [`- ${tr('Chủ tài khoản', 'Account Holder')}: ${result.sanitizedHolderName}`]
        : []),
      `- ${tr('Số tiền', 'Amount')}: ${
        result.amountVnd > 0
          ? formatVnd(result.amountVnd)
          : tr('Không cố định (QR Tĩnh)', 'Flexible (Static QR)')
      }`,
      ...(result.sanitizedTransferNote
        ? [`- ${tr('Nội dung', 'Transfer Note')}: ${result.sanitizedTransferNote}`]
        : []),
      `- ${tr('Loại mã', 'QR Mode')}: ${
        result.isDynamicQr
          ? tr('QR Động (EMVCo Tag 01 = 12)', 'Dynamic QR (EMVCo Tag 01 = 12)')
          : tr('QR Tĩnh (EMVCo Tag 01 = 11)', 'Static QR (EMVCo Tag 01 = 11)')
      }`,
      ...(result.payload ? [`- EMVCo Payload: ${result.payload}`] : []),
    ].join('\n');

  const quickBanks = useMemo(
    () =>
      QUICK_BANK_BINS.map((bin) => VIETNAM_BANKS.find((b) => b.bin === bin)).filter(
        (b): b is (typeof VIETNAM_BANKS)[number] => Boolean(b)
      ),
    []
  );

  const templateOptions: {
    id: VietQrTemplateStyle;
    labelVi: string;
    labelEn: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'compact',
      labelVi: 'Gọn nhẹ',
      labelEn: 'Compact',
      icon: <QrCode className="h-4 w-4 shrink-0" aria-hidden="true" />,
    },
    {
      id: 'card_classic',
      labelVi: 'Thẻ chuẩn',
      labelEn: 'Classic Card',
      icon: <CreditCard className="h-4 w-4 shrink-0" aria-hidden="true" />,
    },
    {
      id: 'store_counter',
      labelVi: 'Quầy thu ngân',
      labelEn: 'Store Counter',
      icon: <Store className="h-4 w-4 shrink-0" aria-hidden="true" />,
    },
  ];

  return (
    <CalculatorPageLayout meta={meta}>
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <CalculatorToolbar
          onLoadSample={handleLoadSample}
          onReset={handleReset}
          getCopyText={getCopyText}
        />

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left Column: Bank & Transfer Form */}
          <div className="lg:col-span-6 space-y-5">
            {/* Bank Selector */}
            <div>
              <label
                htmlFor="vietqr-bank-select"
                className="flex items-center gap-1.5 text-sm font-medium text-slate-800"
              >
                <Building2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                <span>{tr('Ngân hàng thụ hưởng (NAPAS 247)', 'Beneficiary Bank (NAPAS 247)')}</span>
              </label>
              <select
                id="vietqr-bank-select"
                value={bankBin}
                onChange={(e) => setBankBin(e.target.value)}
                className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              >
                {VIETNAM_BANKS.map((bank) => (
                  <option key={bank.bin} value={bank.bin}>
                    {bank.shortName} ({bank.bin}) — {lang === 'en' ? bank.fullNameEn : bank.fullNameVi}
                  </option>
                ))}
              </select>

              {/* Quick Bank Chips */}
              <div className="mt-2.5 flex flex-wrap gap-2">
                {quickBanks.map((bank) => {
                  const isSelected = bank.bin === bankBin;
                  return (
                    <button
                      key={bank.bin}
                      type="button"
                      onClick={() => setBankBin(bank.bin)}
                      className={`inline-flex min-h-[44px] min-w-[44px] sm:min-h-[34px] items-center justify-center rounded-md border px-3 py-2 sm:px-2.5 sm:py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                        isSelected
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700'
                      }`}
                    >
                      {bank.shortName}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Account Number */}
            <div>
              <label
                htmlFor="vietqr-account-number"
                className="block text-sm font-medium text-slate-800"
              >
                {tr('Số tài khoản ngân hàng', 'Bank Account Number')}{' '}
                <span className="text-rose-600" aria-hidden="true">
                  *
                </span>
              </label>
              <input
                id="vietqr-account-number"
                type="text"
                inputMode="text"
                enterKeyHint="next"
                autoComplete="off"
                spellCheck={false}
                maxLength={25}
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
                placeholder={tr('Ví dụ: 0011004289912 hoặc SĐT tài khoản', 'e.g., 0011004289912 or alias account')}
                className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-base font-bold tabular-nums text-slate-900 placeholder:font-sans placeholder:font-normal placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              />
              {!result.isValid && (
                <p className="mt-1.5 text-xs font-medium text-rose-600">
                  {tr(
                    'Vui lòng nhập số tài khoản hợp lệ để khởi tạo mã VietQR.',
                    'Please enter a valid account number to generate your VietQR code.'
                  )}
                </p>
              )}
            </div>

            {/* Account Holder Name */}
            <div>
              <label
                htmlFor="vietqr-holder-name"
                className="block text-sm font-medium text-slate-800"
              >
                {tr('Tên chủ tài khoản (hiển thị trên thẻ PNG)', 'Account Holder Name (Shown on PNG Card)')}
              </label>
              <input
                id="vietqr-holder-name"
                type="text"
                enterKeyHint="next"
                autoComplete="off"
                maxLength={40}
                value={accountHolderName}
                onChange={(e) => setAccountHolderName(e.target.value)}
                placeholder={tr('Ví dụ: NGUYEN VAN MINH', 'e.g., NGUYEN VAN MINH')}
                className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold uppercase text-slate-900 placeholder:normal-case placeholder:font-normal placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              />
              {accountHolderName.trim().length > 0 && (
                <p className="mt-1 text-xs text-slate-500">
                  {tr('In trên thẻ:', 'Printed on card:')}{' '}
                  <span className="font-mono font-semibold text-slate-700">
                    {result.sanitizedHolderName}
                  </span>
                </p>
              )}
            </div>

            {/* Optional Amount */}
            <VnCurrencyInput
              id="vietqr-amount-vnd"
              label={tr('Số tiền chuyển khoản (tùy chọn)', 'Transfer Amount (Optional)')}
              value={amountVnd}
              onChange={setAmountVnd}
              placeholder="0"
              helperText={tr(
                'Để 0 ₫ nếu muốn tạo QR Tĩnh cho khách tự nhập số tiền khi quét.',
                'Leave at 0 VND to generate a Static QR so payers enter the amount themselves.'
              )}
              presets={VIETQR_AMOUNT_PRESETS}
              showPresets
            />

            {/* Optional Transfer Note */}
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <label
                  htmlFor="vietqr-transfer-note"
                  className="block text-sm font-medium text-slate-800"
                >
                  {tr('Nội dung chuyển khoản (tùy chọn)', 'Transfer Note / Memo (Optional)')}
                </label>
                <span className="text-xs font-mono tabular-nums text-slate-500">
                  {result.sanitizedTransferNote.length}/50
                </span>
              </div>
              <input
                id="vietqr-transfer-note"
                type="text"
                enterKeyHint="done"
                autoComplete="off"
                maxLength={60}
                value={transferNote}
                onChange={(e) => setTransferNote(e.target.value)}
                placeholder={tr('Ví dụ: THANH TOAN DON 8821', 'e.g., PAYMENT ORDER 8821')}
                className="mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              />
              {transferNote.trim().length > 0 &&
                result.sanitizedTransferNote !== transferNote.trim() && (
                  <p className="mt-1 text-xs text-slate-500">
                    {tr('Tự động bỏ dấu theo chuẩn NAPAS:', 'NAPAS ASCII format:')}{' '}
                    <span className="font-mono font-semibold text-slate-700">
                      {result.sanitizedTransferNote}
                    </span>
                  </p>
                )}
            </div>

            {/* Downloadable Card Style */}
            <div className="border-t border-slate-100 pt-4">
              <span className="block text-sm font-medium text-slate-800 mb-2">
                {tr('Chọn mẫu thẻ tải về (PNG)', 'Select Downloadable Card Template (PNG)')}
              </span>
              <div className="grid grid-cols-3 gap-2 rounded-lg bg-slate-100 p-1.5">
                {templateOptions.map((opt) => {
                  const active = templateStyle === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setTemplateStyle(opt.id)}
                      aria-pressed={active}
                      className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md px-2.5 py-2 text-xs font-semibold transition-colors ${
                        active
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {opt.icon}
                      <span className="truncate">{lang === 'en' ? opt.labelEn : opt.labelVi}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Live Card Preview & Export Actions */}
          <div className="lg:col-span-6 space-y-5">
            {/* Live Printable Card Preview */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-700">
                  {tr('Xem trước thẻ VietQR trực tiếp', 'Live VietQR Card Preview')}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {result.isDynamicQr
                      ? tr('QR Động (Tag 01 = 12)', 'Dynamic QR (Tag 01 = 12)')
                      : tr('QR Tĩnh (Tag 01 = 11)', 'Static QR (Tag 01 = 11)')}
                  </span>
                </span>
              </div>

              {/* Rendered Preview Card */}
              <div className="mx-auto max-w-sm overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                {/* Template Header */}
                {templateStyle === 'compact' ? (
                  <div
                    className="h-2.5 w-full"
                    style={{ backgroundColor: result.bank.accentHex }}
                  />
                ) : (
                  <div
                    className="px-5 py-4 text-center text-white"
                    style={{ backgroundColor: result.bank.accentHex }}
                  >
                    <p className="text-[11px] font-bold tracking-widest uppercase opacity-90">
                      VIETQR · NAPAS 247
                    </p>
                    <h2 className="mt-1 text-lg font-extrabold tracking-tight">
                      {templateStyle === 'store_counter'
                        ? tr('QUÉT MÃ THANH TOÁN', 'SCAN TO PAY')
                        : result.bank.shortName.toUpperCase()}
                    </h2>
                    {templateStyle === 'store_counter' && (
                      <p className="mt-0.5 text-[11px] opacity-90">
                        {tr(
                          'Hỗ trợ mọi ứng dụng Ngân hàng & Ví điện tử',
                          'Supported by all Vietnamese banking apps'
                        )}
                      </p>
                    )}
                  </div>
                )}

                {/* QR Body */}
                <div className="p-5 text-center">
                  <div className="mx-auto flex aspect-square w-full max-w-[232px] items-center justify-center rounded-xl border border-slate-200 bg-white p-2.5">
                    {result.isValid && qrDataUrl ? (
                      <img
                        src={qrDataUrl}
                        alt={`VietQR ${result.bank.shortName} ${result.sanitizedAccountNumber}`}
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center gap-2 text-slate-400 px-4">
                        <QrCode className="h-12 w-12" aria-hidden="true" />
                        <span className="text-xs font-medium">
                          {result.isValid
                            ? tr('Đang tạo mã QR...', 'Generating QR...')
                            : tr('Nhập số tài khoản để hiện mã QR', 'Enter account number to preview QR')}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Account Details Below QR */}
                  <div className="mt-4 space-y-1.5">
                    <p className="text-xs font-bold text-slate-600">
                      {result.bank.shortName} · BIN {result.bank.bin}
                    </p>
                    <p className="rounded-lg bg-slate-100 px-3 py-2 font-mono text-base font-bold tracking-wide tabular-nums text-slate-900">
                      {result.sanitizedAccountNumber || '—'}
                    </p>
                    {result.sanitizedHolderName && (
                      <p className="text-sm font-bold text-slate-800">
                        {result.sanitizedHolderName}
                      </p>
                    )}
                    {result.amountVnd > 0 && (
                      <p className="pt-1 font-mono text-lg font-extrabold tabular-nums text-emerald-700">
                        {formatVnd(result.amountVnd)}
                      </p>
                    )}
                    {result.sanitizedTransferNote && (
                      <p className="text-xs text-slate-600 break-words">
                        {tr('Nội dung:', 'Note:')}{' '}
                        <span className="font-semibold text-slate-800">
                          {result.sanitizedTransferNote}
                        </span>
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Primary Export Buttons */}
              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  disabled={!result.isValid || downloadingType !== null}
                  onClick={handleDownloadCard}
                  className="inline-flex min-h-[48px] sm:min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-emerald-700 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                >
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {downloadingType === 'card'
                      ? tr('Đang xuất ảnh...', 'Exporting...')
                      : tr('Tải ảnh thẻ PNG', 'Download PNG Card')}
                  </span>
                </button>

                <button
                  type="button"
                  disabled={!result.isValid || downloadingType !== null}
                  onClick={handleDownloadQrOnly}
                  className="inline-flex min-h-[48px] sm:min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <QrCode className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {downloadingType === 'qr'
                      ? tr('Đang tải...', 'Downloading...')
                      : tr('Tải chỉ mã QR (PNG)', 'Download QR Only')}
                  </span>
                </button>
              </div>
            </div>

            {/* Raw EMVCo Payload Inspector */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-bold text-slate-800">
                    {tr('Chuỗi dữ liệu EMVCo / VietQR chuẩn NAPAS', 'Raw EMVCo / NAPAS VietQR Payload')}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    CRC-16/CCITT-FALSE:{' '}
                    <span className="font-mono font-bold text-slate-700">
                      {result.crc16 || '—'}
                    </span>
                  </p>
                </div>

                <button
                  type="button"
                  disabled={!result.isValid}
                  onClick={handleCopyPayload}
                  className="inline-flex min-h-[44px] min-w-[44px] sm:min-h-[36px] items-center justify-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-3 py-2 sm:py-1 text-xs font-semibold text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {copiedPayload ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                      <span>{tr('Đã chép', 'Copied')}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{tr('Chép chuỗi QR', 'Copy Payload')}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="rounded-lg bg-slate-50 border border-slate-200 p-3 font-mono text-xs leading-relaxed text-slate-700 break-all select-all">
                {result.payload ||
                  tr(
                    'Nhập số tài khoản ngân hàng để sinh chuỗi dữ liệu VietQR.',
                    'Enter a bank account number to generate the VietQR EMVCo string.'
                  )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {breakdownRows.length > 0 && (
        <StepBreakdownTable
          title={tr(
            'Bảng giải mã cấu trúc thẻ EMVCo / NAPAS 247 (TLV)',
            'EMVCo / NAPAS 247 TLV Structure Breakdown'
          )}
          rows={breakdownRows}
        />
      )}
    </CalculatorPageLayout>
  );
}
