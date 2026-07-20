import { type ReactNode } from 'react';
import { cn } from '@/lib/cn';

type Pad = 'sm' | 'md' | 'lg' | 'xl';
const paddings: Record<Pad, string> = {
  sm: 'py-14 md:py-20',
  md: 'py-20 md:py-28',
  lg: 'py-24 md:py-36',
  xl: 'py-28 md:py-44',
};

export function Section({
  as: Tag = 'section',
  pad = 'md',
  className,
  children,
  containerClassName,
}: {
  as?: 'section' | 'div';
  pad?: Pad;
  className?: string;
  children: ReactNode;
  containerClassName?: string;
}) {
  return (
    <Tag className={cn('relative', paddings[pad], className)}>
      <div className={cn('container-x', containerClassName)}>{children}</div>
    </Tag>
  );
}

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('container-x', className)}>{children}</div>;
}
