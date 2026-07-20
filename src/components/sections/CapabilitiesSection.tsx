'use client';

import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Boxes, Cpu, Layers3, Wand2 } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/motion/Reveal';

const CAPABILITIES = [
  {
    Icon: Layers3,
    title: 'FDM Industrial',
    body: 'Peças estruturais em PLA, PETG, ABS, PA-CF e materiais técnicos até 300 °C.',
  },
  {
    Icon: Wand2,
    title: 'Resina 8K',
    body: 'Detalhe de 28 µm para joalharia, dental, miniaturas e prototipagem de precisão.',
  },
  {
    Icon: Cpu,
    title: 'Engenharia CAD',
    body: 'Modelação, topologia e otimização topológica de raiz por engenheiros mecânicos.',
  },
  {
    Icon: Boxes,
    title: 'Séries curtas',
    body: 'Batches de 10 a 5.000 unidades com controlo dimensional e acabamento consistente.',
  },
];

export function CapabilitiesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const yImg = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const yTxt = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <section ref={ref} className="relative overflow-hidden py-28 md:py-40">
      <div className="pointer-events-none absolute inset-0 opacity-60">
        <div className="blur-orb -right-32 top-20 h-[420px] w-[420px] bg-brand-500/25" />
      </div>

      <div className="container-x">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.05fr] lg:items-center">
          <motion.div style={{ y: yTxt }} className="flex flex-col gap-10">
            <SectionHeading
              eyebrow="Capacidades"
              title={
                <>
                  Tecnologia <span className="text-gradient-brand">de fábrica</span>,<br />
                  agilidade <span className="italic text-ink-100">de estúdio.</span>
                </>
              }
              description="Combinamos várias tecnologias de fabrico aditivo num único fluxo: da ideia à peça acabada, com engenharia de precisão e acabamento profissional."
            />

            <div className="grid gap-3 sm:grid-cols-2">
              {CAPABILITIES.map((c, i) => (
                <Reveal key={c.title} delay={i * 0.06}>
                  <article className="group relative rounded-2xl border border-white/8 bg-white/[0.02] p-6 transition hover:border-brand-500/40 hover:bg-white/[0.04]">
                    <span className="inline-grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand-400/25 to-brand-700/25 ring-1 ring-brand-400/30">
                      <c.Icon size={18} className="text-brand-300" />
                    </span>
                    <h3 className="mt-5 font-display text-xl font-semibold text-white">{c.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink-200">{c.body}</p>
                    <span className="absolute -bottom-px left-6 right-6 h-px bg-gradient-to-r from-transparent via-brand-500/60 to-transparent opacity-0 transition group-hover:opacity-100" />
                  </article>
                </Reveal>
              ))}
            </div>
          </motion.div>

          <motion.div style={{ y: yImg }} className="relative">
            <div className="relative overflow-hidden rounded-[28px] border border-white/8 bg-ink-900 shadow-card">
              <Image
                src="https://images.unsplash.com/photo-1631700611307-37dbcb89ef7e?auto=format&fit=crop&w=1600&q=80"
                alt="Impressora 3D CoreXY em produção com peça técnica"
                width={1200}
                height={1400}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="h-[520px] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between rounded-2xl glass-strong p-4">
                <div>
                  <div className="text-xs font-medium uppercase tracking-[0.22em] text-brand-300">Live</div>
                  <div className="mt-1 font-display text-lg font-semibold text-white">
                    Atlas Pro · 68% concluído
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-brand-500 animate-pulse" />
                  <span className="text-sm text-ink-100">Camada 428 / 630</span>
                </div>
              </div>
            </div>

            <div className="absolute -top-6 -right-6 hidden rounded-2xl glass-strong p-4 md:block">
              <div className="text-[11px] uppercase tracking-[0.22em] text-ink-300">Precisão</div>
              <div className="mt-1 font-display text-2xl font-semibold text-white">±0.05<span className="text-brand-400">mm</span></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
