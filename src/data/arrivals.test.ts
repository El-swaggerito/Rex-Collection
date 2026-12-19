import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, it } from 'vitest';
import { priceListProducts } from './pricelist';
import { pricelistImages } from './pricelistImages';

it('keeps the four new arrivals separate from refreshed listings', () => {
  const arrivals = priceListProducts.filter(product => product.isNew);
  expect(Object.fromEntries(arrivals.map(p => [p.id, p.price]))).toEqual({
    'rex-cosmic-edition': 35000,
    'rex-alien-wear-tee': 30000,
    'rex-reigning-kings-set': 65000,
    'rex-skull-cap': 10000,
  });
  expect(new Set(priceListProducts.map(p => p.id)).size).toBe(priceListProducts.length);
});

it('provides the new product photos and colour variants', () => {
  for (const product of priceListProducts) {
    if (!product.isNew && !product.image.includes('/rex-')) continue;
    const images = [product.image, ...Object.values(product.colorImages ?? {}), ...(pricelistImages[product.id] ?? [])];
    for (const image of images) {
      expect(existsSync(resolve('public', decodeURI(image).replace(/^\//, ''))), image).toBe(true);
    }
  }
});
