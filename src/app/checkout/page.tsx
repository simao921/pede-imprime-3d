import type { Metadata } from 'next';
import { Checkout } from '@/components/sections/Checkout';

export const metadata: Metadata = {
  title: 'Checkout',
  description: 'Finalize a sua encomenda em segurança na Pede Imprime 3D.',
};

export default function CheckoutPage() {
  return <Checkout />;
}
