import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Boxes, Cog, Layers3, Rocket, Ruler, Wand2 } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { Reveal, RevealStagger, revealItem } from '@/components/motion/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CTASection } from '@/components/sections/CTASection';

export const metadata: Metadata = {
  title: 'Serviços — Prototipagem, Engenharia e Produção 3D',
  description:
    'Serviços de prototipagem rápida, engenharia CAD, produção em série e acabamento premium para empresas e criadores.',
};

const SERVICES = [
  {
    id: 'prototipagem',
    Icon: Rocket,
    title: 'Prototipagem rápida',
    body: 'Iteramos protótipos funcionais em 48h com controlo dimensional profissional.',
    bullets: ['Análise de viabilidade em 4h', 'STL / STEP / OBJ', 'Ciclos rápidos de iteração'],
    price: 'Desde 49€',
  },
  {
    id: 'engenharia',
    Icon: Cog,
    title: 'Engenharia CAD & DfAM',
    body: 'Otimização topológica, redução de peso e design pensado para fabrico aditivo.',
    bullets: ['Fusion 360 · SolidWorks', 'Simulação estrutural', 'Documentação técnica'],
    price: 'Desde 120€/h',
  },
  {
    id: 'producao',
    Icon: Boxes,
    title: 'Produção em série',
    body: 'Lotes de 10 a 5.000 unidades com farm de impressão dedicada e controlo de qualidade.',
    bullets: ['Farm de 40+ impressoras', 'Controlo dimensional 100%', 'Embalagem premium'],
    price: 'Sob orçamento',
  },
  {
    id: 'acabamento',
    Icon: Wand2,
    title: 'Acabamento premium',
    body: 'Lixagem, primer, pintura automóvel, banho químico e revestimento de proteção UV.',
    bullets: ['Cores Pantone', 'Efeito metálico / soft-touch', 'Colagem invisível'],
    price: 'Desde 25€',
  },
  {
    id: 'digitalizacao',
    Icon: Ruler,
    title: 'Digitalização 3D',
    body: 'Scan de peças físicas com precisão sub-milímetro para engenharia reversa.',
    bullets: ['Precisão ±0.03 mm', 'Malhas prontas para CAD', 'Peças a partir de 10 mm'],
    price: 'Desde 89€',
  },
  {
    id: 'consultoria',
    Icon: Layers3,
    title: 'Consultoria & Formação',
    body: 'Implementação de fábricas de impressão internas com formação técnica dedicada.',
    bullets: ['Auditoria de processo', 'Formação de equipa', 'Suporte contínuo'],
    price: 'Sob orçamento',
  },
];

export default function ServicosPage() {
  return (
    <>
      <PageHero
        eyebrow="Serviços"
        title={<>Engenharia aditiva ponta-a-ponta, <span className="text-gradient-brand">à sua medida.</span></>}
        description="Desde o STL até à peça acabada. Ajudamos empresas e criadores a levar ideias ao mundo real com precisão industrial."
        image="https://images.unsplash.com/photo-1581092335397-9583eb92d232?auto=format&fit=crop&w=2200&q=80"
      />

      <section className="relative py-20 md:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="O que fazemos"
            title={<>Seis serviços. <span className="text-gradient-brand">Um só parceiro.</span></>}
            description="Cobrimos toda a cadeia de valor da impressão 3D profissional, do desenho à entrega."
          />

          <RevealStagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <article
                key={s.id}
                id={s.id}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/8 bg-gradient-to-b from-white/[0.03] to-white/[0.005] p-8 transition hover:border-brand-500/40"
              >
                <div>
                  <span className="inline-grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-400/20 to-brand-700/30 ring-1 ring-brand-400/25">
                    <s.Icon size={20} className="text-brand-300" />
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-semibold text-white">{s.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-200">{s.body}</p>
                  <ul className="mt-6 space-y-2">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm text-ink-100">
                        <span className="mt-1.5 h-1 w-1 rounded-full bg-brand-400" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-8 flex items-center justify-between border-t border-white/6 pt-5">
                  <span className="text-[11px] uppercase tracking-[0.22em] text-ink-300">
                    {s.price}
                  </span>
                  <Link
                    href="/contacto"
                    className="inline-flex items-center gap-1 text-sm font-medium text-brand-300 hover:text-brand-200"
                  >
                    Pedir orçamento <ArrowUpRight size={14} />
                  </Link>
                </div>
                <div className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100">
                  <div className="absolute -bottom-24 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-brand-500/30 blur-3xl" />
                </div>
              </article>
            ))}
          </RevealStagger>
        </div>
      </section>

      <section className="relative py-20 md:py-24">
        <div className="container-x">
          <div className="grid gap-10 rounded-3xl border border-white/8 bg-white/[0.02] p-8 md:grid-cols-3 md:p-12">
            <Reveal>
              <div>
                <span className="section-label">Materiais</span>
                <h3 className="mt-4 font-display text-2xl font-semibold text-white">Multi-material</h3>
                <p className="mt-2 text-[15px] text-ink-200">PLA, PETG, ABS, ASA, TPU, Nylon PA6/PA12, PA-CF, Ultem, PEEK, resinas ABS-Like, dental e joalharia.</p>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <div>
                <span className="section-label">Precisão</span>
                <h3 className="mt-4 font-display text-2xl font-semibold text-white">Tolerâncias</h3>
                <p className="mt-2 text-[15px] text-ink-200">±0.05 mm em FDM, 28 µm XY em resina 8K. Certificado dimensional incluído em séries acima de 100 peças.</p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div>
                <span className="section-label">Capacidade</span>
                <h3 className="mt-4 font-display text-2xl font-semibold text-white">Escala</h3>
                <p className="mt-2 text-[15px] text-ink-200">Farm de 40+ impressoras em turno 24/7 com monitorização remota e telemetria por peça.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
