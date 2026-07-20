import Link from 'next/link';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

const FOOTER_NAV = [
  {
    title: 'Explorar',
    links: [
      { href: '/', label: 'Home' },
      { href: '/produtos', label: 'Produtos' },
      { href: '/servicos', label: 'Serviços' },
      { href: '/contacto', label: 'Contacto' },
    ],
  },
  {
    title: 'Conta',
    links: [
      { href: '/login', label: 'Login' },
      { href: '/registar', label: 'Registar' },
      { href: '/area-cliente', label: 'Área Cliente' },
    ],
  },
  {
    title: 'Recursos',
    links: [
      { href: '/servicos#prototipagem', label: 'Prototipagem' },
      { href: '/servicos#engenharia', label: 'Engenharia' },
      { href: '/servicos#producao', label: 'Produção em série' },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/5 bg-ink-950 pt-20 pb-10">
      <div className="pointer-events-none absolute inset-0">
        <div className="blur-orb -left-32 top-10 h-[380px] w-[380px] bg-brand-500/20" />
        <div className="blur-orb right-0 bottom-0 h-[420px] w-[420px] bg-brand-700/25" />
      </div>

      <div className="container-x relative">
        <div className="grid gap-14 lg:grid-cols-[1.5fr_2fr]">
          <div>
            <BrandLogo />
            <p className="mt-4 font-display text-xl font-semibold text-white">
              <span className="text-gradient-brand">Pede.</span> Imprime. Recebe.
            </p>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink-200">
              Impressão 3D premium, prototipagem rápida e fabrico aditivo com engenharia
              portuguesa. Produzimos peças precisas, funcionais e prontas para o mundo real.
            </p>

            <div className="mt-8 flex flex-col gap-3 text-sm text-ink-200">
              <a href="mailto:ola@pedeimprime3d.pt" className="inline-flex items-center gap-3 hover:text-white transition focus-ring">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-white/5 ring-1 ring-white/10">
                  <Mail size={15} />
                </span>
                ola@pedeimprime3d.pt
              </a>
              <a href="tel:+351911000000" className="inline-flex items-center gap-3 hover:text-white transition focus-ring">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-white/5 ring-1 ring-white/10">
                  <Phone size={15} />
                </span>
                +351 911 000 000
              </a>
              <span className="inline-flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-white/5 ring-1 ring-white/10">
                  <MapPin size={15} />
                </span>
                Alcochete · Portugal
              </span>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <a
                href="https://instagram.com"
                aria-label="Instagram"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-ink-100 transition hover:bg-white/[0.08] hover:text-white focus-ring"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://linkedin.com"
                aria-label="LinkedIn"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-ink-100 transition hover:bg-white/[0.08] hover:text-white focus-ring"
              >
                <Linkedin size={16} />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {FOOTER_NAV.map((col) => (
              <div key={col.title}>
                <h4 className="text-xs font-medium uppercase tracking-[0.22em] text-ink-300">
                  {col.title}
                </h4>
                <ul className="mt-5 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="text-[15px] text-ink-100 transition hover:text-brand-400 focus-ring"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="hairline mt-16" />

        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-sm text-ink-300 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Pede Imprime 3D. Todos os direitos reservados.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacidade" className="hover:text-white transition">Privacidade</Link>
            <Link href="/termos" className="hover:text-white transition">Termos</Link>
            <Link href="/cookies" className="hover:text-white transition">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
