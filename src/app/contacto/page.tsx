import type { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import { ContactForm } from '@/components/sections/ContactForm';
import { Reveal } from '@/components/motion/Reveal';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contacto — vamos falar sobre o seu projeto',
  description:
    'Pedidos de orçamento, parcerias e suporte. Respondemos a 100% dos contactos em menos de 4 horas úteis.',
};

const INFO = [
  { Icon: Mail, label: 'Email', value: 'ola@pedeimprime3d.pt', href: 'mailto:ola@pedeimprime3d.pt' },
  { Icon: Phone, label: 'Telefone', value: '+351 911 000 000', href: 'tel:+351911000000' },
  { Icon: MapPin, label: 'Estúdio', value: 'Alcochete · Portugal' },
  { Icon: Clock, label: 'Horário', value: 'Seg – Sex · 09h – 19h' },
];

export default function ContactoPage() {
  return (
    <>
      <PageHero
        eyebrow="Contacto"
        title={<>Vamos <span className="text-gradient-brand">construir</span> algo real.</>}
        description="Diga-nos o que precisa e recebe uma resposta técnica em menos de 4 horas úteis."
        image="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=2200&q=80"
      />

      <section className="relative py-16 md:py-24">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr]">
            <Reveal>
              <div className="flex h-full flex-col justify-between rounded-3xl border border-white/8 bg-white/[0.02] p-8">
                <div>
                  <h2 className="font-display text-2xl font-semibold text-white">Fale connosco</h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-200">
                    Preferimos conversas honestas e curtas. Envie o que tem, respondemos com o que precisa.
                  </p>

                  <ul className="mt-8 grid gap-4">
                    {INFO.map((i) => {
                      const Wrapper = (i.href ? 'a' : 'div') as any;
                      return (
                        <li key={i.label}>
                          <Wrapper
                            href={i.href}
                            className={`flex items-center gap-4 rounded-2xl border border-white/8 bg-white/[0.02] p-4 transition ${
                              i.href ? 'hover:border-brand-500/30 hover:bg-white/[0.04]' : ''
                            }`}
                          >
                            <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand-400/25 to-brand-700/25 text-brand-300 ring-1 ring-brand-400/25">
                              <i.Icon size={16} />
                            </span>
                            <div>
                              <div className="text-[11px] uppercase tracking-[0.22em] text-ink-300">{i.label}</div>
                              <div className="text-[15px] text-white">{i.value}</div>
                            </div>
                          </Wrapper>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="mt-10 rounded-2xl border border-brand-500/20 bg-brand-500/8 p-5">
                  <div className="text-sm font-semibold text-brand-200">Resposta em 4h úteis</div>
                  <p className="mt-1 text-sm text-ink-200">
                    Todos os pedidos recebem análise técnica de um engenheiro. Sem intermediários.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
