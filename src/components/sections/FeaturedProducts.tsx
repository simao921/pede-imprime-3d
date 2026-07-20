'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS, formatEUR, type Product } from '@/lib/products';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal, RevealStagger, revealItem } from '@/components/motion/Reveal';
import { motion } from 'framer-motion';

export function FeaturedProducts() {
  const featured = PRODUCTS.slice(0, 4);

  return (
    <section className="relative py-28 md:py-36">
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Catálogo"
            title={
              <>
                Produtos que empurram o <span className="text-gradient-brand">estado da arte</span>.
              </>
            }
            description="Selecionados a dedo: impressoras, filamentos técnicos e peças custom para engenheiros, designers e criadores."
          />
          <Reveal delay={0.1}>
            <Link href="/produtos" className="btn-ghost self-start md:self-auto">
              Ver todos <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>

        <RevealStagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/produtos/${product.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/8 bg-ink-900/40 transition hover:border-brand-500/30 focus-ring"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-ink-800">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-700 will-change-transform group-hover:scale-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/10 to-transparent" />
        {product.badge && (
          <span className="absolute left-4 top-4 rounded-full bg-brand-500 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white shadow-glow">
            {product.badge}
          </span>
        )}
        <span className="absolute right-4 top-4 rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-white backdrop-blur">
          {product.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <h3 className="font-display text-xl font-semibold text-white group-hover:text-brand-300 transition">
          {product.name}
        </h3>
        <p className="text-sm leading-relaxed text-ink-200 line-clamp-2">{product.tagline}</p>

        <div className="mt-auto flex items-end justify-between pt-4">
          <div>
            <div className="text-[11px] uppercase tracking-[0.2em] text-ink-300">Desde</div>
            <div className="mt-0.5 flex items-baseline gap-2">
              <span className="font-display text-2xl font-semibold text-white">
                {formatEUR(product.price)}
              </span>
              {product.compareAt && (
                <span className="text-sm text-ink-300 line-through">
                  {formatEUR(product.compareAt)}
                </span>
              )}
            </div>
          </div>
          <span className="grid h-11 w-11 place-items-center rounded-full bg-white/[0.06] text-white ring-1 ring-white/10 transition group-hover:bg-brand-500 group-hover:text-white group-hover:ring-brand-500">
            <ArrowRight size={16} />
          </span>
        </div>
      </div>
    </Link>
  );
}
