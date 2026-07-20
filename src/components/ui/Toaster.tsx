'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, X, AlertTriangle } from 'lucide-react';

type Toast = {
  id: string;
  title: string;
  body?: string;
  tone?: 'success' | 'info' | 'warn';
};

let externalPush: ((t: Omit<Toast, 'id'>) => void) | null = null;

export function toast(t: Omit<Toast, 'id'>) {
  externalPush?.(t);
}

export function Toaster() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const push = useCallback((t: Omit<Toast, 'id'>) => {
    const id = Math.random().toString(36).slice(2);
    setToasts((prev) => [...prev, { ...t, id }]);
    setTimeout(() => setToasts((prev) => prev.filter((x) => x.id !== id)), 3400);
  }, []);

  useEffect(() => {
    externalPush = push;
    return () => {
      externalPush = null;
    };
  }, [push]);

  return (
    <div className="pointer-events-none fixed bottom-6 right-6 z-[80] flex w-[calc(100vw-3rem)] max-w-sm flex-col gap-2">
      <AnimatePresence>
        {toasts.map((t) => {
          const Icon = t.tone === 'warn' ? AlertTriangle : t.tone === 'info' ? Info : CheckCircle2;
          const color =
            t.tone === 'warn' ? 'text-amber-300' : t.tone === 'info' ? 'text-sky-300' : 'text-emerald-300';
          return (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              className="pointer-events-auto flex items-start gap-3 rounded-2xl border border-white/10 bg-ink-900/85 p-4 shadow-card backdrop-blur-xl"
            >
              <Icon size={18} className={color} />
              <div className="flex-1">
                <div className="text-sm font-medium text-white">{t.title}</div>
                {t.body && <div className="mt-0.5 text-xs text-ink-200">{t.body}</div>}
              </div>
              <button
                type="button"
                onClick={() => setToasts((prev) => prev.filter((x) => x.id !== t.id))}
                className="grid h-6 w-6 place-items-center rounded-full text-ink-200 hover:bg-white/8 hover:text-white"
                aria-label="Fechar"
              >
                <X size={12} />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
