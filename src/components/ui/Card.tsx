import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

type Variant = 'default' | 'raised' | 'glass' | 'flat';
type Pad = 'none' | 'sm' | 'md' | 'lg';

const variants: Record<Variant, string> = {
  default:
    'bg-white/[0.025] border border-white/8 rounded-2xl',
  raised:
    'bg-ink-900/70 border border-white/8 rounded-2xl shadow-[0_20px_60px_-30px_rgba(0,0,0,0.6)]',
  glass:
    'bg-white/[0.05] border border-white/10 backdrop-blur-2xl rounded-2xl',
  flat:
    'bg-transparent border border-white/6 rounded-2xl',
};

const pads: Record<Pad, string> = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8 md:p-10',
};

type Props = {
  variant?: Variant;
  pad?: Pad;
  interactive?: boolean;
  className?: string;
  children?: ReactNode;
} & HTMLAttributes<HTMLDivElement>;

export const Card = forwardRef<HTMLDivElement, Props>(function Card(
  { variant = 'default', pad = 'md', interactive, className, children, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cn(
        variants[variant],
        pads[pad],
        interactive && 'transition-[transform,border-color,background-color] duration-200 hover:border-white/15 hover:-translate-y-0.5',
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
});

export function CardHeader({ title, description, action, className }: {
  title: ReactNode; description?: ReactNode; action?: ReactNode; className?: string;
}) {
  return (
    <header className={cn('flex items-start justify-between gap-4', className)}>
      <div>
        <h3 className="font-display text-lg font-semibold text-white leading-tight">{title}</h3>
        {description && <p className="mt-1 text-sm text-ink-200">{description}</p>}
      </div>
      {action}
    </header>
  );
}
