'use client';

import { useState } from 'react';
import { ArrowRight, Check, Loader2 } from 'lucide-react';
import { useAuth } from '@/lib/store/authStore';

export function RecoverForm() {
  const { requestPasswordReset } = useAuth();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  return (
    <form
      className="grid gap-4"
      onSubmit={async (e) => {
        e.preventDefault();
        setLoading(true);
        await requestPasswordReset(email);
        setLoading(false);
        setSent(true);
      }}
    >
      <div>
        <label htmlFor="email" className="mb-2 block text-xs font-medium uppercase tracking-[0.22em] text-ink-300">
          Email da conta
        </label>
        <input
          id="email"
          type="email"
          required
          className="field-input"
          placeholder="voce@empresa.pt"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <button type="submit" disabled={loading || sent} className="btn-primary justify-center">
        {loading ? (
          <>
            <Loader2 size={16} className="animate-spin" /> A enviar link…
          </>
        ) : sent ? (
          <>
            <Check size={16} /> Se existir, receberá um email
          </>
        ) : (
          <>
            Enviar link de recuperação
            <ArrowRight size={16} />
          </>
        )}
      </button>

      {sent && (
        <p className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
          Se existir uma conta Pede Imprime 3D associada a <strong>{email}</strong>, enviámos um link
          seguro para redefinir a palavra-passe. O link expira em 60 minutos.
        </p>
      )}
    </form>
  );
}
