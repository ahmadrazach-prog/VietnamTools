export type ZeroTenConnector = 'le' | 'linh'; // 'le' = lẻ (Southern/standard), 'linh' = linh (Northern)
export type ScaleMode = 'nghin-ty' | 'trieu-ty'; // 10^12: 'nghìn tỷ' vs 'triệu triệu' / 'triệu tỷ' convention

export interface NumberToWordsVnOptions {
  /** Append "đồng" at the end (default: true) */
  includeCurrency?: boolean;
  /** Append "chẵn" when amount is an exact integer VND value (default: false) */
  appendChan?: boolean;
  /** Capitalize the first character of the resulting string (default: true) */
  capitalizeFirst?: boolean;
  /** Connector when tens digit is 0 after hundreds/scale: 'le' ("lẻ") or 'linh' ("linh") */
  zeroTenWord?: ZeroTenConnector;
}

export interface NumberToWordsOptions {
  leStyle: ZeroTenConnector; // 'lẻ' (chuẩn tài chính / miền Nam) vs 'linh' (miền Bắc)
  thousandStyle: 'nghin' | 'ngan'; // 'nghìn' vs 'ngàn'
  fourStyle: 'tu' | 'bon'; // 'hai mươi tư' vs 'hai mươi bốn'
  appendChan: boolean; // Thêm chữ 'chẵn' sau 'đồng' khi là số nguyên
}

export interface NumberToWordsResult {
  cleanedDigits: string;
  isValid: boolean;
  isNegative: boolean;
  hasDecimal: boolean;
  integerPartRaw: string;
  decimalPartRaw: string;
  formattedNumber: string;
  pureWordsLower: string;
  pureWordsCapitalized: string;
  currencyWordsCapitalized: string;
  groupBreakdown: { groupDigits: string; scaleLabel: string; spoken: string }[];
}

const DIGITS = [
  'không',
  'một',
  'hai',
  'ba',
  'bốn',
  'năm',
  'sáu',
  'bảy',
  'tám',
  'chín',
] as const;

// Scales from 10^0 up to 10^15 (quadrillion)
const SCALES = [
  '',
  'nghìn',
  'triệu',
  'tỷ',
  'nghìn tỷ',
  'triệu tỷ',
] as const;

const MAX_DIGITS = 18; // Up to 999,999,999,999,999,999 (hundreds of quadrillions)

function normalizeNumericString(input: string | number | bigint): string {
  if (typeof input === 'bigint') {
    return input.toString();
  }
  if (typeof input === 'number') {
    if (!Number.isFinite(input)) {
      throw new Error('Input number must be finite.');
    }
    // Convert safely without scientific notation issues for integers
    return Math.trunc(input).toLocaleString('fullwide', { useGrouping: false });
  }

  // Strip whitespace, currency symbols/words, commas/dots used as thousand separators
  const cleaned = input
    .trim()
    .replace(/\s+/g, '')
    .replace(/(vnđ|vnd|đồng|đ)$/i, '')
    .replace(/[.,_](?=\d{3}([.,_]|$))/g, '');

  if (!/^[+-]?\d+$/.test(cleaned)) {
    throw new Error(`Invalid integer input for Vietnamese number-to-words: "${input}"`);
  }
  return cleaned;
}

/**
 * Reads a 3-digit group (000..999).
 * @param groupPadded 3-character digit string (e.g., "005", "015", "121", "000")
 * @param hasLeadingScale Whether a higher scale group already appeared before this group
 * @param connector 'le' or 'linh'
 * @param fourStyle 'tu' ("tư") or 'bon' ("bốn") for tens >= 2 and ones === 4
 */
