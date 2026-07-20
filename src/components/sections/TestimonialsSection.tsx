'use client';

import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal, RevealStagger, revealItem } from '@/components/motion/Reveal';

const REVIEWS = [
  {
    quote:
      'Prototipámos um dispositivo médico em duas semanas. A qualidade dimensional é excecional e o acompanhamento técnico foi de nível hospitalar.',
    author: 'Rita Marques',
    role: 'CTO · Nordica Health',
  },
  {
    quote:
      'Sinto que trabalho com uma equipa de engenharia mecânica e não com um fornecedor. Eles ajudam-me a pensar melhor as peças antes sequer de imprimir.',
    author: 'André Ferreira',
    role: 'Product Designer · UOP',
  },
  {
    quote:
      'Passámos da cerâmica tradicional para impressão em série na Pede Imprime 3D. Reduzimos o custo por peça em 42% e ganhámos consistência.',
    author: 'Carolina Beltrão',
    role: 'Diretora de operações · Solum',
  },
];

export function TestimonialsSection() {
  return (
    <section className="relative overflow-hidden py-28 md:py-36">
      <div className="pointer-events-none absolute inset-0 opacity-70">
        <div className="blur-orb right-1/4 top-10 h-[360px] w-[360px] bg-brand-500/20" />
      </div>

      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.5fr] lg:items-end">
          <SectionHeading
            eyebrow="Prova social"
            title={
              <>
                Confiado por quem <span className="text-gradient-brand">constrói</span> o futuro.
              </>
            }
            description="Estúdios de design, engenheiros mecânicos e startups deep-tech usam-nos como parceiro de produção."
          />

          <Reveal delay={0.1}>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <div className="flex items-center gap-1.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} className="fill-brand-500 text-brand-500" />
                ))}
                <span className="ml-2 font-display text-lg font-semibold text-white">4.9/5</span>
              </div>
              <span className="text-sm text-ink-200">Média de 460+ avaliações verificadas</span>
            </div>
          </Reveal>
        </div>

        <RevealStagger className="mt-14 grid gap-6 md:grid-cols-3">
          {REVIEWS.map((r) => (
            <motion.article
              key={r.author}
              variants={revealItem}
              className="group relative flex h-full flex-col justify-between rounded-3xl border border-white/8 bg-white/[0.02] p-8 transition hover:border-brand-500/30"
            >
              <Quote size={24} className="text-brand-400/80" />
              <p className="mt-6 text-[17px] leading-relaxed text-ink-100">"{r.quote}"</p>
              <footer className="mt-8 border-t border-white/8 pt-5">
                <div className="font-display text-base font-semibold text-white">{r.author}</div>
                <div className="mt-0.5 text-sm text-ink-300">{r.role}</div>
              </footer>
            </motion.article>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
