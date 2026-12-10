import { describe, it, expect } from 'vitest';
import { searchProducts } from '../search';
import { priceListProducts } from '../../data/pricelist';
describe('searchProducts', () => {
  it('returns nothing for an empty or blank query', () => {
    expect(searchProducts(priceListProducts, '')).toEqual([]);
    expect(searchProducts(priceListProducts, '   ')).toEqual([]);
  });
  it('matches by name, case-insensitively', () => {
    const ids = searchProducts(priceListProducts, 'TRACKSUIT').map(p => p.id);
    expect(ids).toEqual(['blacktracksuit', 'bluetracksuit']);
  });
  it('returns an empty list when nothing matches', () => {
    expect(searchProducts(priceListProducts, 'zzz-no-match')).toEqual([]);
  });
});
