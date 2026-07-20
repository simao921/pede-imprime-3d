'use client';

import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useWishlist } from '@/lib/store/wishlistStore';
import { useCart } from '@/lib/store/cartStore';
import { formatEUR, getProduct } from '@/lib/products';
import { toast } from '@/components/ui/Toaster';

export function WishlistView() {
  const { slugs, remove } = useWishlist();
  const { add } = useCart();

  const products = slugs.map(getProduct).filter(Boolean) as ReturnType<typeof getProduct>[];
  const list = products as Exclude<ReturnType<typeof getProduct>, undefined>[];

  return (
    <div className="flex flex-col gap-6">
      <header>
        <h2 className="font-display text-2xl font-semibold text-white">Wishlist</h2>
        <p className="mt-1 text-sm text-ink-200">Produtos guardados para uma futura encomenda.</p>
      </header>

      {list.length === 0 ? (
        <div className="rounded-3xl border border-white/8 bg-white/[0.02] p-10 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand-500/15 text-brand-300 ring-1 ring-brand-500/25">
            <Heart size={20} />
          </span>
          <h3 className="mt-5 font-display text-xl font-semibold text-white">Nada guardado ainda</h3>
          <p className="mt-2 text-sm text-ink-200">Toque no coração em qualquer produto para guardar para mais tarde.</p>
          <Link href="/produtos" className="btn-primary mt-6">Ir ao catálogo</Link>
        </div>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          <AnimatePresence>
            {list.map((p) => (
              <motion.li
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex gap-4 rounded-3xl border border-white/8 bg-white/[0.02] p-4"
              >
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-ink-800">
                  <Image src={p.image} alt={p.name} fill sizes="96px" className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <Link href={`/produtos/${p.slug}`} className="line-clamp-2 font-display text-base font-semibold text-white hover:text-brand-300">
                    {p.name}
                  </Link>
                  <div className="mt-1 text-xs text-ink-300">{p.category}</div>
                  <div className="mt-2 font-display text-lg font-semibold text-white">{formatEUR(p.price)}</div>
                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        add({ slug: p.slug, name: p.name, image: p.image, price: p.price, qty: 1 });
                        toast({ title: 'Adicionado ao carrinho', body: p.name });
                      }}
                      className="btn-ghost"
                    >
                      <ShoppingBag size={14} /> Adicionar
                    </button>
                    <button
                      type="button"
                      onClick={() => remove(p.slug)}
                      aria-label="Remover"
                      className="grid h-10 w-10 place-items-center rounded-full text-ink-200 hover:bg-white/8 hover:text-rose-300"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}
    </div>
  );
}
