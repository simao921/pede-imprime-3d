'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react';
import { formatEUR, PRODUCTS, type Product } from '@/lib/products';
import { ProductCard } from '@/components/sections/FeaturedProducts';
import { Reveal } from '@/components/motion/Reveal';

export function ProductDetail({ product }: { product: Product }) {
  const [active, setActive] = useState(0);
  const [qty, setQty] = useState(1);

  const related = PRODUCTS.filter((p) => p.slug !== product.slug && p.category === product.category).slice(0, 3);

  return (
    <>
      <div className="pt-28 md:pt-36">
        <div className="container-x">
          <Link
            href="/produtos"
            className="inline-flex items-center gap-2 text-sm text-ink-200 transition hover:text-white focus-ring"
          >
            <ArrowLeft size={14} /> Voltar ao catálogo
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
            <div className="flex flex-col gap-4">
              <div className="relative overflow-hidden rounded-[28px] border border-white/8 bg-ink-900">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="relative aspect-[4/5]"
                  >
                    <Image
                      src={product.gallery[active] ?? product.image}
                      alt={`${product.name} — vista ${active + 1}`}
                      fill
                      sizes="(min-width: 1024px) 55vw, 100vw"
                      className="object-cover"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-950/40 to-transparent" />
                  </motion.div>
                </AnimatePresence>
                {product.badge && (
                  <span className="absolute left-6 top-6 rounded-full bg-brand-500 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white shadow-glow">
                    {product.badge}
                  </span>
                )}
              </div>

              {product.gallery.length > 1 && (
                <div className="flex gap-3">
                  {product.gallery.map((src, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setActive(i)}
                      aria-label={`Ver imagem ${i + 1}`}
                      className={`relative aspect-square w-20 overflow-hidden rounded-xl border transition focus-ring ${
                        i === active ? 'border-brand-500' : 'border-white/10 hover:border-white/25'
                      }`}
                    >
                      <Image src={src} alt="" fill sizes="80px" className="object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-col gap-6">
              <Reveal>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="section-label">{product.category}</span>
                  <span className="inline-flex items-center gap-1 text-sm text-ink-200">
                    <Star size={14} className="fill-brand-500 text-brand-500" />
                    {product.rating.toFixed(1)}
                    <span className="text-ink-300">· {product.reviewsCount} avaliações</span>
                  </span>
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <h1 className="font-display text-display-lg font-semibold leading-tight tracking-tight text-white">
                  {product.name}
                </h1>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="text-lg leading-relaxed text-ink-200">{product.tagline}</p>
              </Reveal>

              <Reveal delay={0.15}>
                <div className="flex items-end gap-4 rounded-2xl border border-white/8 bg-white/[0.02] p-5">
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.22em] text-ink-300">Preço</div>
                    <div className="mt-1 flex items-baseline gap-3">
                      <span className="font-display text-4xl font-semibold text-white">
                        {formatEUR(product.price)}
                      </span>
                      {product.compareAt && (
                        <span className="text-lg text-ink-300 line-through">
                          {formatEUR(product.compareAt)}
                        </span>
                      )}
                    </div>
                  </div>
                  <span className={`ml-auto inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                    product.inStock
                      ? 'bg-emerald-500/15 text-emerald-300'
                      : 'bg-amber-500/15 text-amber-300'
                  }`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${product.inStock ? 'bg-emerald-400' : 'bg-amber-400'}`} />
                    {product.inStock ? 'Em stock — envio 24h' : 'Sob encomenda — 7 dias'}
                  </span>
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <ul className="grid gap-3">
                  {product.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-3 text-[15px] text-ink-100">
                      <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-500/15 text-brand-300 ring-1 ring-brand-500/30">
                        <Check size={12} />
                      </span>
                      {h}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={0.25}>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <div className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] p-1">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      aria-label="Diminuir quantidade"
                      className="grid h-10 w-10 place-items-center rounded-full text-white transition hover:bg-white/8 focus-ring"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-10 text-center font-display text-lg font-semibold text-white">{qty}</span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => q + 1)}
                      aria-label="Aumentar quantidade"
                      className="grid h-10 w-10 place-items-center rounded-full text-white transition hover:bg-white/8 focus-ring"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <button type="button" className="btn-primary">
                    <ShoppingBag size={16} /> Adicionar — {formatEUR(product.price * qty)}
                  </button>
                  <button
                    type="button"
                    aria-label="Guardar como favorito"
                    className="grid h-12 w-12 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white transition hover:border-white/25 focus-ring"
                  >
                    <Heart size={18} />
                  </button>
                </div>
              </Reveal>

              <Reveal delay={0.3}>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {[
                    { Icon: Truck, t: 'Envio grátis', s: 'Portugal · > 79€' },
                    { Icon: ShieldCheck, t: 'Garantia 2 anos', s: 'Peças e mão-de-obra' },
                    { Icon: Sparkles, t: 'Setup incluído', s: 'Chamada com engenheiro' },
                  ].map((f) => (
                    <div key={f.t} className="glass rounded-2xl p-4">
                      <f.Icon size={16} className="text-brand-400" />
                      <div className="mt-2 text-sm font-medium text-white">{f.t}</div>
                      <div className="text-xs text-ink-300">{f.s}</div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>

          <section className="mt-24 grid gap-14 lg:grid-cols-[1.2fr_1fr]">
            <Reveal>
              <div>
                <h2 className="font-display text-3xl font-semibold text-white">Descrição</h2>
                <p className="mt-5 text-lg leading-relaxed text-ink-100">{product.description}</p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="rounded-3xl border border-white/8 bg-white/[0.02] p-8">
                <h2 className="font-display text-2xl font-semibold text-white">Especificações</h2>
                <dl className="mt-6 divide-y divide-white/6">
                  {product.specs.map((s) => (
                    <div key={s.label} className="flex items-start justify-between gap-6 py-3.5">
                      <dt className="text-sm text-ink-300">{s.label}</dt>
                      <dd className="text-right text-[15px] font-medium text-white">{s.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </section>

          {related.length > 0 && (
            <section className="mt-24">
              <div className="flex items-end justify-between gap-6">
                <h2 className="font-display text-3xl font-semibold text-white">Também vai gostar</h2>
                <Link href="/produtos" className="inline-flex items-center gap-1 text-sm text-brand-300 hover:text-brand-200">
                  Ver catálogo <ArrowRight size={14} />
                </Link>
              </div>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((p) => (
                  <ProductCard key={p.slug} product={p} />
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
