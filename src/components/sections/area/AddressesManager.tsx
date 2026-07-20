'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, MapPin, Plus, Star, Trash2, X } from 'lucide-react';
import type { Address } from '@/lib/types';
import { MOCK_ADDRESSES } from '@/lib/mockUserData';
import { AddressAutocomplete } from '@/components/sections/AddressAutocomplete';
import { toast } from '@/components/ui/Toaster';

const STORAGE = 'pi3d.addresses';

export function AddressesManager() {
  const [list, setList] = useState<Address[]>([]);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState<Omit<Address, 'id'>>({
    label: 'Casa',
    fullName: '',
    phone: '',
    nif: '',
    street: '',
    postalCode: '',
    city: '',
    country: 'Portugal',
  });

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE);
      setList(raw ? JSON.parse(raw) : MOCK_ADDRESSES);
    } catch {
      setList(MOCK_ADDRESSES);
    }
  }, []);

  useEffect(() => {
    if (list.length === 0) return;
    try {
      window.localStorage.setItem(STORAGE, JSON.stringify(list));
    } catch {
      /* ignore */
    }
  }, [list]);

  function save() {
    const next: Address = { ...form, id: `addr_${Date.now()}` };
    setList((prev) => [...prev, next]);
    setAdding(false);
    setForm({ label: 'Casa', fullName: '', phone: '', nif: '', street: '', postalCode: '', city: '', country: 'Portugal' });
    toast({ title: 'Morada guardada', body: form.label });
  }

  return (
    <div className="flex flex-col gap-6">
      <header className="flex items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold text-white">Moradas guardadas</h2>
          <p className="mt-1 text-sm text-ink-200">Gerir moradas de entrega e faturação da Pede Imprime 3D.</p>
        </div>
        <button type="button" onClick={() => setAdding((v) => !v)} className="btn-primary">
          {adding ? <><X size={16} /> Cancelar</> : <><Plus size={16} /> Nova morada</>}
        </button>
      </header>

      <AnimatePresence>
        {adding && (
          <motion.form
            initial={{ opacity: 0, y: -8, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -8, height: 0 }}
            onSubmit={(e) => {
              e.preventDefault();
              save();
            }}
            className="rounded-3xl border border-white/8 bg-ink-900/50 p-6 md:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="label" label="Etiqueta" value={form.label} onChange={(v) => setForm({ ...form, label: v })} placeholder="Casa · Escritório" />
              <Field id="fullName" label="Nome completo" value={form.fullName} onChange={(v) => setForm({ ...form, fullName: v })} required />
              <Field id="phone" label="Telefone" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} required />
              <Field id="nif" label="NIF (opcional)" value={form.nif ?? ''} onChange={(v) => setForm({ ...form, nif: v })} />
              <div className="sm:col-span-2">
                <label className="mb-2 block text-xs font-medium uppercase tracking-[0.22em] text-ink-300">Morada</label>
                <AddressAutocomplete
                  value={form.street}
                  onChange={(v) => setForm({ ...form, street: v })}
                  onPick={(s) => setForm({ ...form, street: s.street, postalCode: s.postalCode, city: s.city, country: s.country })}
                />
              </div>
              <Field id="postal" label="Código postal" value={form.postalCode} onChange={(v) => setForm({ ...form, postalCode: v })} required placeholder="0000-000" />
              <Field id="city" label="Cidade" value={form.city} onChange={(v) => setForm({ ...form, city: v })} required />
              <Field id="country" label="País" value={form.country} onChange={(v) => setForm({ ...form, country: v })} required />
            </div>
            <button type="submit" className="btn-primary mt-6">
              <Check size={16} /> Guardar morada
            </button>
          </motion.form>
        )}
      </AnimatePresence>

      <ul className="grid gap-4 md:grid-cols-2">
        <AnimatePresence initial={false}>
          {list.map((a) => (
            <motion.li
              key={a.id}
              layout
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="rounded-3xl border border-white/8 bg-white/[0.02] p-6"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="inline-flex items-center gap-2">
                    <MapPin size={14} className="text-brand-400" />
                    <span className="text-[11px] uppercase tracking-[0.22em] text-ink-300">{a.label}</span>
                    {a.isDefault && (
                      <span className="rounded-full bg-brand-500/15 px-2 py-0.5 text-[10px] font-medium text-brand-200">
                        Predefinida
                      </span>
                    )}
                  </div>
                  <div className="mt-2 font-medium text-white">{a.fullName}</div>
                  <div className="text-sm text-ink-200">{a.street}</div>
                  <div className="text-sm text-ink-200">{a.postalCode} · {a.city}</div>
                  <div className="text-sm text-ink-200">{a.country}</div>
                  {a.phone && <div className="mt-2 text-xs text-ink-300">{a.phone}</div>}
                </div>
                <div className="flex flex-col gap-1">
                  {!a.isDefault && (
                    <button
                      type="button"
                      onClick={() =>
                        setList((prev) => prev.map((x) => ({ ...x, isDefault: x.id === a.id })))
                      }
                      className="grid h-9 w-9 place-items-center rounded-full text-ink-200 hover:bg-white/8 hover:text-brand-300"
                      aria-label="Definir como predefinida"
                    >
                      <Star size={14} />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setList((prev) => prev.filter((x) => x.id !== a.id))}
                    className="grid h-9 w-9 place-items-center rounded-full text-ink-200 hover:bg-white/8 hover:text-rose-300"
                    aria-label="Remover morada"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}

function Field({ id, label, value, onChange, ...rest }: {
  id: string; label: string; value: string; onChange: (v: string) => void;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value' | 'id'>) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-xs font-medium uppercase tracking-[0.22em] text-ink-300">
        {label}
      </label>
      <input id={id} value={value} onChange={(e) => onChange(e.target.value)} className="field-input" {...rest} />
    </div>
  );
}
