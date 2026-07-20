import type { MetadataRoute } from 'next';
import { PRODUCTS } from '@/lib/products';

const BASE = 'https://pedeimprime3d.pt';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = [
    '',
    '/produtos',
    '/servicos',
    '/contacto',
    '/carrinho',
    '/checkout',
    '/login',
    '/registar',
    '/recuperar-password',
    '/area-cliente',
    '/termos',
    '/privacidade',
    '/cookies',
  ].map((r) => ({ url: `${BASE}${r}`, lastModified: now, changeFrequency: 'weekly' as const, priority: r === '' ? 1 : 0.8 }));

  const products = PRODUCTS.map((p) => ({
    url: `${BASE}/produtos/${p.slug}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return [...routes, ...products];
}
