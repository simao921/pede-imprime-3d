import { ReactNode } from 'react';
import { PageHero } from '@/components/ui/PageHero';

type Section = {
  id: string;
  title: string;
  body: ReactNode;
};

export function LegalPage({
  eyebrow,
  title,
  intro,
  image,
  updatedAt,
  sections,
}: {
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  image?: string;
  updatedAt: string;
  sections: Section[];
}) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} description={intro} image={image} />
      <section className="relative pb-24 pt-4">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-[240px_1fr]">
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-4">
                <div className="text-[11px] uppercase tracking-[0.22em] text-ink-300">Índice</div>
                <ul className="mt-3 grid gap-1">
                  {sections.map((s) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`} className="block rounded-lg px-3 py-2 text-sm text-ink-100 transition hover:bg-white/5 hover:text-white">
                        {s.title}
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 text-[11px] text-ink-300">Atualizado a {updatedAt}</div>
              </div>
            </aside>

            <article className="prose-legal">
              {sections.map((s) => (
                <section id={s.id} key={s.id} className="mt-10 first:mt-0">
                  <h2 className="font-display text-2xl font-semibold text-white">{s.title}</h2>
                  <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-ink-100">
                    {s.body}
                  </div>
                </section>
              ))}
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
