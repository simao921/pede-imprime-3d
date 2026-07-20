'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, ShoppingBag, User, X } from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { cn } from '@/lib/cn';
import { useCart } from '@/lib/store/cartStore';
import { useAuth } from '@/lib/store/authStore';

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/produtos', label: 'Produtos' },
  { href: '/servicos', label: 'Serviços' },
  { href: '/contacto', label: 'Contacto' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { count } = useCart();
  const { user } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled ? 'py-3' : 'py-5',
      )}
    >
      <div className="container-x">
        <div
          className={cn(
            'flex items-center justify-between gap-6 rounded-2xl transition-all duration-500',
            scrolled
              ? 'glass-strong px-4 py-2.5 shadow-card'
              : 'px-2 py-2',
          )}
        >
          <Link href="/" className="focus-ring" aria-label="Pede Imprime 3D — Home">
            <BrandLogo />
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Navegação principal">
            {NAV.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'relative rounded-full px-4 py-2 text-sm font-medium transition-colors focus-ring',
                    active ? 'text-white' : 'text-ink-200 hover:text-white',
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-white/8 ring-1 ring-white/10"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/carrinho"
              aria-label={`Carrinho — ${count} artigos`}
              className="relative grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white transition hover:border-white/25 focus-ring"
            >
              <ShoppingBag size={16} />
              {count > 0 && (
                <span className="absolute -right-1 -top-1 grid h-5 min-w-[20px] place-items-center rounded-full bg-brand-500 px-1 text-[10px] font-semibold text-white shadow-glow">
                  {count > 99 ? '99+' : count}
                </span>
              )}
            </Link>
            {user ? (
              <Link
                href="/area-cliente"
                className="hidden items-center gap-2 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 px-4 py-2 text-sm font-medium text-white shadow-glow transition hover:shadow-[0_20px_60px_-15px_rgba(255,92,0,0.7)] md:inline-flex focus-ring"
              >
                <User size={16} />
                {user.name.split(' ')[0]}
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-ink-100 transition hover:border-white/20 hover:bg-white/[0.07] md:inline-flex focus-ring"
                >
                  <User size={16} /> Login
                </Link>
                <Link
                  href="/registar"
                  className="hidden items-center gap-2 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 px-4 py-2 text-sm font-medium text-white shadow-glow transition hover:shadow-[0_20px_60px_-15px_rgba(255,92,0,0.7)] md:inline-flex focus-ring"
                >
                  Criar conta
                </Link>
              </>
            )}

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white md:hidden focus-ring"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={open}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="container-x md:hidden"
          >
            <div className="mt-3 rounded-2xl glass-strong p-3">
              <ul className="flex flex-col">
                {NAV.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        'flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition',
                        pathname === item.href
                          ? 'bg-white/8 text-white'
                          : 'text-ink-100 hover:bg-white/5',
                      )}
                    >
                      {item.label}
                      <span aria-hidden className="text-ink-300">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <Link href="/login" className="btn-ghost justify-center">
                  <User size={16} /> Login
                </Link>
                <Link href="/registar" className="btn-primary justify-center">
                  Registar
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
