'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';
import { PRODUCTS, formatEUR, type Product } from '@/lib/products';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal, RevealStagger, revealItem } from '@/components/motion/Reveal';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export function FeaturedProducts() {
  const featured = PRODUCTS.slice(0, 4);

  return (
    <section className="relative py-24 md:py-32">
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Catálogo"
            title={<>Produtos que empurram o <span className="text-gradient-brand">estado da arte</span>.</>}
            description="Impressoras, filamentos técnicos e peças custom, prontos a produzir e a expedir a partir de Alcochete."
          />
          <Reveal delay={0.1}>
            <Button href="/produtos" variant="ghost" trailing={<ArrowRight size={14} />}>Ver todos</Button>
          </Reveal>
        </div>

        <RevealStagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => (
            <motion.div key={p.slug} variants={revealItem}>
              <ProductCard product={p} />
            </motion.div>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}

export function ProductCard({ product, compact }: { product: Product; compact?: boolean }) {
  return (
    <Link
      href={`/produtos/${product.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/8 bg-ink-900/40 transition duration-300 hover:-translate-y-1 hover:border-brand-500/40 hover:shadow-[0_30px_80px_-40px_rgba(255,92,0,0.5)] focus-ring"
    >
      <div className={`relative overflow-hidden bg-ink-800 ${compact ? 'aspect-square' : 'aspect-[4/5]'}`}>
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-700 will-change-transform group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-ink-950/10 to-transparent" />
        <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-2">
          {product.badge ? (
            <Badge tone="brand" size="xs" dot>{product.badge}</Badge>
          ) : (
            <span />
          )}
          <Badge tone="neutral" size="xs">{product.category}</Badge>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-[15px] font-semibold leading-tight text-white group-hover:text-brand-300">
            {product.name}
          </h3>
          <span className="inline-flex shrink-0 items-center gap-0.5 text-xs text-ink-200">
            <Star size={12} className="fill-brand-500 text-brand-500" />
            {product.rating.toFixed(1)}
          </span>
        </div>
        <p className="line-clamp-2 text-sm leading-relaxed text-ink-200">{product.tagline}</p>

        <div className="mt-auto flex items-end justify-between pt-3">
          <div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-ink-300">Desde</div>
            <div className="mt-0.5 flex items-baseline gap-2">
              <span className="font-display text-xl font-semibold text-white">{formatEUR(product.price)}</span>
              {product.compareAt && (
                <span className="text-xs text-ink-300 line-through">{formatEUR(product.compareAt)}</span>
              )}
            </div>
          </div>
          <span className="grid h-10 w-10 place-items-center rounded-full bg-white/[0.06] text-white ring-1 ring-white/10 transition group-hover:bg-brand-500 group-hover:text-white group-hover:ring-brand-500">
            <ArrowRight size={14} />
          </span>
        </div>
      </div>
    </Link>
  );
}
