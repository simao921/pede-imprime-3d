'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CreditCard,
  Landmark,
  Loader2,
  Lock,
  MapPin,
  Package,
  Smartphone,
  Truck,
  User,
} from 'lucide-react';
import { useCart } from '@/lib/store/cartStore';
import { useAuth } from '@/lib/store/authStore';
import { formatEUR } from '@/lib/products';
import { getCttQuote, type ShippingQuote } from '@/lib/shipping';
import { AddressAutocomplete } from '@/components/sections/AddressAutocomplete';
import { MOCK_ADDRESSES } from '@/lib/mockUserData';
import { toast } from '@/components/ui/Toaster';

type Payment = 'card' | 'mbway' | 'multibanco' | 'sepa';

const SAVED_ADDRESSES_KEY = 'pi3d.checkout.savedAddresses';

export function Checkout() {
  const router = useRouter();
  const { user } = useAuth();
  const { items, subtotal, discount, vat, shipping, total, coupon, setShipping, clear } = useCart();

  const [saved, setSaved] = useState(() => [...MOCK_ADDRESSES]);
  const [selectedAddress, setSelectedAddress] = useState<string | null>(saved[0]?.id ?? null);
  const [useNew, setUseNew] = useState(saved.length === 0);
  const [saveNext, setSaveNext] = useState(true);

  const [form, setForm] = useState({
    fullName: user?.name ?? '',
    email: user?.email ?? '',
    phone: user?.phone ?? '',
    nif: user?.nif ?? '',
    street: '',
    postalCode: '',
    city: '',
    country: 'Portugal',
    notes: '',
  });

  const [payment, setPayment] = useState<Payment>('mbway');
  const [quotes, setQuotes] = useState<ShippingQuote[]>([]);
  const [selectedQuote, setSelectedQuote] = useState<number | null>(null);
  const [placing, setPlacing] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(SAVED_ADDRESSES_KEY);
      if (raw) {
        const extra = JSON.parse(raw);
        setSaved((prev) => {
          const map = new Map(prev.map((a) => [a.id, a] as const));
          for (const a of extra) map.set(a.id, a);
          return Array.from(map.values());
        });
      }
    } catch {
      /* ignore */
    }
  }, []);

  const currentAddress = useMemo(() => {
    if (useNew) return form;
    const found = saved.find((a) => a.id === selectedAddress);
    if (!found) return null;
    return {
      fullName: found.fullName,
      email: user?.email ?? form.email,
      phone: found.phone,
      nif: found.nif ?? '',
      street: found.street,
      postalCode: found.postalCode,
      city: found.city,
      country: found.country,
      notes: form.notes,
    };
  }, [useNew, form, saved, selectedAddress, user]);

  useEffect(() => {
    async function run() {
      if (!currentAddress) return;
      if (!/^\d{4}(-\d{3})?$/.test(currentAddress.postalCode)) return;
      const q = await getCttQuote({
        postalCode: currentAddress.postalCode,
        weightGrams: items.reduce((s, i) => s + i.qty * 1200, 0),
        subtotal,
      });
      setQuotes(q);
      setSelectedQuote(0);
      setShipping(q[0]?.price ?? 0);
    }
    run();
  }, [currentAddress?.postalCode, items, subtotal, setShipping, currentAddress]);

  async function place(e: React.FormEvent) {
    e.preventDefault();
    if (items.length === 0) {
      toast({ title: 'Carrinho vazio', body: 'Adicione produtos antes de finalizar.', tone: 'warn' });
      return;
    }
    setPlacing(true);
    await new Promise((r) => setTimeout(r, 900));

    if (useNew && saveNext) {
      const newAddr = {
        id: `addr_${Date.now()}`,
        label: 'Nova morada',
        fullName: form.fullName,
        phone: form.phone,
        nif: form.nif,
        street: form.street,
        postalCode: form.postalCode,
        city: form.city,
        country: form.country,
      };
      const next = [...saved, newAddr];
      setSaved(next);
      try {
        window.localStorage.setItem(SAVED_ADDRESSES_KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
    }

    clear();
    setPlacing(false);
    toast({ title: 'Encomenda submetida', body: 'Vamos processar o seu pagamento agora.' });
    router.push('/area-cliente/encomendas');
  }

  if (items.length === 0 && !placing) {
    return (
      <section className="relative pt-32 pb-24">
        <div className="container-x">
          <div className="mx-auto max-w-xl rounded-3xl border border-white/8 bg-white/[0.02] p-10 text-center">
            <h1 className="font-display text-3xl font-semibold text-white">Nada para finalizar</h1>
            <p className="mt-3 text-ink-200">O carrinho está vazio. Escolha produtos primeiro.</p>
            <Link href="/produtos" className="btn-primary mt-8">
              Ir ao catálogo <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative pt-32 pb-24 md:pt-40">
      <div className="container-x">
        <div className="mb-8">
          <span className="section-label">Checkout · Pede Imprime 3D</span>
          <h1 className="mt-4 font-display text-display-lg font-semibold leading-tight tracking-tight text-white">
            Finalizar <span className="text-gradient-brand">encomenda.</span>
          </h1>
        </div>

        <form onSubmit={place} className="grid gap-8 lg:grid-cols-[1.55fr_1fr]">
          <div className="flex flex-col gap-6">
            {/* Dados de contacto */}
            <Panel title="1 · Dados de contacto" Icon={User}>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field id="fullName" label="Nome completo" required value={form.fullName} onChange={(v) => setForm({ ...form, fullName: v })} />
                <Field id="email" type="email" label="Email" required value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
                <Field id="phone" type="tel" label="Telefone" required value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
                <Field id="nif" label="NIF (opcional)" value={form.nif} onChange={(v) => setForm({ ...form, nif: v })} placeholder="Para fatura com contribuinte" />
              </div>
            </Panel>

            {/* Morada */}
            <Panel title="2 · Morada de entrega" Icon={MapPin}>
              {saved.length > 0 && (
                <div className="mb-5 grid gap-3 sm:grid-cols-2">
                  {saved.map((a) => (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => {
                        setUseNew(false);
                        setSelectedAddress(a.id);
                      }}
                      className={`rounded-2xl border p-4 text-left transition ${
                        !useNew && selectedAddress === a.id
                          ? 'border-brand-500 bg-brand-500/10'
                          : 'border-white/10 bg-white/[0.02] hover:border-white/25'
                      }`}
                    >
                      <div className="text-[11px] uppercase tracking-[0.22em] text-ink-300">{a.label}</div>
                      <div className="mt-1 font-medium text-white">{a.fullName}</div>
                      <div className="text-sm text-ink-200">{a.street}</div>
                      <div className="text-sm text-ink-200">{a.postalCode} · {a.city}</div>
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setUseNew(true)}
                    className={`rounded-2xl border border-dashed p-4 text-left transition ${
                      useNew ? 'border-brand-500 bg-brand-500/10 text-white' : 'border-white/15 bg-white/[0.01] text-ink-100 hover:border-white/30'
                    }`}
                  >
                    <div className="text-[11px] uppercase tracking-[0.22em] text-ink-300">Nova morada</div>
                    <div className="mt-1 font-medium">+ Adicionar nova morada</div>
                  </button>
                </div>
              )}

              {useNew && (
                <div className="grid gap-4">
                  <div>
                    <label className="mb-2 block text-xs font-medium uppercase tracking-[0.22em] text-ink-300">
                      Morada (com pesquisa)
                    </label>
                    <AddressAutocomplete
                      value={form.street}
                      onChange={(v) => setForm((prev) => ({ ...prev, street: v }))}
                      onPick={(s) =>
                        setForm((prev) => ({
                          ...prev,
                          street: s.street,
                          postalCode: s.postalCode,
                          city: s.city,
                          country: s.country,
                        }))
                      }
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-[160px_1fr]">
                    <Field id="postalCode" label="Código postal" required value={form.postalCode} onChange={(v) => setForm({ ...form, postalCode: v })} placeholder="0000-000" />
                    <Field id="city" label="Cidade" required value={form.city} onChange={(v) => setForm({ ...form, city: v })} />
                  </div>
                  <Field id="country" label="País" required value={form.country} onChange={(v) => setForm({ ...form, country: v })} />
                  <label className="inline-flex items-center gap-2 text-sm text-ink-200">
                    <input
                      type="checkbox"
                      checked={saveNext}
                      onChange={(e) => setSaveNext(e.target.checked)}
                      className="h-4 w-4 accent-brand-500"
                    />
                    Guardar morada para futuras encomendas.
                  </label>
                </div>
              )}

              <div className="mt-5">
                <label htmlFor="notes" className="mb-2 block text-xs font-medium uppercase tracking-[0.22em] text-ink-300">
                  Observações (opcional)
                </label>
                <textarea
                  id="notes"
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Instruções para o estafeta, horário, referências…"
                  className="field-input resize-none"
                />
              </div>
            </Panel>

            {/* Envio */}
            <Panel title="3 · Envio" Icon={Truck}>
              {quotes.length === 0 && (
                <p className="text-sm text-ink-200">
                  Introduza o código postal para calcular automaticamente os portes com CTT Expresso.
                </p>
              )}
              {quotes.length > 0 && (
                <div className="grid gap-3">
                  {quotes.map((q, i) => (
                    <button
                      key={q.carrier}
                      type="button"
                      onClick={() => {
                        setSelectedQuote(i);
                        setShipping(q.price);
                      }}
                      className={`flex items-center justify-between rounded-2xl border p-4 text-left transition ${
                        selectedQuote === i
                          ? 'border-brand-500 bg-brand-500/10'
                          : 'border-white/10 bg-white/[0.02] hover:border-white/25'
                      }`}
                    >
                      <span>
                        <div className="font-medium text-white">{q.carrier}</div>
                        <div className="text-sm text-ink-200">
                          {q.service} · {q.etaDays === 0 ? 'hoje' : `Entrega ${q.etaDays}d`}
                        </div>
                      </span>
                      <span className="font-display text-lg font-semibold text-white">
                        {q.free ? 'Grátis' : formatEUR(q.price)}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </Panel>

            {/* Pagamento */}
            <Panel title="4 · Pagamento" Icon={CreditCard}>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  { id: 'mbway' as const, Icon: Smartphone, title: 'MB WAY', sub: 'Aprovação em 30 segundos' },
                  { id: 'card' as const, Icon: CreditCard, title: 'Cartão de crédito', sub: 'Visa, Mastercard, Amex' },
                  { id: 'multibanco' as const, Icon: Package, title: 'Multibanco', sub: 'Referência gerada' },
                  { id: 'sepa' as const, Icon: Landmark, title: 'Transferência SEPA', sub: 'Empresas · até 24h' },
                ].map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPayment(p.id)}
                    className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition ${
                      payment === p.id
                        ? 'border-brand-500 bg-brand-500/10'
                        : 'border-white/10 bg-white/[0.02] hover:border-white/25'
                    }`}
                  >
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/6 text-brand-300 ring-1 ring-white/10">
                      <p.Icon size={16} />
                    </span>
                    <span>
                      <div className="font-medium text-white">{p.title}</div>
                      <div className="text-xs text-ink-300">{p.sub}</div>
                    </span>
                  </button>
                ))}
              </div>
              <p className="mt-5 inline-flex items-center gap-2 text-xs text-ink-300">
                <Lock size={12} /> Pagamento seguro · TLS 1.3 · dados protegidos
              </p>
            </Panel>
          </div>

          {/* Summary sidebar */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-3xl border border-white/10 bg-ink-900/60 p-6 backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold text-white">Resumo</h3>
                <Link href="/carrinho" className="text-xs text-brand-300 hover:text-brand-200">Editar</Link>
              </div>

              <ul className="mt-5 divide-y divide-white/6">
                {items.map((it) => (
                  <li key={it.slug + it.color + it.material} className="flex items-center gap-3 py-3">
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-ink-800">
                      <Image src={it.image} alt={it.name} fill sizes="56px" className="object-cover" />
                      <span className="absolute -right-1 -top-1 grid h-5 min-w-[20px] place-items-center rounded-full bg-brand-500 px-1 text-[10px] font-semibold text-white shadow-glow">
                        {it.qty}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="line-clamp-1 text-sm font-medium text-white">{it.name}</div>
                      <div className="text-xs text-ink-300">
                        {it.material}{it.material && it.color ? ' · ' : ''}{it.color}
                      </div>
                    </div>
                    <div className="text-sm font-medium text-white">{formatEUR(it.price * it.qty)}</div>
                  </li>
                ))}
              </ul>

              <dl className="mt-5 space-y-2 text-sm">
                <Row label="Subtotal" value={formatEUR(subtotal)} />
                {discount > 0 && <Row label={`Desconto (${coupon?.code})`} value={`− ${formatEUR(discount)}`} tone="text-emerald-300" />}
                <Row label="IVA (23%)" value={formatEUR(vat)} />
                <Row label="Envio" value={shipping === 0 ? 'Grátis' : formatEUR(shipping)} />
              </dl>

              <div className="hairline my-4" />

              <div className="flex items-baseline justify-between">
                <span className="text-[11px] uppercase tracking-[0.22em] text-ink-300">Total</span>
                <span className="font-display text-3xl font-semibold text-white">{formatEUR(total)}</span>
              </div>

              <motion.button
                type="submit"
                disabled={placing}
                whileTap={{ scale: 0.98 }}
                className="btn-primary mt-6 w-full justify-center"
              >
                {placing ? (
                  <>
                    <Loader2 size={16} className="animate-spin" /> A processar…
                  </>
                ) : (
                  <>
                    Pagar {formatEUR(total)} <ArrowRight size={16} />
                  </>
                )}
              </motion.button>
              <p className="mt-3 text-center text-[11px] text-ink-300">
                Ao finalizar, aceita os termos da Pede Imprime 3D.
              </p>
            </div>
          </aside>
        </form>
      </div>
    </section>
  );
}

function Panel({ title, Icon, children }: { title: string; Icon: any; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl border border-white/8 bg-ink-900/50 p-6 md:p-8">
      <header className="mb-6 flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-500/15 text-brand-300 ring-1 ring-brand-500/25">
          <Icon size={16} />
        </span>
        <h2 className="font-display text-xl font-semibold text-white">{title}</h2>
      </header>
      {children}
    </section>
  );
}

function Field({
  id, label, value, onChange, type = 'text', required, placeholder,
}: {
  id: string; label: string; value: string;
  onChange: (v: string) => void; type?: string; required?: boolean; placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-xs font-medium uppercase tracking-[0.22em] text-ink-300">
        {label}
      </label>
      <input
        id={id}
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="field-input"
      />
    </div>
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
