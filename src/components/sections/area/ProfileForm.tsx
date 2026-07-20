'use client';

import { useState } from 'react';
import { Loader2, Save } from 'lucide-react';
import { useAuth } from '@/lib/store/authStore';
import { toast } from '@/components/ui/Toaster';

export function ProfileForm() {
  const { user, updateProfile } = useAuth();
  const [saving, setSaving] = useState(false);

  if (!user) return null;

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setSaving(true);
        const data = new FormData(e.currentTarget);
        updateProfile({
          name: String(data.get('name') || ''),
          email: String(data.get('email') || ''),
          phone: String(data.get('phone') || ''),
          nif: String(data.get('nif') || ''),
        });
        await new Promise((r) => setTimeout(r, 500));
        setSaving(false);
        toast({ title: 'Perfil atualizado', body: 'Dados guardados com sucesso.' });
      }}
      className="rounded-3xl border border-white/8 bg-ink-900/50 p-6 md:p-8"
    >
      <h2 className="font-display text-2xl font-semibold text-white">Perfil</h2>
      <p className="mt-1 text-sm text-ink-200">Estes dados aparecem nas faturas Pede Imprime 3D.</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Nome completo" defaultValue={user.name} required />
        <Field id="email" type="email" label="Email" defaultValue={user.email} required />
        <Field id="phone" type="tel" label="Telefone" defaultValue={user.phone ?? ''} />
        <Field id="nif" label="NIF" defaultValue={user.nif ?? ''} placeholder="Contribuinte para faturação" />
      </div>

      <button type="submit" disabled={saving} className="btn-primary mt-8">
        {saving ? (
          <>
            <Loader2 size={16} className="animate-spin" /> A guardar…
          </>
        ) : (
          <>
            <Save size={16} /> Guardar alterações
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
