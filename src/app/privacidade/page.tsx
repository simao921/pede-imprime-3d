import type { Metadata } from 'next';
import { LegalPage } from '@/components/ui/LegalPage';

export const metadata: Metadata = {
  title: 'Política de Privacidade',
  description: 'Como a Pede Imprime 3D recolhe, trata e protege os seus dados pessoais.',
};

export default function PrivacidadePage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title={<>Política de <span className="text-gradient-brand">Privacidade.</span></>}
      intro="Explicamos, sem burocracia, que dados recolhemos, para quê e como os protegemos, em conformidade com o RGPD."
      image="https://images.unsplash.com/photo-1607988795691-3d0147b43231?auto=format&fit=crop&w=2200&q=80"
      updatedAt="20 Julho 2026"
      sections={[
        {
          id: 'responsavel',
          title: '1. Responsável pelo tratamento',
          body: (
            <p>
              O responsável pelo tratamento dos dados pessoais é a <strong>Pede Imprime 3D</strong>,
              com sede em Alcochete, Portugal. Contacto do encarregado:{' '}
              <a className="text-brand-300" href="mailto:privacidade@pedeimprime3d.pt">
                privacidade@pedeimprime3d.pt
              </a>.
            </p>
          ),
        },
        {
          id: 'dados',
          title: '2. Dados que recolhemos',
          body: (
            <ul className="list-disc pl-5 text-ink-100">
              <li>Nome, email, telefone e NIF (para faturação)</li>
              <li>Morada de entrega e faturação</li>
              <li>Encomendas, histórico e ficheiros CAD submetidos</li>
              <li>Metadados técnicos (IP, browser, páginas visitadas)</li>
            </ul>
          ),
        },
        {
          id: 'finalidades',
          title: '3. Finalidades do tratamento',
          body: (
            <p>
              Utilizamos os dados para processar encomendas, emitir faturas, entregar produtos,
              prestar assistência, responder a pedidos e enviar comunicações comerciais quando
              autorizadas.
            </p>
          ),
        },
        {
          id: 'base-legal',
          title: '4. Base legal',
          body: (
            <p>
              Execução de contrato (encomendas), obrigação legal (faturação), interesse legítimo
              (segurança e melhoria do serviço) e consentimento (marketing e cookies não essenciais).
            </p>
          ),
        },
        {
          id: 'partilha',
          title: '5. Partilha com terceiros',
          body: (
            <p>
              Partilhamos dados apenas com prestadores necessários à execução do serviço:
              transportadoras (CTT Expresso), processadores de pagamento, plataformas de faturação
              certificadas e infraestrutura de hosting na União Europeia.
            </p>
          ),
        },
        {
          id: 'prazos',
          title: '6. Prazos de conservação',
          body: (
            <p>
              Dados de faturação: 10 anos (obrigação fiscal). Dados de conta: enquanto a conta
              estiver ativa. Dados de marketing: até revogação do consentimento.
            </p>
          ),
        },
        {
          id: 'direitos',
          title: '7. Os seus direitos',
          body: (
            <p>
              Pode aceder, retificar, apagar, portar ou opor-se ao tratamento dos seus dados a
              qualquer momento em <a className="text-brand-300" href="mailto:privacidade@pedeimprime3d.pt">privacidade@pedeimprime3d.pt</a>.
              Pode ainda apresentar reclamação à CNPD.
            </p>
          ),
        },
        {
          id: 'seguranca',
          title: '8. Segurança',
          body: (
            <p>
              Aplicamos medidas técnicas e organizativas adequadas: TLS 1.3, encriptação em repouso,
              controlo de acessos e auditorias regulares.
            </p>
          ),
        },
      ]}
    />
  );
}
