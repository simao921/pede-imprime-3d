import type { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import { ProductsGrid } from '@/components/sections/ProductsGrid';

export const metadata: Metadata = {
  title: 'Produtos — impressoras, filamentos e peças 3D',
  description:
    'Catálogo premium de impressoras 3D, filamentos técnicos, peças funcionais e acessórios profissionais.',
};

export default function ProdutosPage() {
  return (
    <>
      <PageHero
        eyebrow="Catálogo 2026"
        title={<>Tudo o que precisa para <span className="text-gradient-brand">imprimir melhor.</span></>}
        description="Impressoras industriais, filamentos técnicos, peças custom e acessórios de estúdio, cuidadosamente selecionados."
        image="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&w=2200&q=80"
      />
      <ProductsGrid />
    </>
  );
}
