'use client';

import Link from 'next/link';
import { ArrowUpRight, Boxes, ShoppingBag, TrendingUp, Users } from 'lucide-react';
import { Sparkline, BarChart } from '@/components/ui/Sparkline';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { DataTable } from '@/components/ui/DataTable';
import { formatEUR } from '@/lib/products';
import { KPIS, REVENUE_BY_MONTH, ADMIN_ORDERS, TOP_PRODUCTS } from '@/lib/mockAdminData';
import { ORDER_STATUS_LABEL, ORDER_STATUS_TONE } from '@/lib/types';

const MONTHS = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

export function AdminDashboard() {
  return (
    <div className="grid gap-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="section-label">Dashboard · Pede Imprime 3D</span>
          <h1 className="mt-3 font-display text-3xl font-semibold leading-tight text-white">
            Visão geral <span className="text-gradient-brand">de operações.</span>
          </h1>
        </div>
        <div className="inline-flex items-center gap-2">
          <Button variant="ghost" size="sm">Últimos 30d</Button>
          <Button size="sm" trailing={<ArrowUpRight size={14} />}>Exportar</Button>
        </div>
      </header>

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard label="Receita" value={formatEUR(KPIS.revenue.current)} change={KPIS.revenue.change} positive Icon={TrendingUp} trend={KPIS.revenue.trend} />
        <KpiCard label="Encomendas" value={KPIS.orders.current.toString()} change={KPIS.orders.change} positive Icon={ShoppingBag} trend={KPIS.orders.trend} />
        <KpiCard label="Clientes" value={KPIS.customers.current.toLocaleString('pt-PT')} change={KPIS.customers.change} positive Icon={Users} trend={KPIS.customers.trend} />
        <KpiCard label="Ticket médio" value={formatEUR(KPIS.aov.current)} change={KPIS.aov.change} positive={false} Icon={Boxes} trend={KPIS.aov.trend} />
      </div>

      {/* Chart + top produtos */}
      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <section className="rounded-2xl border border-white/8 bg-ink-900/50 p-6">
          <header className="flex items-end justify-between">
            <div>
              <div className="text-[11px] uppercase tracking-[0.2em] text-ink-300">Receita mensal</div>
              <h3 className="mt-1 font-display text-xl font-semibold text-white">
                {formatEUR(REVENUE_BY_MONTH.reduce((s, v) => s + v * 1000, 0))}
              </h3>
            </div>
            <Badge tone="success" dot>+24.2% YoY</Badge>
          </header>
          <div className="mt-6">
            <BarChart data={REVENUE_BY_MONTH} labels={MONTHS} height={200} />
          </div>
        </section>

        <section className="rounded-2xl border border-white/8 bg-ink-900/50 p-6">
          <header className="flex items-center justify-between">
            <div>
              <div className="text-[11px] uppercase tracking-[0.2em] text-ink-300">Top produtos</div>
              <h3 className="mt-1 font-display text-lg font-semibold text-white">Mais vendidos</h3>
            </div>
            <Link href="/admin/produtos" className="text-xs text-brand-300 hover:text-brand-200">
              Ver todos
            </Link>
          </header>
          <ul className="mt-5 space-y-3">
            {TOP_PRODUCTS.map((p, i) => (
              <li key={p.slug} className="flex items-center gap-3">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/6 text-xs font-semibold text-ink-100 ring-1 ring-white/10">
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="line-clamp-1 text-sm font-medium text-white">{p.name}</div>
                  <div className="text-xs text-ink-300">{p.category} · {p.sold} vendidos</div>
                </div>
                <div className="font-display text-sm font-semibold text-white">{formatEUR(p.revenue)}</div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Últimas encomendas */}
      <section className="rounded-2xl border border-white/8 bg-ink-900/50 p-6">
        <header className="mb-4 flex items-center justify-between">
          <div>
            <div className="text-[11px] uppercase tracking-[0.2em] text-ink-300">Últimas encomendas</div>
            <h3 className="mt-1 font-display text-lg font-semibold text-white">Fluxo de operações</h3>
          </div>
          <Button href="/admin/encomendas" variant="ghost" size="sm" trailing={<ArrowUpRight size={14} />}>
            Abrir gestão
          </Button>
        </header>
        <DataTable
          columns={[
            { key: 'number', header: 'Nº', render: (r) => <span className="font-mono text-xs text-white">{r.number}</span> },
            {
              key: 'customer',
              header: 'Cliente',
              render: (r) => (
                <div>
                  <div className="text-sm font-medium text-white">{r.customer}</div>
                  <div className="text-[11px] text-ink-300">{r.customerEmail}</div>
                </div>
              ),
            },
            {
              key: 'status',
              header: 'Estado',
              render: (r) => (
                <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider ${ORDER_STATUS_TONE[r.status]}`}>
                  <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
                  {ORDER_STATUS_LABEL[r.status]}
                </span>
              ),
            },
            { key: 'items', header: 'Artigos', align: 'right' },
            {
              key: 'total',
              header: 'Total',
              align: 'right',
              render: (r) => <span className="font-display text-sm font-semibold text-white">{formatEUR(r.total)}</span>,
            },
            {
              key: 'createdAt',
              header: 'Data',
              align: 'right',
              render: (r) => <span className="text-[11px] text-ink-300">{new Date(r.createdAt).toLocaleDateString('pt-PT')}</span>,
            },
          ]}
          rows={ADMIN_ORDERS.slice(0, 6)}
        />
      </section>
    </div>
  );
}

function KpiCard({
  label, value, change, positive, Icon, trend,
}: {
  label: string; value: string; change: string; positive: boolean; Icon: any; trend: number[];
}) {
  return (
    <div className="rounded-2xl border border-white/8 bg-ink-900/50 p-5">
      <div className="flex items-center justify-between">
        <div className="text-[11px] uppercase tracking-[0.2em] text-ink-300">{label}</div>
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-500/12 text-brand-300 ring-1 ring-brand-500/25">
          <Icon size={14} />
        </span>
      </div>
      <div className="mt-3 font-display text-2xl font-semibold leading-none text-white">{value}</div>
      <div className="mt-1.5 flex items-center gap-2 text-xs">
        <span
          className={`inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
            positive ? 'bg-emerald-500/15 text-emerald-300' : 'bg-rose-500/15 text-rose-300'
          }`}
        >
          {positive ? '▲' : '▼'} {change}
        </span>
        <span className="text-ink-400">vs 30d</span>
      </div>
      <div className="mt-3 h-10">
        <Sparkline data={trend} height={40} />
      </div>
    </div>
  );
}
