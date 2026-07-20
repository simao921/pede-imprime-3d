'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const total = 1600;

    const tick = (t: number) => {
      const elapsed = t - start;
      const pct = Math.min(1, elapsed / total);
      setProgress(pct);
      if (pct < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setVisible(false), 200);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-ink-950"
          aria-hidden
        >
          <div className="pointer-events-none absolute inset-0 opacity-70">
            <div className="blur-orb h-[420px] w-[420px] bg-brand-500/40 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
          </div>
          <div className="noise-overlay" />

          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center gap-6"
          >
            <svg viewBox="0 0 120 120" className="h-24 w-24" aria-hidden>
              <defs>
                <linearGradient id="loading-grad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#ff8a3d" />
                  <stop offset="1" stopColor="#ff2f00" />
                </linearGradient>
              </defs>
              <motion.circle
                cx="60" cy="60" r="52"
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="1.5"
              />
              <motion.circle
                cx="60" cy="60" r="52"
                fill="none"
                stroke="url(#loading-grad)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 52}`}
                strokeDashoffset={`${2 * Math.PI * 52 * (1 - progress)}`}
                transform="rotate(-90 60 60)"
                style={{ transition: 'stroke-dashoffset 0.15s linear' }}
              />
              <path d="M36 88 L60 24 L84 88 L72 88 L60 56 L48 88 Z" fill="url(#loading-grad)" />
              <circle cx="60" cy="94" r="4" fill="#fff" />
            </svg>

            <div className="flex flex-col items-center gap-2">
              <span className="font-display text-lg font-semibold tracking-tight text-white">
                Pede Imprime <span className="text-gradient-brand">3D</span>
              </span>
              <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-ink-300">
                A preparar experiência
              </span>
            </div>

            <div className="mt-2 h-[2px] w-40 overflow-hidden rounded-full bg-white/8">
              <motion.div
                className="h-full bg-gradient-to-r from-brand-400 to-brand-600"
                style={{ width: `${progress * 100}%` }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
