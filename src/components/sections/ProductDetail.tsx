'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  ChevronRight,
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
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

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
        availability: product.inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="pt-28 md:pt-36">
        <div className="container-x">
          <Breadcrumb product={product} />

          <div className="mt-6 grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
            {/* Gallery */}
            <div className="flex flex-col gap-3">
              <div
                ref={imgRef}
                className="relative overflow-hidden rounded-2xl border border-white/8 bg-ink-900"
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
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="relative aspect-[4/5]"
                  >
                    <Image
                      src={product.gallery[active] ?? product.image}
                      alt={`${product.name} — vista ${active + 1}`}
                      fill
                      sizes="(min-width: 1024px) 55vw, 100vw"
                      className="object-cover transition-transform duration-300"
                      style={{
                        transform: zoom.active ? 'scale(1.55)' : 'scale(1)',
                        transformOrigin: `${zoom.x}% ${zoom.y}%`,
                      }}
                      priority
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/40 to-transparent" />
                  </motion.div>
                </AnimatePresence>
                {product.badge && (
                  <Badge tone="brand" dot className="absolute left-5 top-5">{product.badge}</Badge>
                )}
              </div>

              {product.gallery.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {product.gallery.map((src, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setActive(i)}
                      aria-label={`Ver imagem ${i + 1}`}
                      className={`relative aspect-square w-16 shrink-0 overflow-hidden rounded-lg border transition focus-ring ${
                        i === active ? 'border-brand-500 ring-2 ring-brand-500/30' : 'border-white/8 hover:border-white/25'
                      }`}
                    >
                      <Image src={src} alt="" fill sizes="64px" className="object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Sticky info */}
            <div className="lg:sticky lg:top-28 lg:self-start">
              <div className="flex flex-col gap-5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="brand" size="xs">{product.category}</Badge>
                  <span className="inline-flex items-center gap-1 text-xs text-ink-200">
                    <Star size={12} className="fill-brand-500 text-brand-500" />
                    {product.rating.toFixed(1)} · {product.reviewsCount} avaliações
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.18em] text-ink-300">SKU · {product.sku}</span>
                </div>

                <h1 className="font-display text-[clamp(1.75rem,3.4vw,2.75rem)] font-semibold leading-[1.1] tracking-tight text-white">
                  {product.name}
                </h1>
                <p className="text-base leading-relaxed text-ink-200">{product.tagline}</p>

                <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-5">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.2em] text-ink-300">Preço</div>
                      <div className="mt-1 flex items-baseline gap-3">
                        <span className="font-display text-3xl font-semibold text-white">{formatEUR(product.price)}</span>
                        {product.compareAt && (
                          <span className="text-sm text-ink-300 line-through">{formatEUR(product.compareAt)}</span>
                        )}
                      </div>
                    </div>
                    <Badge tone={product.inStock ? 'success' : 'warning'} dot>
                      {product.inStock ? `${product.stock} em stock` : 'Sob encomenda'}
                    </Badge>
                  </div>
                </div>

                {product.materials.length > 0 && (
                  <FieldGroup label="Material">
                    <div className="flex flex-wrap gap-1.5">
                      {product.materials.map((m) => (
                        <ChipButton key={m.id} active={material === m.name} onClick={() => setMaterial(m.name)}>
                          {m.name}
                        </ChipButton>
                      ))}
                    </div>
                  </FieldGroup>
                )}

                {product.colors.length > 0 && (
                  <FieldGroup label={`Cor · ${color}`}>
                    <div className="flex flex-wrap gap-2">
                      {product.colors.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setColor(c.name)}
                          aria-label={c.name}
                          className={`grid h-9 w-9 place-items-center rounded-full ring-2 transition ${
                            color === c.name ? 'ring-brand-500' : 'ring-white/10 hover:ring-white/25'
                          }`}
                        >
                          <span className="h-6 w-6 rounded-full border border-white/10" style={{ background: c.hex }} />
                        </button>
                      ))}
                    </div>
                  </FieldGroup>
                )}

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <div className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] p-1">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      aria-label="Diminuir"
                      className="grid h-9 w-9 place-items-center rounded-full text-white transition hover:bg-white/8 focus-ring"
                    >
                      <Minus size={13} />
                    </button>
                    <span className="w-9 text-center font-display text-base font-semibold text-white">{qty}</span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => q + 1)}
                      aria-label="Aumentar"
                      className="grid h-9 w-9 place-items-center rounded-full text-white transition hover:bg-white/8 focus-ring"
                    >
                      <Plus size={13} />
                    </button>
                  </div>
                  <Button
                    onClick={() => {
                      add({
                        slug: product.slug, name: product.name, image: product.image,
                        price: product.price, qty, color, material,
                      });
                      toast({ title: 'Adicionado ao carrinho', body: `${product.name} × ${qty}` });
                    }}
                    disabled={!product.inStock}
                    size="lg"
                    leading={<ShoppingBag size={16} />}
                    className="flex-1 min-w-[220px]"
                  >
                    Adicionar · {formatEUR(product.price * qty)}
                  </Button>
                  <button
                    type="button"
                    onClick={() => {
                      toggle(product.slug);
                      toast({
                        title: has(product.slug) ? 'Removido da wishlist' : 'Guardado na wishlist',
                        body: product.name,
                      });
                    }}
                    aria-label="Wishlist"
                    className={`grid h-12 w-12 place-items-center rounded-full border transition focus-ring ${
                      has(product.slug)
                        ? 'border-brand-500 bg-brand-500/15 text-brand-300'
                        : 'border-white/10 bg-white/[0.04] text-white hover:border-white/25'
                    }`}
                  >
                    <Heart size={16} className={has(product.slug) ? 'fill-brand-500' : ''} />
                  </button>
                </div>

                <ul className="mt-2 grid grid-cols-3 gap-2 rounded-2xl border border-white/8 bg-white/[0.02] p-3 text-center text-xs">
                  <MiniStat label="Peso" value={`${(product.weightGrams / 1000).toFixed(product.weightGrams >= 1000 ? 1 : 2)} kg`} />
                  <MiniStat label="Produção" value={product.productionDays === 0 ? 'Imediato' : `${product.productionDays}d`} />
                  <MiniStat label="Envio" value="24h" />
                </ul>

                <div className="grid grid-cols-3 gap-2 pt-1 text-[11px] text-ink-300">
                  <PerkPill Icon={Truck} label="Envio 24h" />
                  <PerkPill Icon={ShieldCheck} label="Garantia 2 anos" />
                  <PerkPill Icon={Sparkles} label="Setup incluído" />
                </div>
              </div>
            </div>
          </div>

          {/* Body: description + specs */}
          <div className="mt-24 grid gap-12 lg:grid-cols-[1.35fr_1fr]">
            <Reveal>
              <div>
                <h2 className="font-display text-2xl font-semibold text-white">Descrição</h2>
                <p className="mt-4 text-base leading-relaxed text-ink-100">{product.description}</p>

                <ul className="mt-6 grid gap-2">
                  {product.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-3 text-[14.5px] text-ink-100">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-brand-400" />
                      {h}
                    </li>
                  ))}
                </ul>

                {product.materials.length > 0 && (
                  <div className="mt-10">
                    <h3 className="font-display text-lg font-semibold text-white">Materiais compatíveis</h3>
                    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                      {product.materials.map((m) => (
                        <li key={m.id} className="rounded-xl border border-white/8 bg-white/[0.02] p-4">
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
              <aside className="rounded-2xl border border-white/8 bg-white/[0.02] p-6 md:p-8">
                <h2 className="font-display text-xl font-semibold text-white">Especificações</h2>
                <dl className="mt-5 divide-y divide-white/6">
                  {product.specs.map((s) => (
                    <div key={s.label} className="flex items-start justify-between gap-6 py-3">
                      <dt className="text-sm text-ink-300">{s.label}</dt>
                      <dd className="text-right text-sm font-medium text-white">{s.value}</dd>
                    </div>
                  ))}
                </dl>
              </aside>
            </Reveal>
          </div>

          {/* Reviews */}
          <section className="mt-24">
            <div className="flex items-end justify-between gap-6">
              <h2 className="font-display text-2xl font-semibold text-white">Avaliações</h2>
              <Badge tone="brand" size="sm">
                <Star size={12} className="fill-brand-500 text-brand-500" />
                {product.rating.toFixed(1)} / 5
              </Badge>
            </div>
            {product.reviews.length === 0 ? (
              <p className="mt-6 rounded-2xl border border-white/8 bg-white/[0.02] p-6 text-sm text-ink-200">
                Ainda sem avaliações. Seja o primeiro a partilhar a sua experiência.
              </p>
            ) : (
              <ul className="mt-6 grid gap-4 md:grid-cols-2">
                {product.reviews.map((r) => (
                  <li key={r.id} className="rounded-2xl border border-white/8 bg-white/[0.02] p-6">
                    <div className="flex items-center gap-2">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={13} className={i < r.rating ? 'fill-brand-500 text-brand-500' : 'text-white/20'} />
                      ))}
                      {r.verified && <Badge tone="success" size="xs" className="ml-2">Compra verificada</Badge>}
                    </div>
                    <h3 className="mt-3 font-display text-base font-semibold text-white">{r.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-100">{r.body}</p>
                    <div className="mt-4 text-xs text-ink-300">{r.author} · {new Date(r.date).toLocaleDateString('pt-PT')}</div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {product.faq.length > 0 && (
            <section className="mt-20">
              <h2 className="font-display text-2xl font-semibold text-white">Perguntas frequentes</h2>
              <div className="mt-6 divide-y divide-white/6 overflow-hidden rounded-2xl border border-white/8 bg-white/[0.02]">
                {product.faq.map((f, i) => (
                  <FaqRow key={i} q={f.q} a={f.a} defaultOpen={i === 0} />
                ))}
              </div>
            </section>
          )}

          {related.length > 0 && (
            <section className="mt-24">
              <div className="flex items-end justify-between gap-6">
                <h2 className="font-display text-2xl font-semibold text-white">Também vai gostar</h2>
                <Link href="/produtos" className="text-sm text-brand-300 hover:text-brand-200">Ver catálogo →</Link>
              </div>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((p) => (
                  <ProductCard key={p.slug} product={p} />
                ))}
              </div>
            </section>
          )}

          <div className="h-24" />
        </div>
      </section>
    </>
  );
}

function Breadcrumb({ product }: { product: Product }) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs text-ink-300">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li><Link href="/" className="hover:text-white">Home</Link></li>
        <li aria-hidden><ChevronRight size={12} /></li>
        <li><Link href="/produtos" className="hover:text-white">Produtos</Link></li>
        <li aria-hidden><ChevronRight size={12} /></li>
        <li className="text-brand-300">{product.category}</li>
        <li aria-hidden><ChevronRight size={12} /></li>
        <li className="line-clamp-1 text-white">{product.name}</li>
      </ol>
    </nav>
  );
}

function FieldGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-2 text-[10px] font-medium uppercase tracking-[0.2em] text-ink-300">{label}</div>
      {children}
    </div>
  );
}

function ChipButton({ active, onClick, children }: { active?: boolean; onClick?: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-3 py-1.5 text-xs transition ${
        active ? 'border-brand-500 bg-brand-500/15 text-white' : 'border-white/10 bg-white/[0.02] text-ink-100 hover:border-white/25'
      }`}
    >
      {children}
    </button>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <li className="py-1">
      <div className="text-[10px] uppercase tracking-[0.18em] text-ink-300">{label}</div>
      <div className="mt-1 font-display text-sm font-semibold text-white">{value}</div>
    </li>
  );
}

function PerkPill({ Icon, label }: { Icon: any; label: string }) {
  return (
    <div className="inline-flex items-center gap-1.5 rounded-lg border border-white/8 bg-white/[0.02] px-2.5 py-1.5">
      <Icon size={12} className="text-brand-400" />
      <span className="text-[11px] font-medium text-ink-100">{label}</span>
    </div>
  );
}

function FaqRow({ q, a, defaultOpen }: { q: string; a: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-6 px-5 py-4 text-left text-white transition hover:bg-white/[0.03] focus-ring"
        aria-expanded={open}
      >
        <span className="text-sm font-semibold">{q}</span>
        <ChevronDown size={14} className={`shrink-0 text-ink-200 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="px-5 pb-5 text-sm leading-relaxed text-ink-100">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
