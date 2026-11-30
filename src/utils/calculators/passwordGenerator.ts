export interface PasswordGeneratorOptions {
  length: number; // 8..64
  includeUppercase: boolean;
  includeLowercase: boolean;
  includeNumbers: boolean;
  includeSymbols: boolean;
  excludeAmbiguous: boolean; // Exclude 0, O, o, l, 1, I
}

export type PasswordStrengthLevel = 'weak' | 'fair' | 'strong' | 'very_strong';

export interface PasswordStrengthResult {
  poolSize: number;
  entropyBits: number;
  level: PasswordStrengthLevel;
  labelVi: string;
  labelEn: string;
  crackEstimateVi: string;
  crackEstimateEn: string;
}

const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz';
const NUMBERS = '0123456789';
const SYMBOLS = '!@#$%^&*()-_=+[]{};:,.?';
const AMBIGUOUS_REGEX = /[0Ool1I]/g;

function secureRandomIndex(maxExclusive: number): number {
  if (maxExclusive <= 1) return 0;

  if (typeof globalThis !== 'undefined' && globalThis.crypto?.getRandomValues) {
    // Rejection sampling to avoid modulo bias
    const maxUint32 = 0xffffffff;
    const limit = maxUint32 - (maxUint32 % maxExclusive);
    const buf = new Uint32Array(1);
    let val = 0;
    do {
      globalThis.crypto.getRandomValues(buf);
      val = buf[0];
    } while (val >= limit);
    return val % maxExclusive;
  }

  // Deterministic-safe fallback during non-browser SSR prerender
  return Math.floor(Math.random() * maxExclusive);
}

function getActiveCharsets(options: PasswordGeneratorOptions): string[] {
  const strip = (set: string) =>
    options.excludeAmbiguous ? set.replace(AMBIGUOUS_REGEX, '') : set;

  const sets: string[] = [];
  if (options.includeUppercase) sets.push(strip(UPPERCASE));
  if (options.includeLowercase) sets.push(strip(LOWERCASE));
  if (options.includeNumbers) sets.push(strip(NUMBERS));
  if (options.includeSymbols) sets.push(strip(SYMBOLS));

  // Fallback to lowercase if user turned everything off
  if (sets.length === 0) {
    sets.push(strip(LOWERCASE));
  }
  return sets.filter((s) => s.length > 0);
}

export function generateSecurePassword(options: PasswordGeneratorOptions): string {
  const length = Math.max(8, Math.min(64, Math.round(options.length)));
  const charsets = getActiveCharsets(options);
  const combinedPool = charsets.join('');

  const chars: string[] = [];

  // Guarantee at least one character from each enabled character class
  for (const set of charsets) {
    if (chars.length < length) {
      chars.push(set[secureRandomIndex(set.length)]);
    }
  }

  // Fill remaining characters uniformly from full pool
  while (chars.length < length) {
    chars.push(combinedPool[secureRandomIndex(combinedPool.length)]);
  }

  // Fisher-Yates unbiased shuffle using CSPRNG
  for (let i = chars.length - 1; i > 0; i--) {
    const j = secureRandomIndex(i + 1);
    const tmp = chars[i];
    chars[i] = chars[j];
    chars[j] = tmp;
  }

  return chars.join('');
}

export function evaluatePasswordStrength(
  options: PasswordGeneratorOptions
): PasswordStrengthResult {
  const length = Math.max(8, Math.min(64, Math.round(options.length)));
  const charsets = getActiveCharsets(options);
  const poolSize = charsets.reduce((acc, s) => acc + s.length, 0);
  const entropyBits =
    poolSize > 1 ? Number((length * Math.log2(poolSize)).toFixed(1)) : 0;

  if (entropyBits >= 90) {
    return {
      poolSize,
      entropyBits,
      level: 'very_strong',
      labelVi: 'Rất mạnh (Chuẩn bảo mật cao)',
      labelEn: 'Very Strong (High Security)',
      crackEstimateVi: 'Hàng tỷ năm trước tấn công vét cạn',
      crackEstimateEn: 'Billions of years against brute-force',
    };
  }
  if (entropyBits >= 65) {
    return {
      poolSize,
      entropyBits,
      level: 'strong',
      labelVi: 'Mạnh (An toàn cho tài khoản ngân hàng)',
      labelEn: 'Strong (Safe for Banking & Cloud)',
      crackEstimateVi: 'Hàng triệu năm với GPU hiện đại',
      crackEstimateEn: 'Millions of years on modern GPUs',
    };
  }
  if (entropyBits >= 48) {
    return {
      poolSize,
      entropyBits,
      level: 'fair',
      labelVi: 'Trung bình (Nên tăng độ dài ≥ 14 ký tự)',
      labelEn: 'Fair (Increase length to ≥ 14 chars)',
      crackEstimateVi: 'Vài tháng đến vài năm',
      crackEstimateEn: 'Months to a few years',
    };
  }
  return {
    poolSize,
    entropyBits,
    level: 'weak',
    labelVi: 'Yếu (Dễ bị dò tìm — hãy thêm ký tự)',
    labelEn: 'Weak (Easy to crack — add more sets)',
    crackEstimateVi: 'Vài giờ đến vài ngày',
    crackEstimateEn: 'Hours to days',
  };
}
