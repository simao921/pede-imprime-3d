'use client';

import Link from 'next/link';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';
import { ParallaxMouse } from '@/components/motion/ParallaxMouse';

export function CTASection() {
  return (
    <section className="relative overflow-hidden py-28 md:py-40">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 mesh-orange opacity-70" />
        <ParallaxMouse strength={24}>
          <div className="blur-orb h-[520px] w-[520px] left-1/3 top-1/3 bg-brand-500/40" />
        </ParallaxMouse>
        <div className="grid-lines absolute inset-0 opacity-30" />
        <div className="noise-overlay" />
      </div>

      <div className="container-x relative">
        <div className="mx-auto max-w-4xl rounded-[36px] border border-white/10 bg-ink-900/60 p-10 text-center backdrop-blur-2xl md:p-16">
          <Reveal>
            <span className="section-label mx-auto">Vamos construir algo real</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-6 font-display text-display-xl font-semibold leading-tight tracking-tight text-white">
              Traga a ideia.
              <br />
              <span className="text-gradient-brand italic">Nós tratamos do resto.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-200">
              Orçamento em 4 horas, prototipagem em 48 horas, produção em série sob demanda.
              Fale connosco.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link href="/contacto" className="btn-primary">
                Pedir orçamento
                <ArrowUpRight size={18} />
              </Link>
              <Link href="/servicos" className="btn-ghost">
                <MessageCircle size={16} /> Falar com engenheiro
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
