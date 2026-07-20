'use client';

import { useState } from 'react';
import { KeyRound, Loader2 } from 'lucide-react';
import { toast } from '@/components/ui/Toaster';

export function PasswordForm() {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setError(null);
        const data = new FormData(e.currentTarget);
        const next = String(data.get('next') || '');
        const confirm = String(data.get('confirm') || '');
        if (next.length < 6) return setError('A nova palavra-passe deve ter pelo menos 6 caracteres.');
        if (next !== confirm) return setError('A confirmação não coincide.');
        setSaving(true);
        await new Promise((r) => setTimeout(r, 700));
        setSaving(false);
        toast({ title: 'Palavra-passe atualizada' });
        e.currentTarget.reset();
      }}
      className="rounded-3xl border border-white/8 bg-ink-900/50 p-6 md:p-8"
    >
      <h2 className="font-display text-2xl font-semibold text-white">Alterar palavra-passe</h2>
      <p className="mt-1 text-sm text-ink-200">Escolha uma palavra-passe forte para proteger a sua conta.</p>

      <div className="mt-8 grid gap-5">
        <Field id="current" type="password" label="Palavra-passe atual" required />
        <Field id="next" type="password" label="Nova palavra-passe" required minLength={6} />
        <Field id="confirm" type="password" label="Confirmar nova palavra-passe" required minLength={6} />
      </div>

      {error && (
        <div className="mt-5 rounded-xl border border-rose-500/25 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
          {error}
        </div>
      )}

      <button type="submit" disabled={saving} className="btn-primary mt-8">
        {saving ? (
          <>
            <Loader2 size={16} className="animate-spin" /> A atualizar…
          </>
        ) : (
          <>
            <KeyRound size={16} /> Atualizar palavra-passe
          </>
        )}
      </button>
    </form>
  );
}

function Field(props: React.InputHTMLAttributes<HTMLInputElement> & { id: string; label: string }) {
  const { id, label, ...rest } = props;
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-xs font-medium uppercase tracking-[0.22em] text-ink-300">
        {label}
      </label>
      <input id={id} name={id} className="field-input" {...rest} />
    </div>
  );
}
