export type ProductColor = { id: string; name: string; hex: string };
export type ProductMaterial = { id: string; name: string; description: string };
export type ProductReview = {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  body: string;
  verified?: boolean;
};
export type ProductFAQ = { q: string; a: string };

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
  materials: ProductMaterial[];
  colors: ProductColor[];
  weightGrams: number;
  productionDays: number;
  stock: number;
  inStock: boolean;
  rating: number;
  reviewsCount: number;
  reviews: ProductReview[];
  faq: ProductFAQ[];
  relatedSlugs: string[];
  badge?: string;
  sku: string;
  tags: string[];
};

const UNSPLASH = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const COLOR_PALETTE: ProductColor[] = [
  { id: 'black', name: 'Preto Grafite', hex: '#111111' },
  { id: 'white', name: 'Branco Ártico', hex: '#f5f5f5' },
  { id: 'orange', name: 'Laranja PI3D', hex: '#ff5c00' },
  { id: 'silver', name: 'Prata Titânio', hex: '#c9ced4' },
  { id: 'blue', name: 'Azul Cobalto', hex: '#1e4dd8' },
  { id: 'transparent', name: 'Transparente', hex: 'rgba(255,255,255,0.15)' },
];

const MATERIALS: Record<string, ProductMaterial> = {
  pla: { id: 'pla', name: 'PLA Premium', description: 'Rigidez e acabamento premium com base biológica.' },
  petg: { id: 'petg', name: 'PETG', description: 'Resistência mecânica com boa clareza óptica.' },
  abs: { id: 'abs', name: 'ABS', description: 'Resistência a impacto e a temperaturas altas.' },
  tpu: { id: 'tpu', name: 'TPU 95A', description: 'Flexível, ideal para juntas e proteções.' },
  pacf: { id: 'pacf', name: 'PA-CF', description: 'Nylon reforçado com fibra de carbono para peças estruturais.' },
  resin: { id: 'resin', name: 'Resina 8K', description: 'Detalhe cirúrgico de 28 µm para peças de precisão.' },
};

