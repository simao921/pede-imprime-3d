'use client';

import { useMemo, useState } from 'react';
import { Mail, Search, UserPlus } from 'lucide-react';
import { DataTable } from '@/components/ui/DataTable';
import { Field } from '@/components/ui/Field';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ADMIN_CUSTOMERS } from '@/lib/mockAdminData';
import { formatEUR } from '@/lib/products';

const TIER_TONE: Record<string, 'brand' | 'warning' | 'neutral'> = {
  Gold: 'brand',
  Prata: 'neutral',
  Bronze: 'warning',
};

export function AdminCustomers() {
  const [q, setQ] = useState('');
  const rows = useMemo(
    () => ADMIN_CUSTOMERS.filter((c) => !q || `${c.name} ${c.email}`.toLowerCase().includes(q.toLowerCase())),
    [q],
  );

  return (
    <div className="grid gap-5">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="section-label">Clientes</span>
          <h1 className="mt-3 font-display text-3xl font-semibold leading-tight text-white">Base de clientes</h1>
        </div>
        <Button size="sm" leading={<UserPlus size={14} />}>Adicionar</Button>
      </header>

      <div className="w-full md:max-w-sm">
        <Field placeholder="Procurar por nome ou email" value={q} onChange={(e) => setQ(e.target.value)} leading={<Search size={13} />} />
      </div>

      <DataTable
        rows={rows}
        columns={[
          {
            key: 'name',
            header: 'Cliente',
            render: (c) => (
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-brand-600 text-xs font-semibold text-white">
                  {c.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                </span>
                <div>
                  <div className="text-sm font-medium text-white">{c.name}</div>
                  <div className="text-[11px] text-ink-300">{c.email}</div>
                </div>
              </div>
            ),
          },
          { key: 'tier', header: 'Nível', render: (c) => <Badge tone={TIER_TONE[c.tier]} size="xs">{c.tier}</Badge> },
          { key: 'orders', header: 'Encomendas', align: 'right' },
          { key: 'totalSpent', header: 'Investimento', align: 'right', render: (c) => <span className="font-display text-sm font-semibold text-white">{formatEUR(c.totalSpent)}</span> },
          { key: 'since', header: 'Cliente desde', align: 'right', render: (c) => <span className="text-xs text-ink-300">{new Date(c.since).toLocaleDateString('pt-PT')}</span> },
          {
            key: 'actions',
            header: '',
            align: 'right',
            render: () => (
              <button className="grid h-8 w-8 place-items-center rounded-full text-ink-200 hover:bg-white/8 hover:text-white" aria-label="Enviar email">
                <Mail size={13} />
              </button>
            ),
          },
        ]}
      />
    </div>
  );
}
