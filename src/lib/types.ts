export type OrderStatus =
  | 'pendente'
  | 'pagamento-confirmado'
  | 'em-producao'
  | 'em-impressao'
  | 'em-pos-producao'
  | 'pronta-expedicao'
  | 'expedida'
  | 'entregue'
  | 'cancelada'
  | 'devolvida';

export const ORDER_STATUS_LABEL: Record<OrderStatus, string> = {
  pendente: 'Pendente',
  'pagamento-confirmado': 'Pagamento Confirmado',
  'em-producao': 'Em Produção',
  'em-impressao': 'Em Impressão',
  'em-pos-producao': 'Em Pós-Produção',
  'pronta-expedicao': 'Pronta para Expedição',
  expedida: 'Expedida',
  entregue: 'Entregue',
  cancelada: 'Cancelada',
  devolvida: 'Devolvida',
};

export const ORDER_STATUS_FLOW: OrderStatus[] = [
  'pendente',
  'pagamento-confirmado',
  'em-producao',
  'em-impressao',
  'em-pos-producao',
  'pronta-expedicao',
  'expedida',
  'entregue',
];

export const ORDER_STATUS_TONE: Record<OrderStatus, string> = {
  pendente: 'text-amber-300 bg-amber-500/10 border-amber-500/25',
  'pagamento-confirmado': 'text-sky-300 bg-sky-500/10 border-sky-500/25',
  'em-producao': 'text-brand-300 bg-brand-500/10 border-brand-500/25',
  'em-impressao': 'text-brand-300 bg-brand-500/10 border-brand-500/25',
  'em-pos-producao': 'text-brand-300 bg-brand-500/10 border-brand-500/25',
  'pronta-expedicao': 'text-violet-300 bg-violet-500/10 border-violet-500/25',
  expedida: 'text-cyan-300 bg-cyan-500/10 border-cyan-500/25',
  entregue: 'text-emerald-300 bg-emerald-500/10 border-emerald-500/25',
  cancelada: 'text-rose-300 bg-rose-500/10 border-rose-500/25',
  devolvida: 'text-rose-300 bg-rose-500/10 border-rose-500/25',
};

export type Address = {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  nif?: string;
  street: string;
  postalCode: string;
  city: string;
  country: string;
  isDefault?: boolean;
};

export type Coupon = {
  code: string;
  label: string;
  kind: 'percent' | 'fixed';
  value: number;
  minSubtotal?: number;
};

export type CartItem = {
  slug: string;
  name: string;
  image: string;
  price: number;
  qty: number;
  color?: string;
  material?: string;
};

export type OrderItem = CartItem;

export type Order = {
  id: string;
  number: string;
  createdAt: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  vat: number;
  shipping: number;
  total: number;
  address: Address;
  couponCode?: string;
  trackingUrl?: string;
  timeline: { status: OrderStatus; at: string; note?: string }[];
};

export type User = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  nif?: string;
  avatarUrl?: string;
};

export type Notification = {
  id: string;
  title: string;
  body: string;
  createdAt: string;
  read?: boolean;
  kind: 'order' | 'promo' | 'system';
};
