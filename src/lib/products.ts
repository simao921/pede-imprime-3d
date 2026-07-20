export type Product = {
  slug: string;
  name: string;
  tagline: string;
  category: 'Impressoras' | 'Filamentos' | 'Peças' | 'Acessórios';
  price: number;
  compareAt?: number;
  currency: 'EUR';
  image: string;
  gallery: string[];
  highlights: string[];
  specs: { label: string; value: string }[];
  description: string;
  inStock: boolean;
  rating: number;
  reviewsCount: number;
  badge?: string;
};

const UNSPLASH = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const PRODUCTS: Product[] = [
  {
    slug: 'impressora-fdm-atlas-pro',
    name: 'Atlas Pro FDM',
    tagline: 'Impressora FDM industrial de alta velocidade',
    category: 'Impressoras',
    price: 1490,
    compareAt: 1690,
    currency: 'EUR',
    image: UNSPLASH('photo-1631700611307-37dbcb89ef7e'),
    gallery: [
      UNSPLASH('photo-1631700611307-37dbcb89ef7e'),
      UNSPLASH('photo-1620641788421-7a1c342ea42e'),
      UNSPLASH('photo-1581092160607-ee22621dd758'),
    ],
    highlights: [
      'Volume de impressão 300 × 300 × 350 mm',
      'Extrusora direta CoreXY até 500 mm/s',
      'Auto-nivelamento por sensor indutivo',
      'Câmara fechada com filtragem HEPA',
    ],
    specs: [
      { label: 'Volume', value: '300 × 300 × 350 mm' },
      { label: 'Velocidade máx.', value: '500 mm/s' },
      { label: 'Precisão', value: '±0.05 mm' },
      { label: 'Materiais', value: 'PLA · PETG · ABS · TPU · PA' },
      { label: 'Conetividade', value: 'Wi‑Fi · USB · Ethernet' },
    ],
    description:
      'Uma máquina pensada para estúdios de design e engenharia que exigem repetibilidade industrial. Chassis em alumínio maquinado, cinemática CoreXY em rails lineares e câmara ativa aquecida para materiais técnicos.',
    inStock: true,
    rating: 4.9,
    reviewsCount: 128,
    badge: 'Best-seller',
  },
  {
    slug: 'impressora-resina-lumen-x',
    name: 'Lumen X Resina 8K',
    tagline: 'Resina 8K mono LCD para detalhe cirúrgico',
    category: 'Impressoras',
    price: 890,
    currency: 'EUR',
    image: UNSPLASH('photo-1615869442920-0f37a3b5b31a'),
    gallery: [
      UNSPLASH('photo-1615869442920-0f37a3b5b31a'),
      UNSPLASH('photo-1581092335397-9583eb92d232'),
    ],
    highlights: [
      'Ecrã LCD mono 8K com 28 µm por pixel',
      'Área útil 218 × 123 × 220 mm',
      'Curado 3× mais rápido que a geração anterior',
    ],
    specs: [
      { label: 'Resolução', value: '7680 × 4320 (8K)' },
      { label: 'Detalhe XY', value: '28 µm' },
      { label: 'Volume', value: '218 × 123 × 220 mm' },
      { label: 'Fonte de luz', value: 'COB UV 405 nm' },
    ],
    description:
      'Detalhe ao nível de miniatura de joalharia com uma matriz UV COB que garante uniformidade em todo o ecrã. Perfeita para prototipagem de precisão, joalharia, dental e figuras colecionáveis.',
    inStock: true,
    rating: 4.8,
    reviewsCount: 96,
    badge: 'Novo',
  },
  {
    slug: 'filamento-pla-premium-carbon',
    name: 'PLA Premium Carbon',
    tagline: 'Filamento PLA reforçado com fibra de carbono',
    category: 'Filamentos',
    price: 34,
    currency: 'EUR',
    image: UNSPLASH('photo-1660895470913-ec7b1c357349'),
    gallery: [UNSPLASH('photo-1660895470913-ec7b1c357349'), UNSPLASH('photo-1611532736597-de2d4265fba3')],
    highlights: [
      'Fibra de carbono 15% para rigidez extra',
      'Bobine de 1 kg · Ø 1.75 mm',
      'Acabamento mate premium com tolerância ±0.02 mm',
    ],
    specs: [
      { label: 'Diâmetro', value: '1.75 mm' },
      { label: 'Peso', value: '1 kg' },
      { label: 'Temperatura', value: '210 – 230 °C' },
      { label: 'Cor', value: 'Preto grafite' },
    ],
    description:
      'Filamento técnico com matriz PLA reforçada com fibras de carbono, ideal para peças estruturais leves com acabamento profissional. Compatível com bicos endurecidos ≥ 0.4 mm.',
    inStock: true,
    rating: 4.9,
    reviewsCount: 214,
  },
  {
    slug: 'filamento-petg-cristal',
    name: 'PETG Cristal Optik',
    tagline: 'PETG transparente com clareza óptica',
    category: 'Filamentos',
    price: 28,
    currency: 'EUR',
    image: UNSPLASH('photo-1587613864411-cba3f4b5b0a5'),
    gallery: [UNSPLASH('photo-1587613864411-cba3f4b5b0a5')],
    highlights: [
      'Transparência acima de 90%',
      'Baixa contração, colagem excelente',
      'Ideal para lentes, jarras e peças ópticas',
    ],
    specs: [
      { label: 'Diâmetro', value: '1.75 mm' },
      { label: 'Peso', value: '1 kg' },
      { label: 'Temperatura', value: '230 – 250 °C' },
    ],
    description:
      'PETG de grau óptico para peças translúcidas com brilho de cristal. Excelente resistência química e mecânica com absorção reduzida de humidade.',
    inStock: true,
    rating: 4.7,
    reviewsCount: 78,
  },
  {
    slug: 'peca-suporte-industrial',
    name: 'Suporte Modular Industrial',
    tagline: 'Peça funcional em Nylon PA-CF',
    category: 'Peças',
    price: 79,
    currency: 'EUR',
    image: UNSPLASH('photo-1638729072287-ffe1c66ef1ea'),
    gallery: [UNSPLASH('photo-1638729072287-ffe1c66ef1ea'), UNSPLASH('photo-1633613286848-e6f43bbafb8d')],
    highlights: [
      'Nylon com fibra de carbono contínua',
      'Resistência a 220 °C',
      'Customização a pedido em 48h',
    ],
    specs: [
      { label: 'Material', value: 'PA6-CF industrial' },
      { label: 'Tolerância', value: '±0.1 mm' },
      { label: 'Acabamento', value: 'Micro-jato + camada mate' },
    ],
    description:
      'Suporte estrutural para linhas de produção, cortado a laser e impresso em fibra contínua. Encomendas com customização entregues em menos de 48 horas.',
    inStock: true,
    rating: 5.0,
    reviewsCount: 42,
    badge: 'Custom',
  },
  {
    slug: 'kit-hotend-titan-x',
    name: 'Hotend Titan X 500 °C',
    tagline: 'Bloco de aquecimento para materiais avançados',
    category: 'Acessórios',
    price: 149,
    currency: 'EUR',
    image: UNSPLASH('photo-1633624298091-3ef9b6f26d8b'),
    gallery: [UNSPLASH('photo-1633624298091-3ef9b6f26d8b')],
    highlights: [
      'Aquecimento até 500 °C',
      'Bico endurecido em tungsténio',
      'Compatível com PEEK, PEKK e Ultem',
    ],
    specs: [
      { label: 'Temp. máx.', value: '500 °C' },
      { label: 'Bico', value: 'Tungsténio 0.6 mm' },
      { label: 'Compatibilidade', value: 'Bowden & Direct' },
    ],
    description:
      'Concebido para imprimir polímeros de alto desempenho como PEEK e Ultem, com aquecimento cerâmico rápido e sensor PT1000 para leituras precisas.',
    inStock: false,
    rating: 4.6,
    reviewsCount: 33,
  },
];

export function getProduct(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function formatEUR(value: number) {
  return new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(value);
}
