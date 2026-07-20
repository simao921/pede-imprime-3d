import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden pt-24">
      <div className="pointer-events-none absolute inset-0 opacity-70">
        <div className="blur-orb h-[520px] w-[520px] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-500/30" />
      </div>
      <div className="container-x relative text-center">
        <span className="section-label mx-auto">Erro 404</span>
        <h1 className="mt-6 font-display text-display-xl font-semibold leading-tight tracking-tight text-white">
          Página <span className="text-gradient-brand">não encontrada.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-lg text-ink-200">
          A página que procura foi movida ou nunca existiu. Volte à Home e continue a explorar.
        </p>
        <div className="mt-8">
          <Link href="/" className="btn-primary">
            Voltar à Home <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
