import { forwardRef, type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  hint?: ReactNode;
  error?: ReactNode;
  leading?: ReactNode;
  trailing?: ReactNode;
  containerClassName?: string;
};

export const Field = forwardRef<HTMLInputElement, FieldProps>(function Field(
  { label, hint, error, leading, trailing, className, containerClassName, id, ...rest },
  ref,
) {
  const inputId = id ?? rest.name;
  return (
    <div className={cn('grid gap-1.5', containerClassName)}>
      {label && (
        <label htmlFor={inputId} className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink-300">
          {label}
        </label>
      )}
      <div className="relative">
        {leading && (
          <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-300">
            {leading}
          </span>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            'field-input',
            leading ? 'pl-10' : '',
            trailing ? 'pr-10' : '',
            error && 'border-rose-500/50 focus:border-rose-500 focus:ring-rose-500/20',
            className,
          )}
          {...rest}
        />
        {trailing && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-200">
            {trailing}
          </span>
        )}
      </div>
      {error ? (
        <p className="text-xs text-rose-300">{error}</p>
      ) : (
        hint && <p className="text-xs text-ink-300">{hint}</p>
      )}
    </div>
  );
});

type TextAreaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  hint?: ReactNode;
  containerClassName?: string;
};

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(
  { label, hint, className, containerClassName, id, ...rest },
  ref,
) {
  const inputId = id ?? rest.name;
  return (
    <div className={cn('grid gap-1.5', containerClassName)}>
      {label && (
        <label htmlFor={inputId} className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink-300">
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        id={inputId}
        className={cn('field-input resize-none', className)}
        {...rest}
      />
      {hint && <p className="text-xs text-ink-300">{hint}</p>}
    </div>
  );
});