export const PRODUCTS: Product[] = [
  {
    slug: 'impressora-fdm-atlas-pro',
    name: 'Atlas Pro FDM',
    tagline: 'Impressora FDM industrial CoreXY de alta velocidade',
    category: 'Impressoras',
    sku: 'PI3D-ATL-PRO',
    price: 1490,
    compareAt: 1690,
    currency: 'EUR',
    image: UNSPLASH('photo-1631700611307-37dbcb89ef7e'),
    gallery: [
      UNSPLASH('photo-1631700611307-37dbcb89ef7e'),
      UNSPLASH('photo-1620641788421-7a1c342ea42e'),
      UNSPLASH('photo-1581092160607-ee22621dd758'),
      UNSPLASH('photo-1518770660439-4636190af475'),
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
      { label: 'Fonte', value: '350 W · 100-240 V' },
      { label: 'Dimensões', value: '540 × 500 × 620 mm' },
    ],
    description:
      'Uma máquina pensada para estúdios de design e engenharia que exigem repetibilidade industrial. Chassis em alumínio maquinado, cinemática CoreXY em rails lineares e câmara ativa aquecida para materiais técnicos.',
    materials: [MATERIALS.pla, MATERIALS.petg, MATERIALS.abs, MATERIALS.tpu, MATERIALS.pacf],
    colors: [COLOR_PALETTE[0], COLOR_PALETTE[2], COLOR_PALETTE[3]],
    weightGrams: 22000,
    productionDays: 2,
    stock: 12,
    inStock: true,
    rating: 4.9,
    reviewsCount: 128,
    reviews: [
      { id: 'r1', author: 'Rui Aguiar', rating: 5, date: '2026-06-14', title: 'Nível industrial', body: 'Depois de 3 meses em produção contínua, zero downtime. A câmara aquecida faz toda a diferença em ABS.', verified: true },
      { id: 'r2', author: 'Marta S.', rating: 5, date: '2026-05-30', title: 'Digno de estúdio', body: 'Substituí duas Prusa por uma Atlas Pro. Velocidade e precisão excelentes.' },
      { id: 'r3', author: 'André F.', rating: 4, date: '2026-05-02', title: 'Muito boa', body: 'Sistema de auto-nível é fantástico. Perfect para PLA e PETG.', verified: true },
    ],
    faq: [
      { q: 'Vem com garantia?', a: 'Sim, garantia de 2 anos em peças e mão-de-obra, prolongável para 3 anos com o programa Pro.' },
      { q: 'Posso imprimir Nylon PA-CF?', a: 'Sim, o hotend cerâmico chega a 300 °C e a câmara aquecida garante uma boa aderência.' },
      { q: 'É compatível com Klipper?', a: 'Vem com Klipper pré-instalado e um perfil PI3D otimizado. Aceita firmware customizado.' },
      { q: 'Qual o prazo de entrega?', a: 'Envio em 48h a partir do estúdio em Alcochete. Instalação remota agendada em 3 dias.' },
    ],
    relatedSlugs: ['impressora-resina-lumen-x', 'filamento-pla-premium-carbon', 'kit-hotend-titan-x'],
    tags: ['CoreXY', 'Industrial', 'Alta velocidade'],
    badge: 'Best-seller',
  },
  {
    slug: 'impressora-resina-lumen-x',
    name: 'Lumen X Resina 8K',
    tagline: 'Resina 8K mono LCD para detalhe cirúrgico',
    category: 'Impressoras',
    sku: 'PI3D-LMN-8K',
    price: 890,
    currency: 'EUR',
    image: UNSPLASH('photo-1615869442920-0f37a3b5b31a'),
    gallery: [
      UNSPLASH('photo-1615869442920-0f37a3b5b31a'),
      UNSPLASH('photo-1581092335397-9583eb92d232'),
      UNSPLASH('photo-1607988795691-3d0147b43231'),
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
      { label: 'Interface', value: 'Ecrã táctil 4"' },
    ],
    description:
      'Detalhe ao nível de miniatura de joalharia com uma matriz UV COB que garante uniformidade em todo o ecrã. Perfeita para prototipagem de precisão, joalharia, dental e figuras colecionáveis.',
    materials: [MATERIALS.resin],
    colors: [COLOR_PALETTE[0], COLOR_PALETTE[1]],
    weightGrams: 11500,
    productionDays: 3,
    stock: 8,
    inStock: true,
    rating: 4.8,
    reviewsCount: 96,
    reviews: [
      { id: 'r1', author: 'Sofia P.', rating: 5, date: '2026-06-01', title: 'Detalhe incrível', body: 'Uso em joalharia — resultados fantásticos, praticamente sem trabalho de acabamento.', verified: true },
      { id: 'r2', author: 'Tomás R.', rating: 4, date: '2026-04-22', title: 'Excelente para miniaturas', body: 'Uniformidade luminosa muito boa. Ecrã aguenta bem uso intensivo.' },
    ],
    faq: [
      { q: 'Que resinas suporta?', a: 'Todas as resinas 405 nm de terceiros e as resinas técnicas PI3D (dental, castável, ABS-like).' },
      { q: 'Preciso de estação de lavagem?', a: 'Não é obrigatório. Recomendamos o kit Wash & Cure PI3D para melhor consistência.' },
    ],
    relatedSlugs: ['impressora-fdm-atlas-pro', 'kit-hotend-titan-x'],
    tags: ['Resina', '8K', 'Precisão'],
    badge: 'Novo',
  },
  {
    slug: 'filamento-pla-premium-carbon',
    name: 'PLA Premium Carbon',
    tagline: 'Filamento PLA reforçado com fibra de carbono',
    category: 'Filamentos',
    sku: 'PI3D-FLM-PLC',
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
      { label: 'Densidade', value: '1.30 g/cm³' },
    ],
    description:
      'Filamento técnico com matriz PLA reforçada com fibras de carbono, ideal para peças estruturais leves com acabamento profissional. Compatível com bicos endurecidos ≥ 0.4 mm.',
    materials: [MATERIALS.pla],
    colors: [COLOR_PALETTE[0], COLOR_PALETTE[3]],
    weightGrams: 1200,
    productionDays: 0,
    stock: 84,
    inStock: true,
    rating: 4.9,
    reviewsCount: 214,
    reviews: [
      { id: 'r1', author: 'Bruno M.', rating: 5, date: '2026-06-10', title: 'Rigidez top', body: 'Óptima aderência entre camadas. Peças ficam com aspeto de fibra de carbono real.', verified: true },
    ],
    faq: [
      { q: 'Preciso de bico endurecido?', a: 'Sim, recomendamos aço endurecido ou rubi ≥ 0.4 mm — o carbono desgasta bicos de latão.' },
      { q: 'Como armazenar?', a: 'Ambiente seco, saco selado com desidratante — PLA absorve humidade.' },
    ],
    relatedSlugs: ['filamento-petg-cristal', 'impressora-fdm-atlas-pro'],
    tags: ['Fibra de carbono', 'Técnico'],
  },
  {
    slug: 'filamento-petg-cristal',
    name: 'PETG Cristal Optik',
    tagline: 'PETG transparente com clareza óptica',
    category: 'Filamentos',
    sku: 'PI3D-FLM-PET',
    price: 28,
    currency: 'EUR',
    image: UNSPLASH('photo-1587613864411-cba3f4b5b0a5'),
    gallery: [UNSPLASH('photo-1587613864411-cba3f4b5b0a5'), UNSPLASH('photo-1660895470913-ec7b1c357349')],
    highlights: [
      'Transparência acima de 90%',
      'Baixa contração, colagem excelente',
      'Ideal para lentes, jarras e peças ópticas',
    ],
    specs: [
      { label: 'Diâmetro', value: '1.75 mm' },
      { label: 'Peso', value: '1 kg' },
      { label: 'Temperatura', value: '230 – 250 °C' },
      { label: 'Base', value: 'Sem base aquecida ou 70 °C' },
    ],
    description:
      'PETG de grau óptico para peças translúcidas com brilho de cristal. Excelente resistência química e mecânica com absorção reduzida de humidade.',
    materials: [MATERIALS.petg],
    colors: [COLOR_PALETTE[5], COLOR_PALETTE[1], COLOR_PALETTE[4]],
    weightGrams: 1200,
    productionDays: 0,
    stock: 32,
    inStock: true,
    rating: 4.7,
    reviewsCount: 78,
    reviews: [
      { id: 'r1', author: 'Inês L.', rating: 5, date: '2026-05-18', title: 'Clareza incrível', body: 'Usei para uma lente de projetor caseiro. Ficou espetacular.' },
    ],
    faq: [
      { q: 'Aguenta o exterior?', a: 'Sim, o PETG tem boa resistência UV para uso exterior moderado (~2 anos).' },
    ],
    relatedSlugs: ['filamento-pla-premium-carbon', 'impressora-fdm-atlas-pro'],
    tags: ['Transparente', 'PETG'],
  },
  {
    slug: 'peca-suporte-industrial',
    name: 'Suporte Modular Industrial',
    tagline: 'Peça funcional em Nylon PA-CF',
    category: 'Peças',
    sku: 'PI3D-PC-SMI',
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
      { label: 'Peso', value: '340 g' },
    ],
    description:
      'Suporte estrutural para linhas de produção, cortado a laser e impresso em fibra contínua. Encomendas com customização entregues em menos de 48 horas.',
    materials: [MATERIALS.pacf, MATERIALS.abs],
    colors: [COLOR_PALETTE[0], COLOR_PALETTE[3], COLOR_PALETTE[2]],
    weightGrams: 340,
    productionDays: 2,
    stock: 40,
    inStock: true,
    rating: 5.0,
    reviewsCount: 42,
    reviews: [],
    faq: [
      { q: 'Posso pedir customizações?', a: 'Sim, envie o STL/STEP no checkout ou por email para orçamento em 4h.' },
    ],
    relatedSlugs: ['filamento-pla-premium-carbon', 'kit-hotend-titan-x'],
    tags: ['Custom', 'PA-CF'],
    badge: 'Custom',
  },
  {
    slug: 'kit-hotend-titan-x',
    name: 'Hotend Titan X 500 °C',
    tagline: 'Bloco de aquecimento para materiais avançados',
    category: 'Acessórios',
    sku: 'PI3D-AC-HTX',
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
    materials: [MATERIALS.pacf],
    colors: [COLOR_PALETTE[0]],
    weightGrams: 180,
    productionDays: 0,
    stock: 0,
    inStock: false,
    rating: 4.6,
    reviewsCount: 33,
    reviews: [],
    faq: [
      { q: 'Cabe na Atlas Pro?', a: 'Sim, é plug & play na Atlas Pro e na maioria das CoreXY modernas.' },
    ],
    relatedSlugs: ['impressora-fdm-atlas-pro', 'filamento-pla-premium-carbon'],
    tags: ['500°C', 'PEEK'],
  },
];

export function getProduct(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getRelated(slug: string) {
  const p = getProduct(slug);
  if (!p) return [];
  return p.relatedSlugs.map(getProduct).filter(Boolean) as Product[];
}

export function formatEUR(value: number) {
  return new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR', maximumFractionDigits: 2 }).format(value);
}
