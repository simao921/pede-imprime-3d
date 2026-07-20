'use client';

import { Copy, Tag } from 'lucide-react';
import { MOCK_COUPONS } from '@/lib/mockUserData';
import { toast } from '@/components/ui/Toaster';

export function CouponsList() {
  return (
    <div className="flex flex-col gap-6">
      <header>
        <h2 className="font-display text-2xl font-semibold text-white">Cupões disponíveis</h2>
        <p className="mt-1 text-sm text-ink-200">Códigos ativos na sua conta Pede Imprime 3D.</p>
      </header>

      <ul className="grid gap-4 md:grid-cols-2">
        {MOCK_COUPONS.map((c) => (
          <li key={c.code} className="rounded-3xl border border-brand-500/25 bg-gradient-to-br from-brand-500/10 to-brand-700/5 p-6">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-brand-200">
                <Tag size={12} /> {c.kind === 'percent' ? 'Percentagem' : 'Valor fixo'}
              </span>
              <span className="rounded-full bg-white/8 px-2 py-0.5 text-[10px] font-medium text-white">
                {c.kind === 'percent' ? `−${c.value}%` : `− €${c.value}`}
              </span>
            </div>
            <div className="mt-3 font-display text-2xl font-semibold text-white">{c.code}</div>
            <p className="mt-1 text-sm text-ink-100">{c.label}</p>
            {c.minSubtotal && (
              <p className="mt-2 text-xs text-ink-300">Mínimo €{c.minSubtotal}</p>
            )}
            <button
              type="button"
              className="btn-ghost mt-4 w-full justify-center"
              onClick={() => {
                if (typeof navigator !== 'undefined' && navigator.clipboard) {
                  navigator.clipboard.writeText(c.code);
                }
                toast({ title: 'Cupão copiado', body: c.code });
              }}
            >
              <Copy size={14} /> Copiar código
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
