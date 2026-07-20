'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ExternalLink, Pencil, Plus, Search } from 'lucide-react';
import { DataTable } from '@/components/ui/DataTable';
import { Field } from '@/components/ui/Field';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { PRODUCTS, formatEUR } from '@/lib/products';

export function AdminProducts() {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState<string>('all');

  const cats = useMemo(() => Array.from(new Set(PRODUCTS.map((p) => p.category))), []);

  const rows = useMemo(
    () =>
      PRODUCTS.filter((p) => {
        if (cat !== 'all' && p.category !== cat) return false;
        if (q && !`${p.name} ${p.sku} ${p.tags.join(' ')}`.toLowerCase().includes(q.toLowerCase())) return false;
        return true;
      }),
    [q, cat],
  );

  return (
    <div className="grid gap-5">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="section-label">Produtos</span>
          <h1 className="mt-3 font-display text-3xl font-semibold leading-tight text-white">Catálogo</h1>
        </div>
        <Button size="sm" leading={<Plus size={14} />}>Novo produto</Button>
      </header>

      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-white/8 bg-ink-900/50 p-2">
        <div className="w-full md:max-w-xs">
          <Field placeholder="Procurar por nome, SKU, tag" value={q} onChange={(e) => setQ(e.target.value)} leading={<Search size={13} />} />
        </div>
        <div className="ml-auto inline-flex items-center gap-1">
          <button
            type="button"
            onClick={() => setCat('all')}
            className={`rounded-full px-3 py-1.5 text-xs transition ${cat === 'all' ? 'bg-white/10 text-white' : 'text-ink-200 hover:text-white'}`}
          >
            Todos
          </button>
          {cats.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`rounded-full px-3 py-1.5 text-xs transition ${cat === c ? 'bg-white/10 text-white' : 'text-ink-200 hover:text-white'}`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <DataTable
        rows={rows.map((p) => ({ ...p, id: p.slug }))}
        columns={[
          {
            key: 'name',
            header: 'Produto',
            render: (p) => (
              <div className="flex items-center gap-3">
                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-ink-800">
                  <Image src={p.image} alt="" fill sizes="44px" className="object-cover" />
                </div>
                <div className="min-w-0">
                  <div className="line-clamp-1 text-sm font-medium text-white">{p.name}</div>
                  <div className="text-[10px] text-ink-300">SKU · {p.sku}</div>
                </div>
              </div>
            ),
          },
          { key: 'category', header: 'Categoria', render: (p) => <Badge tone="neutral" size="xs">{p.category}</Badge> },
          { key: 'price', header: 'Preço', align: 'right', render: (p) => <span className="font-display text-sm font-semibold text-white">{formatEUR(p.price)}</span> },
          {
            key: 'stock',
            header: 'Stock',
            align: 'right',
            render: (p) => (
              <span className={`inline-flex items-center gap-1 text-sm ${p.stock === 0 ? 'text-rose-300' : p.stock < 10 ? 'text-amber-300' : 'text-emerald-300'}`}>
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                {p.stock}
              </span>
            ),
          },
          { key: 'rating', header: 'Rating', align: 'right', render: (p) => <span className="text-sm text-white">{p.rating.toFixed(1)}</span> },
          {
            key: 'actions',
            header: '',
            align: 'right',
            render: (p) => (
              <div className="inline-flex items-center gap-1">
                <button className="grid h-8 w-8 place-items-center rounded-full text-ink-200 hover:bg-white/8 hover:text-white" aria-label="Editar">
                  <Pencil size={13} />
                </button>
                <Link
                  href={`/produtos/${p.slug}`}
                  target="_blank"
                  className="grid h-8 w-8 place-items-center rounded-full text-ink-200 hover:bg-white/8 hover:text-white"
                  aria-label="Ver na loja"
                >
                  <ExternalLink size={13} />
                </Link>
              </div>
            ),
          },
        ]}
      />
    </div>
  );
}
