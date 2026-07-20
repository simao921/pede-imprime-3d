'use client';

import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PRODUCTS } from '@/lib/products';
import { ProductCard } from '@/components/sections/FeaturedProducts';
import { cn } from '@/lib/cn';

const CATEGORIES = ['Todos', 'Impressoras', 'Filamentos', 'Peças', 'Acessórios'] as const;

export function ProductsGrid() {
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>('Todos');

  const filtered = useMemo(
    () => (cat === 'Todos' ? PRODUCTS : PRODUCTS.filter((p) => p.category === cat)),
    [cat],
  );

  return (
    <section className="relative py-16 md:py-24">
      <div className="container-x">
        <div className="sticky top-24 z-20 -mx-2 mb-10 flex flex-wrap items-center gap-2 rounded-full glass-strong p-2 sm:mx-auto sm:w-fit">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={cn(
                'relative rounded-full px-4 py-2 text-sm font-medium transition focus-ring',
                cat === c ? 'text-white' : 'text-ink-200 hover:text-white',
              )}
            >
              {cat === c && (
                <motion.span
                  layoutId="cat-pill"
                  className="absolute inset-0 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 shadow-glow"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="popLayout">
          <motion.div
            key={cat}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4 }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {filtered.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