function readThreeDigits(
  groupPadded: string,
  hasLeadingScale: boolean,
  connector: ZeroTenConnector,
  fourStyle: 'tu' | 'bon' = 'tu'
): string {
  const hundreds = Number(groupPadded[0]);
  const tens = Number(groupPadded[1]);
  const ones = Number(groupPadded[2]);

  if (hundreds === 0 && tens === 0 && ones === 0) {
    return '';
  }

  const connectorWord = connector === 'linh' ? 'linh' : 'lẻ';
  const parts: string[] = [];

  // 1. Hundreds place
  if (hundreds > 0 || hasLeadingScale) {
    parts.push(`${DIGITS[hundreds]} trăm`);
  }

  // 2. Tens & Ones places
  if (tens === 0) {
    if (ones > 0) {
      if (hundreds > 0 || hasLeadingScale) {
        parts.push(connectorWord);
      }
      parts.push(ones === 5 ? 'năm' : DIGITS[ones]);
    }
  } else if (tens === 1) {
    parts.push('mười');
    if (ones === 5) {
      parts.push('lăm');
    } else if (ones > 0) {
      parts.push(DIGITS[ones]);
    }
  } else {
    // tens >= 2
    parts.push(`${DIGITS[tens]} mươi`);
    if (ones === 1) {
      parts.push('mốt');
    } else if (ones === 4) {
      parts.push(fourStyle === 'tu' ? 'tư' : 'bốn');
    } else if (ones === 5) {
      parts.push('lăm');
    } else if (ones > 0) {
      parts.push(DIGITS[ones]);
    }
  }

  return parts.join(' ');
}

function capitalizeSentence(text: string): string {
  if (!text) return text;
  // Handle leading Vietnamese characters properly
  const firstChar = text.charAt(0).toLocaleUpperCase('vi-VN');
  return firstChar + text.slice(1);
}

/**
 * Converts an integer (up to hundreds of quadrillions) into grammatically accurate
 * Vietnamese words, optionally formatted as Vietnamese currency ending with "đồng".
 */
export function numberToWordsVn(
  input: string | number | bigint,
  options: NumberToWordsVnOptions = {}
): string {
  const {
    includeCurrency = true,
    appendChan = false,
    capitalizeFirst = true,
    zeroTenWord = 'le',
  } = options;

  let raw = normalizeNumericString(input);
  let isNegative = false;

  if (raw.startsWith('-')) {
    isNegative = true;
    raw = raw.slice(1);
  } else if (raw.startsWith('+')) {
    raw = raw.slice(1);
  }

  // Strip leading zeros
  raw = raw.replace(/^0+/, '') || '0';

  if (raw.length > MAX_DIGITS) {
    throw new RangeError(`Value exceeds maximum supported ${MAX_DIGITS} digits.`);
  }

  let bodyWords: string;

  if (raw === '0') {
    bodyWords = 'không';
  } else {
    // Split into 3-digit groups from right to left
    const groups: string[] = [];
    for (let i = raw.length; i > 0; i -= 3) {
      const start = Math.max(0, i - 3);
      groups.unshift(raw.slice(start, i).padStart(3, '0'));
    }

    if (groups.length > SCALES.length) {
      throw new RangeError('Value exceeds supported scale units up to quadrillions.');
    }

    const tokens: string[] = [];
    let hasSeenNonZeroGroup = false;

    for (let idx = 0; idx < groups.length; idx++) {
      const scaleIndex = groups.length - 1 - idx;
      const groupStr = groups[idx];
      const hasLeadingScale = hasSeenNonZeroGroup;

      const spokenGroup = readThreeDigits(groupStr, hasLeadingScale, zeroTenWord, 'tu');
      if (spokenGroup) {
        tokens.push(spokenGroup);
        const scaleLabel = SCALES[scaleIndex];
        if (scaleLabel) {
          tokens.push(scaleLabel);
        }
        hasSeenNonZeroGroup = true;
      }
    }

    bodyWords = tokens.join(' ').replace(/\s+/g, ' ').trim();
  }

  const prefix = isNegative ? 'âm ' : '';
  const currencySuffix = includeCurrency ? ' đồng' : '';
  const chanSuffix = includeCurrency && appendChan ? ' chẵn' : '';

  const fullText = `${prefix}${bodyWords}${currencySuffix}${chanSuffix}`
    .replace(/\s+/g, ' ')
    .trim();

  return capitalizeFirst ? capitalizeSentence(fullText) : fullText;
}

