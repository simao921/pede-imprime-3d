'use client';

import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useRef } from 'react';
import { ParallaxMouse } from '@/components/motion/ParallaxMouse';
import { Button } from '@/components/ui/Button';

export function HeroHome() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);
  const opacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.35]);

  return (
    <section
      ref={ref}
      className="relative isolate flex min-h-[92svh] flex-col justify-end overflow-hidden pt-28 pb-16 md:pb-24"
    >
      <motion.div style={{ y, scale, opacity }} className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1567095761054-7a02e69e5c43?auto=format&fit=crop&w=2400&q=80"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/75 to-ink-950/50" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_35%,transparent_0%,#050505_88%)]" />
      </motion.div>

      <div className="pointer-events-none absolute inset-0 -z-10 opacity-70">
        <ParallaxMouse strength={26}>
          <div className="blur-orb h-[520px] w-[520px] -left-20 top-24 bg-brand-500/40" />
        </ParallaxMouse>
        <ParallaxMouse strength={-22}>
          <div className="blur-orb h-[420px] w-[420px] right-0 top-56 bg-brand-700/35" />
        </ParallaxMouse>
      </div>
      <div className="pointer-events-none absolute inset-0 -z-10 grid-lines opacity-30" />
      <div className="noise-overlay -z-10" />

      <div className="container-x relative">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          className="section-label"
        >
          <Sparkles size={12} /> Pede · Imprime · Recebe
        </motion.div>

        <h1 className="mt-5 max-w-[16ch] font-display text-[clamp(2.75rem,8vw,7rem)] font-semibold leading-[0.95] tracking-tight text-white">
          <SplitLine text="Imprima o que" delay={0.32} />
          <span className="block">
            <span className="italic text-gradient-brand">
              <SplitLine text="imagina." delay={0.5} />
            </span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-[52ch] text-base leading-relaxed text-ink-100 sm:text-lg"
        >
          Impressão 3D premium em Portugal. Prototipagem rápida, produção em série e serviços de
          engenharia para transformar ideias em peças reais em <span className="text-white">48 horas</span>.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.82, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-wrap items-center gap-3"
        >
          <Button href="/produtos" size="lg" trailing={<ArrowRight size={16} />}>
            Explorar catálogo
          </Button>
          <Button href="/servicos" size="lg" variant="ghost">
            Serviços sob medida
          </Button>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-14 grid max-w-[38rem] gap-3 sm:grid-cols-3"
        >
          {[
            { k: '+12k', v: 'peças por mês' },
            { k: '48h', v: 'prototipagem' },
            { k: '±50µm', v: 'precisão' },
          ].map((s) => (
            <div key={s.v} className="rounded-2xl border border-white/8 bg-white/[0.03] px-5 py-4 backdrop-blur-md">
              <dt className="font-display text-xl font-semibold text-white">{s.k}</dt>
              <dd className="mt-0.5 text-xs uppercase tracking-[0.18em] text-ink-300">{s.v}</dd>
            </div>
          ))}
        </motion.dl>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.3 }}
        className="pointer-events-none absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-ink-300"
      >
        Scroll
        <span className="relative block h-8 w-px overflow-hidden bg-white/10">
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
          transition={{ duration: 0.85, delay: delay + i * 0.028, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block"
        >
          {c === ' ' ? ' ' : c}
        </motion.span>
      ))}
    </span>
  );
}
