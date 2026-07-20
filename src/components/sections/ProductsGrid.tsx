'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LayoutGrid, Rows3, Search, SlidersHorizontal } from 'lucide-react';
import { PRODUCTS } from '@/lib/products';
import { ProductCard } from '@/components/sections/FeaturedProducts';
import { Field } from '@/components/ui/Field';
import { cn } from '@/lib/cn';

const CATEGORIES = ['Todos', 'Impressoras', 'Filamentos', 'Peças', 'Acessórios'] as const;
const SORTS = [
  { key: 'featured', label: 'Destaques' },
  { key: 'price-asc', label: 'Preço · menor' },
  { key: 'price-desc', label: 'Preço · maior' },
  { key: 'rating', label: 'Avaliação' },
] as const;

export function ProductsGrid() {
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>('Todos');
  const [sort, setSort] = useState<(typeof SORTS)[number]['key']>('featured');
  const [q, setQ] = useState('');
  const [view, setView] = useState<'grid' | 'list'>('grid');

  const filtered = useMemo(() => {
    let list = [...PRODUCTS];
    if (cat !== 'Todos') list = list.filter((p) => p.category === cat);
    if (q) {
      const query = q.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.tagline.toLowerCase().includes(query) ||
          p.tags.some((t) => t.toLowerCase().includes(query)),
      );
    }
    switch (sort) {
      case 'price-asc': list.sort((a, b) => a.price - b.price); break;
      case 'price-desc': list.sort((a, b) => b.price - a.price); break;
      case 'rating': list.sort((a, b) => b.rating - a.rating); break;
    }
    return list;
  }, [cat, q, sort]);

  return (
    <section className="relative py-12 md:py-20">
      <div className="container-x">
        <div className="rounded-2xl border border-white/8 bg-ink-900/50 p-3 backdrop-blur-xl">
          <div className="grid gap-3 md:grid-cols-[1fr_auto] md:items-center">
            <Field
              placeholder="Procurar por nome, material ou tag"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              leading={<Search size={14} />}
              containerClassName=""
            />
            <div className="flex flex-wrap items-center justify-end gap-2">
              <div className="inline-flex items-center rounded-full border border-white/8 bg-white/[0.02] p-1 text-xs">
                <SlidersHorizontal size={13} className="ml-2 mr-1 text-ink-300" />
                <select
                  aria-label="Ordenar por"
                  value={sort}
                  onChange={(e) => setSort(e.target.value as any)}
                  className="rounded-full bg-transparent px-2 py-1 text-white focus:outline-none"
                >
                  {SORTS.map((s) => (
                    <option key={s.key} value={s.key} className="bg-ink-900">
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="inline-flex items-center rounded-full border border-white/8 bg-white/[0.02] p-1">
                <button
                  type="button"
                  onClick={() => setView('grid')}
                  aria-label="Vista em grelha"
                  className={cn(
                    'grid h-8 w-8 place-items-center rounded-full transition',
                    view === 'grid' ? 'bg-white/10 text-white' : 'text-ink-200 hover:text-white',
                  )}
                >
                  <LayoutGrid size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => setView('list')}
                  aria-label="Vista em lista"
                  className={cn(
                    'grid h-8 w-8 place-items-center rounded-full transition',
                    view === 'list' ? 'bg-white/10 text-white' : 'text-ink-200 hover:text-white',
                  )}
                >
                  <Rows3 size={14} />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5 border-t border-white/6 pt-3">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={cn(
                  'relative rounded-full px-3.5 py-1.5 text-xs font-medium transition focus-ring',
                  cat === c ? 'text-white' : 'text-ink-200 hover:text-white',
                )}
              >
                {cat === c && (
                  <motion.span
                    layoutId="cat-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 shadow-[0_10px_28px_-10px_rgba(255,92,0,0.6)]"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative">{c}</span>
              </button>
            ))}
            <span className="ml-auto self-center text-[11px] uppercase tracking-[0.18em] text-ink-300">
              {filtered.length} resultado{filtered.length !== 1 ? 's' : ''}
            </span>
          </div>
        </div>

        <AnimatePresence mode="popLayout">
          <motion.div
            key={`${cat}-${sort}-${view}-${q}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35 }}
            className={cn(
              'mt-8 grid gap-5',
              view === 'grid'
                ? 'sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                : 'md:grid-cols-2',
            )}
          >
            {filtered.map((p) => (
              <ProductCard key={p.slug} product={p} compact={view === 'list'} />
            ))}
            {filtered.length === 0 && (
              <p className="col-span-full rounded-2xl border border-white/8 bg-white/[0.02] py-10 text-center text-sm text-ink-200">
                Sem resultados. Tente outra pesquisa ou remova filtros.
              </p>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
