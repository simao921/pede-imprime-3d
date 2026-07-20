'use client';

import { Plus, Tag, Trash2 } from 'lucide-react';
import { DataTable } from '@/components/ui/DataTable';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { MOCK_COUPONS } from '@/lib/mockUserData';

export function AdminCoupons() {
  return (
    <div className="grid gap-5">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="section-label">Cupões</span>
          <h1 className="mt-3 font-display text-3xl font-semibold leading-tight text-white">Códigos promocionais</h1>
        </div>
        <Button size="sm" leading={<Plus size={14} />}>Criar cupão</Button>
      </header>

      <DataTable
        rows={MOCK_COUPONS.map((c) => ({ ...c, id: c.code }))}
        columns={[
          {
            key: 'code',
            header: 'Código',
            render: (c) => (
              <div className="inline-flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-500/12 text-brand-300 ring-1 ring-brand-500/25">
                  <Tag size={13} />
                </span>
                <span className="font-mono text-sm font-semibold text-white">{c.code}</span>
              </div>
            ),
          },
          { key: 'label', header: 'Descrição', render: (c) => <span className="text-sm text-ink-100">{c.label}</span> },
          {
            key: 'kind',
            header: 'Tipo',
            render: (c) => (
              <Badge tone={c.kind === 'percent' ? 'brand' : 'info'} size="xs">
                {c.kind === 'percent' ? `−${c.value}%` : `− €${c.value}`}
              </Badge>
            ),
          },
          {
            key: 'minSubtotal',
            header: 'Mínimo',
            align: 'right',
            render: (c) => <span className="text-xs text-ink-300">{c.minSubtotal ? `€${c.minSubtotal}` : '—'}</span>,
          },
          {
            key: 'actions',
            header: '',
            align: 'right',
            render: () => (
              <button className="grid h-8 w-8 place-items-center rounded-full text-ink-200 hover:bg-white/8 hover:text-rose-300" aria-label="Remover">
                <Trash2 size={13} />
              </button>
            ),
          },
        ]}
      />
    </div>
  );
}
