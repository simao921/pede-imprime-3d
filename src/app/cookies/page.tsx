import type { Metadata } from 'next';
import { LegalPage } from '@/components/ui/LegalPage';

export const metadata: Metadata = {
  title: 'Política de Cookies',
  description: 'Que cookies a Pede Imprime 3D utiliza, para quê e como pode geri-los.',
};

export default function CookiesPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title={<>Política de <span className="text-gradient-brand">Cookies.</span></>}
      intro="Utilizamos cookies para tornar a experiência de e-commerce mais fluida, medir desempenho e melhorar continuamente o serviço."
      image="https://images.unsplash.com/photo-1567095761054-7a02e69e5c43?auto=format&fit=crop&w=2200&q=80"
      updatedAt="20 Julho 2026"
      sections={[
        {
          id: 'o-que-sao',
          title: '1. O que são cookies',
          body: (
            <p>
              Cookies são pequenos ficheiros de texto guardados no seu dispositivo pelos websites que
              visita. Permitem lembrar preferências, manter sessões iniciadas e analisar utilização.
            </p>
          ),
        },
        {
          id: 'tipos',
          title: '2. Tipos de cookies utilizados',
          body: (
            <ul className="list-disc pl-5 text-ink-100">
              <li>
                <strong>Essenciais:</strong> autenticação, carrinho, moradas guardadas, preferências
                de sessão. Não requerem consentimento.
              </li>
              <li>
                <strong>Desempenho / analítica:</strong> métricas anonimizadas sobre navegação para
                otimizar a experiência.
              </li>
              <li>
                <strong>Marketing:</strong> apenas com o seu consentimento explícito, para exibir
                conteúdo relevante em outras plataformas.
              </li>
            </ul>
          ),
        },
        {
          id: 'gestao',
          title: '3. Como gerir cookies',
          body: (
            <p>
              Pode aceitar, rejeitar ou personalizar as suas preferências a qualquer momento nas
              definições do seu browser. A rejeição de cookies essenciais pode limitar
              funcionalidades como o carrinho e a área cliente.
            </p>
          ),
        },
        {
          id: 'terceiros',
          title: '4. Cookies de terceiros',
          body: (
            <p>
              Alguns serviços que utilizamos (ex.: métricas anonimizadas, processadores de pagamento)
              podem definir cookies próprios. Estes seguem as políticas dos respetivos fornecedores.
            </p>
          ),
        },
        {
          id: 'contacto',
          title: '5. Contacto',
          body: (
            <p>
              Dúvidas sobre esta política? Escreva para{' '}
              <a className="text-brand-300" href="mailto:privacidade@pedeimprime3d.pt">
                privacidade@pedeimprime3d.pt
              </a>.
            </p>
          ),
        },
      ]}
    />
  );
}
