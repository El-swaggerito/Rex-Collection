import { describe, it, expect } from 'vitest';
import { priceListProducts } from '../pricelist';
import { pricelistImages } from '../pricelistImages';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
const publicFile = (url: string) => resolve(__dirname, '../../../public', decodeURI(url).replace(/^\//, ''));
describe('product catalog', () => {
  it('gives every product at least one size', () => {
    for (const p of priceListProducts) expect(p.sizes.length).toBeGreaterThan(0);
  });
  it('puts caps, bucket hats and headwarmers in Accessories with One size', () => {
    const acc = priceListProducts.filter(p => p.category === 'Accessories');
    expect(acc.map(p => p.id).sort()).toEqual(['bucket-hat', 'facecap', 'headwarmer', 'rex-skull-cap']);
    for (const p of acc) expect(p.sizes).toEqual(['One size']);
  });
  it('points every product image at an existing file in /public', () => {
    const urls = [...priceListProducts.flatMap(p => [p.image, ...Object.values(p.colorImages ?? {})]), ...Object.values(pricelistImages).flat()];
    for (const u of urls) expect(existsSync(publicFile(u)), u).toBe(true);
  });
});
