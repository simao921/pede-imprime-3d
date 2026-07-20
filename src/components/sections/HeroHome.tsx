'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { useRef } from 'react';
import { ParallaxMouse } from '@/components/motion/ParallaxMouse';

export function HeroHome() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const opacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.35]);

  return (
    <section
      ref={ref}
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden pt-28 pb-16 md:pb-24"
    >
      <motion.div style={{ y, scale, opacity }} className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1567095761054-7a02e69e5c43?auto=format&fit=crop&w=2400&q=80"
          alt="Impressora 3D em produção com filamento incandescente"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/70 to-ink-950/50" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_35%,transparent_0%,#050505_85%)]" />
      </motion.div>

      <div className="pointer-events-none absolute inset-0 -z-10 opacity-70">
        <ParallaxMouse strength={30}>
          <div className="blur-orb h-[520px] w-[520px] -left-20 top-32 bg-brand-500/45" />
        </ParallaxMouse>
        <ParallaxMouse strength={-24}>
          <div className="blur-orb h-[420px] w-[420px] right-0 top-60 bg-brand-700/35" />
        </ParallaxMouse>
      </div>
      <div className="pointer-events-none absolute inset-0 -z-10 grid-lines opacity-40" />
      <div className="noise-overlay -z-10" />

      <div className="container-x relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="section-label"
        >
          <Sparkles size={12} /> Pede · Imprime · Recebe
        </motion.div>

        <h1 className="mt-6 font-display text-display-2xl font-semibold leading-[0.95] tracking-tight text-white max-w-6xl">
          <SplitLine text="Imprima o" delay={0.35} />
          <span className="block">
            <SplitLine text="que" delay={0.5} />{' '}
            <span className="italic text-gradient-brand">
              <SplitLine text="imagina." delay={0.62} />
            </span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 max-w-2xl text-lg text-ink-100 md:text-xl"
        >
          Impressão 3D premium em Portugal. Prototipagem rápida, produção em série e serviços de
          engenharia para transformar ideias em peças reais em <span className="text-white">48 horas</span>.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Link href="/produtos" className="btn-primary">
            Explorar catálogo
            <ArrowUpRight size={18} />
          </Link>
          <Link href="/servicos" className="btn-ghost">
            Serviços sob medida
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.15 }}
          className="mt-16 grid gap-4 sm:grid-cols-3 max-w-3xl"
        >
          {[
            { k: '+12k', v: 'peças impressas por mês' },
            { k: '48h', v: 'entrega em prototipagem' },
            { k: '±50µm', v: 'precisão de referência' },
          ].map((s) => (
            <div key={s.v} className="glass rounded-2xl px-5 py-4">
              <div className="font-display text-2xl font-semibold text-white">{s.k}</div>
              <div className="mt-1 text-sm text-ink-200">{s.v}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.4 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-ink-300"
      >
        Scroll
        <span className="relative block h-8 w-[1px] overflow-hidden bg-white/10">
          <motion.span
            className="absolute inset-0 bg-brand-500"
            animate={{ y: ['-100%', '100%'] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          />
        </span>
      </motion.div>
    </section>
  );
}

function SplitLine({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <span className="inline-flex overflow-hidden align-baseline">
      {text.split('').map((c, i) => (
        <motion.span
          key={i}
          initial={{ y: '110%' }}
          animate={{ y: 0 }}
          transition={{ duration: 0.9, delay: delay + i * 0.03, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block"
        >
          {c === ' ' ? ' ' : c}
        </motion.span>
      ))}
    </span>
  );
}
