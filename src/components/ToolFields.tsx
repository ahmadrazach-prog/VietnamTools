import React from 'react';

/** Small shared form controls for the simple utility calculators (same look as existing pages). */

const INPUT_CLASS =
  'mt-2 sm:mt-1.5 min-h-[48px] sm:min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 sm:py-2 font-mono text-sm font-semibold tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none';

export function ToolCard({ children }: { children: React.ReactNode }) {
  return <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">{children}</div>;
}

export function ToolGrid({ inputs, results }: { inputs: React.ReactNode; results: React.ReactNode }) {
  return (
    <div className="mt-6 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
      <div className="space-y-5 lg:col-span-7">{inputs}</div>
      <div className="space-y-4 lg:col-span-5">{results}</div>
    </div>
  );
}

interface NumberFieldProps {
  id: string;
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  suffix?: string;
  hint?: string;
}

export function NumberField({ id, label, value, onChange, min, max, step, suffix, hint }: NumberFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-slate-800">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          step={step}
          value={Number.isFinite(value) ? value : ''}
          onChange={(e) => {
            const next = Number.parseFloat(e.target.value);
            onChange(Number.isFinite(next) ? next : 0);
          }}
          className={`${INPUT_CLASS} ${suffix ? 'pr-12' : ''}`}
        />
        {suffix && (
          <span className="pointer-events-none absolute inset-y-0 right-3 mt-1 flex items-center text-xs text-slate-500">
            {suffix}
          </span>
        )}
      </div>
      {hint && <p className="mt-1.5 text-xs text-slate-500">{hint}</p>}
    </div>
  );
}

interface DateFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
}

export function DateField({ id, label, value, onChange }: DateFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-slate-800">
        {label}
      </label>
      <input id={id} type="date" value={value} onChange={(e) => onChange(e.target.value)} className={INPUT_CLASS} />
    </div>
  );
}

interface SegmentedOption<T extends string> {
  id: T;
  label: string;
}

interface SegmentedProps<T extends string> {
  label?: string;
  value: T;
  options: SegmentedOption<T>[];
  onChange: (value: T) => void;
}

export function Segmented<T extends string>({ label, value, options, onChange }: SegmentedProps<T>) {
  return (
    <div>
      {label && <span className="mb-2 block text-sm font-medium text-slate-800">{label}</span>}
      <div className="flex flex-wrap gap-1.5 rounded-lg bg-slate-100 p-1.5 sm:p-1">
        {options.map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => onChange(opt.id)}
            aria-pressed={value === opt.id}
            className={`min-h-[44px] flex-1 rounded-md px-2.5 py-2 text-xs font-semibold transition-colors sm:min-h-[38px] ${
              value === opt.id ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

interface CheckboxProps {
  id: string;
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function Checkbox({ id, label, checked, onChange }: CheckboxProps) {
  return (
    <label htmlFor={id} className="flex min-h-[44px] cursor-pointer items-center gap-2.5 text-sm text-slate-800">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 rounded border-slate-300 accent-emerald-600"
      />
      {label}
    </label>
  );
}

interface ResultHeroProps {
  label: string;
  value: string;
  note?: React.ReactNode;
  stats?: { label: string; value: string }[];
}

export function ResultHero({ label, value, note, stats }: ResultHeroProps) {
  return (
    <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-5">
      <p className="text-xs font-semibold text-emerald-800">{label}</p>
      <p className="mt-1 break-all font-mono text-3xl font-extrabold tabular-nums text-slate-900 sm:text-4xl">{value}</p>
      {note && <p className="mt-1.5 text-xs text-slate-600">{note}</p>}
      {stats && stats.length > 0 && (
        <div className="mt-4 grid grid-cols-2 gap-3 border-t border-emerald-200/70 pt-4 text-xs">
          {stats.map((s) => (
            <div key={s.label}>
              <span className="block text-slate-600">{s.label}</span>
              <span className="mt-0.5 block font-mono text-sm font-bold tabular-nums text-slate-900">{s.value}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function TextArea({
  id,
  label,
  value,
  onChange,
  rows = 8,
  readOnly,
  placeholder,
}: {
  id: string;
  label: string;
  value: string;
  onChange?: (value: string) => void;
  rows?: number;
  readOnly?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-slate-800">
        {label}
      </label>
      <textarea
        id={id}
        rows={rows}
        value={value}
        readOnly={readOnly}
        placeholder={placeholder}
        onChange={(e) => onChange?.(e.target.value)}
        className={`mt-2 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none sm:mt-1.5 ${
          readOnly ? 'bg-slate-50' : 'bg-white'
        }`}
      />
    </div>
  );
}

/** Today's date as YYYY-MM-DD in local time. */
export function todayIsoLocal(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}
