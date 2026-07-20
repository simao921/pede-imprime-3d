import type { Metadata } from 'next';
import { LegalPage } from '@/components/ui/LegalPage';

export const metadata: Metadata = {
  title: 'Termos e Condições',
  description: 'Termos e condições de utilização do website e serviços da Pede Imprime 3D.',
};

export default function TermosPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title={<>Termos e <span className="text-gradient-brand">Condições.</span></>}
      intro="Estas condições regem a utilização do website, do e-commerce e dos serviços prestados pela Pede Imprime 3D em Alcochete, Portugal."
      image="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=2200&q=80"
      updatedAt="20 Julho 2026"
      sections={[
        {
          id: 'identificacao',
          title: '1. Identificação',
          body: (
            <>
              <p>
                A <strong>Pede Imprime 3D</strong> ("nós", "PI3D") é uma marca portuguesa sediada em
                Alcochete, dedicada à impressão 3D, prototipagem, engenharia CAD e produção em série
                sob demanda.
              </p>
              <p>Contactos oficiais: <a className="text-brand-300" href="mailto:ola@pedeimprime3d.pt">ola@pedeimprime3d.pt</a> · +351 911 000 000.</p>
            </>
          ),
        },
        {
          id: 'aceitacao',
          title: '2. Aceitação dos termos',
          body: (
            <p>
              Ao navegar, criar conta ou submeter uma encomenda, o utilizador declara ter lido,
              compreendido e aceite integralmente estes termos, a Política de Privacidade e a
              Política de Cookies.
            </p>
          ),
        },
        {
          id: 'encomendas',
          title: '3. Encomendas e produção',
          body: (
            <>
              <p>
                Todas as encomendas são confirmadas por email. Peças custom exigem validação técnica
                em até 4 horas úteis. O prazo de produção começa após confirmação de pagamento.
              </p>
              <ul className="list-disc pl-5 text-ink-100">
                <li>Prototipagem: até 48h após aprovação</li>
                <li>Séries curtas: 3 a 10 dias úteis</li>
                <li>Encomendas industriais: orçamento personalizado</li>
              </ul>
            </>
          ),
        },
        {
          id: 'precos',
          title: '4. Preços, IVA e pagamento',
          body: (
            <p>
              Todos os preços incluem IVA à taxa legal em vigor (23%). Os pagamentos são processados
              por Multibanco, MB WAY, cartão bancário ou SEPA. O fornecimento só se inicia após
              confirmação do pagamento.
            </p>
          ),
        },
        {
          id: 'envios',
          title: '5. Envios e portes',
          body: (
            <p>
              A expedição é feita a partir de Alcochete pela CTT Expresso (ou parceiros equivalentes).
              Os portes são calculados automaticamente com base no código postal, peso e volume da
              encomenda.
            </p>
          ),
        },
        {
          id: 'devolucoes',
          title: '6. Devoluções e garantia',
          body: (
            <p>
              O direito de livre resolução aplica-se em 14 dias, exceto para peças produzidas por
              medida. Impressoras e acessórios têm garantia legal de 2 anos.
            </p>
          ),
        },
        {
          id: 'responsabilidade',
          title: '7. Limitação de responsabilidade',
          body: (
            <p>
              A Pede Imprime 3D não é responsável por danos indiretos ou lucros cessantes resultantes
              de utilização inadequada dos produtos ou por atrasos causados por terceiros
              (transportadoras, fornecedores).
            </p>
          ),
        },
        {
          id: 'lei',
          title: '8. Lei aplicável',
          body: (
            <p>
              Estes termos regem-se pela lei portuguesa. Em caso de litígio, é competente o foro da
              comarca de Lisboa, sem prejuízo dos direitos legais do consumidor.
            </p>
          ),
        },
      ]}
    />
  );
}
