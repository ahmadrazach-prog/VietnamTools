export function formatVnd(amount: number, suffix: '₫' | 'VNĐ' | '' = '₫'): string {
  if (!Number.isFinite(amount)) return suffix ? `0 ${suffix}` : '0';
  const rounded = Math.round(amount);
  const sign = rounded < 0 ? '-' : '';
  const formatted = Math.abs(rounded)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return suffix ? `${sign}${formatted} ${suffix}` : `${sign}${formatted}`;
}

export function formatVnInteger(value: number): string {
  if (!Number.isFinite(value)) return '0';
  const rounded = Math.round(value);
  const sign = rounded < 0 ? '-' : '';
  return sign + Math.abs(rounded).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function formatVnDecimal(value: number, decimals = 2, trimTrailingZeros = false): string {
  if (!Number.isFinite(value)) return '0';
  const fixed = value.toFixed(decimals);
  let [intPart, decPart] = fixed.split('.');
  const isNeg = intPart.startsWith('-');
  if (isNeg) intPart = intPart.slice(1);
  const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  if (!decPart || decimals === 0) {
    return `${isNeg ? '-' : ''}${formattedInt}`;
  }
  if (trimTrailingZeros) {
    decPart = decPart.replace(/0+$/, '');
  }
  return decPart
    ? `${isNeg ? '-' : ''}${formattedInt},${decPart}`
    : `${isNeg ? '-' : ''}${formattedInt}`;
}

export function formatVnPercent(value: number, decimals = 2, trimTrailingZeros = true): string {
  return `${formatVnDecimal(value, decimals, trimTrailingZeros)}%`;
}

export function parseVndInput(raw: string): number {
  const cleaned = raw.replace(/[^\d]/g, '');
  if (!cleaned) return 0;
  const parsed = Number.parseInt(cleaned, 10);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function parseVnDecimalInput(raw: string): number {
  const trimmed = raw.trim().replace(/\s+/g, '');
  if (!trimmed) return 0;
  // Support both comma and dot decimal input (e.g., "8,5" or "8.5")
  const normalized = trimmed.replace(',', '.');
  const parsed = Number.parseFloat(normalized);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function formatCurrencyInputDisplay(value: number): string {
  if (!Number.isFinite(value) || value === 0) return '';
  return formatVnInteger(Math.max(0, Math.round(value)));
}
