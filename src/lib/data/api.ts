import { PRODUCTS, getProduct as _get, getRelated as _rel, type Product } from '@/lib/products';

const delay = (ms = 20) => new Promise((r) => setTimeout(r, ms));

export const api = {
  async listProducts(): Promise<Product[]> {
    await delay();
    return PRODUCTS;
  },
  async getProduct(slug: string): Promise<Product | null> {
    await delay();
    return _get(slug) ?? null;
  },
  async getRelated(slug: string): Promise<Product[]> {
    await delay();
    return _rel(slug);
  },
};
