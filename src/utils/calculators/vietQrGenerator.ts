export interface VietnamBankInfo {
  bin: string;
  shortName: string;
  fullNameVi: string;
  fullNameEn: string;
  accentHex: string;
}

export const VIETNAM_BANKS: VietnamBankInfo[] = [
  {
    bin: '970436',
    shortName: 'Vietcombank',
    fullNameVi: 'Ngân hàng TMCP Ngoại thương Việt Nam (VCB)',
    fullNameEn: 'Joint Stock Commercial Bank for Foreign Trade of Vietnam (VCB)',
    accentHex: '#006b3f',
  },
  {
    bin: '970407',
    shortName: 'Techcombank',
    fullNameVi: 'Ngân hàng TMCP Kỹ thương Việt Nam (TCB)',
    fullNameEn: 'Vietnam Technological and Commercial Joint Stock Bank (TCB)',
    accentHex: '#dc2626',
  },
  {
    bin: '970422',
    shortName: 'MB Bank',
    fullNameVi: 'Ngân hàng TMCP Quân đội (MB)',
    fullNameEn: 'Military Commercial Joint Stock Bank (MB)',
    accentHex: '#1d4ed8',
  },
  {
    bin: '970418',
    shortName: 'BIDV',
    fullNameVi: 'Ngân hàng TMCP Đầu tư và Phát triển Việt Nam (BIDV)',
    fullNameEn: 'Bank for Investment and Development of Vietnam (BIDV)',
    accentHex: '#0369a1',
  },
  {
    bin: '970415',
    shortName: 'VietinBank',
    fullNameVi: 'Ngân hàng TMCP Công thương Việt Nam (CTG)',
    fullNameEn: 'Vietnam Joint Stock Commercial Bank for Industry and Trade (CTG)',
    accentHex: '#1e40af',
  },
  {
    bin: '970416',
    shortName: 'ACB',
    fullNameVi: 'Ngân hàng TMCP Á Châu (ACB)',
    fullNameEn: 'Asia Commercial Joint Stock Bank (ACB)',
    accentHex: '#0284c7',
  },
  {
    bin: '970432',
    shortName: 'VPBank',
    fullNameVi: 'Ngân hàng TMCP Việt Nam Thịnh Vượng (VPBank)',
    fullNameEn: 'Vietnam Prosperity Joint Stock Commercial Bank (VPBank)',
    accentHex: '#047857',
  },
  {
    bin: '970423',
    shortName: 'TPBank',
    fullNameVi: 'Ngân hàng TMCP Tiên Phong (TPBank)',
    fullNameEn: 'Tien Phong Commercial Joint Stock Bank (TPBank)',
    accentHex: '#6d28d9',
  },
  {
    bin: '970403',
    shortName: 'Sacombank',
    fullNameVi: 'Ngân hàng TMCP Sài Gòn Thương Tín (STB)',
    fullNameEn: 'Saigon Thuong Tin Commercial Joint Stock Bank (STB)',
    accentHex: '#1d4ed8',
  },
  {
    bin: '970405',
    shortName: 'Agribank',
    fullNameVi: 'Ngân hàng Nông nghiệp và Phát triển Nông thôn (Agribank)',
    fullNameEn: 'Vietnam Bank for Agriculture and Rural Development (Agribank)',
    accentHex: '#991b1b',
  },
];

export type VietQrTemplateStyle = 'compact' | 'card_classic' | 'store_counter';

export interface VietQrInput {
  bankBin: string;
  accountNumber: string;
  accountHolderName?: string;
  amountVnd?: number;
  transferNote?: string;
  templateStyle?: VietQrTemplateStyle;
}

export interface VietQrResult {
  isValid: boolean;
  bank: VietnamBankInfo;
  sanitizedAccountNumber: string;
  sanitizedHolderName: string;
  sanitizedTransferNote: string;
  amountVnd: number;
  isDynamicQr: boolean;
  payload: string;
  crc16: string;
}

