import { type ReactNode } from 'react';
import { cn } from '@/lib/cn';

type Tone = 'neutral' | 'brand' | 'success' | 'warning' | 'info' | 'danger';
type Size = 'xs' | 'sm';

const tones: Record<Tone, string> = {
  neutral: 'bg-white/[0.06] text-ink-100 border border-white/10',
  brand:   'bg-brand-500/12 text-brand-300 border border-brand-500/25',
  success: 'bg-emerald-500/12 text-emerald-300 border border-emerald-500/25',
  warning: 'bg-amber-500/12 text-amber-300 border border-amber-500/25',
  info:    'bg-sky-500/12 text-sky-300 border border-sky-500/25',
  danger:  'bg-rose-500/12 text-rose-300 border border-rose-500/25',
};

const sizes: Record<Size, string> = {
  xs: 'text-[10px] px-2 py-0.5',
  sm: 'text-[11px] px-2.5 py-1',
};

export function Badge({
  tone = 'neutral',
  size = 'sm',
  dot,
  className,
  children,
}: {
  tone?: Tone;
  size?: Size;
  dot?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full font-medium uppercase tracking-wider whitespace-nowrap',
        tones[tone],
        sizes[size],
        className,
      )}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />}
      {children}
    </span>
  );
}
