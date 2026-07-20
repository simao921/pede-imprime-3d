import Image from 'next/image';
import Link from 'next/link';
import { ReactNode } from 'react';
import { BrandLogo } from '@/components/ui/BrandLogo';

type Props = {
  title: ReactNode;
  subtitle?: ReactNode;
  image?: string;
  footer?: ReactNode;
  children: ReactNode;
};

export function AuthShell({
  title,
  subtitle,
  image = 'https://images.unsplash.com/photo-1631700611307-37dbcb89ef7e?auto=format&fit=crop&w=1600&q=80',
  footer,
  children,
}: Props) {
  return (
    <section className="relative min-h-[100svh] pt-28 md:pt-32">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-stretch">
          <div className="order-2 flex flex-col justify-center lg:order-1">
            <div className="mx-auto w-full max-w-md rounded-3xl border border-white/8 bg-ink-900/60 p-8 backdrop-blur-xl md:p-10">
              <Link href="/" className="mb-8 inline-flex">
                <BrandLogo />
              </Link>
              <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight text-white md:text-4xl">
                {title}
              </h1>
              {subtitle && <p className="mt-3 text-[15px] leading-relaxed text-ink-200">{subtitle}</p>}
              <div className="mt-8">{children}</div>
              {footer && <div className="mt-6 border-t border-white/6 pt-6 text-sm text-ink-200">{footer}</div>}
            </div>
          </div>

          <div className="relative order-1 hidden overflow-hidden rounded-3xl border border-white/8 lg:order-2 lg:block">
            <Image src={image} alt="" fill sizes="55vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-tr from-ink-950/90 via-ink-950/50 to-brand-700/20" />
            <div className="absolute inset-0 grid-lines opacity-30" />
            <div className="absolute bottom-8 left-8 right-8 rounded-2xl glass-strong p-6">
              <div className="text-[11px] uppercase tracking-[0.22em] text-brand-300">Área Cliente</div>
              <h2 className="mt-3 font-display text-2xl font-semibold text-white leading-snug">
                Encomendas, ficheiros e produção em tempo real.
              </h2>
              <p className="mt-3 text-sm text-ink-100">
                Acompanhe o estado de cada peça, faça re-encomendas com um clique e gira facturas.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
