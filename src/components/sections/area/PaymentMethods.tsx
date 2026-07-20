'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CreditCard, Plus, Star, Trash2 } from 'lucide-react';
import { MOCK_PAYMENT_METHODS } from '@/lib/mockUserData';
import { toast } from '@/components/ui/Toaster';

export function PaymentMethods() {
  const [methods, setMethods] = useState(MOCK_PAYMENT_METHODS);
  const [adding, setAdding] = useState(false);

  return (
    <div className="flex flex-col gap-6">
      <header className="flex items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold text-white">Métodos de pagamento</h2>
          <p className="mt-1 text-sm text-ink-200">Cartões e métodos guardados de forma segura pela Pede Imprime 3D.</p>
        </div>
        <button type="button" onClick={() => setAdding((v) => !v)} className="btn-primary">
          <Plus size={16} /> Adicionar
        </button>
      </header>

      <AnimatePresence>
        {adding && (
          <motion.form
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={(e) => {
              e.preventDefault();
              const data = new FormData(e.currentTarget);
              const number = String(data.get('number') || '');
              const expiry = String(data.get('expiry') || '');
              setMethods((prev) => [
                ...prev,
                { id: `pm_${Date.now()}`, brand: 'Visa', last4: number.slice(-4), expiry, isDefault: false },
              ]);
              setAdding(false);
              toast({ title: 'Método adicionado' });
            }}
            className="rounded-3xl border border-white/8 bg-ink-900/50 p-6 md:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-xs font-medium uppercase tracking-[0.22em] text-ink-300">Nome no cartão</label>
                <input name="name" required className="field-input" placeholder="Nome como aparece no cartão" />
              </div>
              <div>
                <label className="mb-2 block text-xs font-medium uppercase tracking-[0.22em] text-ink-300">Número do cartão</label>
                <input name="number" required inputMode="numeric" pattern="[0-9 ]{13,19}" className="field-input" placeholder="4242 4242 4242 4242" />
              </div>
              <div>
                <label className="mb-2 block text-xs font-medium uppercase tracking-[0.22em] text-ink-300">Validade</label>
                <input name="expiry" required className="field-input" placeholder="MM/AA" />
              </div>
              <div>
                <label className="mb-2 block text-xs font-medium uppercase tracking-[0.22em] text-ink-300">CVV</label>
                <input name="cvv" required inputMode="numeric" pattern="[0-9]{3,4}" className="field-input" placeholder="123" />
              </div>
            </div>
            <button type="submit" className="btn-primary mt-6">Guardar cartão</button>
          </motion.form>
        )}
      </AnimatePresence>

      <ul className="grid gap-4 md:grid-cols-2">
        {methods.map((m) => (
          <li key={m.id} className="flex items-start justify-between rounded-3xl border border-white/8 bg-white/[0.02] p-6">
            <div className="flex items-start gap-4">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-500/15 text-brand-300 ring-1 ring-brand-500/25">
                <CreditCard size={18} />
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <div className="font-display text-base font-semibold text-white">{m.brand} · **** {m.last4}</div>
                  {m.isDefault && (
                    <span className="rounded-full bg-brand-500/15 px-2 py-0.5 text-[10px] font-medium text-brand-200">Predefinido</span>
                  )}
                </div>
                <div className="text-xs text-ink-300">Válido até {m.expiry}</div>
              </div>
            </div>
            <div className="flex gap-1">
              {!m.isDefault && (
                <button
                  type="button"
                  onClick={() => setMethods((prev) => prev.map((x) => ({ ...x, isDefault: x.id === m.id })))}
                  className="grid h-9 w-9 place-items-center rounded-full text-ink-200 hover:bg-white/8 hover:text-brand-300"
                  aria-label="Definir como predefinido"
                >
                  <Star size={14} />
                </button>
              )}
              <button
                type="button"
                onClick={() => setMethods((prev) => prev.filter((x) => x.id !== m.id))}
                className="grid h-9 w-9 place-items-center rounded-full text-ink-200 hover:bg-white/8 hover:text-rose-300"
                aria-label="Remover"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
