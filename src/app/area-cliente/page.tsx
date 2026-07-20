import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowUpRight,
  Boxes,
  CreditCard,
  Download,
  FileText,
  Package,
  Settings,
  Star,
  Truck,
} from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { Reveal } from '@/components/motion/Reveal';
import { formatEUR } from '@/lib/products';

export const metadata: Metadata = {
  title: 'Área Cliente — Encomendas e ficheiros',
  description: 'Acompanhe as suas encomendas, ficheiros CAD e faturas na área cliente Pede Imprime 3D.',
};

const ORDERS = [
  {
    id: 'PI-2026-0184',
    name: 'Atlas Pro FDM + PLA Carbon',
    date: '18 Julho 2026',
    total: 1524,
    status: 'Em produção',
    progress: 68,
    eta: '22 Julho',
  },
  {
    id: 'PI-2026-0175',
    name: 'Peça custom · Suporte industrial',
    date: '12 Julho 2026',
    total: 340,
    status: 'Expedido',
    progress: 100,
    eta: 'Entregue',
  },
  {
    id: 'PI-2026-0161',
    name: 'PETG Cristal Optik × 4',
    date: '02 Julho 2026',
    total: 112,
    status: 'Entregue',
    progress: 100,
    eta: 'Entregue',
  },
];

const STATS = [
  { label: 'Encomendas', value: '18', hint: 'nos últimos 12 meses' },
  { label: 'Investimento', value: '4.820€', hint: 'em produção 3D' },
  { label: 'Ficheiros', value: '32', hint: 'STL/STEP guardados' },
];

export default function AreaClientePage() {
  return (
    <>
      <PageHero
        eyebrow="Área Cliente"
        title={<>Olá <span className="text-gradient-brand">Simão.</span></>}
        description="O centro de comando do seu fabrico aditivo: encomendas em curso, ficheiros CAD, faturação e reencomendas em 1 clique."
      />

      <section className="relative pb-16 md:pb-24">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <nav className="rounded-3xl border border-white/8 bg-ink-900/60 p-4">
                {[
                  { Icon: Package, label: 'Encomendas', active: true },
                  { Icon: FileText, label: 'Ficheiros' },
                  { Icon: CreditCard, label: 'Faturas' },
                  { Icon: Truck, label: 'Envios' },
                  { Icon: Star, label: 'Favoritos' },
                  { Icon: Settings, label: 'Definições' },
                ].map((i) => (
                  <button
                    key={i.label}
                    className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-sm transition ${
                      i.active ? 'bg-white/8 text-white' : 'text-ink-200 hover:bg-white/4 hover:text-white'
                    }`}
                  >
                    <span className="inline-flex items-center gap-3">
                      <i.Icon size={16} className={i.active ? 'text-brand-400' : ''} />
                      {i.label}
                    </span>
                    <ArrowUpRight size={14} className="text-ink-300" />
                  </button>
                ))}
              </nav>

              <div className="mt-6 rounded-3xl border border-brand-500/25 bg-gradient-to-br from-brand-500/15 to-brand-700/5 p-6">
                <div className="text-[11px] uppercase tracking-[0.22em] text-brand-200">Programa Pro</div>
                <div className="mt-3 font-display text-xl font-semibold text-white">
                  Ativo · Nível Gold
                </div>
                <p className="mt-2 text-sm text-ink-100">
                  −12% em toda a produção, prioridade na fila e conta técnica dedicada.
                </p>
              </div>
            </aside>

            <div className="flex flex-col gap-8">
              <div className="grid gap-4 sm:grid-cols-3">
                {STATS.map((s, i) => (
                  <Reveal key={s.label} delay={i * 0.05}>
                    <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-6">
                      <div className="text-[11px] uppercase tracking-[0.22em] text-ink-300">{s.label}</div>
                      <div className="mt-2 font-display text-3xl font-semibold text-white">{s.value}</div>
                      <div className="mt-1 text-xs text-ink-300">{s.hint}</div>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={0.1}>
                <div className="rounded-3xl border border-white/8 bg-ink-900/50 p-6 md:p-8">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-2xl font-semibold text-white">Encomendas recentes</h2>
                    <Link href="/produtos" className="btn-ghost">
                      Nova encomenda <ArrowUpRight size={14} />
                    </Link>
                  </div>

                  <div className="mt-6 divide-y divide-white/6">
                    {ORDERS.map((o) => (
                      <article key={o.id} className="grid gap-4 py-5 md:grid-cols-[1fr_1fr_120px_160px] md:items-center">
                        <div>
                          <div className="text-[11px] uppercase tracking-[0.22em] text-ink-300">{o.id}</div>
                          <div className="mt-1 font-display text-lg font-semibold text-white">{o.name}</div>
                          <div className="mt-1 text-xs text-ink-300">Feita a {o.date}</div>
                        </div>
                        <div>
                          <div className="text-[11px] uppercase tracking-[0.22em] text-ink-300">
                            {o.status} · ETA {o.eta}
                          </div>
                          <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/6">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-brand-400 to-brand-600"
                              style={{ width: `${o.progress}%` }}
                            />
                          </div>
                          <div className="mt-1 text-xs text-ink-300">{o.progress}%</div>
                        </div>
                        <div className="font-display text-xl font-semibold text-white">
                          {formatEUR(o.total)}
                        </div>
                        <div className="flex items-center justify-end gap-2">
                          <button className="btn-ghost">
                            <Download size={14} /> Fatura
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              </Reveal>

              <div className="grid gap-6 md:grid-cols-2">
                <Reveal>
                  <div className="rounded-3xl border border-white/8 bg-white/[0.02] p-6">
                    <span className="inline-grid h-10 w-10 place-items-center rounded-xl bg-brand-500/15 text-brand-300 ring-1 ring-brand-500/25">
                      <Boxes size={16} />
                    </span>
                    <h3 className="mt-4 font-display text-xl font-semibold text-white">Ficheiros CAD</h3>
                    <p className="mt-2 text-sm text-ink-200">32 ficheiros guardados. Re-imprima com um clique com os parâmetros já validados.</p>
                    <Link href="#" className="mt-4 inline-flex items-center gap-2 text-sm text-brand-300 hover:text-brand-200">
                      Abrir biblioteca <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </Reveal>
                <Reveal delay={0.05}>
                  <div className="rounded-3xl border border-white/8 bg-white/[0.02] p-6">
                    <span className="inline-grid h-10 w-10 place-items-center rounded-xl bg-brand-500/15 text-brand-300 ring-1 ring-brand-500/25">
                      <FileText size={16} />
                    </span>
                    <h3 className="mt-4 font-display text-xl font-semibold text-white">Faturação</h3>
                    <p className="mt-2 text-sm text-ink-200">Faturas descarregáveis, envios SEPA e histórico completo pronto para contabilidade.</p>
                    <Link href="#" className="mt-4 inline-flex items-center gap-2 text-sm text-brand-300 hover:text-brand-200">
                      Ver faturas <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
