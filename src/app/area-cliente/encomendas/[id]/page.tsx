import { notFound } from 'next/navigation';
import { MOCK_ORDERS } from '@/lib/mockUserData';
import { OrderDetail } from '@/components/sections/area/OrderDetail';

export function generateStaticParams() {
  return MOCK_ORDERS.map((o) => ({ id: o.id }));
}

export default function OrderDetailPage({ params }: { params: { id: string } }) {
  const order = MOCK_ORDERS.find((o) => o.id === params.id);
  if (!order) notFound();
  return <OrderDetail order={order} />;
}
