'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/motion/Reveal';

const STEPS = [
  {
    n: '01',
    title: 'Briefing',
    body: 'Envia o teu ficheiro STL, STEP ou desenho. Analisamos viabilidade em menos de 4 horas.',
  },
  {
    n: '02',
    title: 'Engenharia',
    body: 'Otimizamos geometria, escolhemos material e definimos parâmetros de impressão premium.',
  },
  {
    n: '03',
    title: 'Produção',
    body: 'Impressão CoreXY ou resina 8K sob condições controladas em câmara aquecida.',
  },
  {
    n: '04',
    title: 'Acabamento',
    body: 'Lixagem, pintura, colagem e revestimento em UV para um resultado profissional.',
  },
  {
    n: '05',
    title: 'Entrega',
    body: 'Envio nacional em 24h, embalagem premium e garantia de conformidade dimensional.',
  },
];

export function ProcessSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const lineH = useTransform(scrollYProgress, [0.05, 0.9], ['0%', '100%']);

  return (
    <section ref={ref} className="relative overflow-hidden py-28 md:py-40">
      <div className="pointer-events-none absolute inset-0 opacity-50">
        <div className="blur-orb -left-20 top-40 h-[420px] w-[420px] bg-brand-700/25" />
      </div>

      <div className="container-x">
        <SectionHeading
          eyebrow="Processo"
          align="center"
          title={
            <>
              Da <span className="italic text-ink-100">ideia</span> à peça{' '}
              <span className="text-gradient-brand">em 5 etapas.</span>
            </>
          }
          description="Uma metodologia madura, transparente e replicável. Pode acompanhar cada etapa em tempo real na sua área cliente."
          className="mx-auto items-center"
        />

        <div className="relative mx-auto mt-20 max-w-4xl">
          <div className="pointer-events-none absolute left-6 top-4 bottom-4 w-[2px] rounded-full bg-white/6 md:left-1/2 md:-translate-x-1/2">
            <motion.div
              className="w-[2px] rounded-full bg-gradient-to-b from-brand-400 via-brand-500 to-brand-700 shadow-glow"
              style={{ height: lineH }}
            />
          </div>

          <ul className="flex flex-col gap-14">
            {STEPS.map((s, i) => (
              <li key={s.n} className="relative grid gap-6 md:grid-cols-2 md:gap-16">
                <div
                  className={
                    i % 2 === 0
                      ? 'md:col-start-1 md:pr-16 md:text-right'
                      : 'md:col-start-2 md:pl-16 order-first md:order-none'
                  }
                >
                  <Reveal>
                    <div className="pl-14 md:pl-0">
                      <div className="text-[11px] font-medium uppercase tracking-[0.22em] text-brand-300">
                        Etapa {s.n}
                      </div>
                      <h3 className="mt-2 font-display text-2xl font-semibold text-white md:text-3xl">
                        {s.title}
                      </h3>
                      <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ink-200 md:ml-auto">
                        {s.body}
                      </p>
                    </div>
                  </Reveal>
                </div>

                <div className="absolute left-0 top-1 flex h-12 w-12 items-center justify-center md:left-1/2 md:-translate-x-1/2">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-ink-950 ring-1 ring-white/10">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-brand-600 font-display text-sm font-semibold text-white">
                      {i + 1}
                    </span>
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
