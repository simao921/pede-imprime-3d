'use client';

import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ReactNode, useRef } from 'react';

type Props = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  image?: string;
};

export function PageHero({ eyebrow, title, description, image }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.4]);

  return (
    <section
      ref={ref}
      className="relative isolate flex min-h-[70vh] flex-col justify-end overflow-hidden pt-40 pb-16 md:min-h-[76vh] md:pb-24"
    >
      {image && (
        <motion.div style={{ y, scale, opacity }} className="absolute inset-0 -z-10">
          <Image
            src={image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/80 to-ink-950/40" />
        </motion.div>
      )}
      <div className="pointer-events-none absolute inset-0 -z-10 grid-lines opacity-30" />
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-70">
        <div className="blur-orb -left-24 top-32 h-[420px] w-[420px] bg-brand-500/30" />
      </div>

      <div className="container-x relative">
        {eyebrow && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="section-label"
          >
            {eyebrow}
          </motion.div>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 max-w-5xl font-display text-display-xl font-semibold leading-tight tracking-tight text-white"
        >
          {title}
        </motion.h1>
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="mt-6 max-w-2xl text-lg text-ink-200 md:text-xl"
          >
            {description}
          </motion.p>
        )}
      </div>
    </section>
  );
}
