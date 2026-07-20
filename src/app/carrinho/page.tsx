import type { Metadata } from 'next';
import { CartView } from '@/components/sections/CartView';
import { PageHero } from '@/components/ui/PageHero';

export const metadata: Metadata = {
  title: 'Carrinho',
  description: 'Reveja os produtos do seu carrinho, aplique cupões e prossiga para o checkout.',
};

export default function CarrinhoPage() {
  return (
    <>
      <PageHero
        eyebrow="Carrinho"
        title={<>O seu <span className="text-gradient-brand">carrinho</span> na Pede Imprime 3D.</>}
        description="Reveja os produtos, aplique cupões e siga para um checkout seguro em minutos."
      />
      <CartView />
    </>
  );
}
