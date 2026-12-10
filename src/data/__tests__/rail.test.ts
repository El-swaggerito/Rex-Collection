import { describe, it, expect } from 'vitest';
import { RAIL_PRODUCT_IDS, buildRailItems, railItems } from '../rail';
import { priceListProducts } from '../pricelist';
describe('rail data', () => {
  it('hangs 7–9 real products, each once', () => {
    expect(RAIL_PRODUCT_IDS.length).toBeGreaterThanOrEqual(7);
    expect(RAIL_PRODUCT_IDS.length).toBeLessThanOrEqual(9);
    expect(new Set(RAIL_PRODUCT_IDS).size).toBe(RAIL_PRODUCT_IDS.length);
    for (const id of RAIL_PRODUCT_IDS) expect(priceListProducts.some(p => p.id === id), id).toBe(true);
    expect(railItems).toHaveLength(RAIL_PRODUCT_IDS.length);
  });
  it('uses a cut-out named after the product id when present', () => {
    const [item] = buildRailItems(['rex-apex-tee'], priceListProducts, ['rex-apex-tee.png']);
    expect(item.image).toBe('/rail/rex-apex-tee.png');
    expect(item.isCutout).toBe(true);
  });
  it('accepts .webp cut-outs too', () => {
    const [item] = buildRailItems(['tanktop'], priceListProducts, ['tanktop.webp']);
    expect(item.image).toBe('/rail/tanktop.webp');
  });
  it('falls back to the product photo when no cut-out exists', () => {
    const [item] = buildRailItems(['inferno-tee'], priceListProducts, ['other.png']);
    const product = priceListProducts.find(p => p.id === 'inferno-tee')!;
    expect(item.image).toBe(product.image);
    expect(item.isCutout).toBe(false);
  });
  it('skips ids that are not in the catalog', () => {
    expect(buildRailItems(['does-not-exist'], priceListProducts, [])).toEqual([]);
  });
});
