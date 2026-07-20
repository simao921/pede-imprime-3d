import { cn } from '@/lib/cn';

export function BrandLogo({ className, mono = false }: { className?: string; mono?: boolean }) {
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <span className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-xl bg-ink-950 ring-1 ring-white/10">
        <svg viewBox="0 0 64 64" className="h-6 w-6" aria-hidden>
          <defs>
            <linearGradient id="bl" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ff8a3d" />
              <stop offset="1" stopColor="#ff2f00" />
            </linearGradient>
          </defs>
          <path d="M18 46 L32 12 L46 46 L38 46 L32 30 L26 46 Z" fill={mono ? '#fff' : 'url(#bl)'} />
          <circle cx="32" cy="50" r="3" fill="#fff" />
        </svg>
      </span>
      <div className="flex flex-col leading-none">
        <span className="font-display text-[15px] font-semibold tracking-tight text-white">
          Pede Imprime <span className="text-gradient-brand">3D</span>
        </span>
        <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.22em] text-ink-300">
          Pede · Imprime · Recebe
        </span>
      </div>
    </div>
  );
}
