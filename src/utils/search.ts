import { Product } from '../types/product';
export function searchProducts(products: Product[], query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return products.filter(p => p.name.toLowerCase().includes(q));
}
