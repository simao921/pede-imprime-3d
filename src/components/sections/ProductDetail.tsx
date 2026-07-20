'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react';
import { formatEUR, type Product } from '@/lib/products';
import { ProductCard } from '@/components/sections/FeaturedProducts';
import { Reveal } from '@/components/motion/Reveal';
import { useCart } from '@/lib/store/cartStore';
import { useWishlist } from '@/lib/store/wishlistStore';
import { toast } from '@/components/ui/Toaster';

type Props = { product: Product; related: Product[] };

export function ProductDetail({ product, related }: Props) {
  const { add } = useCart();
  const { has, toggle } = useWishlist();

  const [active, setActive] = useState(0);
  const [qty, setQty] = useState(1);
  const [material, setMaterial] = useState(product.materials[0]?.name);
  const [color, setColor] = useState(product.colors[0]?.name);

  const imgRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState({ active: false, x: 50, y: 50 });

  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: product.tagline,
      image: product.gallery,
      sku: product.sku,
      brand: { '@type': 'Brand', name: 'Pede Imprime 3D' },
      offers: {
        '@type': 'Offer',
        priceCurrency: 'EUR',
        price: product.price,
        availability: product.inStock
          ? 'https://schema.org/InStock'
          : 'https://schema.org/OutOfStock',
        url: `https://pedeimprime3d.pt/produtos/${product.slug}`,
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: product.rating,
        reviewCount: product.reviewsCount,
      },
    }),
    [product],
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="pt-28 md:pt-36">
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink-300">
            <ol className="flex items-center gap-2">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden>·</li>
              <li><Link href="/produtos" className="hover:text-white">Produtos</Link></li>
              <li aria-hidden>·</li>
              <li className="text-brand-300">{product.category}</li>
              <li aria-hidden>·</li>
              <li className="text-white line-clamp-1">{product.name}</li>
            </ol>
          </nav>

          <Link
            href="/produtos"
            className="inline-flex items-center gap-2 text-sm text-ink-200 transition hover:text-white focus-ring"
          >
            <ArrowLeft size={14} /> Voltar ao catálogo
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
            {/* Gallery with zoom */}
            <div className="flex flex-col gap-4">
              <div
                ref={imgRef}
                className="relative overflow-hidden rounded-[28px] border border-white/8 bg-ink-900"
                onMouseEnter={() => setZoom((z) => ({ ...z, active: true }))}
                onMouseLeave={() => setZoom((z) => ({ ...z, active: false }))}
                onMouseMove={(e) => {
                  if (!imgRef.current) return;
                  const rect = imgRef.current.getBoundingClientRect();
                  const x = ((e.clientX - rect.left) / rect.width) * 100;
                  const y = ((e.clientY - rect.top) / rect.height) * 100;
                  setZoom({ active: true, x, y });
                }}
                onTouchStart={() => setZoom((z) => ({ ...z, active: false }))}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="relative aspect-[4/5]"
                  >
                    <Image
                      src={product.gallery[active] ?? product.image}
                      alt={`${product.name} — vista ${active + 1}`}
                      fill
                      sizes="(min-width: 1024px) 55vw, 100vw"
                      className="object-cover transition duration-300"
                      style={{
                        transform: zoom.active ? 'scale(1.6)' : 'scale(1)',
                        transformOrigin: `${zoom.x}% ${zoom.y}%`,
                      }}
                      priority
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/40 to-transparent" />
                  </motion.div>
                </AnimatePresence>
                {product.badge && (
                  <span className="absolute left-6 top-6 rounded-full bg-brand-500 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white shadow-glow">
                    {product.badge}
                  </span>
                )}
                <span className="pointer-events-none absolute bottom-6 right-6 hidden rounded-full bg-black/50 px-3 py-1 text-[11px] text-white/80 backdrop-blur md:inline-block">
                  Passe o rato para ampliar
                </span>
              </div>

              {product.gallery.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {product.gallery.map((src, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setActive(i)}
                      aria-label={`Ver imagem ${i + 1}`}
                      className={`relative aspect-square w-20 shrink-0 overflow-hidden rounded-xl border transition focus-ring ${
                        i === active ? 'border-brand-500 ring-2 ring-brand-500/40' : 'border-white/10 hover:border-white/25'
                      }`}
                    >
                      <Image src={src} alt="" fill sizes="80px" className="object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Details */}
            <div className="flex flex-col gap-6">
              <Reveal>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="section-label">{product.category}</span>
                  <span className="inline-flex items-center gap-1 text-sm text-ink-200">
                    <Star size={14} className="fill-brand-500 text-brand-500" />
                    {product.rating.toFixed(1)}
                    <span className="text-ink-300">· {product.reviewsCount} avaliações</span>
                  </span>
                  <span className="text-xs text-ink-300">SKU {product.sku}</span>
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

              <Reveal delay={0.12}>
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
                    {product.inStock ? `Em stock — ${product.stock} unidades` : 'Sob encomenda'}
                  </span>
                </div>
              </Reveal>

              {product.materials.length > 0 && (
                <Reveal delay={0.15}>
                  <div>
                    <div className="mb-2 text-[11px] font-medium uppercase tracking-[0.22em] text-ink-300">
                      Material
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {product.materials.map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setMaterial(m.name)}
                          className={`rounded-full border px-3.5 py-1.5 text-sm transition ${
                            material === m.name
                              ? 'border-brand-500 bg-brand-500/15 text-white'
                              : 'border-white/10 bg-white/[0.03] text-ink-100 hover:border-white/25'
                          }`}
                        >
                          {m.name}
                        </button>
                      ))}
                    </div>
                  </div>
                </Reveal>
              )}

              {product.colors.length > 0 && (
                <Reveal delay={0.18}>
                  <div>
                    <div className="mb-2 text-[11px] font-medium uppercase tracking-[0.22em] text-ink-300">
                      Cor
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {product.colors.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setColor(c.name)}
                          aria-label={c.name}
                          className={`group relative grid h-11 w-11 place-items-center rounded-full ring-2 transition ${
                            color === c.name ? 'ring-brand-500' : 'ring-white/10 hover:ring-white/25'
                          }`}
                        >
                          <span
                            className="h-8 w-8 rounded-full border border-white/10"
                            style={{ background: c.hex }}
                          />
                        </button>
                      ))}
                    </div>
                    <div className="mt-2 text-xs text-ink-200">Selecionado: <span className="text-white">{color}</span></div>
                  </div>
                </Reveal>
              )}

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

                  <button
                    type="button"
                    onClick={() => {
                      add({
                        slug: product.slug,
                        name: product.name,
                        image: product.image,
                        price: product.price,
                        qty,
                        color,
                        material,
                      });
                      toast({ title: 'Adicionado ao carrinho', body: `${product.name} × ${qty}` });
                    }}
                    disabled={!product.inStock}
                    className="btn-primary"
                  >
                    <ShoppingBag size={16} /> Adicionar — {formatEUR(product.price * qty)}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      toggle(product.slug);
                      toast({
                        title: has(product.slug) ? 'Removido da wishlist' : 'Guardado na wishlist',
                        body: product.name,
                      });
                    }}
                    aria-label="Guardar na wishlist"
                    className={`grid h-12 w-12 place-items-center rounded-full border transition focus-ring ${
                      has(product.slug)
                        ? 'border-brand-500 bg-brand-500/15 text-brand-300'
                        : 'border-white/10 bg-white/[0.04] text-white hover:border-white/25'
                    }`}
                  >
                    <Heart size={18} className={has(product.slug) ? 'fill-brand-500' : ''} />
                  </button>
                </div>
              </Reveal>

              <Reveal delay={0.28}>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <Feature Icon={Truck} title="Envio 24h" sub="Envio CTT · Portugal" />
                  <Feature Icon={ShieldCheck} title="Garantia 2 anos" sub="Peças e mão-de-obra" />
                  <Feature Icon={Sparkles} title="Setup incluído" sub="Chamada com engenheiro" />
                </div>
              </Reveal>

              <Reveal delay={0.32}>
                <ul className="mt-2 grid grid-cols-3 gap-3 text-center text-xs text-ink-200">
                  <MiniStat label="Peso" value={`${(product.weightGrams / 1000).toFixed(product.weightGrams >= 1000 ? 1 : 2)} kg`} />
                  <MiniStat label="Produção" value={product.productionDays === 0 ? 'Imediato' : `${product.productionDays} dia${product.productionDays > 1 ? 's' : ''}`} />
                  <MiniStat label="Stock" value={`${product.stock} und`} />
                </ul>
              </Reveal>
            </div>
          </div>

          {/* Description + specs */}
          <section className="mt-24 grid gap-14 lg:grid-cols-[1.2fr_1fr]">
            <Reveal>
              <div>
                <h2 className="font-display text-3xl font-semibold text-white">Descrição</h2>
                <p className="mt-5 text-lg leading-relaxed text-ink-100">{product.description}</p>

                {product.materials.length > 0 && (
                  <div className="mt-8">
                    <h3 className="font-display text-lg font-semibold text-white">Materiais compatíveis</h3>
                    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                      {product.materials.map((m) => (
                        <li key={m.id} className="rounded-2xl border border-white/8 bg-white/[0.02] p-4">
                          <div className="font-medium text-white">{m.name}</div>
                          <div className="mt-1 text-sm text-ink-200">{m.description}</div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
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

          {/* Reviews */}
          <section className="mt-24">
            <div className="flex items-end justify-between gap-6">
              <h2 className="font-display text-3xl font-semibold text-white">Avaliações</h2>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white">
                <Star size={16} className="fill-brand-500 text-brand-500" />
                {product.rating.toFixed(1)} <span className="text-ink-300">/ 5</span>
              </div>
            </div>
            {product.reviews.length === 0 ? (
              <p className="mt-6 text-ink-200">
                Ainda sem avaliações. Seja o primeiro a partilhar a sua experiência.
              </p>
            ) : (
              <ul className="mt-8 grid gap-4 md:grid-cols-2">
                {product.reviews.map((r) => (
                  <li key={r.id} className="rounded-3xl border border-white/8 bg-white/[0.02] p-6">
                    <div className="flex items-center gap-2">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={14} className={i < r.rating ? 'fill-brand-500 text-brand-500' : 'text-white/20'} />
                      ))}
                      {r.verified && (
                        <span className="ml-2 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-emerald-300">
                          Compra verificada
                        </span>
                      )}
                    </div>
                    <h3 className="mt-3 font-display text-lg font-semibold text-white">{r.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink-100">{r.body}</p>
                    <div className="mt-4 text-xs text-ink-300">{r.author} · {new Date(r.date).toLocaleDateString('pt-PT')}</div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* FAQ */}
          {product.faq.length > 0 && (
            <section className="mt-24">
              <h2 className="font-display text-3xl font-semibold text-white">Perguntas frequentes</h2>
              <div className="mt-8 divide-y divide-white/6 rounded-3xl border border-white/8 bg-white/[0.02]">
                {product.faq.map((f, i) => (
                  <FaqRow key={i} q={f.q} a={f.a} defaultOpen={i === 0} />
                ))}
              </div>
            </section>
          )}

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

function Feature({ Icon, title, sub }: { Icon: any; title: string; sub: string }) {
  return (
    <div className="glass rounded-2xl p-4">
      <Icon size={16} className="text-brand-400" />
      <div className="mt-2 text-sm font-medium text-white">{title}</div>
      <div className="text-xs text-ink-300">{sub}</div>
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <li className="rounded-2xl border border-white/8 bg-white/[0.02] p-3">
      <div className="text-[10px] uppercase tracking-[0.22em] text-ink-300">{label}</div>
      <div className="mt-1 font-display text-base font-semibold text-white">{value}</div>
    </li>
  );
}

function FaqRow({ q, a, defaultOpen }: { q: string; a: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left text-white transition hover:bg-white/[0.03] focus-ring"
        aria-expanded={open}
      >
        <span className="font-display text-base font-semibold">{q}</span>
        <ChevronDown
          size={16}
          className={`shrink-0 text-ink-200 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-5 text-[15px] leading-relaxed text-ink-100">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
