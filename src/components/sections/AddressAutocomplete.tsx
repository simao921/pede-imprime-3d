'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MapPin, Search } from 'lucide-react';
import { searchPtAddress, type AddressSuggestion } from '@/lib/shipping';

type Props = {
  value: string;
  onChange: (street: string) => void;
  onPick: (s: AddressSuggestion) => void;
  placeholder?: string;
};

export function AddressAutocomplete({ value, onChange, onPick, placeholder }: Props) {
  const [suggestions, setSuggestions] = useState<AddressSuggestion[]>([]);
  const [open, setOpen] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (!value || value.trim().length < 2) {
      setSuggestions([]);
      return;
    }
    timerRef.current = setTimeout(async () => {
      const res = await searchPtAddress(value);
      setSuggestions(res);
      setOpen(res.length > 0);
    }, 200);
  }, [value]);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (!wrapRef.current) return;
      if (!wrapRef.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  return (
    <div ref={wrapRef} className="relative">
      <div className="relative">
        <Search size={14} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-300" />
        <input
          type="text"
          value={value}
          onFocus={() => suggestions.length > 0 && setOpen(true)}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder ?? 'Rua, código postal ou cidade'}
          className="field-input pl-10"
          autoComplete="street-address"
        />
      </div>
      <AnimatePresence>
        {open && suggestions.length > 0 && (
          <motion.ul
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="absolute left-0 right-0 top-full z-30 mt-2 max-h-80 overflow-auto rounded-2xl border border-white/10 bg-ink-900/95 p-1 shadow-card backdrop-blur-xl"
          >
            {suggestions.map((s, i) => (
              <li key={`${s.postalCode}-${i}`}>
                <button
                  type="button"
                  className="flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-white/8"
                  onClick={() => {
                    onPick(s);
                    setOpen(false);
                  }}
                >
                  <MapPin size={14} className="mt-1 text-brand-400" />
                  <span>
                    <div className="text-sm font-medium text-white">{s.street}</div>
                    <div className="text-xs text-ink-300">{s.postalCode} · {s.city} · {s.country}</div>
                  </span>
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
