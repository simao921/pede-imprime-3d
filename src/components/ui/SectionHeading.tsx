import { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Reveal } from '@/components/motion/Reveal';

type Props = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: 'left' | 'center';
  size?: 'md' | 'lg';
  className?: string;
};

export function SectionHeading({
  eyebrow, title, description, align = 'left', size = 'lg', className,
}: Props) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4',
        align === 'center' && 'items-center text-center',
        className,
      )}
    >
      {eyebrow && (
        <Reveal>
          <span className="section-label">{eyebrow}</span>
        </Reveal>
      )}
      <Reveal delay={0.04}>
        <h2
          className={cn(
            'font-display font-semibold text-white',
            size === 'lg'
              ? 'text-[clamp(2rem,4.4vw,3.75rem)] leading-[1.05] tracking-[-0.025em] max-w-[26ch]'
              : 'text-[clamp(1.5rem,3vw,2.25rem)] leading-[1.15] tracking-[-0.02em] max-w-[36ch]',
          )}
        >
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.1}>
          <p
            className={cn(
              'text-base leading-relaxed text-ink-200 md:text-lg max-w-[64ch]',
              align === 'center' && 'mx-auto',
            )}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
