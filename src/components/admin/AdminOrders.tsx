'use client';

import { useMemo, useState } from 'react';
import { Download, Eye, Filter, Search } from 'lucide-react';
import { DataTable } from '@/components/ui/DataTable';
import { Field } from '@/components/ui/Field';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { formatEUR } from '@/lib/products';
import { ADMIN_ORDERS } from '@/lib/mockAdminData';
import { ORDER_STATUS_LABEL, ORDER_STATUS_TONE, type OrderStatus } from '@/lib/types';
import { cn } from '@/lib/cn';

const STATUS_TABS: { key: 'all' | OrderStatus; label: string }[] = [
  { key: 'all', label: 'Todas' },
  { key: 'pendente', label: 'Pendente' },
  { key: 'pagamento-confirmado', label: 'Confirmadas' },
  { key: 'em-producao', label: 'Em Produção' },
  { key: 'em-impressao', label: 'Em Impressão' },
  { key: 'expedida', label: 'Expedidas' },
  { key: 'entregue', label: 'Entregues' },
];

export function AdminOrders() {
  const [tab, setTab] = useState<(typeof STATUS_TABS)[number]['key']>('all');
  const [q, setQ] = useState('');

  const rows = useMemo(() => {
    return ADMIN_ORDERS.filter((o) => {
      if (tab !== 'all' && o.status !== tab) return false;
      if (q && !`${o.number} ${o.customer} ${o.customerEmail}`.toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
  }, [tab, q]);

  return (
    <div className="grid gap-5">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="section-label">Encomendas</span>
          <h1 className="mt-3 font-display text-3xl font-semibold leading-tight text-white">Gestão de encomendas</h1>
        </div>
        <div className="inline-flex items-center gap-2">
          <Button variant="ghost" size="sm" leading={<Filter size={14} />}>Filtros</Button>
          <Button size="sm" leading={<Download size={14} />}>Exportar CSV</Button>
        </div>
      </header>

      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-white/8 bg-ink-900/50 p-2">
        {STATUS_TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={cn(
              'rounded-full px-3 py-1.5 text-xs font-medium transition',
              tab === t.key
                ? 'bg-white/10 text-white'
                : 'text-ink-200 hover:bg-white/5 hover:text-white',
            )}
          >
            {t.label}
          </button>
        ))}
        <div className="ml-auto w-full md:max-w-xs">
          <Field
            placeholder="Procurar por nº, cliente, email"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            leading={<Search size={13} />}
          />
        </div>
      </div>

      <DataTable
        rows={rows}
        columns={[
          {
            key: 'number',
            header: 'Encomenda',
            render: (r) => (
              <div>
                <div className="font-mono text-xs font-medium text-white">{r.number}</div>
                <div className="text-[10px] text-ink-300">{new Date(r.createdAt).toLocaleString('pt-PT')}</div>
              </div>
            ),
          },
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
            key: 'total', header: 'Total', align: 'right',
            render: (r) => <span className="font-display text-sm font-semibold text-white">{formatEUR(r.total)}</span>,
          },
          {
            key: 'actions', header: '', align: 'right',
            render: () => (
              <button className="grid h-8 w-8 place-items-center rounded-full text-ink-200 hover:bg-white/8 hover:text-white" aria-label="Ver">
                <Eye size={13} />
              </button>
            ),
          },
        ]}
      />

      <p className="text-[11px] text-ink-300">
        <Badge tone="info" size="xs" className="mr-2">Info</Badge>
        Alterações de estado feitas aqui refletem-se automaticamente na Área Cliente.
      </p>
    </div>
  );
}
