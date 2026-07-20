'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { CartItem, Coupon } from '@/lib/types';
import { MOCK_COUPONS } from '@/lib/mockUserData';

const VAT_RATE = 0.23;

type CartContextValue = {
  items: CartItem[];
  count: number;
  subtotal: number;
  discount: number;
  vat: number;
  shipping: number;
  total: number;
  coupon: Coupon | null;
  add: (item: CartItem) => void;
  remove: (slug: string) => void;
  setQty: (slug: string, qty: number) => void;
  clear: () => void;
  applyCoupon: (code: string) => { ok: boolean; error?: string };
  removeCoupon: () => void;
  setShipping: (amount: number) => void;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

const STORAGE_ITEMS = 'pi3d.cart.items';
const STORAGE_COUPON = 'pi3d.cart.coupon';
const STORAGE_SHIP = 'pi3d.cart.shipping';

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [coupon, setCoupon] = useState<Coupon | null>(null);
  const [shipping, setShippingState] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const i = window.localStorage.getItem(STORAGE_ITEMS);
      const c = window.localStorage.getItem(STORAGE_COUPON);
      const s = window.localStorage.getItem(STORAGE_SHIP);
      if (i) setItems(JSON.parse(i));
      if (c) setCoupon(JSON.parse(c));
      if (s) setShippingState(Number(s) || 0);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(STORAGE_ITEMS, JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (coupon) window.localStorage.setItem(STORAGE_COUPON, JSON.stringify(coupon));
    else window.localStorage.removeItem(STORAGE_COUPON);
  }, [coupon]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(STORAGE_SHIP, String(shipping));
  }, [shipping]);

  const add = useCallback((item: CartItem) => {
    setItems((prev) => {
      const existing = prev.find(
        (i) => i.slug === item.slug && i.color === item.color && i.material === item.material,
      );
      if (existing) {
        return prev.map((i) =>
          i === existing ? { ...i, qty: i.qty + item.qty } : i,
        );
      }
      return [...prev, item];
    });
  }, []);

  const remove = useCallback((slug: string) => {
    setItems((prev) => prev.filter((i) => i.slug !== slug));
  }, []);

  const setQty = useCallback((slug: string, qty: number) => {
    setItems((prev) => prev.map((i) => (i.slug === slug ? { ...i, qty: Math.max(1, qty) } : i)));
  }, []);

  const clear = useCallback(() => {
    setItems([]);
    setCoupon(null);
    setShippingState(0);
  }, []);

  const subtotal = useMemo(() => items.reduce((s, i) => s + i.price * i.qty, 0), [items]);

  const discount = useMemo(() => {
    if (!coupon) return 0;
    if (coupon.minSubtotal && subtotal < coupon.minSubtotal) return 0;
    if (coupon.kind === 'percent') return (subtotal * coupon.value) / 100;
    return coupon.value;
  }, [coupon, subtotal]);

  const taxable = Math.max(0, subtotal - discount);
  const vat = taxable * VAT_RATE;
  const total = taxable + vat + shipping;

  const applyCoupon = useCallback(
    (code: string) => {
      const c = MOCK_COUPONS.find((x) => x.code.toLowerCase() === code.trim().toLowerCase());
      if (!c) return { ok: false, error: 'Cupão inválido.' };
      if (c.minSubtotal && subtotal < c.minSubtotal) {
        return { ok: false, error: `Requer um mínimo de €${c.minSubtotal}.` };
      }
      setCoupon(c);
      return { ok: true };
    },
    [subtotal],
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      count: items.reduce((s, i) => s + i.qty, 0),
      subtotal,
      discount,
      vat,
      shipping,
      total,
      coupon,
      add,
      remove,
      setQty,
      clear,
      applyCoupon,
      removeCoupon: () => setCoupon(null),
      setShipping: (amount: number) => setShippingState(amount),
    }),
    [items, subtotal, discount, vat, shipping, total, coupon, add, remove, setQty, clear, applyCoupon],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
