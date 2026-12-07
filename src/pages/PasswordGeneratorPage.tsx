import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { CalculatorPageLayout } from '../components/CalculatorPageLayout';
import { CalculatorToolbar } from '../components/CalculatorToolbar';
import { Checkbox, NumberField, ResultHero, ToolCard, ToolGrid } from '../components/ToolFields';
import { useLanguage } from '../context/LanguageContext';
import { CALCULATOR_BY_SLUG } from '../data/calculatorsRegistry';
import {
  evaluatePasswordStrength,
  generateSecurePassword,
  type PasswordGeneratorOptions,
} from '../utils/calculators/passwordGenerator';

const DEFAULT_OPTIONS: PasswordGeneratorOptions = {
  length: 16,
  includeUppercase: true,
  includeLowercase: true,
  includeNumbers: true,
  includeSymbols: true,
  excludeAmbiguous: true,
};

export function PasswordGeneratorPage() {
  const meta = CALCULATOR_BY_SLUG['/tao-mat-khau-ngau-nhien/'];
  const { tr } = useLanguage();
  const [options, setOptions] = useState<PasswordGeneratorOptions>(DEFAULT_OPTIONS);
  // Generated only in the browser (crypto.getRandomValues) — never in the prerendered HTML,
  // so no two visitors ever see the same password.
  const [password, setPassword] = useState<string>('');

  const regenerate = useCallback((opts: PasswordGeneratorOptions) => {
    setPassword(generateSecurePassword(opts));
  }, []);

  useEffect(() => {
    regenerate(options);
  }, [options, regenerate]);

  const strength = useMemo(() => evaluatePasswordStrength(options), [options]);
  const update = (patch: Partial<PasswordGeneratorOptions>) => setOptions((prev) => ({ ...prev, ...patch }));

  return (
    <CalculatorPageLayout meta={meta}>
      <ToolCard>
        <CalculatorToolbar
          onLoadSample={() => setOptions({ ...DEFAULT_OPTIONS, length: 24 })}
          onReset={() => setOptions(DEFAULT_OPTIONS)}
          getCopyText={() => password}
        />
        <ToolGrid
          inputs={
            <>
              <NumberField
                id="pw-len"
                label={tr('Độ dài mật khẩu (8 – 64 ký tự)', 'Password length (8 – 64)')}
                value={options.length}
                onChange={(v) => update({ length: Math.max(8, Math.min(64, Math.round(v) || 8)) })}
                min={8}
                max={64}
              />
              <input
                type="range"
                min={8}
                max={64}
                value={options.length}
                onChange={(e) => update({ length: Number(e.target.value) })}
                aria-label={tr('Độ dài mật khẩu', 'Password length')}
                className="w-full accent-emerald-600"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2">
                <Checkbox id="pw-up" label={tr('Chữ hoa (A–Z)', 'Uppercase (A–Z)')} checked={options.includeUppercase} onChange={(v) => update({ includeUppercase: v })} />
                <Checkbox id="pw-low" label={tr('Chữ thường (a–z)', 'Lowercase (a–z)')} checked={options.includeLowercase} onChange={(v) => update({ includeLowercase: v })} />
                <Checkbox id="pw-num" label={tr('Chữ số (0–9)', 'Numbers (0–9)')} checked={options.includeNumbers} onChange={(v) => update({ includeNumbers: v })} />
                <Checkbox id="pw-sym" label={tr('Ký tự đặc biệt (!@#…)', 'Symbols (!@#…)')} checked={options.includeSymbols} onChange={(v) => update({ includeSymbols: v })} />
                <Checkbox id="pw-amb" label={tr('Bỏ ký tự dễ nhầm (0, O, l, 1, I)', 'Exclude look-alikes (0, O, l, 1, I)')} checked={options.excludeAmbiguous} onChange={(v) => update({ excludeAmbiguous: v })} />
              </div>
              <button
                type="button"
                onClick={() => regenerate(options)}
                className="min-h-[44px] w-full rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                {tr('Tạo mật khẩu mới', 'Generate new password')}
              </button>
              <p className="text-xs text-slate-500">
                {tr(
                  'Mật khẩu được tạo ngay trên trình duyệt của bạn bằng bộ sinh số ngẫu nhiên an toàn (Web Crypto) và không được gửi về máy chủ.',
                  'Passwords are generated in your browser with a secure random generator (Web Crypto) and never sent to our server.'
                )}
              </p>
            </>
          }
          results={
            <ResultHero
              label={tr('Mật khẩu của bạn', 'Your password')}
              value={password || '••••••••••••••••'}
              note={tr(strength.labelVi, strength.labelEn)}
              stats={[
                { label: tr('Độ mạnh (entropy)', 'Entropy'), value: `${String(strength.entropyBits).replace('.', ',')} bit` },
                { label: tr('Thời gian dò tìm ước tính', 'Estimated crack time'), value: tr(strength.crackEstimateVi, strength.crackEstimateEn) },
              ]}
            />
          }
        />
      </ToolCard>
    </CalculatorPageLayout>
  );
}