/**
 * Strips Vietnamese diacritics and non-ASCII symbols for EMVCo QR transfer notes & account holder names.
 */
export function sanitizeVietQrText(input: string, maxLength = 50): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .replace(/[^a-zA-Z0-9\s\-_./]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

function formatTlv(tag: string, value: string): string {
  const length = String(value.length).padStart(2, '0');
  return `${tag}${length}${value}`;
}

/**
 * CRC-16/CCITT-FALSE (Polynomial 0x1021, Init 0xFFFF) required by EMVCo / NAPAS VietQR specification.
 */
export function computeEmvCrc16(payloadWithoutCrc: string): string {
  let crc = 0xffff;
  for (let i = 0; i < payloadWithoutCrc.length; i++) {
    crc ^= payloadWithoutCrc.charCodeAt(i) << 8;
    for (let bit = 0; bit < 8; bit++) {
      if ((crc & 0x8000) !== 0) {
        crc = ((crc << 1) ^ 0x1021) & 0xffff;
      } else {
        crc = (crc << 1) & 0xffff;
      }
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

/**
 * Generates an EMVCo / NAPAS 247 VietQR string (QRIBFTTA - Transfer to Bank Account).
 */
export function generateVietQrPayload(input: VietQrInput): VietQrResult {
  const bank =
    VIETNAM_BANKS.find((b) => b.bin === input.bankBin) ?? VIETNAM_BANKS[0];

  const sanitizedAccountNumber = input.accountNumber
    .replace(/[^a-zA-Z0-9]/g, '')
    .toUpperCase()
    .slice(0, 25);

  const sanitizedHolderName = sanitizeVietQrText(
    input.accountHolderName ?? '',
    40
  ).toUpperCase();

  const sanitizedTransferNote = sanitizeVietQrText(input.transferNote ?? '', 50);
  const amountVnd = Math.max(0, Math.round(input.amountVnd ?? 0));
  const isDynamicQr = amountVnd > 0 || sanitizedTransferNote.length > 0;

  if (!sanitizedAccountNumber) {
    return {
      isValid: false,
      bank,
      sanitizedAccountNumber: '',
      sanitizedHolderName,
      sanitizedTransferNote,
      amountVnd,
      isDynamicQr,
      payload: '',
      crc16: '',
    };
  }

  // Sub-field 01 inside tag 38: Beneficiary organization (00 = Bank BIN, 01 = Account Number)
  const beneficiaryInfo =
    formatTlv('00', bank.bin) + formatTlv('01', sanitizedAccountNumber);

  // Tag 38: Merchant Account Information (NAPAS VietQR GUID A000000727 + Service Code QRIBFTTA)
  const merchantAccountInfo =
    formatTlv('00', 'A000000727') +
    formatTlv('01', beneficiaryInfo) +
    formatTlv('02', 'QRIBFTTA');

  const segments: string[] = [
    formatTlv('00', '01'), // Payload Format Indicator
    formatTlv('01', isDynamicQr ? '12' : '11'), // 11 = Static QR, 12 = Dynamic QR
    formatTlv('38', merchantAccountInfo),
    formatTlv('53', '704'), // Transaction Currency: 704 (VND)
  ];

  if (amountVnd > 0) {
    segments.push(formatTlv('54', String(amountVnd)));
  }

  segments.push(formatTlv('58', 'VN')); // Country Code: Vietnam

  if (sanitizedTransferNote) {
    // Tag 62: Additional Data Field Template (Sub-tag 08 = Purpose of Transaction)
    const additionalData = formatTlv('08', sanitizedTransferNote);
    segments.push(formatTlv('62', additionalData));
  }

  const bodyWithCrcTag = `${segments.join('')}6304`;
  const crc16 = computeEmvCrc16(bodyWithCrcTag);
  const payload = `${bodyWithCrcTag}${crc16}`;

  return {
    isValid: true,
    bank,
    sanitizedAccountNumber,
    sanitizedHolderName,
    sanitizedTransferNote,
    amountVnd,
    isDynamicQr,
    payload,
    crc16,
  };
}
