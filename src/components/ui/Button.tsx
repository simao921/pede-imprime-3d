import Link from 'next/link';
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'subtle' | 'danger';
type Size = 'sm' | 'md' | 'lg' | 'icon';

const base =
  'relative inline-flex items-center justify-center gap-2 font-medium rounded-full whitespace-nowrap ' +
  'transition-[transform,background-color,border-color,box-shadow,color] duration-200 ease-out ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950 ' +
  'disabled:opacity-60 disabled:pointer-events-none';

const variants: Record<Variant, string> = {
  primary:
    'text-white bg-gradient-to-br from-brand-400 to-brand-600 shadow-[0_12px_40px_-12px_rgba(255,92,0,0.55),inset_0_1px_0_rgba(255,255,255,0.35)] ' +
    'hover:from-brand-300 hover:to-brand-500 hover:-translate-y-px active:translate-y-0',
  secondary:
    'text-white bg-white/[0.06] border border-white/12 hover:bg-white/[0.10] hover:border-white/20',
  ghost:
    'text-ink-100 bg-white/[0.03] border border-white/8 hover:bg-white/[0.07] hover:border-white/16 hover:text-white',
  outline:
    'text-white bg-transparent border border-brand-500/50 hover:bg-brand-500/10',
  subtle:
    'text-ink-100 hover:text-white hover:bg-white/5',
  danger:
    'text-rose-100 bg-rose-500/15 border border-rose-500/25 hover:bg-rose-500/25',
};

const sizes: Record<Size, string> = {
  sm: 'text-[13px] px-3.5 py-1.5 h-8',
  md: 'text-sm px-4 py-2 h-10',
  lg: 'text-[15px] px-5 py-2.5 h-12',
  icon: 'h-10 w-10 p-0',
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  leading?: ReactNode;
  trailing?: ReactNode;
  loading?: boolean;
  className?: string;
  children?: ReactNode;
};

type ButtonAsButtonProps = CommonProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & {
  href?: undefined;
};

type ButtonAsLinkProps = CommonProps & {
  href: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  'aria-label'?: string;
};

type Props = ButtonAsButtonProps | ButtonAsLinkProps;

export const Button = forwardRef<HTMLButtonElement, Props>(function Button(
  { variant = 'primary', size = 'md', leading, trailing, loading, className, children, ...rest }: Props,
  ref,
) {
  const cls = cn(base, variants[variant], sizes[size], className);
  const inner = (
    <>
      {loading && <Spinner />}
      {!loading && leading}
      {children}
      {!loading && trailing}
    </>
  );

  if ('href' in rest && rest.href) {
    const { href, target, rel, onClick, ...linkRest } = rest;
    return (
      <Link href={href} target={target} rel={rel} onClick={onClick} className={cls} {...linkRest}>
        {inner}
      </Link>
    );
  }

  const { ...buttonRest } = rest as ButtonAsButtonProps;
  return (
    <button ref={ref} type={buttonRest.type ?? 'button'} disabled={loading || buttonRest.disabled} className={cls} {...buttonRest}>
      {inner}
    </button>
  );
});

function Spinner() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" className="animate-spin" aria-hidden>
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="3" opacity="0.25" />
      <path d="M21 12a9 9 0 0 1-9 9" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
