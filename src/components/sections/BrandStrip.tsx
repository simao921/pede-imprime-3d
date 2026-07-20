import { Award, Cpu, Layers, ShieldCheck, Sparkles, Zap } from 'lucide-react';

const CHIPS = [
  { Icon: Award, label: 'Design Portugal' },
  { Icon: Zap, label: 'Entrega 48h' },
  { Icon: Layers, label: 'Multi-material' },
  { Icon: Cpu, label: 'CoreXY 500 mm/s' },
  { Icon: ShieldCheck, label: 'Garantia total' },
  { Icon: Sparkles, label: 'Acabamento premium' },
];

export function BrandStrip() {
  return (
    <section aria-label="Certificações" className="relative border-y border-white/5 bg-ink-900/60 py-6">
      <div className="container-x">
        <div className="flex items-center gap-3 overflow-hidden">
          <span className="hidden shrink-0 text-xs font-medium uppercase tracking-[0.22em] text-ink-300 md:inline-block">
            Confiado por engenheiros e criadores
          </span>
          <div className="relative flex-1 overflow-hidden">
            <div className="flex w-max animate-marquee gap-3">
              {[...CHIPS, ...CHIPS].map(({ Icon, label }, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-ink-100"
                >
                  <Icon size={14} className="text-brand-400" />
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
