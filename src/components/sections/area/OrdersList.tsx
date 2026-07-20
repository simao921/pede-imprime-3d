'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Download, Search } from 'lucide-react';
import { formatEUR } from '@/lib/products';
import { MOCK_ORDERS } from '@/lib/mockUserData';
import { ORDER_STATUS_LABEL, type OrderStatus } from '@/lib/types';
import { StatusBadge } from '@/components/sections/area/StatusBadge';

const FILTERS: { key: 'all' | OrderStatus; label: string }[] = [
  { key: 'all', label: 'Todas' },
  { key: 'em-impressao', label: 'Em Impressão' },
  { key: 'expedida', label: 'Expedidas' },
  { key: 'entregue', label: 'Entregues' },
  { key: 'cancelada', label: 'Canceladas' },
];

export function OrdersList() {
  const [filter, setFilter] = useState<'all' | OrderStatus>('all');
  const [q, setQ] = useState('');

  const filtered = MOCK_ORDERS.filter((o) => {
    if (filter !== 'all' && o.status !== filter) return false;
    if (q && !`${o.number} ${o.items.map((i) => i.name).join(' ')}`.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="flex flex-col gap-6">
      <header>
        <h2 className="font-display text-2xl font-semibold text-white">Encomendas</h2>
        <p className="mt-1 text-sm text-ink-200">Histórico completo com estados atualizados pela produção.</p>
      </header>

      <div className="flex flex-wrap items-center gap-3 rounded-3xl border border-white/8 bg-ink-900/50 p-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={14} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-300" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Procurar por nº ou produto"
            className="field-input pl-10"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              className={`rounded-full px-3 py-1.5 text-xs transition ${
                filter === f.key
                  ? 'bg-brand-500 text-white shadow-glow'
                  : 'border border-white/10 bg-white/[0.03] text-ink-100 hover:border-white/25'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        <motion.ul layout className="grid gap-4">
          {filtered.map((o) => (
            <motion.li
              key={o.id}
              layout
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
            >
              <article className="rounded-3xl border border-white/8 bg-ink-900/50 p-6 md:p-8">
                <header className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.22em] text-ink-300">{o.number}</div>
                    <h3 className="mt-1 font-display text-xl font-semibold text-white">
                      {o.items[0]?.name}{o.items.length > 1 ? ` +${o.items.length - 1}` : ''}
                    </h3>
                    <div className="mt-1 text-xs text-ink-300">Feita a {new Date(o.createdAt).toLocaleDateString('pt-PT')}</div>
                  </div>
                  <StatusBadge status={o.status} />
                </header>

                <div className="mt-6 grid gap-4 md:grid-cols-[1.4fr_1fr_1fr]">
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-3">
                      {o.items.slice(0, 4).map((i) => (
                        <div key={i.slug} className="relative h-12 w-12 overflow-hidden rounded-xl border-2 border-ink-900 bg-ink-800">
                          <Image src={i.image} alt={i.name} fill sizes="48px" className="object-cover" />
                        </div>
                      ))}
                    </div>
                    <div className="text-sm text-ink-100">
                      {o.items.length} artigo{o.items.length > 1 ? 's' : ''}
                    </div>
                  </div>

                  <div>
                    <div className="text-[11px] uppercase tracking-[0.22em] text-ink-300">Total</div>
                    <div className="mt-1 font-display text-xl font-semibold text-white">{formatEUR(o.total)}</div>
                  </div>

                  <div className="flex items-end justify-end gap-2">
                    <Link href={`/area-cliente/encomendas/${o.id}`} className="btn-ghost">
                      Ver detalhe <ArrowRight size={14} />
                    </Link>
                    <button className="btn-ghost" type="button">
                      <Download size={14} /> Fatura
                    </button>
                  </div>
                </div>

                <div className="mt-6 grid gap-1">
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-ink-300">
                    <span>Última atualização: {ORDER_STATUS_LABEL[o.status]}</span>
                    {o.trackingUrl && (
                      <a href={o.trackingUrl} target="_blank" rel="noreferrer" className="text-brand-300 hover:text-brand-200 normal-case tracking-normal text-xs">
                        Seguir na CTT →
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </motion.li>
          ))}
          {filtered.length === 0 && (
            <p className="rounded-3xl border border-white/8 bg-white/[0.02] p-10 text-center text-sm text-ink-200">
              Sem encomendas para este filtro.
            </p>
          )}
        </motion.ul>
      </AnimatePresence>
    </div>
  );
}
