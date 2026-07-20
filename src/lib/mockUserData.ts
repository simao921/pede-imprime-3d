import type { Address, Coupon, Notification, Order, User } from './types';

export const MOCK_USER: User = {
  id: 'usr_001',
  name: 'Simão Januário',
  email: 'januariosimao7@gmail.com',
  phone: '+351 912 345 678',
  nif: '250123456',
};

export const MOCK_ADDRESSES: Address[] = [
  {
    id: 'addr_1',
    label: 'Casa',
    fullName: 'Simão Januário',
    phone: '+351 912 345 678',
    nif: '250123456',
    street: 'Rua da Liberdade 42, 2º Esq.',
    postalCode: '2890-000',
    city: 'Alcochete',
    country: 'Portugal',
    isDefault: true,
  },
  {
    id: 'addr_2',
    label: 'Estúdio',
    fullName: 'Pede Imprime 3D',
    phone: '+351 911 000 000',
    nif: '515123456',
    street: 'Zona Industrial · Lote 4',
    postalCode: '2890-100',
    city: 'Alcochete',
    country: 'Portugal',
  },
];

export const MOCK_COUPONS: Coupon[] = [
  { code: 'PI3D10', label: '10% de desconto na primeira encomenda', kind: 'percent', value: 10 },
  { code: 'FRETE0', label: 'Portes gratuitos acima de 49€', kind: 'fixed', value: 0, minSubtotal: 49 },
  { code: 'VERAO26', label: '−20€ em impressoras', kind: 'fixed', value: 20, minSubtotal: 500 },
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ord_1',
    number: 'PI-2026-0184',
    createdAt: '2026-07-18T10:24:00Z',
    status: 'em-impressao',
    items: [
      { slug: 'impressora-fdm-atlas-pro', name: 'Atlas Pro FDM', image: 'https://images.unsplash.com/photo-1631700611307-37dbcb89ef7e?auto=format&fit=crop&w=400&q=80', price: 1490, qty: 1, color: 'Preto Grafite', material: 'PLA Premium' },
      { slug: 'filamento-pla-premium-carbon', name: 'PLA Premium Carbon', image: 'https://images.unsplash.com/photo-1660895470913-ec7b1c357349?auto=format&fit=crop&w=400&q=80', price: 34, qty: 1 },
    ],
    subtotal: 1524,
    discount: 0,
    vat: 350.52,
    shipping: 0,
    total: 1874.52,
    address: MOCK_ADDRESSES[0],
    trackingUrl: 'https://appserver2.ctt.pt/CustomerArea/PublicSearch',
    timeline: [
      { status: 'pendente', at: '2026-07-18T10:24:00Z' },
      { status: 'pagamento-confirmado', at: '2026-07-18T10:31:00Z' },
      { status: 'em-producao', at: '2026-07-18T14:10:00Z' },
      { status: 'em-impressao', at: '2026-07-19T09:04:00Z', note: '68% concluído · Atlas Pro' },
    ],
  },
  {
    id: 'ord_2',
    number: 'PI-2026-0175',
    createdAt: '2026-07-12T09:15:00Z',
    status: 'expedida',
    items: [
      { slug: 'peca-suporte-industrial', name: 'Suporte Modular Industrial', image: 'https://images.unsplash.com/photo-1638729072287-ffe1c66ef1ea?auto=format&fit=crop&w=400&q=80', price: 79, qty: 4, color: 'Preto Grafite', material: 'PA-CF' },
    ],
    subtotal: 316,
    discount: 24,
    vat: 67.16,
    shipping: 0,
    total: 359.16,
    address: MOCK_ADDRESSES[0],
    couponCode: 'PI3D10',
    trackingUrl: 'https://appserver2.ctt.pt/CustomerArea/PublicSearch',
    timeline: [
      { status: 'pendente', at: '2026-07-12T09:15:00Z' },
      { status: 'pagamento-confirmado', at: '2026-07-12T09:17:00Z' },
      { status: 'em-producao', at: '2026-07-12T11:00:00Z' },
      { status: 'em-pos-producao', at: '2026-07-13T15:00:00Z' },
      { status: 'pronta-expedicao', at: '2026-07-14T09:00:00Z' },
      { status: 'expedida', at: '2026-07-14T18:22:00Z', note: 'CTT Expresso · previsto 22 Jul' },
    ],
  },
  {
    id: 'ord_3',
    number: 'PI-2026-0161',
    createdAt: '2026-07-02T14:00:00Z',
    status: 'entregue',
    items: [
      { slug: 'filamento-petg-cristal', name: 'PETG Cristal Optik', image: 'https://images.unsplash.com/photo-1587613864411-cba3f4b5b0a5?auto=format&fit=crop&w=400&q=80', price: 28, qty: 4 },
    ],
    subtotal: 112,
    discount: 0,
    vat: 25.76,
    shipping: 4.5,
    total: 142.26,
    address: MOCK_ADDRESSES[0],
    timeline: [
      { status: 'pendente', at: '2026-07-02T14:00:00Z' },
      { status: 'pagamento-confirmado', at: '2026-07-02T14:02:00Z' },
      { status: 'em-producao', at: '2026-07-02T15:30:00Z' },
      { status: 'pronta-expedicao', at: '2026-07-03T10:00:00Z' },
      { status: 'expedida', at: '2026-07-03T17:12:00Z' },
      { status: 'entregue', at: '2026-07-04T11:45:00Z' },
    ],
  },
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  { id: 'n1', title: 'Encomenda PI-2026-0184 em impressão', body: 'Atlas Pro a produzir · 68% concluído.', createdAt: '2026-07-19T09:05:00Z', kind: 'order' },
  { id: 'n2', title: 'Cupão PI3D10 disponível', body: 'Aproveita −10% na próxima encomenda.', createdAt: '2026-07-15T12:00:00Z', read: true, kind: 'promo' },
  { id: 'n3', title: 'Bem-vindo à Pede Imprime 3D', body: 'A tua conta foi criada com sucesso.', createdAt: '2026-06-10T08:00:00Z', read: true, kind: 'system' },
];

export const MOCK_WISHLIST: string[] = ['impressora-resina-lumen-x', 'kit-hotend-titan-x'];

export const MOCK_PAYMENT_METHODS = [
  { id: 'pm_1', brand: 'Visa', last4: '4242', expiry: '05/28', isDefault: true },
  { id: 'pm_2', brand: 'MB WAY', last4: '5678', expiry: '·', isDefault: false },
];
