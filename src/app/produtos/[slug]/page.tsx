import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PRODUCTS, getProduct } from '@/lib/products';
import { ProductDetail } from '@/components/sections/ProductDetail';

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const p = getProduct(params.slug);
  if (!p) return { title: 'Produto não encontrado' };
  return {
    title: p.name,
    description: p.tagline,
    openGraph: {
      title: p.name,
      description: p.tagline,
      images: [{ url: p.image, alt: p.name }],
    },
  };
}

export default function ProdutoDetailPage({ params }: { params: Params }) {
  const product = getProduct(params.slug);
  if (!product) notFound();
  return <ProductDetail product={product} />;
}
