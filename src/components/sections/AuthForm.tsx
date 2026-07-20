'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Eye, EyeOff, Loader2 } from 'lucide-react';
import { useAuth } from '@/lib/store/authStore';
import { toast } from '@/components/ui/Toaster';

export function AuthForm({ mode }: { mode: 'login' | 'register' }) {
  const router = useRouter();
  const { signIn, signUp, signInWithGoogle } = useAuth();
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const form = new FormData(e.currentTarget);
    const email = String(form.get('email') || '');
    const password = String(form.get('password') || '');
    const nome = String(form.get('nome') || '');

    setLoading(true);
    const res = mode === 'login'
      ? await signIn(email, password)
      : await signUp({ name: nome, email, password });
    setLoading(false);

    if (!res.ok) {
      setError(res.error ?? 'Ocorreu um erro. Tente novamente.');
      return;
    }
    toast({
      title: mode === 'login' ? 'Sessão iniciada' : 'Conta criada',
      body: 'Bem-vindo à Pede Imprime 3D.',
    });
    router.push('/area-cliente');
  }

  async function handleGoogle() {
    setError(null);
    setGoogleLoading(true);
    const res = await signInWithGoogle();
    setGoogleLoading(false);
    if (!res.ok) {
      setError(res.error ?? 'Não foi possível iniciar sessão com o Google.');
      return;
    }
    toast({ title: 'Sessão Google iniciada', body: 'Bem-vindo à Pede Imprime 3D.' });
    router.push('/area-cliente');
  }

  return (
    <form className="grid gap-4" onSubmit={handleSubmit}>
      {mode === 'register' && (
        <div>
          <label htmlFor="nome" className="mb-2 block text-xs font-medium uppercase tracking-[0.22em] text-ink-300">
            Nome completo
          </label>
          <input id="nome" name="nome" required className="field-input" placeholder="Ex.: Ana Costa" />
        </div>
      )}
      <div>
        <label htmlFor="email" className="mb-2 block text-xs font-medium uppercase tracking-[0.22em] text-ink-300">
          Email
        </label>
        <input id="email" name="email" type="email" required className="field-input" placeholder="voce@empresa.pt" />
      </div>
      <div>
        <label htmlFor="password" className="mb-2 block text-xs font-medium uppercase tracking-[0.22em] text-ink-300">
          Palavra-passe
        </label>
        <div className="relative">
          <input
            id="password"
            name="password"
            type={show ? 'text' : 'password'}
            minLength={6}
            required
            className="field-input pr-12"
            placeholder="Mínimo 6 caracteres"
          />
          <button
            type="button"
            onClick={() => setShow((v) => !v)}
            aria-label={show ? 'Ocultar palavra-passe' : 'Mostrar palavra-passe'}
            className="absolute right-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-lg text-ink-200 hover:text-white focus-ring"
          >
            {show ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
      </div>

      {mode === 'register' && (
        <label className="flex items-start gap-3 text-sm text-ink-200">
          <input type="checkbox" required className="mt-1 h-4 w-4 accent-brand-500" />
          Aceito os termos, a política de privacidade e o tratamento dos meus dados pela Pede Imprime 3D.
        </label>
      )}

      {mode === 'login' && (
        <div className="flex items-center justify-between text-sm">
          <label className="inline-flex items-center gap-2 text-ink-200">
            <input type="checkbox" className="h-4 w-4 accent-brand-500" /> Manter sessão
          </label>
          <Link href="/recuperar-password" className="font-medium text-brand-300 hover:text-brand-200">
            Recuperar palavra-passe
          </Link>
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-rose-500/25 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
          {error}
        </div>
      )}

      <button type="submit" disabled={loading} className="btn-primary mt-2 justify-center">
        {loading ? (
          <>
            <Loader2 size={16} className="animate-spin" /> A processar…
          </>
        ) : (
          <>
            {mode === 'login' ? 'Entrar na Pede Imprime 3D' : 'Criar conta Pede Imprime 3D'}
            <ArrowRight size={16} />
          </>
        )}
      </button>

      <div className="mt-2 flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-ink-300">
        <span className="h-px flex-1 bg-white/8" /> ou <span className="h-px flex-1 bg-white/8" />
      </div>

      <button
        type="button"
        onClick={handleGoogle}
        disabled={googleLoading}
        className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-white/12 bg-white/[0.04] px-4 py-3 text-sm font-medium text-white transition hover:border-white/25 hover:bg-white/[0.08] focus-ring"
      >
        {googleLoading ? (
          <Loader2 size={16} className="animate-spin" />
        ) : (
          <GoogleIcon />
        )}
        {googleLoading ? 'A ligar ao Google…' : 'Continuar com Google'}
      </button>
    </form>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden>
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.5-6 7.7-11.3 7.7-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.2-.1-2.3-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.5 15.9 18.9 13 24 13c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.6 8.4 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.8-2 13.3-5.2l-6.1-5.2c-2 1.4-4.5 2.3-7.2 2.3-5.2 0-9.6-3.2-11.2-7.7l-6.5 5C9.6 39.6 16.3 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.1-4 5.5l6.1 5.2C41.6 35.8 44 30.3 44 24c0-1.2-.1-2.3-.4-3.5z" />
    </svg>
  );
}
