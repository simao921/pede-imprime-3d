'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Bell,
  ChevronsLeft,
  ChevronsRight,
  LayoutDashboard,
  LifeBuoy,
  LogOut,
  Package,
  Search,
  Settings,
  ShoppingBag,
  Tag,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { cn } from '@/lib/cn';

const NAV = [
  { href: '/admin', label: 'Dashboard', Icon: LayoutDashboard },
  { href: '/admin/encomendas', label: 'Encomendas', Icon: ShoppingBag },
  { href: '/admin/produtos', label: 'Produtos', Icon: Package },
  { href: '/admin/clientes', label: 'Clientes', Icon: Users },
  { href: '/admin/cupoes', label: 'Cupões', Icon: Tag },
  { href: '/admin/definicoes', label: 'Definições', Icon: Settings },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-ink-950 pt-6">
      <div className="container-x">
        <div
          className={cn(
            'grid gap-6 transition-[grid-template-columns] duration-300',
            collapsed ? 'grid-cols-[76px_1fr]' : 'grid-cols-[240px_1fr]',
          )}
        >
          <aside className="sticky top-6 self-start rounded-2xl border border-white/8 bg-ink-900/70 backdrop-blur-xl">
            <div className="flex items-center justify-between p-4">
              {!collapsed && <BrandLogo />}
              <button
                type="button"
                onClick={() => setCollapsed((v) => !v)}
                aria-label="Colapsar menu"
                className="grid h-8 w-8 place-items-center rounded-full text-ink-200 hover:bg-white/8 hover:text-white"
              >
                {collapsed ? <ChevronsRight size={14} /> : <ChevronsLeft size={14} />}
              </button>
            </div>

            <div className="divider mx-3" />

            <nav className="p-3">
              {NAV.map(({ href, label, Icon }) => {
                const active = pathname === href || (href !== '/admin' && pathname.startsWith(href));
                return (
                  <Link
                    key={href}
                    href={href}
                    title={collapsed ? label : undefined}
                    className={cn(
                      'group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] transition',
                      active ? 'bg-white/8 text-white' : 'text-ink-100 hover:bg-white/4 hover:text-white',
                    )}
                  >
                    <Icon size={16} className={active ? 'text-brand-400' : 'text-ink-300 group-hover:text-white'} />
                    {!collapsed && <span>{label}</span>}
                    {active && !collapsed && (
                      <span className="ml-auto h-1.5 w-1.5 rounded-full bg-brand-500" />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="divider mx-3" />

            <div className="p-3">
              <Link
                href="/"
                title="Voltar à loja"
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] text-ink-100 hover:bg-white/4 hover:text-white"
              >
                <LifeBuoy size={16} className="text-ink-300" />
                {!collapsed && <span>Voltar à loja</span>}
              </Link>
              <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] text-ink-100 hover:bg-white/4 hover:text-white">
                <LogOut size={16} className="text-ink-300" />
                {!collapsed && <span>Terminar sessão</span>}
              </button>
            </div>
          </aside>

          <main>
            {/* Topbar */}
            <div className="mb-6 flex items-center gap-3 rounded-2xl border border-white/8 bg-ink-900/60 p-2.5 backdrop-blur-xl">
              <div className="relative flex-1">
                <Search size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-300" />
                <input
                  placeholder="Pesquisar encomendas, produtos, clientes…"
                  className="h-9 w-full rounded-full border border-transparent bg-white/[0.03] pl-9 pr-3 text-sm text-white placeholder:text-ink-400 focus:border-white/15 focus:bg-white/[0.06] focus:outline-none"
                />
              </div>
              <button className="relative grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-white hover:border-white/25" aria-label="Notificações">
                <Bell size={14} />
                <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-[16px] place-items-center rounded-full bg-brand-500 px-1 text-[9px] font-semibold text-white">3</span>
              </button>
              <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-1 pr-3 md:flex">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-brand-600 text-xs font-semibold text-white">SJ</span>
                <span className="text-sm text-white">Simão</span>
                <span className="text-[10px] uppercase tracking-[0.15em] text-brand-300">Admin</span>
              </div>
            </div>

            {children}
          </main>
        </div>
      </div>
      <div className="h-16" />
    </div>
  );
}
