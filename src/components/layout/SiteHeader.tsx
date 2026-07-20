'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, ShoppingBag, User, X } from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { Button } from '@/components/ui/Button';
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
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled ? 'py-2.5' : 'py-4',
      )}
    >
      <div className="container-x">
        <div
          className={cn(
            'flex h-14 items-center justify-between gap-6 rounded-full px-3 transition-all duration-500',
            scrolled
              ? 'border border-white/8 bg-ink-950/70 backdrop-blur-xl shadow-[0_20px_60px_-30px_rgba(0,0,0,0.6)]'
              : 'border border-transparent',
          )}
        >
          <Link href="/" className="focus-ring rounded-full pr-3 pl-1" aria-label="Pede Imprime 3D">
            <BrandLogo />
          </Link>

          <nav className="hidden items-center gap-0.5 md:flex" aria-label="Navegação principal">
            {NAV.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors focus-ring',
                    active ? 'text-white' : 'text-ink-100 hover:text-white',
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-white/10 ring-1 ring-white/10"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5">
            <Link
              href="/carrinho"
              aria-label={`Carrinho — ${count} artigos`}
              className="relative grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white transition hover:border-white/25 focus-ring"
            >
              <ShoppingBag size={15} />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    className="absolute -right-1 -top-1 grid h-4 min-w-[16px] place-items-center rounded-full bg-brand-500 px-1 text-[10px] font-semibold text-white shadow-[0_0_10px_rgba(255,92,0,0.6)]"
                  >
                    {count > 99 ? '99+' : count}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>

            {user ? (
              <Button href="/area-cliente" size="sm" leading={<User size={14} />} className="hidden md:inline-flex">
                {user.name.split(' ')[0]}
              </Button>
            ) : (
              <>
                <Button href="/login" variant="ghost" size="sm" className="hidden md:inline-flex">
                  Entrar
                </Button>
                <Button href="/registar" size="sm" className="hidden md:inline-flex">
                  Criar conta
                </Button>
              </>
            )}

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white md:hidden focus-ring"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={open}
            >
              {open ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="container-x md:hidden"
          >
            <div className="mt-2 rounded-2xl border border-white/10 bg-ink-950/85 p-3 backdrop-blur-xl">
              <ul className="flex flex-col">
                {NAV.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        'flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition',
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
                <Button href="/login" variant="ghost" size="sm" className="justify-center">Entrar</Button>
                <Button href="/registar" size="sm" className="justify-center">Criar conta</Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
