import { type ReactNode } from 'react';
import { cn } from '@/lib/cn';

export function Stat({
  label,
  value,
  hint,
  icon,
  trend,
  className,
}: {
  label: string;
  value: ReactNode;
  hint?: ReactNode;
  icon?: ReactNode;
  trend?: { value: string; positive?: boolean };
  className?: string;
}) {
  return (
    <div className={cn('rounded-2xl border border-white/8 bg-white/[0.02] p-5', className)}>
      <div className="flex items-center justify-between">
        <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink-300">{label}</div>
        {icon && <span className="text-brand-400">{icon}</span>}
      </div>
      <div className="mt-3 font-display text-[26px] font-semibold leading-none text-white">{value}</div>
      <div className="mt-1.5 flex items-center gap-2 text-xs">
        {trend && (
          <span
            className={cn(
              'inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-semibold',
              trend.positive
                ? 'bg-emerald-500/15 text-emerald-300'
                : 'bg-rose-500/15 text-rose-300',
            )}
          >
            {trend.positive ? '▲' : '▼'} {trend.value}
          </span>
        )}
        {hint && <span className="text-ink-300">{hint}</span>}
      </div>
    </div>
  );
}