function getScaleName(groupIndexFromRight: number, options: NumberToWordsOptions): string {
  if (groupIndexFromRight === 0) return '';
  const thousandWord = options.thousandStyle === 'ngan' ? 'ngàn' : 'nghìn';
  const cyclePos = groupIndexFromRight % 3;
  const billionCount = Math.floor(groupIndexFromRight / 3);

  const unitPrefix = cyclePos === 1 ? thousandWord : cyclePos === 2 ? 'triệu' : '';
  const billionSuffix = billionCount > 0 ? Array(billionCount).fill('tỷ').join(' ') : '';

  if (unitPrefix && billionSuffix) return `${unitPrefix} ${billionSuffix}`;
  return unitPrefix || billionSuffix;
}

function formatGroupedInteger(digits: string): string {
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function convertNumberToVietnameseWords(
  rawInput: string,
  options: NumberToWordsOptions = {
    leStyle: 'le',
    thousandStyle: 'nghin',
    fourStyle: 'bon',
    appendChan: false,
  }
): NumberToWordsResult {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return {
      cleanedDigits: '',
      isValid: false,
      isNegative: false,
      hasDecimal: false,
      integerPartRaw: '',
      decimalPartRaw: '',
      formattedNumber: '0',
      pureWordsLower: 'không',
      pureWordsCapitalized: 'Không',
      currencyWordsCapitalized: 'Không đồng',
      groupBreakdown: [],
    };
  }

  const isNegative = trimmed.startsWith('-');
  const unsigned = trimmed
    .replace(/^[+-]\s*/, '')
    .replace(/\s+/g, '')
    .replace(/(vnđ|vnd|đồng|đ)$/i, '');

  // Support Vietnamese format (dots as thousand separators, comma as decimal)
  // OR plain English decimal (single dot followed by 1-2 digits when no comma exists)
  let intStr = '';
  let decStr = '';

  if (unsigned.includes(',')) {
    const [left, ...rest] = unsigned.split(',');
    intStr = left.replace(/\D/g, '');
    decStr = rest.join('').replace(/\D/g, '');
  } else {
    const dotParts = unsigned.split('.');
    if (dotParts.length === 2 && dotParts[1].length > 0 && dotParts[1].length !== 3) {
      intStr = dotParts[0].replace(/\D/g, '');
      decStr = dotParts[1].replace(/\D/g, '');
    } else {
      intStr = unsigned.replace(/\D/g, '');
    }
  }

  intStr = intStr.replace(/^0+(?=\d)/, '');
  if (!intStr) intStr = '0';
  // Limit to 18 integer digits (hundreds of quadrillions / trăm triệu tỷ)
  if (intStr.length > MAX_DIGITS) intStr = intStr.slice(0, MAX_DIGITS);
  if (decStr.length > 6) decStr = decStr.slice(0, 6);

  const hasDecimal = decStr.length > 0;
  const formattedNumber = `${isNegative ? '-' : ''}${formatGroupedInteger(intStr)}${hasDecimal ? `,${decStr}` : ''}`;

  const groupBreakdown: { groupDigits: string; scaleLabel: string; spoken: string }[] = [];

  let integerWords = '';
  if (intStr === '0') {
    integerWords = 'không';
    groupBreakdown.push({ groupDigits: '0', scaleLabel: 'Đơn vị', spoken: 'không' });
  } else {
    const paddedLen = Math.ceil(intStr.length / 3) * 3;
    const padded = intStr.padStart(paddedLen, '0');
    const totalGroups = padded.length / 3;
    const spokenSegments: string[] = [];

    for (let i = 0; i < totalGroups; i++) {
      const chunk = padded.slice(i * 3, i * 3 + 3);
      const h = Number(chunk[0]);
      const t = Number(chunk[1]);
      const u = Number(chunk[2]);
      const groupIdxFromRight = totalGroups - 1 - i;
      const isLeading = i === 0;
      const scale = getScaleName(groupIdxFromRight, options);

      if (h === 0 && t === 0 && u === 0) {
        if (groupIdxFromRight > 0 && groupIdxFromRight % 3 === 0) {
          const prevNonZeroInBlock = spokenSegments.length > 0;
          const prevChunk1 = i >= 1 ? padded.slice((i - 1) * 3, i * 3) : '000';
          const prevChunk2 = i >= 2 ? padded.slice((i - 2) * 3, (i - 1) * 3) : '000';
          if (prevNonZeroInBlock && (prevChunk1 !== '000' || prevChunk2 !== '000')) {
            const billionWord = Array(Math.floor(groupIdxFromRight / 3))
              .fill('tỷ')
              .join(' ');
            if (!spokenSegments[spokenSegments.length - 1].endsWith('tỷ')) {
              spokenSegments.push(billionWord);
            }
          }
        }
        continue;
      }

      const groupText = readThreeDigits(chunk, !isLeading, options.leStyle, options.fourStyle);
      const cyclePos = groupIdxFromRight % 3;
      const billionCount = Math.floor(groupIdxFromRight / 3);
      let effectiveScale = scale;
      if (billionCount > 0 && cyclePos > 0) {
        let lowerInSameBillionNonZero = false;
        for (let k = 1; k <= cyclePos; k++) {
          const nextChunk = padded.slice((i + k) * 3, (i + k + 1) * 3);
          if (nextChunk && nextChunk !== '000') {
            lowerInSameBillionNonZero = true;
            break;
          }
        }
        if (lowerInSameBillionNonZero) {
          const thousandWord = options.thousandStyle === 'ngan' ? 'ngàn' : 'nghìn';
          effectiveScale = cyclePos === 1 ? thousandWord : 'triệu';
        }
      }

      const combined = effectiveScale ? `${groupText} ${effectiveScale}` : groupText;
      spokenSegments.push(combined);
      groupBreakdown.push({
        groupDigits: isLeading ? String(Number(chunk)) : chunk,
        scaleLabel: effectiveScale || 'Đơn vị',
        spoken: combined,
      });
    }

    integerWords = spokenSegments.join(' ').replace(/\s+/g, ' ').trim();
  }

  let decimalWords = '';
  if (hasDecimal) {
    if (decStr.length <= 2) {
      const decNum = Number(decStr);
      if (decStr.length === 2 && decStr.startsWith('0')) {
        decimalWords = `không ${DIGITS[Number(decStr[1])]}`;
      } else if (decNum < 10) {
        decimalWords = DIGITS[decNum];
      } else {
        decimalWords = readThreeDigits(
          `0${String(decNum).padStart(2, '0')}`,
          false,
          options.leStyle,
          options.fourStyle
        );
      }
    } else {
      decimalWords = decStr
        .split('')
        .map((d) => DIGITS[Number(d)])
        .join(' ');
    }
  }

  const signPrefix = isNegative && (intStr !== '0' || hasDecimal) ? 'âm ' : '';
  const pureWordsLower = `${signPrefix}${integerWords}${hasDecimal ? ` phẩy ${decimalWords}` : ''}`
    .replace(/\s+/g, ' ')
    .trim();

  const pureWordsCapitalized = capitalizeSentence(pureWordsLower);
  const chanSuffix = !hasDecimal && options.appendChan ? ' đồng chẵn' : ' đồng';
  const currencyWordsCapitalized = `${pureWordsCapitalized}${chanSuffix}`;

  return {
    cleanedDigits: `${isNegative ? '-' : ''}${intStr}${hasDecimal ? `,${decStr}` : ''}`,
    isValid: true,
    isNegative,
    hasDecimal,
    integerPartRaw: intStr,
    decimalPartRaw: decStr,
    formattedNumber,
    pureWordsLower,
    pureWordsCapitalized,
    currencyWordsCapitalized,
    groupBreakdown,
  };
}
