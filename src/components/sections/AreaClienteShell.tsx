'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import {
  Bell,
  CreditCard,
  Heart,
  Home as HomeIcon,
  KeyRound,
  LogOut,
  MapPin,
  Package,
  Tag,
  User,
} from 'lucide-react';
import { useAuth } from '@/lib/store/authStore';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { cn } from '@/lib/cn';
import { toast } from '@/components/ui/Toaster';

const NAV = [
  { href: '/area-cliente', label: 'Dashboard', Icon: HomeIcon },
  { href: '/area-cliente/encomendas', label: 'Encomendas', Icon: Package },
  { href: '/area-cliente/perfil', label: 'Perfil', Icon: User },
  { href: '/area-cliente/password', label: 'Palavra-passe', Icon: KeyRound },
  { href: '/area-cliente/moradas', label: 'Moradas', Icon: MapPin },
  { href: '/area-cliente/pagamentos', label: 'Pagamentos', Icon: CreditCard },
  { href: '/area-cliente/cupoes', label: 'Cupões', Icon: Tag },
  { href: '/area-cliente/wishlist', label: 'Wishlist', Icon: Heart },
  { href: '/area-cliente/notificacoes', label: 'Notificações', Icon: Bell },
];

export function AreaClienteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading, signOut } = useAuth();

  useEffect(() => {
    if (!loading && !user) router.replace('/login');
  }, [loading, user, router]);

  if (loading || !user) {
    return (
      <section className="flex min-h-[80vh] items-center justify-center pt-32">
        <div className="text-sm text-ink-300">A carregar Pede Imprime 3D…</div>
      </section>
    );
  }

  return (
    <section className="relative pt-28 md:pt-36 pb-24">
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-50">
        <div className="blur-orb -left-24 top-24 h-[420px] w-[420px] bg-brand-500/20" />
      </div>

      <div className="container-x">
        <header className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="section-label">Área Cliente · Pede Imprime 3D</span>
            <h1 className="mt-4 font-display text-display-lg font-semibold leading-tight tracking-tight text-white">
              Olá <span className="text-gradient-brand">{user.name.split(' ')[0]}.</span>
            </h1>
            <p className="mt-2 text-lg text-ink-200">{user.email}</p>
          </div>
          <BrandLogo className="hidden md:flex" />
        </header>

        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <nav className="rounded-3xl border border-white/8 bg-ink-900/60 p-3 backdrop-blur-xl">
              {NAV.map(({ href, label, Icon }) => {
                const active = pathname === href;
                return (
                  <Link
                    key={href}
                    href={href}
                    className={cn(
                      'group flex w-full items-center justify-between rounded-2xl px-4 py-3 text-sm transition',
                      active ? 'bg-white/8 text-white' : 'text-ink-200 hover:bg-white/4 hover:text-white',
                    )}
                  >
                    <span className="inline-flex items-center gap-3">
                      <Icon size={16} className={active ? 'text-brand-400' : 'text-ink-300 group-hover:text-white'} />
                      {label}
                    </span>
                  </Link>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  signOut();
                  toast({ title: 'Sessão terminada', body: 'Até já.' });
                  router.push('/');
                }}
                className="mt-2 flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm text-ink-200 transition hover:bg-white/4 hover:text-white"
              >
                <LogOut size={16} className="text-ink-300" />
                Terminar sessão
              </button>
            </nav>

            <div className="mt-6 rounded-3xl border border-brand-500/25 bg-gradient-to-br from-brand-500/15 to-brand-700/5 p-6">
              <div className="text-[11px] uppercase tracking-[0.22em] text-brand-200">Programa Pro</div>
              <div className="mt-3 font-display text-xl font-semibold text-white">Ativo · Nível Gold</div>
              <p className="mt-2 text-sm text-ink-100">
                −12% em toda a produção, prioridade na fila e conta técnica dedicada.
              </p>
            </div>
          </aside>

          <div>{children}</div>
        </div>
      </div>
    </section>
  );
}
