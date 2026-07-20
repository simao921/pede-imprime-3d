'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Eye, EyeOff, Loader2 } from 'lucide-react';

export function AuthForm({ mode }: { mode: 'login' | 'register' }) {
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  return (
    <form
      className="grid gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => setLoading(false), 1000);
      }}
    >
      {mode === 'register' && (
        <div>
          <label htmlFor="nome" className="mb-2 block text-xs font-medium uppercase tracking-[0.22em] text-ink-300">
            Nome completo
          </label>
          <input id="nome" required className="field-input" placeholder="Ex.: Ana Costa" />
        </div>
      )}
      <div>
        <label htmlFor="email" className="mb-2 block text-xs font-medium uppercase tracking-[0.22em] text-ink-300">
          Email
        </label>
        <input id="email" type="email" required className="field-input" placeholder="voce@empresa.pt" />
      </div>
      <div>
        <label htmlFor="password" className="mb-2 block text-xs font-medium uppercase tracking-[0.22em] text-ink-300">
          Password
        </label>
        <div className="relative">
          <input
            id="password"
            type={show ? 'text' : 'password'}
            minLength={8}
            required
            className="field-input pr-12"
            placeholder="Mínimo 8 caracteres"
          />
          <button
            type="button"
            onClick={() => setShow((v) => !v)}
            aria-label={show ? 'Ocultar password' : 'Mostrar password'}
            className="absolute right-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-lg text-ink-200 hover:text-white focus-ring"
          >
            {show ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
      </div>

      {mode === 'register' && (
        <label className="flex items-start gap-3 text-sm text-ink-200">
          <input type="checkbox" required className="mt-1 h-4 w-4 accent-brand-500" />
          Aceito os termos, a política de privacidade e o tratamento dos meus dados.
        </label>
      )}

      {mode === 'login' && (
        <div className="flex items-center justify-between text-sm">
          <label className="inline-flex items-center gap-2 text-ink-200">
            <input type="checkbox" className="h-4 w-4 accent-brand-500" /> Manter sessão
          </label>
          <Link href="#" className="font-medium text-brand-300 hover:text-brand-200">
            Recuperar password
          </Link>
        </div>
      )}

      <button type="submit" disabled={loading} className="btn-primary mt-2 justify-center">
        {loading ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            A processar…
          </>
        ) : (
          <>
            {mode === 'login' ? 'Entrar' : 'Criar conta'}
            <ArrowRight size={16} />
          </>
        )}
      </button>

      <div className="mt-2 flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-ink-300">
        <span className="h-px flex-1 bg-white/8" /> ou <span className="h-px flex-1 bg-white/8" />
      </div>

      <button
        type="button"
        className="btn-ghost justify-center"
      >
        Continuar com Google
      </button>
    </form>
  );
}
