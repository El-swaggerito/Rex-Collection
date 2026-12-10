import railFiles from 'virtual:rail-files';
import { priceListProducts } from './pricelist';
import { asset } from '../utils/assets';
import type { Product } from '../types/product';

/** Products hung on the homepage rail, left to right. */
export const RAIL_PRODUCT_IDS = [
  'rex-apex-tee',
  'blacklongsleeve',
  'inferno-tee',
  'bluetracksuit',
  'relentless-tee',
  'purplelongsleeve',
  'city-kings-tee',
  'tanktop',
  'angelic-empire-tee',
];

export interface RailItem {
  product: Product;
  image: string;
  /** True when a dedicated cut-out from public/rail/ is used. */
  isCutout: boolean;
}

/**
 * Uses public/rail/<product-id>.png (or .webp) when it exists, otherwise
 * falls back to the product's regular photo.
 */
export function buildRailItems(ids: string[], products: Product[], files: string[]): RailItem[] {
  const available = new Set(files);
  return ids.flatMap(id => {
    const product = products.find(p => p.id === id);
    if (!product) return [];
    const file = [`${id}.png`, `${id}.webp`].find(f => available.has(f));
    return [{ product, image: file ? asset(`rail/${file}`) : product.image, isCutout: !!file }];
  });
}

export const railItems = buildRailItems(RAIL_PRODUCT_IDS, priceListProducts, railFiles);
