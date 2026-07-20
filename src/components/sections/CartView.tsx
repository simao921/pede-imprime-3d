'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2, Truck, X } from 'lucide-react';
import { useCart } from '@/lib/store/cartStore';
import { formatEUR } from '@/lib/products';
import { getCttQuote, type ShippingQuote } from '@/lib/shipping';

export function CartView() {
  const { items, subtotal, discount, vat, shipping, total, coupon, setQty, remove, applyCoupon, removeCoupon, setShipping } = useCart();
  const [couponCode, setCouponCode] = useState('');
  const [couponError, setCouponError] = useState<string | null>(null);
  const [postal, setPostal] = useState('');
  const [quotes, setQuotes] = useState<ShippingQuote[]>([]);
  const [loadingQuote, setLoadingQuote] = useState(false);
  const [selectedQuote, setSelectedQuote] = useState<number | null>(null);

  useEffect(() => {
    if (items.length === 0) {
      setQuotes([]);
      setSelectedQuote(null);
      setShipping(0);
    }
  }, [items.length, setShipping]);

  async function calcShipping() {
    if (!/^\d{4}(-\d{3})?$/.test(postal.trim())) return;
    setLoadingQuote(true);
    const q = await getCttQuote({
      postalCode: postal,
      weightGrams: 1500,
      subtotal,
    });
    setLoadingQuote(false);
    setQuotes(q);
    setSelectedQuote(0);
    setShipping(q[0]?.price ?? 0);
  }

  if (items.length === 0) {
    return (
      <section className="relative pb-24">
        <div className="container-x">
          <div className="mx-auto max-w-xl rounded-3xl border border-white/8 bg-white/[0.02] p-10 text-center">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-brand-500/15 text-brand-300 ring-1 ring-brand-500/25">
              <ShoppingBag size={22} />
            </span>
            <h2 className="mt-6 font-display text-2xl font-semibold text-white">O carrinho está vazio</h2>
            <p className="mt-3 text-[15px] text-ink-200">
              Explore o catálogo Pede Imprime 3D — impressoras, filamentos técnicos e peças custom prontas a
              produzir.
            </p>
            <Link href="/produtos" className="btn-primary mt-8">
              Ir para o catálogo <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative pb-24">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-[1.55fr_1fr]">
          <div className="rounded-3xl border border-white/8 bg-ink-900/50 p-4 md:p-6">
            <div className="hidden grid-cols-[1.4fr_120px_140px_40px] gap-4 border-b border-white/8 pb-4 text-[11px] uppercase tracking-[0.22em] text-ink-300 md:grid">
              <span>Produto</span>
              <span className="text-center">Quantidade</span>
              <span className="text-right">Subtotal</span>
              <span />
            </div>

            <AnimatePresence initial={false}>
              {items.map((item) => (
                <motion.article
                  key={item.slug + item.color + item.material}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="grid gap-4 border-b border-white/6 py-5 last:border-b-0 md:grid-cols-[1.4fr_120px_140px_40px] md:items-center"
                >
                  <div className="flex gap-4">
                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-ink-800">
                      <Image src={item.image} alt={item.name} fill sizes="96px" className="object-cover" />
                    </div>
                    <div className="min-w-0">
                      <Link
                        href={`/produtos/${item.slug}`}
                        className="line-clamp-2 font-display text-base font-semibold text-white hover:text-brand-300"
                      >
                        {item.name}
                      </Link>
                      <div className="mt-1 text-xs text-ink-300">
                        {item.material && <span>{item.material}</span>}
                        {item.material && item.color && <span> · </span>}
                        {item.color && <span>{item.color}</span>}
                      </div>
                      <div className="mt-1 text-sm text-ink-100">{formatEUR(item.price)}</div>
                    </div>
                  </div>

                  <div className="inline-flex items-center justify-self-center rounded-full border border-white/10 bg-white/[0.03] p-1">
                    <button
                      type="button"
                      onClick={() => setQty(item.slug, item.qty - 1)}
                      className="grid h-8 w-8 place-items-center rounded-full text-white transition hover:bg-white/8"
                      aria-label="Diminuir"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="w-8 text-center text-sm font-semibold text-white">{item.qty}</span>
                    <button
                      type="button"
                      onClick={() => setQty(item.slug, item.qty + 1)}
                      className="grid h-8 w-8 place-items-center rounded-full text-white transition hover:bg-white/8"
                      aria-label="Aumentar"
                    >
                      <Plus size={12} />
                    </button>
                  </div>

                  <div className="text-right font-display text-lg font-semibold text-white">
                    {formatEUR(item.price * item.qty)}
                  </div>

                  <button
                    type="button"
                    onClick={() => remove(item.slug)}
                    aria-label={`Remover ${item.name}`}
                    className="justify-self-end grid h-9 w-9 place-items-center rounded-full text-ink-200 transition hover:bg-white/8 hover:text-rose-300"
                  >
                    <Trash2 size={14} />
                  </button>
                </motion.article>
              ))}
            </AnimatePresence>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-4">
                <label htmlFor="coupon" className="text-[11px] font-medium uppercase tracking-[0.22em] text-ink-300">
                  Cupão de desconto
                </label>
                <div className="mt-2 flex gap-2">
                  <input
                    id="coupon"
                    value={couponCode}
                    onChange={(e) => {
                      setCouponCode(e.target.value.toUpperCase());
                      setCouponError(null);
                    }}
                    placeholder="Ex.: PI3D10"
                    className="field-input"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const res = applyCoupon(couponCode);
                      if (!res.ok) setCouponError(res.error || 'Cupão inválido.');
                      else setCouponError(null);
                    }}
                    className="btn-ghost shrink-0"
                  >
                    <Tag size={14} /> Aplicar
                  </button>
                </div>
                {coupon && (
                  <div className="mt-3 flex items-center justify-between rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3 py-2 text-sm">
                    <span className="text-emerald-200"><strong>{coupon.code}</strong> · {coupon.label}</span>
                    <button
                      type="button"
                      onClick={removeCoupon}
                      className="text-emerald-200 hover:text-white"
                      aria-label="Remover cupão"
                    >
                      <X size={14} />
                    </button>
                  </div>
                )}
                {couponError && (
                  <div className="mt-3 rounded-xl border border-rose-500/25 bg-rose-500/10 px-3 py-2 text-sm text-rose-200">
                    {couponError}
                  </div>
                )}
              </div>

              <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-4">
                <label htmlFor="postal" className="text-[11px] font-medium uppercase tracking-[0.22em] text-ink-300">
                  Estimativa de envio · CTT Expresso
                </label>
                <div className="mt-2 flex gap-2">
                  <input
                    id="postal"
                    value={postal}
                    onChange={(e) => setPostal(e.target.value)}
                    placeholder="Ex.: 2890-000"
                    className="field-input"
                  />
                  <button
                    type="button"
                    onClick={calcShipping}
                    disabled={loadingQuote}
                    className="btn-ghost shrink-0"
                  >
                    <Truck size={14} /> Calcular
                  </button>
                </div>
                {quotes.length > 0 && (
                  <div className="mt-3 grid gap-2">
                    {quotes.map((q, i) => (
                      <button
                        key={q.carrier}
                        type="button"
                        onClick={() => {
                          setSelectedQuote(i);
                          setShipping(q.price);
                        }}
                        className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left text-sm transition ${
                          selectedQuote === i
                            ? 'border-brand-500 bg-brand-500/10 text-white'
                            : 'border-white/8 bg-white/[0.02] text-ink-100 hover:border-white/25'
                        }`}
                      >
                        <span>
                          <div className="text-sm font-medium">{q.carrier}</div>
                          <div className="text-xs text-ink-300">
                            {q.service} · {q.etaDays === 0 ? 'hoje' : `${q.etaDays}d`}
                          </div>
                        </span>
                        <span className="text-sm font-semibold text-white">
                          {q.free ? 'Grátis' : formatEUR(q.price)}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-3xl border border-white/10 bg-ink-900/60 p-8 backdrop-blur-xl">
              <h3 className="font-display text-xl font-semibold text-white">Resumo</h3>
              <dl className="mt-6 space-y-3 text-sm">
                <Row label="Subtotal" value={formatEUR(subtotal)} />
                {discount > 0 && <Row label="Desconto" value={`− ${formatEUR(discount)}`} tone="text-emerald-300" />}
                <Row label="IVA (23%)" value={formatEUR(vat)} />
                <Row
                  label="Envio"
                  value={shipping === 0 ? (quotes.length ? 'Grátis' : 'A calcular') : formatEUR(shipping)}
                />
                <div className="hairline my-2" />
                <div className="flex items-baseline justify-between">
                  <dt className="text-[11px] uppercase tracking-[0.22em] text-ink-300">Total</dt>
                  <dd className="font-display text-3xl font-semibold text-white">{formatEUR(total)}</dd>
                </div>
              </dl>

              <Link href="/checkout" className="btn-primary mt-8 w-full justify-center">
                Finalizar encomenda <ArrowRight size={16} />
              </Link>
              <Link href="/produtos" className="btn-ghost mt-3 w-full justify-center">
                Continuar a comprar
              </Link>

              <p className="mt-5 text-xs leading-relaxed text-ink-300">
                Pagamentos seguros por Multibanco, MB WAY, cartão ou transferência SEPA. Encomendas expedidas
                a partir de Alcochete pela Pede Imprime 3D.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Row({ label, value, tone }: { label: string; value: string; tone?: string }) {
  return (
    <div className="flex items-baseline justify-between">
      <dt className="text-ink-300">{label}</dt>
      <dd className={tone ?? 'text-white'}>{value}</dd>
    </div>
  );
}
