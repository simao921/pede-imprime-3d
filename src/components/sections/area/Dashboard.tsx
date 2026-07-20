'use client';

import Link from 'next/link';
import { ArrowUpRight, Boxes, FileText, Heart, Package, Tag } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';
import { StatusBadge } from '@/components/sections/area/StatusBadge';
import { formatEUR } from '@/lib/products';
import { MOCK_ORDERS, MOCK_NOTIFICATIONS, MOCK_COUPONS, MOCK_WISHLIST } from '@/lib/mockUserData';

const STATS = [
  { label: 'Encomendas', value: String(MOCK_ORDERS.length), hint: 'nos últimos 12 meses', Icon: Package },
  { label: 'Investimento', value: formatEUR(MOCK_ORDERS.reduce((s, o) => s + o.total, 0)), hint: 'em produção 3D', Icon: FileText },
  { label: 'Wishlist', value: String(MOCK_WISHLIST.length), hint: 'produtos guardados', Icon: Heart },
];

export function Dashboard() {
  const activeOrders = MOCK_ORDERS.filter((o) => !['entregue', 'cancelada', 'devolvida'].includes(o.status));
  const lastOrder = MOCK_ORDERS[0];
  const availableCoupons = MOCK_COUPONS.slice(0, 2);
  const recentNotifications = MOCK_NOTIFICATIONS.slice(0, 3);

  return (
    <div className="flex flex-col gap-8">
      <div className="grid gap-4 sm:grid-cols-3">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.05}>
            <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-6">
              <div className="flex items-center justify-between">
                <div className="text-[11px] uppercase tracking-[0.22em] text-ink-300">{s.label}</div>
                <s.Icon size={16} className="text-brand-400" />
              </div>
              <div className="mt-3 font-display text-3xl font-semibold text-white">{s.value}</div>
              <div className="mt-1 text-xs text-ink-300">{s.hint}</div>
            </div>
          </Reveal>
        ))}
      </div>

      {lastOrder && (
        <Reveal>
          <div className="rounded-3xl border border-white/8 bg-ink-900/50 p-6 md:p-8">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[11px] uppercase tracking-[0.22em] text-ink-300">{lastOrder.number}</div>
                <h2 className="mt-1 font-display text-2xl font-semibold text-white">
                  {lastOrder.items[0]?.name}{lastOrder.items.length > 1 ? ` +${lastOrder.items.length - 1}` : ''}
                </h2>
              </div>
              <StatusBadge status={lastOrder.status} />
            </div>
            <div className="mt-6 flex items-center gap-4">
              <div className="flex-1">
                <div className="h-2 overflow-hidden rounded-full bg-white/6">
                  <div className="h-full rounded-full bg-gradient-to-r from-brand-400 to-brand-600" style={{ width: '65%' }} />
                </div>
                <div className="mt-2 text-xs text-ink-300">Progresso estimado da produção</div>
              </div>
              <Link href="/area-cliente/encomendas" className="btn-ghost">
                Ver detalhe <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </Reveal>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <Reveal>
          <div className="rounded-3xl border border-white/8 bg-white/[0.02] p-6">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-white">Encomendas ativas</h3>
              <span className="text-xs text-ink-300">{activeOrders.length}</span>
            </div>
            <ul className="mt-4 divide-y divide-white/6">
              {activeOrders.slice(0, 3).map((o) => (
                <li key={o.id} className="flex items-center justify-between py-3">
                  <div>
                    <div className="text-sm font-medium text-white">{o.number}</div>
                    <div className="text-xs text-ink-300">{new Date(o.createdAt).toLocaleDateString('pt-PT')}</div>
                  </div>
                  <StatusBadge status={o.status} compact />
                </li>
              ))}
              {activeOrders.length === 0 && <li className="py-3 text-sm text-ink-200">Sem encomendas ativas.</li>}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="rounded-3xl border border-white/8 bg-white/[0.02] p-6">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-white">Notificações</h3>
              <Link href="/area-cliente/notificacoes" className="text-xs text-brand-300 hover:text-brand-200">
                Ver todas
              </Link>
            </div>
            <ul className="mt-4 divide-y divide-white/6">
              {recentNotifications.map((n) => (
                <li key={n.id} className="py-3">
                  <div className="text-sm font-medium text-white">{n.title}</div>
                  <div className="text-xs text-ink-300">{n.body}</div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Reveal>
          <div className="rounded-3xl border border-white/8 bg-white/[0.02] p-6">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-white">Cupões disponíveis</h3>
              <Link href="/area-cliente/cupoes" className="text-xs text-brand-300 hover:text-brand-200">
                Ver todos
              </Link>
            </div>
            <ul className="mt-4 grid gap-3">
              {availableCoupons.map((c) => (
                <li key={c.code} className="flex items-center justify-between rounded-xl border border-brand-500/25 bg-brand-500/8 px-4 py-3">
                  <div>
                    <div className="font-display text-base font-semibold text-white">{c.code}</div>
                    <div className="text-xs text-ink-100">{c.label}</div>
                  </div>
                  <Tag size={16} className="text-brand-400" />
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="rounded-3xl border border-white/8 bg-white/[0.02] p-6">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-white">Acessos rápidos</h3>
              <Boxes size={16} className="text-brand-400" />
            </div>
            <div className="mt-4 grid gap-3">
              <Link href="/produtos" className="btn-ghost justify-between">
                <span>Fazer nova encomenda</span>
                <ArrowUpRight size={14} />
              </Link>
              <Link href="/area-cliente/moradas" className="btn-ghost justify-between">
                <span>Gerir moradas</span>
                <ArrowUpRight size={14} />
              </Link>
              <Link href="/area-cliente/perfil" className="btn-ghost justify-between">
                <span>Atualizar dados de perfil</span>
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
