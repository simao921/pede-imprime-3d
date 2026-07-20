import type { OrderStatus } from './types';

export const KPIS = {
  revenue: {
    current: 42580,
    trend: [22, 28, 26, 34, 31, 42, 38, 46, 44, 51, 48, 55, 62, 58, 65, 71],
    change: '+18.4%',
  },
  orders: {
    current: 184,
    trend: [8, 12, 10, 14, 12, 16, 18, 15, 22, 20, 24, 26, 28, 30, 33, 35],
    change: '+9.2%',
  },
  customers: {
    current: 1284,
    trend: [40, 45, 48, 52, 55, 62, 68, 75, 80, 88, 94, 102, 110, 118, 128, 138],
    change: '+22.1%',
  },
  aov: {
    current: 231,
    trend: [180, 195, 210, 205, 220, 218, 225, 232, 228, 240, 236, 245, 231, 238, 234, 231],
    change: '−1.8%',
  },
};

export const REVENUE_BY_MONTH = [24, 30, 28, 42, 55, 61, 58, 72, 68, 84, 91, 102];

export type AdminOrder = {
  id: string;
  number: string;
  customer: string;
  customerEmail: string;
  createdAt: string;
  status: OrderStatus;
  total: number;
  items: number;
};

export const ADMIN_ORDERS: AdminOrder[] = [
  { id: 'ord_184', number: 'PI-2026-0184', customer: 'Simão Januário', customerEmail: 'januariosimao7@gmail.com', createdAt: '2026-07-18T10:24:00Z', status: 'em-impressao', total: 1874.52, items: 2 },
  { id: 'ord_183', number: 'PI-2026-0183', customer: 'Nordica Health', customerEmail: 'compras@nordica.pt', createdAt: '2026-07-18T09:11:00Z', status: 'pagamento-confirmado', total: 4260, items: 8 },
  { id: 'ord_182', number: 'PI-2026-0182', customer: 'Solum Estúdio', customerEmail: 'ola@solum.pt', createdAt: '2026-07-17T16:48:00Z', status: 'em-producao', total: 890, items: 1 },
  { id: 'ord_181', number: 'PI-2026-0181', customer: 'UOP Design', customerEmail: 'a@uop.design', createdAt: '2026-07-17T14:02:00Z', status: 'pronta-expedicao', total: 320, items: 3 },
  { id: 'ord_180', number: 'PI-2026-0180', customer: 'Rita Marques', customerEmail: 'rita@nordica.pt', createdAt: '2026-07-17T11:20:00Z', status: 'expedida', total: 1490, items: 1 },
  { id: 'ord_179', number: 'PI-2026-0179', customer: 'André Ferreira', customerEmail: 'andre@uop.design', createdAt: '2026-07-16T18:50:00Z', status: 'entregue', total: 79, items: 1 },
  { id: 'ord_178', number: 'PI-2026-0178', customer: 'Carolina Beltrão', customerEmail: 'c.beltrao@solum.pt', createdAt: '2026-07-16T12:15:00Z', status: 'entregue', total: 340, items: 5 },
  { id: 'ord_177', number: 'PI-2026-0177', customer: 'Bruno M.', customerEmail: 'bruno@example.pt', createdAt: '2026-07-15T09:30:00Z', status: 'cancelada', total: 149, items: 1 },
  { id: 'ord_176', number: 'PI-2026-0176', customer: 'Sofia P.', customerEmail: 'sofia@example.pt', createdAt: '2026-07-15T08:15:00Z', status: 'entregue', total: 68, items: 2 },
];

export type AdminCustomer = {
  id: string;
  name: string;
  email: string;
  orders: number;
  totalSpent: number;
  since: string;
  tier: 'Bronze' | 'Prata' | 'Gold';
};

export const ADMIN_CUSTOMERS: AdminCustomer[] = [
  { id: 'c1', name: 'Simão Januário', email: 'januariosimao7@gmail.com', orders: 18, totalSpent: 4820, since: '2025-11-02', tier: 'Gold' },
  { id: 'c2', name: 'Nordica Health', email: 'compras@nordica.pt', orders: 42, totalSpent: 24500, since: '2024-08-14', tier: 'Gold' },
  { id: 'c3', name: 'Solum Estúdio', email: 'ola@solum.pt', orders: 26, totalSpent: 9820, since: '2025-01-20', tier: 'Prata' },
  { id: 'c4', name: 'UOP Design', email: 'a@uop.design', orders: 12, totalSpent: 3120, since: '2025-06-01', tier: 'Prata' },
  { id: 'c5', name: 'Rita Marques', email: 'rita@nordica.pt', orders: 4, totalSpent: 5800, since: '2026-02-10', tier: 'Bronze' },
  { id: 'c6', name: 'André Ferreira', email: 'andre@uop.design', orders: 6, totalSpent: 890, since: '2026-04-04', tier: 'Bronze' },
];

export const TOP_PRODUCTS = [
  { slug: 'impressora-fdm-atlas-pro', name: 'Atlas Pro FDM', category: 'Impressoras', sold: 42, revenue: 62580 },
  { slug: 'filamento-pla-premium-carbon', name: 'PLA Premium Carbon', category: 'Filamentos', sold: 214, revenue: 7276 },
  { slug: 'impressora-resina-lumen-x', name: 'Lumen X Resina 8K', category: 'Impressoras', sold: 18, revenue: 16020 },
  { slug: 'peca-suporte-industrial', name: 'Suporte Modular Industrial', category: 'Peças', sold: 96, revenue: 7584 },
  { slug: 'filamento-petg-cristal', name: 'PETG Cristal Optik', category: 'Filamentos', sold: 132, revenue: 3696 },
];
