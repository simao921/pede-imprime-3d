'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Check, Download, ExternalLink } from 'lucide-react';
import { formatEUR } from '@/lib/products';
import { ORDER_STATUS_FLOW, ORDER_STATUS_LABEL, type Order } from '@/lib/types';
import { StatusBadge } from '@/components/sections/area/StatusBadge';

export function OrderDetail({ order }: { order: Order }) {
  const currentIndex = ORDER_STATUS_FLOW.indexOf(order.status);

  return (
    <div className="flex flex-col gap-8">
      <Link href="/area-cliente/encomendas" className="inline-flex items-center gap-2 text-sm text-ink-200 hover:text-white">
        <ArrowLeft size={14} /> Todas as encomendas
      </Link>

      <header className="flex flex-wrap items-start justify-between gap-4 rounded-3xl border border-white/8 bg-ink-900/50 p-6 md:p-8">
        <div>
          <div className="text-[11px] uppercase tracking-[0.22em] text-ink-300">Encomenda</div>
          <h2 className="mt-1 font-display text-2xl font-semibold text-white">{order.number}</h2>
          <div className="mt-1 text-sm text-ink-200">Criada a {new Date(order.createdAt).toLocaleString('pt-PT')}</div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge status={order.status} />
          {order.trackingUrl && (
            <a href={order.trackingUrl} target="_blank" rel="noreferrer" className="btn-ghost">
              Seguir CTT <ExternalLink size={14} />
            </a>
          )}
          <button className="btn-ghost" type="button">
            <Download size={14} /> Fatura
          </button>
        </div>
      </header>

      {/* Timeline */}
      <section className="rounded-3xl border border-white/8 bg-white/[0.02] p-6 md:p-8">
        <h3 className="font-display text-lg font-semibold text-white">Estado da encomenda</h3>
        <ol className="mt-6 grid gap-4">
          {ORDER_STATUS_FLOW.map((s, i) => {
            const done = i <= currentIndex;
            const active = i === currentIndex;
            const event = order.timeline.find((t) => t.status === s);
            return (
              <li key={s} className="flex items-start gap-4">
                <div className="flex flex-col items-center">
                  <span
                    className={`grid h-9 w-9 place-items-center rounded-full ring-1 transition ${
                      done
                        ? 'bg-brand-500 text-white ring-brand-500'
                        : 'bg-white/[0.03] text-ink-300 ring-white/10'
                    }`}
                  >
                    {done ? <Check size={14} /> : <span className="text-xs">{i + 1}</span>}
                  </span>
                  {i < ORDER_STATUS_FLOW.length - 1 && (
                    <span className={`mt-1 h-8 w-px ${done ? 'bg-brand-500/60' : 'bg-white/8'}`} />
                  )}
                </div>
                <div className="flex-1 pb-2">
                  <div className={`font-medium ${active ? 'text-white' : done ? 'text-ink-100' : 'text-ink-300'}`}>
                    {ORDER_STATUS_LABEL[s]}
                  </div>
                  {event && (
                    <div className="mt-0.5 text-xs text-ink-300">
                      {new Date(event.at).toLocaleString('pt-PT')}
                      {event.note && <span> · {event.note}</span>}
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-3xl border border-white/8 bg-white/[0.02] p-6 md:p-8">
          <h3 className="font-display text-lg font-semibold text-white">Artigos</h3>
          <ul className="mt-4 divide-y divide-white/6">
            {order.items.map((it) => (
              <li key={it.slug} className="flex items-center gap-4 py-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-ink-800">
                  <Image src={it.image} alt={it.name} fill sizes="64px" className="object-cover" />
                </div>
                <div className="flex-1">
                  <Link href={`/produtos/${it.slug}`} className="font-medium text-white hover:text-brand-300">
                    {it.name}
                  </Link>
                  <div className="text-xs text-ink-300">
                    {it.qty} × {formatEUR(it.price)}
                    {(it.color || it.material) && <span> · {[it.material, it.color].filter(Boolean).join(' · ')}</span>}
                  </div>
                </div>
                <div className="font-display text-base font-semibold text-white">
                  {formatEUR(it.qty * it.price)}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <aside className="rounded-3xl border border-white/8 bg-white/[0.02] p-6 md:p-8">
          <h3 className="font-display text-lg font-semibold text-white">Resumo</h3>
          <dl className="mt-4 space-y-2 text-sm">
            <Row label="Subtotal" value={formatEUR(order.subtotal)} />
            {order.discount > 0 && <Row label={`Cupão${order.couponCode ? ` (${order.couponCode})` : ''}`} value={`− ${formatEUR(order.discount)}`} tone="text-emerald-300" />}
            <Row label="IVA" value={formatEUR(order.vat)} />
            <Row label="Envio" value={order.shipping === 0 ? 'Grátis' : formatEUR(order.shipping)} />
            <div className="hairline my-2" />
            <div className="flex items-baseline justify-between">
              <dt className="text-[11px] uppercase tracking-[0.22em] text-ink-300">Total</dt>
              <dd className="font-display text-2xl font-semibold text-white">{formatEUR(order.total)}</dd>
            </div>
          </dl>

          <div className="mt-6">
            <h4 className="text-[11px] uppercase tracking-[0.22em] text-ink-300">Morada de entrega</h4>
            <div className="mt-2 rounded-2xl border border-white/8 bg-white/[0.02] p-4 text-sm text-ink-100">
              <div className="font-medium text-white">{order.address.fullName}</div>
              <div>{order.address.street}</div>
              <div>{order.address.postalCode} · {order.address.city}</div>
              <div>{order.address.country}</div>
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}

function Row({ label, value, tone }: { label: string; value: string; tone?: string }) {
  return (
    <div className="flex items-baseline justify-between">
      <dt className="text-ink-300">{label}</dt>
      <dd className={tone ?? 'text-white'}>{value}</dd>
    </div>
  );
}
