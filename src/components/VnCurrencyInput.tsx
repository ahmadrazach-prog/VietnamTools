import React from 'react';
import { formatCurrencyInputDisplay, formatVnInteger, parseVndInput } from '../utils/vnFormat';

export interface CurrencyPreset {
  label: string;
  value: number;
  mode: 'add' | 'set';
}

export const DEFAULT_SALARY_PRESETS: CurrencyPreset[] = [
  { label: '+1.000.000', value: 1_000_000, mode: 'add' },
  { label: '+5.000.000', value: 5_000_000, mode: 'add' },
  { label: '10.000.000', value: 10_000_000, mode: 'set' },
  { label: '20.000.000', value: 20_000_000, mode: 'set' },
  { label: '50.000.000', value: 50_000_000, mode: 'set' },
];

export const ECOMMERCE_PRICE_PRESETS: CurrencyPreset[] = [
  { label: '+50.000', value: 50_000, mode: 'add' },
  { label: '+100.000', value: 100_000, mode: 'add' },
  { label: '199.000', value: 199_000, mode: 'set' },
  { label: '299.000', value: 299_000, mode: 'set' },
  { label: '500.000', value: 500_000, mode: 'set' },
];

export const LOAN_AMOUNT_PRESETS: CurrencyPreset[] = [
  { label: '+100.000.000', value: 100_000_000, mode: 'add' },
  { label: '+500.000.000', value: 500_000_000, mode: 'add' },
  { label: '200.000.000', value: 200_000_000, mode: 'set' },
  { label: '1.000.000.000', value: 1_000_000_000, mode: 'set' },
  { label: '2.000.000.000', value: 2_000_000_000, mode: 'set' },
];

interface VnCurrencyInputProps {
  id: string;
  label: string;
  value: number;
  onChange: (value: number) => void;
  placeholder?: string;
  helperText?: string;
  presets?: CurrencyPreset[];
  showPresets?: boolean;
  suffix?: 'VNĐ' | '₫';
  disabled?: boolean;
}

export function VnCurrencyInput({
  id,
  label,
  value,
  onChange,
  placeholder = '0',
  helperText,
  presets = DEFAULT_SALARY_PRESETS,
  showPresets = false,
  suffix = 'VNĐ',
  disabled = false,
}: VnCurrencyInputProps) {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const numeric = parseVndInput(e.target.value);
    onChange(numeric);
  };

  const applyPreset = (preset: CurrencyPreset) => {
    if (disabled) return;
    if (preset.mode === 'add') {
      onChange(Math.max(0, value + preset.value));
    } else {
      onChange(preset.value);
    }
  };

  return (
    <div className="space-y-2 sm:space-y-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <label htmlFor={id} className="block text-sm font-medium text-slate-800">
          {label}
        </label>
        {value > 0 && (
          <span className="text-xs font-mono tabular-nums text-slate-500">
            {formatVnInteger(value)} ₫
          </span>
        )}
      </div>

      <div className="relative">
        <input
          id={id}
          type="text"
          inputMode="numeric"
          enterKeyHint="done"
          autoComplete="off"
          spellCheck={false}
          disabled={disabled}
          value={formatCurrencyInputDisplay(value)}
          onChange={handleInputChange}
          placeholder={placeholder}
          className="min-h-[48px] sm:min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 pr-14 font-mono text-base font-semibold tabular-nums text-slate-900 placeholder:font-sans placeholder:font-normal placeholder:text-slate-400 transition-colors focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500"
        />
        <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-xs font-medium text-slate-500">
          {suffix}
        </span>
      </div>

      {helperText && <p className="text-xs text-slate-500">{helperText}</p>}

      {showPresets && presets.length > 0 && !disabled && (
        <div className="flex flex-wrap gap-2.5 sm:gap-2 pt-2 sm:pt-1">
          {presets.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => applyPreset(preset)}
              className="inline-flex min-h-[44px] min-w-[44px] sm:min-h-[34px] sm:min-w-0 items-center justify-center rounded-md border border-slate-200 bg-slate-50 px-3.5 py-2.5 sm:px-2.5 sm:py-1 font-mono text-xs font-medium tabular-nums text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap shrink-0"
            >
              {preset.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
