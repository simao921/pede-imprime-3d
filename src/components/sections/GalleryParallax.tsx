'use client';

import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';

const GALLERY = [
  {
    src: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&w=1200&q=80',
    tag: 'Prototipagem',
  },
  {
    src: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
    tag: 'Engenharia',
  },
  {
    src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    tag: 'Componentes',
  },
  {
    src: 'https://images.unsplash.com/photo-1607988795691-3d0147b43231?auto=format&fit=crop&w=1200&q=80',
    tag: 'Produção',
  },
  {
    src: 'https://images.unsplash.com/photo-1633613286848-e6f43bbafb8d?auto=format&fit=crop&w=1200&q=80',
    tag: 'Peças custom',
  },
  {
    src: 'https://images.unsplash.com/photo-1567095761054-7a02e69e5c43?auto=format&fit=crop&w=1200&q=80',
    tag: 'Estúdio',
  },
];

export function GalleryParallax() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const yA = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const yB = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  const yC = useTransform(scrollYProgress, [0, 1], [120, -120]);

  const cols = [
    { items: [GALLERY[0], GALLERY[3]], y: yA },
    { items: [GALLERY[1], GALLERY[4]], y: yB },
    { items: [GALLERY[2], GALLERY[5]], y: yC },
  ];

  return (
    <section ref={ref} className="relative overflow-hidden py-28 md:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="Portfolio"
          title={
            <>
              Feito no <span className="text-gradient-brand">nosso estúdio</span>,
              feito para o mundo real.
            </>
          }
          description="Peças que produzimos todos os dias: da prototipagem à peça funcional em série. Precisão profissional, acabamento premium."
        />

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cols.map((col, ci) => (
            <motion.div key={ci} style={{ y: col.y }} className="flex flex-col gap-4">
              {col.items.map((img, i) => (
                <figure
                  key={i}
                  className="group relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/8 bg-ink-800"
                >
                  <Image
                    src={img.src}
                    alt={`${img.tag} — impressão 3D`}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent" />
                  <figcaption className="absolute bottom-4 left-4 rounded-full glass-strong px-3 py-1.5 text-xs font-medium text-white">
                    {img.tag}
                  </figcaption>
                </figure>
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
